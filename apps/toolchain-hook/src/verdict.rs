use crate::db::Record;
use serde::Serialize;
use std::collections::{HashMap, HashSet};

const PERMISSIVE_SPDX: &[&str] = &[
    "MIT", "MIT-0", "BSD-1-CLAUSE", "BSD-2-CLAUSE", "BSD-3-CLAUSE", "APACHE-2.0", "ISC", "0BSD",
    "UNLICENSE", "CC0-1.0",
];
const BLOCK_LIFECYCLE: &[&str] = &["deprecated", "unavailable", "disputed", "deleted"];
const BLOCK_SOFTWARE_STATUS: &[&str] = &["deprecated", "archived", "discontinued"];

#[derive(Debug, Clone, Copy, PartialEq, Eq, clap::ValueEnum)]
#[clap(rename_all = "kebab-case")]
pub enum LicensePolicy {
    PermissiveOnly,
    NoCopyleft,
    Any,
}

impl LicensePolicy {
    pub fn as_str(&self) -> &'static str {
        match self {
            LicensePolicy::PermissiveOnly => "permissive-only",
            LicensePolicy::NoCopyleft => "no-copyleft",
            LicensePolicy::Any => "any",
        }
    }
}

#[derive(Debug, Clone)]
pub struct Proposal {
    pub name: String,
    pub version: Option<String>,
    pub id: Option<String>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum FirewallVerdict {
    Pass,
    Block,
    Unknown,
}

#[derive(Debug, Clone, Serialize)]
pub struct CheckResult {
    pub name: String,
    pub verdict: FirewallVerdict,
    pub reason_codes: Vec<String>,
    pub record_id: Option<String>,
    pub pinned_version: Option<String>,
    pub note: String,
}

pub enum Resolution<'a> {
    Resolved(&'a Record),
    Ambiguous,
    NotFound,
}

fn norm_key(value: &str) -> String {
    value.trim().to_lowercase()
}

fn id_suffix(id: &str) -> &str {
    match id.find(':') {
        Some(idx) => &id[idx + 1..],
        None => id,
    }
}

fn match_keys(record: &Record) -> HashSet<String> {
    let mut keys = HashSet::new();
    let mut add = |value: &str| {
        let key = norm_key(value);
        if !key.is_empty() {
            keys.insert(key);
        }
    };
    add(&record.name);
    for alias in &record.aliases {
        add(alias);
    }
    add(&record.id);
    add(id_suffix(&record.id));
    if let Some(v) = &record.npm_package {
        add(v);
    }
    if let Some(v) = &record.pypi_package {
        add(v);
    }
    keys
}

pub fn resolve<'a>(records: &'a [Record], proposal: &Proposal) -> Resolution<'a> {
    if let Some(id) = &proposal.id {
        if let Some(record) = records.iter().find(|r| r.id == *id) {
            return Resolution::Resolved(record);
        }
    }
    let key = norm_key(&proposal.name);
    if key.is_empty() {
        return Resolution::NotFound;
    }
    let stripped = key.strip_prefix('/').unwrap_or(&key).to_string();
    let mut distinct: HashMap<&str, &Record> = HashMap::new();
    for record in records {
        let keys = match_keys(record);
        if keys.contains(&key) || keys.contains(&stripped) {
            distinct.entry(record.id.as_str()).or_insert(record);
        }
    }
    match distinct.len() {
        0 => Resolution::NotFound,
        1 => Resolution::Resolved(*distinct.values().next().unwrap()),
        _ => Resolution::Ambiguous,
    }
}

fn first_int_group(raw: &str) -> Option<String> {
    let mut start: Option<usize> = None;
    for (i, c) in raw.char_indices() {
        if c.is_ascii_digit() {
            if start.is_none() {
                start = Some(i);
            }
        } else if let Some(s) = start {
            return Some(raw[s..i].to_string());
        }
    }
    start.map(|s| raw[s..].to_string())
}

fn spdx_tokens(spdx: &str) -> Vec<String> {
    spdx.to_uppercase()
        .split(|c: char| !(c.is_ascii_uppercase() || c.is_ascii_digit() || c == '.' || c == '-'))
        .filter(|t| !t.is_empty() && *t != "OR" && *t != "AND" && *t != "WITH")
        .map(|t| t.to_string())
        .collect()
}

fn is_permissive_spdx(spdx: &str) -> bool {
    let tokens = spdx_tokens(spdx);
    !tokens.is_empty() && tokens.iter().all(|t| PERMISSIVE_SPDX.contains(&t.as_str()))
}

fn is_copyleft_spdx(spdx: &str) -> bool {
    let up = spdx.to_uppercase();
    up.contains("AGPL") || up.contains("GPL") || up.contains("SSPL")
}

fn deprecated_label(record: &Record) -> Option<String> {
    if let Some(s) = &record.lifecycle_status {
        if BLOCK_LIFECYCLE.contains(&s.as_str()) {
            return Some(s.clone());
        }
    }
    if let Some(s) = &record.software_status {
        if BLOCK_SOFTWARE_STATUS.contains(&s.as_str()) {
            return Some(s.clone());
        }
    }
    None
}

fn unresolved(proposal: &Proposal, reason: &str) -> CheckResult {
    let note = if reason == "ambiguous-name" {
        format!(
            "{} matches multiple catalog records; specify an exact id to resolve.",
            proposal.name
        )
    } else {
        format!("{} is not in catalog; unknown does not mean safe.", proposal.name)
    };
    CheckResult {
        name: proposal.name.clone(),
        verdict: FirewallVerdict::Unknown,
        reason_codes: vec![reason.to_string()],
        record_id: None,
        pinned_version: None,
        note,
    }
}

