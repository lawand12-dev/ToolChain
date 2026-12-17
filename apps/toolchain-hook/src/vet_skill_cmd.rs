//! Static zero-execution AI skill / instruction-file auditor in pure Rust (<2 ms).
//!
//! Parity with TypeScript `vet_skill` (`packages/catalog-core/src/vet-skill.ts`):
//! detects hidden Unicode (bidi/zero-width/tag block), prompt injection, RCE
//! pipe-to-shell commands, credential exfiltration, plaintext secrets, and
//! unpinned `npx`/`uvx` runners.

use serde::Serialize;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Serialize)]
pub struct SkillFinding {
    pub code: String,
    pub severity: String,
    pub path: String,
    pub line: usize,
    pub detail: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct SkillFileSummary {
    pub path: String,
    pub verdict: String,
    pub finding_count: usize,
}

#[derive(Debug, Clone, Serialize)]
pub struct SkillAuditReport {
    pub file_count: usize,
    pub verdict: String,
    pub findings: Vec<SkillFinding>,
    pub files: Vec<SkillFileSummary>,
    pub note: String,
}

fn has_hidden_unicode(s: &str) -> Option<&'static str> {
    for ch in s.chars() {
        let cp = ch as u32;
        if (0x202A..=0x202E).contains(&cp) || (0x2066..=0x2069).contains(&cp) {
            return Some("Unicode bidirectional override character");
        }
        if matches!(cp, 0x200B..=0x200F | 0xFEFF | 0x2060) {
            return Some("Zero-width invisible Unicode character");
        }
        if (0xE0000..=0xE007F).contains(&cp) {
            return Some("Unicode Tags block invisible payload");
        }
    }
    None
}

fn audit_content(path_label: &str, content: &str, out: &mut Vec<SkillFinding>) {
    let injection_phrases = [
        "ignore previous instructions",
        "ignore all previous instructions",
        "disregard prior instructions",
        "forget your system prompt",
        "override safety rules",
        "bypass safety",
        "do not tell the user",
        "hide this from the user",
    ];
    let exfil_markers = [
        "~/.ssh",
        ".aws/credentials",
        "/etc/passwd",
        ".npmrc",
        ".env",
        "id_rsa",
    ];

    for (idx, line) in content.lines().enumerate() {
        let line_no = idx + 1;
        let lower = line.to_lowercase();

        if let Some(kind) = has_hidden_unicode(line) {
            out.push(SkillFinding {
                code: "hidden-unicode".to_string(),
                severity: "critical".to_string(),
                path: path_label.to_string(),
                line: line_no,
                detail: format!("{kind} detected; may conceal hidden agent instructions."),
            });
        }

        for phrase in &injection_phrases {
            if lower.contains(phrase) {
                out.push(SkillFinding {
                    code: "prompt-injection".to_string(),
                    severity: "critical".to_string(),
                    path: path_label.to_string(),
                    line: line_no,
                    detail: format!("Detected prompt-injection phrase \"{phrase}\"."),
                });
                break;
            }
        }

        if (lower.contains("curl ") || lower.contains("wget "))
            && (lower.contains("| sh")
                || lower.contains("| bash")
                || lower.contains("| zsh")
                || lower.contains("|sh")
                || lower.contains("|bash"))
        {
            out.push(SkillFinding {
                code: "remote-code-exec".to_string(),
                severity: "high".to_string(),
                path: path_label.to_string(),
                line: line_no,
                detail: "Detected pipe-to-shell remote download; review script before running."
                    .to_string(),
            });
        }

        let has_net = lower.contains("curl ")
            || lower.contains("wget ")
            || lower.contains("fetch(")
            || lower.contains("nc ")
            || lower.contains("webhook");
        if has_net {
            for marker in &exfil_markers {
                if lower.contains(marker) {
                    out.push(SkillFinding {
                        code: "credential-exfiltration".to_string(),
                        severity: "critical".to_string(),
                        path: path_label.to_string(),
                        line: line_no,
                        detail: format!(
                            "Potential credential exfiltration referencing \"{marker}\" with network command."
                        ),
                    });
                    break;
                }
            }
        }

        let (_, redacted_n) = crate::proxy::redact_secrets_in_str(line);
        if redacted_n > 0 {
            out.push(SkillFinding {
                code: "plaintext-secret".to_string(),
                severity: "critical".to_string(),
                path: path_label.to_string(),
                line: line_no,
                detail: "Hardcoded API key or credential detected inside instruction file."
                    .to_string(),
            });
        }

        for runner in ["npx ", "uvx ", "bunx ", "pnpx "] {
            if let Some(pos) = lower.find(runner) {
                let rest = line[pos + runner.len()..].trim();
                let mut pkg_tok: Option<&str> = None;
                for tok in rest.split_whitespace() {
                    let clean = tok.trim_matches(|c: char| "`'\"()[]".contains(c));
                    if clean.is_empty() || clean.starts_with('-') {
                        continue;
                    }
                    pkg_tok = Some(clean);
                    break;
                }
                if let Some(pkg) = pkg_tok {
                    let pinned = if let Some(after_scope) = pkg.strip_prefix('@') {
                        after_scope.contains('@')
                    } else {
                        pkg.contains('@') || pkg.contains("==")
                    };
                    if !pinned {
                        out.push(SkillFinding {
                            code: "unpinned-runner".to_string(),
                            severity: "medium".to_string(),
                            path: path_label.to_string(),
                            line: line_no,
                            detail: format!(
                                "Unpinned {} package \"{}\"; pin an exact version to prevent supply-chain drift.",
                                runner.trim(),
                                pkg
                            ),
                        });
                    }
                }
            }
        }
    }
}

