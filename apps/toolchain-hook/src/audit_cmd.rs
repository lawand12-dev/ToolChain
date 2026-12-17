//! Native Rust `pin`, `search`, and `audit` commands (zero Node startup, <4 ms).

use crate::db::{FirewallDb, Record};
use crate::delta::RuntimeOverlays;
use crate::verdict::{self, CheckResult, FirewallVerdict, LicensePolicy, Proposal};
use serde::Serialize;
use serde_json::{json, Value};
use std::collections::BTreeSet;
use std::fs;
use std::path::Path;

#[derive(Debug, Clone, Serialize)]
pub struct PinOutput {
    pub found: bool,
    pub query: String,
    pub id: Option<String>,
    pub name: Option<String>,
    pub kind: Option<String>,
    pub pinned_version: Option<String>,
    pub license_spdx: Option<String>,
    pub lifecycle_status: Option<String>,
    pub max_cvss: Option<f64>,
    pub alternatives: Vec<String>,
}

#[derive(Debug, Clone, Serialize)]
pub struct SearchItem {
    pub id: String,
    pub name: String,
    pub kind: String,
    pub pinned_version: Option<String>,
    pub license_spdx: Option<String>,
    pub lifecycle_status: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
pub struct AuditReport {
    pub manifest: String,
    pub total: usize,
    pub pass: usize,
    pub warn: usize,
    pub block: usize,
    pub unknown: usize,
    pub results: Vec<CheckResult>,
}

pub fn run_pin(db: &FirewallDb, query: &str) -> PinOutput {
    let key = query.trim().to_lowercase();
    let rec: Option<Record> = db
        .lookup_by_id(query)
        .or_else(|| db.lookup_by_keys(&[key]).into_iter().next());
    match rec {
        Some(r) => PinOutput {
            found: true,
            query: query.to_string(),
            id: Some(r.id),
            name: Some(r.name),
            kind: Some(r.kind),
            pinned_version: r.pinned_version,
            license_spdx: r.license_spdx,
            lifecycle_status: r.lifecycle_status,
            max_cvss: r.max_cvss,
            alternatives: r.alternatives,
        },
        None => PinOutput {
            found: false,
            query: query.to_string(),
            id: None,
            name: None,
            kind: None,
            pinned_version: None,
            license_spdx: None,
            lifecycle_status: None,
            max_cvss: None,
            alternatives: Vec::new(),
        },
    }
}

pub fn run_search(db: &FirewallDb, query: &str, kind: Option<&str>, limit: usize) -> Vec<SearchItem> {
    db.search_records(query, kind, limit)
        .into_iter()
        .map(|r| SearchItem {
            id: r.id,
            name: r.name,
            kind: r.kind,
            pinned_version: r.pinned_version,
            license_spdx: r.license_spdx,
            lifecycle_status: r.lifecycle_status,
        })
        .collect()
}

/// Extract `(name, version)` proposals from common manifest/lockfile formats.
pub fn parse_manifest_proposals(filename: &str, content: &str) -> Vec<Proposal> {
    let lower = filename.to_lowercase();
    let mut out: Vec<Proposal> = Vec::new();
    let mut seen: BTreeSet<(String, Option<String>)> = BTreeSet::new();
    let mut push = |name: &str, version: Option<&str>, eco: Option<&str>| {
        let n = name.trim().to_string();
        if n.is_empty() || n.starts_with('.') {
            return;
        }
        let v = version
            .map(|s| {
                s.trim()
                    .trim_start_matches(['^', '~', '=', '>', '<', 'v'])
                    .trim()
                    .to_string()
            })
            .filter(|s| !s.is_empty() && s != "*" && !s.starts_with("workspace:"));
        if seen.insert((n.clone(), v.clone())) {
            let _ = eco;
            out.push(Proposal {
                name: n,
                version: v,
                id: None,
            });
        }
    };

    if lower.ends_with("package.json") {
        if let Ok(val) = serde_json::from_str::<Value>(content) {
            for section in ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"] {
                if let Some(obj) = val.get(section).and_then(|v| v.as_object()) {
                    for (k, v) in obj {
                        push(k, v.as_str(), Some("npm"));
                    }
                }
            }
        }
        return out;
    }

    if lower.ends_with("requirements.txt") {
        for line in content.lines() {
            let clean = line.split('#').next().unwrap_or("").trim();
            if clean.is_empty() || clean.starts_with('-') {
                continue;
            }
            if let Some(idx) = clean.find(['=', '>', '<', '!', '~']) {
                let name = clean[..idx].split('[').next().unwrap_or("").trim();
                let ver = clean[idx..].trim_start_matches(['=', '>', '<', '!', '~']);
                let ver_first = ver.split(',').next().unwrap_or("").trim();
                push(name, Some(ver_first), Some("pypi"));
            } else {
                let name = clean.split('[').next().unwrap_or("").trim();
                push(name, None, Some("pypi"));
            }
        }
        return out;
    }

