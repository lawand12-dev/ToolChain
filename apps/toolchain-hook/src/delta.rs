//! Zero-day advisory delta feed (`deltas.ndjson`) & enterprise org overlay
//! (`.toolchain/overlay.json`) loader for `toolchain-hook`.
//!
//! Reads compact local overlay files in <0.5 ms and applies real-time CVEs,
//! compromised/yanked package flags, and org-wide allow/ban policies on top of
//! the static `firewall.sqlite` snapshot.

use crate::verdict::{CheckResult, FirewallVerdict};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};
use std::env;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AdvisoryDelta {
    pub package: String,
    #[serde(default)]
    pub ecosystem: Option<String>,
    #[serde(default)]
    pub action: String, // "advisory" | "compromised" | "yanked" | "eol"
    #[serde(default)]
    pub affected_versions: Vec<String>,
    #[serde(default)]
    pub cvss: Option<f64>,
    #[serde(default)]
    pub id: Option<String>,
    #[serde(default)]
    pub fixed_version: Option<String>,
    #[serde(default)]
    pub note: Option<String>,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct OrgOverlay {
    #[serde(default)]
    pub banned_packages: Vec<String>,
    #[serde(default)]
    pub approved_packages: Vec<String>,
    #[serde(default)]
    pub preferred_alternatives: HashMap<String, String>,
}

#[derive(Debug, Clone, Default)]
pub struct RuntimeOverlays {
    pub deltas_by_pkg: HashMap<String, Vec<AdvisoryDelta>>,
    pub banned: HashSet<String>,
    pub approved: HashSet<String>,
    pub preferred_alternatives: HashMap<String, String>,
}

impl RuntimeOverlays {
    pub fn load_default() -> Self {
        let mut out = Self::default();
        if let Some(delta_path) = resolve_deltas_path() {
            out.merge_deltas_file(&delta_path);
        }
        if let Some(overlay_path) = resolve_overlay_path() {
            out.merge_overlay_file(&overlay_path);
        }
        out
    }

    pub fn merge_deltas_file(&mut self, path: &Path) {
        let Ok(raw) = fs::read_to_string(path) else {
            return;
        };
        for line in raw.lines() {
            let trimmed = line.trim();
            if trimmed.is_empty() || trimmed.starts_with('#') {
                continue;
            }
            if let Ok(delta) = serde_json::from_str::<AdvisoryDelta>(trimmed) {
                let key = delta.package.trim().to_lowercase();
                if !key.is_empty() {
                    self.deltas_by_pkg.entry(key).or_default().push(delta);
                }
            }
        }
    }

    pub fn merge_overlay_file(&mut self, path: &Path) {
        let Ok(raw) = fs::read_to_string(path) else {
            return;
        };
        let Ok(overlay) = serde_json::from_str::<OrgOverlay>(&raw) else {
            return;
        };
        for p in overlay.banned_packages {
            let k = p.trim().to_lowercase();
            if !k.is_empty() {
                self.banned.insert(k);
            }
        }
        for p in overlay.approved_packages {
            let k = p.trim().to_lowercase();
            if !k.is_empty() {
                self.approved.insert(k);
            }
        }
        for (k, v) in overlay.preferred_alternatives {
            let lk = k.trim().to_lowercase();
            if !lk.is_empty() && !v.trim().is_empty() {
                self.preferred_alternatives.insert(lk, v);
            }
        }
    }

    pub fn is_empty(&self) -> bool {
        self.deltas_by_pkg.is_empty() && self.banned.is_empty() && self.approved.is_empty()
    }

    /// Overlay zero-day deltas & org bans onto evaluated CheckResults.
    pub fn apply(&self, results: &mut [CheckResult], max_cvss_block: f64) {
        if self.is_empty() {
            return;
        }
        for res in results.iter_mut() {
            let key = res.name.trim().to_lowercase();
            if self.banned.contains(&key) {
                res.verdict = FirewallVerdict::Block;
                if !res.reason_codes.iter().any(|c| c == "org-policy-banned") {
                    res.reason_codes.push("org-policy-banned".to_string());
                }
                if let Some(alt) = self.preferred_alternatives.get(&key) {
                    if !res.alternatives.contains(alt) {
                        res.alternatives.insert(0, alt.clone());
                    }
                    res.note = format!(
                        "{} is banned by organization overlay policy; use {} instead.",
                        res.name, alt
                    );
                } else {
                    res.note = format!("{} is banned by organization overlay policy.", res.name);
                }
            }
            if let Some(deltas) = self.deltas_by_pkg.get(&key) {
                for d in deltas {
                    let sev_block = d.action == "compromised"
                        || d.action == "yanked"
                        || d.cvss.map(|c| c >= max_cvss_block).unwrap_or(false);
                    if sev_block {
                        res.verdict = FirewallVerdict::Block;
                        let code = match d.action.as_str() {
                            "compromised" => "delta-compromised",
                            "yanked" => "delta-yanked",
                            _ => "delta-advisory",
                        };
                        if !res.reason_codes.iter().any(|c| c == code) {
                            res.reason_codes.push(code.to_string());
                        }
                        if let Some(fixed) = &d.fixed_version {
                            res.pinned_version = Some(fixed.clone());
                        }
                        let detail = d
                            .note
                            .clone()
                            .or_else(|| d.id.clone())
                            .unwrap_or_else(|| d.action.clone());
                        res.note = format!("{} blocked by zero-day delta: {detail}", res.name);
                    }
                }
            }
        }
    }
}

fn resolve_deltas_path() -> Option<PathBuf> {
    if let Ok(p) = env::var("TOOLCHAIN_DELTAS") {
        let pb = PathBuf::from(p);
        if pb.exists() {
            return Some(pb);
        }
    }
    let local = PathBuf::from(".toolchain/deltas.ndjson");
    if local.exists() {
        return Some(local);
    }
    if let Ok(home) = env::var("HOME") {
        let user_path = PathBuf::from(home).join(".toolchain/deltas.ndjson");
        if user_path.exists() {
            return Some(user_path);
        }
    }
    None
}

fn resolve_overlay_path() -> Option<PathBuf> {
    if let Ok(p) = env::var("TOOLCHAIN_OVERLAY") {
        let pb = PathBuf::from(p);
        if pb.exists() {
            return Some(pb);
        }
    }
    let local = PathBuf::from(".toolchain/overlay.json");
    if local.exists() {
        return Some(local);
    }
    None
}
