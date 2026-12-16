use crate::verdict::LicensePolicy;
use serde::Deserialize;
use std::fs;
use std::path::Path;

#[derive(Debug, Clone, Deserialize, Default)]
pub struct PolicyDecision {
    #[serde(default)]
    pub layer: String,
    #[serde(default)]
    pub chosen_id: String,
    #[serde(default)]
    pub rejected_ids: Vec<String>,
    #[serde(default)]
    #[allow(dead_code)]
    pub rationale: Option<String>,
}

#[derive(Debug, Clone, Deserialize, Default)]
pub struct RepoPolicy {
    pub license_policy: Option<String>,
    pub max_cvss_block: Option<f64>,
    #[serde(default)]
    pub ecosystem: Option<String>,
    #[serde(default)]
    pub runtime_target: Option<String>,
    #[serde(default)]
    pub allowlist: Vec<String>,
    #[serde(default)]
    pub blocklist: Vec<String>,
    #[serde(default)]
    pub require_pinned_mcp: Option<bool>,
    #[serde(default)]
    pub decisions: Vec<PolicyDecision>,
}

impl RepoPolicy {
    pub fn effective_license_policy(&self) -> LicensePolicy {
        match self.license_policy.as_deref() {
            Some("permissive-only") => LicensePolicy::PermissiveOnly,
            Some("any") => LicensePolicy::Any,
            _ => LicensePolicy::NoCopyleft,
        }
    }

    pub fn effective_max_cvss(&self) -> f64 {
        match self.max_cvss_block {
            Some(v) if v.is_finite() && (0.0..=10.0).contains(&v) => v,
            _ => 9.0,
        }
    }

    pub fn is_allowlisted(&self, name: &str, record_id: Option<&str>) -> bool {
        let name_l = name.trim().to_lowercase();
        let id_l = record_id.map(|s| s.trim().to_lowercase());
        self.allowlist.iter().any(|entry| {
            let e = entry.trim().to_lowercase();
            e == name_l || id_l.as_deref() == Some(e.as_str())
        })
    }

    pub fn is_blocklisted(&self, name: &str, record_id: Option<&str>) -> bool {
        let name_l = name.trim().to_lowercase();
        let id_l = record_id.map(|s| s.trim().to_lowercase());
        self.blocklist.iter().any(|entry| {
            let e = entry.trim().to_lowercase();
            e == name_l || id_l.as_deref() == Some(e.as_str())
        })
    }

    pub fn rejected_by_decision(&self, name: &str, record_id: Option<&str>) -> Option<&PolicyDecision> {
        let name_l = name.trim().to_lowercase();
        let id_l = record_id.map(|s| s.trim().to_lowercase());
        self.decisions.iter().find(|d| {
            d.rejected_ids.iter().any(|rej| {
                let r = rej.trim().to_lowercase();
                let r_suffix = r.split_once(':').map(|(_, s)| s).unwrap_or(&r);
                r == name_l || r_suffix == name_l || id_l.as_deref() == Some(r.as_str())
            })
        })
    }

    pub fn summary_line(&self) -> String {
        let mut parts = vec![format!(
            "license={}",
            self.effective_license_policy().as_str()
        )];
        parts.push(format!("max_cvss={:.1}", self.effective_max_cvss()));
        if let Some(eco) = &self.ecosystem {
            parts.push(format!("ecosystem={eco}"));
        }
        if let Some(rt) = &self.runtime_target {
            parts.push(format!("runtime={rt}"));
        }
        if !self.blocklist.is_empty() {
            parts.push(format!("blocklist={}", self.blocklist.len()));
        }
        if !self.decisions.is_empty() {
            parts.push(format!("locked_decisions={}", self.decisions.len()));
        }
        parts.join(", ")
    }
}

/// Auto-discover `.toolchain.json` or `.toolchain/policy.json` in `cwd`.
pub fn load_repo_policy(cwd: &Path) -> Option<RepoPolicy> {
    for rel in [".toolchain.json", ".toolchain/policy.json"] {
        let path = cwd.join(rel);
        if let Ok(content) = fs::read_to_string(&path) {
            if let Ok(policy) = serde_json::from_str::<RepoPolicy>(&content) {
                return Some(policy);
            }
        }
    }
    None
}