    if lower.ends_with("cargo.toml") {
        let mut in_deps = false;
        for line in content.lines() {
            let t = line.trim();
            if t.starts_with('[') {
                in_deps = t.starts_with("[dependencies")
                    || t.starts_with("[dev-dependencies")
                    || t.starts_with("[build-dependencies");
                continue;
            }
            if !in_deps || t.is_empty() || t.starts_with('#') {
                continue;
            }
            if let Some((k, rhs)) = t.split_once('=') {
                let name = k.trim();
                let rhs = rhs.trim();
                if let Some(quoted) = rhs.strip_prefix('"').and_then(|s| s.split('"').next()) {
                    push(name, Some(quoted), Some("cargo"));
                } else if let Some(vpos) = rhs.find("version") {
                    let tail = &rhs[vpos + 7..];
                    if let Some(q1) = tail.find('"') {
                        if let Some(q2) = tail[q1 + 1..].find('"') {
                            push(name, Some(&tail[q1 + 1..q1 + 1 + q2]), Some("cargo"));
                        }
                    }
                }
            }
        }
        return out;
    }

    if lower.ends_with("go.mod") {
        for line in content.lines() {
            let t = line.trim();
            if t.is_empty() || t.starts_with("//") || t.starts_with("module ") || t.starts_with("go ") {
                continue;
            }
            let stripped = t.strip_prefix("require ").unwrap_or(t).trim();
            let parts: Vec<&str> = stripped.split_whitespace().collect();
            if parts.len() >= 2 && parts[0].contains('/') && parts[1].starts_with('v') {
                push(parts[0], Some(parts[1]), Some("go"));
            }
        }
        return out;
    }

    if lower.ends_with("uv.lock") {
        let mut cur_name: Option<String> = None;
        for line in content.lines() {
            let t = line.trim();
            if t == "[[package]]" {
                cur_name = None;
            } else if let Some(rest) = t.strip_prefix("name = \"") {
                cur_name = rest.strip_suffix('"').map(|s| s.to_string());
            } else if let Some(rest) = t.strip_prefix("version = \"") {
                if let (Some(n), Some(v)) = (&cur_name, rest.strip_suffix('"')) {
                    push(n, Some(v), Some("pypi"));
                }
            }
        }
        return out;
    }

    if lower.ends_with("pnpm-lock.yaml") {
        let mut in_packages = false;
        for line in content.lines() {
            if !line.starts_with(' ') && line.trim_end().ends_with(':') {
                in_packages = line.starts_with("packages:") || line.starts_with("snapshots:");
                continue;
            }
            if !in_packages {
                continue;
            }
            if line.starts_with("  ") && !line.starts_with("   ") {
                let raw = line
                    .trim()
                    .trim_end_matches(':')
                    .trim_matches(['\'', '"'])
                    .trim_start_matches('/');
                let before_peer = raw.split('(').next().unwrap_or(raw);
                if let Some(at) = before_peer.rfind('@') {
                    if at > 0 {
                        push(&before_peer[..at], Some(&before_peer[at + 1..]), Some("npm"));
                    }
                }
            }
        }
        return out;
    }

    out
}

pub fn run_audit_manifest(
    db: &FirewallDb,
    path: &Path,
    policy: &LicensePolicy,
    max_cvss: f64,
    overlays: &RuntimeOverlays,
) -> Result<AuditReport, String> {
    let raw = fs::read_to_string(path).map_err(|e| format!("cannot read {}: {e}", path.display()))?;
    let name = path
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("manifest");
    let proposals = parse_manifest_proposals(name, &raw);
    let mut results: Vec<CheckResult> = proposals
        .iter()
        .map(|p| verdict::evaluate_db(db, p, policy, max_cvss))
        .collect();
    overlays.apply(&mut results, max_cvss);
    let mut pass = 0usize;
    let warn = 0usize;
    let mut block = 0usize;
    let mut unknown = 0usize;
    for r in &results {
        match r.verdict {
            FirewallVerdict::Pass => pass += 1,
            FirewallVerdict::Block => block += 1,
            FirewallVerdict::Unknown => unknown += 1,
        }
    }
    Ok(AuditReport {
        manifest: path.to_string_lossy().to_string(),
        total: results.len(),
        pass,
        warn,
        block,
        unknown,
        results,
    })
}

pub fn audit_to_sarif(report: &AuditReport) -> Value {
    let mut sarif_results = Vec::new();
    for r in &report.results {
        if r.verdict == FirewallVerdict::Pass || r.verdict == FirewallVerdict::Unknown {
            continue;
        }
        let level = if r.verdict == FirewallVerdict::Block {
            "error"
        } else {
            "warning"
        };
        let rule_id = r
            .reason_codes
            .first()
            .cloned()
            .unwrap_or_else(|| "toolchain-policy".to_string());
        sarif_results.push(json!({
            "ruleId": format!("toolchain/{rule_id}"),
            "level": level,
            "message": { "text": r.note },
            "locations": [{
                "physicalLocation": {
                    "artifactLocation": { "uri": report.manifest }
                }
            }]
        }));
    }
    json!({
        "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
        "version": "2.1.0",
        "runs": [{
            "tool": {
                "driver": {
                    "name": "toolchain-hook",
                    "informationUri": "https://toolchain.run",
                    "version": env!("CARGO_PKG_VERSION")
                }
            },
            "results": sarif_results
        }]
    })
}