pub fn evaluate(
    records: &[Record],
    proposal: &Proposal,
    policy: &LicensePolicy,
    max_cvss_block: f64,
) -> CheckResult {
    let record = match resolve(records, proposal) {
        Resolution::NotFound => return unresolved(proposal, "not-in-catalog"),
        Resolution::Ambiguous => return unresolved(proposal, "ambiguous-name"),
        Resolution::Resolved(r) => r,
    };

    let version_raw = proposal
        .version
        .as_deref()
        .map(|v| v.trim())
        .filter(|v| !v.is_empty());
    let version_major = version_raw.and_then(first_int_group);
    let spdx = record
        .license_spdx
        .as_deref()
        .map(|s| s.trim())
        .filter(|s| !s.is_empty());
    let deprecated = deprecated_label(record);

    let mut block_codes: Vec<String> = Vec::new();
    if let (Some(_v), Some(major)) = (version_raw, &version_major) {
        if record.eol_majors.iter().any(|m| m == major) {
            block_codes.push("eol-version".to_string());
        }
    }
    if let Some(max_cvss) = record.max_cvss {
        if max_cvss >= max_cvss_block {
            block_codes.push("known-vulnerable".to_string());
        }
    }
    if deprecated.is_some() {
        block_codes.push("deprecated-record".to_string());
    }
    if let Some(spdx) = spdx {
        match policy {
            LicensePolicy::NoCopyleft if is_copyleft_spdx(spdx) => {
                block_codes.push("license-policy".to_string());
            }
            LicensePolicy::PermissiveOnly if !is_permissive_spdx(spdx) => {
                block_codes.push("license-policy".to_string());
            }
            _ => {}
        }
    }

    if !block_codes.is_empty() {
        let top = block_codes[0].as_str();
        let detail = match top {
            "eol-version" => format!(
                "version {} is on end-of-life major {}",
                version_raw.unwrap_or_default(),
                version_major.as_deref().unwrap_or_default()
            ),
            "known-vulnerable" => format!(
                "max CVSS {} reaches block threshold {}",
                record.max_cvss.unwrap_or_default(),
                max_cvss_block
            ),
            "deprecated-record" => {
                format!("record status is {}", deprecated.as_deref().unwrap_or_default())
            }
            _ => format!("license {} violates {} policy", spdx.unwrap_or_default(), policy.as_str()),
        };
        return CheckResult {
            name: proposal.name.clone(),
            verdict: FirewallVerdict::Block,
            reason_codes: block_codes,
            record_id: Some(record.id.clone()),
            pinned_version: record.pinned_version.clone(),
            note: format!("{} blocked: {}.", record.name, detail),
        };
    }

    if *policy != LicensePolicy::Any && spdx.is_none() {
        return CheckResult {
            name: proposal.name.clone(),
            verdict: FirewallVerdict::Unknown,
            reason_codes: vec!["license-unknown".to_string()],
            record_id: Some(record.id.clone()),
            pinned_version: record.pinned_version.clone(),
            note: format!(
                "{} unresolved: license is unknown under {} policy; verify before installing.",
                record.name,
                policy.as_str()
            ),
        };
    }

    let note = match &record.pinned_version {
        Some(pin) => format!(
            "{} is in verified catalog with pinned version {}; still review before installing.",
            record.name, pin
        ),
        None => format!(
            "{} is in verified catalog; pinned version unknown; still review before installing.",
            record.name
        ),
    };
    CheckResult {
        name: proposal.name.clone(),
        verdict: FirewallVerdict::Pass,
        reason_codes: Vec::new(),
        record_id: Some(record.id.clone()),
        pinned_version: record.pinned_version.clone(),
        note,
    }
}

/// Parse `name@version`, scoped `@scope/name@version`, and pip `name==v` / `name>=v`.
pub fn parse_spec(spec: &str) -> Proposal {
    let spec = spec.trim();
    let pip_seps = ["==", ">=", "<=", "~=", "!=", ">", "<"];
    let mut split_at: Option<(usize, usize)> = None;
    for (i, _) in spec.char_indices() {
        let rest = &spec[i..];
        if let Some(sep) = pip_seps.iter().find(|s| rest.starts_with(**s)) {
            split_at = Some((i, sep.len()));
            break;
        }
    }
    let (name_raw, version) = if let Some((idx, sep_len)) = split_at {
        let name = spec[..idx].split('[').next().unwrap_or(&spec[..idx]);
        let version = spec[idx + sep_len..].trim();
        (
            name.to_string(),
            if version.is_empty() {
                None
            } else {
                Some(version.to_string())
            },
        )
    } else {
        let at_idx = if let Some(rest) = spec.strip_prefix('@') {
            rest.find('@').map(|i| i + 1)
        } else {
            spec.rfind('@').filter(|&i| i > 0)
        };
        match at_idx {
            Some(idx) if idx + 1 < spec.len() => (
                spec[..idx].to_string(),
                Some(spec[idx + 1..].trim().to_string()),
            ),
            _ => (spec.to_string(), None),
        }
    };
    let name = name_raw.trim().to_string();
    let id = if name.contains(':') {
        Some(name.clone())
    } else {
        None
    };
    Proposal {
        name,
        version,
        id,
    }
}