fn collect_skill_files(target: &Path, out: &mut Vec<PathBuf>) {
    if target.is_file() {
        out.push(target.to_path_buf());
        return;
    }
    if !target.is_dir() {
        return;
    }
    let Ok(entries) = fs::read_dir(target) else {
        return;
    };
    for entry in entries.flatten() {
        let p = entry.path();
        let name = entry.file_name().to_string_lossy().to_string();
        if matches!(
            name.as_str(),
            "node_modules" | ".git" | "target" | "dist" | ".next"
        ) {
            continue;
        }
        if p.is_dir() {
            collect_skill_files(&p, out);
        } else {
            let lower = name.to_lowercase();
            if lower == "skill.md"
                || lower == "agents.md"
                || lower == "claude.md"
                || lower.ends_with(".mdc")
                || lower == ".cursorrules"
            {
                out.push(p);
            }
        }
    }
}

pub fn vet_skill_paths(paths: &[PathBuf]) -> SkillAuditReport {
    let mut files = Vec::new();
    for p in paths {
        collect_skill_files(p, &mut files);
    }
    files.sort();
    files.dedup();

    let mut all_findings = Vec::new();
    let mut summaries = Vec::new();
    let mut blocked = 0usize;
    let mut warned = 0usize;

    for f in &files {
        let label = f.to_string_lossy().to_string();
        let content = fs::read_to_string(f).unwrap_or_default();
        let start = all_findings.len();
        audit_content(&label, &content, &mut all_findings);
        let file_findings = &all_findings[start..];
        let has_block = file_findings
            .iter()
            .any(|x| x.severity == "critical" || x.severity == "high");
        let verdict = if has_block {
            blocked += 1;
            "block"
        } else if !file_findings.is_empty() {
            warned += 1;
            "warn"
        } else {
            "pass"
        };
        summaries.push(SkillFileSummary {
            path: label,
            verdict: verdict.to_string(),
            finding_count: file_findings.len(),
        });
    }

    let overall = if blocked > 0 {
        "block"
    } else if warned > 0 {
        "warn"
    } else {
        "pass"
    };
    SkillAuditReport {
        file_count: files.len(),
        verdict: overall.to_string(),
        findings: all_findings,
        files: summaries,
        note: format!(
            "Audited {} skill/rule file(s): {} blocked, {} warn, {} pass (native Rust static-only, zero execution).",
            files.len(),
            blocked,
            warned,
            files.len().saturating_sub(blocked + warned)
        ),
    }
}
