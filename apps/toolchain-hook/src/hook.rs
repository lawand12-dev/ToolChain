use crate::db::FirewallDb;
use crate::verdict::{evaluate, parse_spec, FirewallVerdict, LicensePolicy, Proposal};
use serde_json::{json, Value};
use std::fs;
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};

const VALUE_FLAGS: &[&str] = &[
    "-r",
    "--requirement",
    "-c",
    "--constraint",
    "-e",
    "--environment",
    "--index-url",
    "--extra-index-url",
    "-t",
    "--target",
    "--prefix",
    "--registry",
    "--cache",
    "--store-dir",
    "--features",
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum Ecosystem {
    Js,
    Pip,
    Cargo,
    Go,
}

fn clean_token(token: &str) -> &str {
    token
        .trim_matches(|c| c == '"' || c == '\'' || c == '`')
        .trim_end_matches(',')
        .trim_matches(|c| c == '"' || c == '\'' || c == '`')
}

fn is_env_assignment(token: &str) -> bool {
    match token.split_once('=') {
        Some((lhs, _)) => {
            !lhs.is_empty()
                && lhs.chars().next().is_some_and(|c| c.is_ascii_alphabetic() || c == '_')
                && lhs.chars().all(|c| c.is_ascii_alphanumeric() || c == '_')
        }
        None => false,
    }
}

fn ecosystem_start(tokens: &[String]) -> Option<(Ecosystem, usize)> {
    let mut i = 0;
    while i < tokens.len() && (tokens[i] == "sudo" || is_env_assignment(&tokens[i])) {
        i += 1;
    }
    let cmd = tokens.get(i)?;
    let base = cmd.rsplit('/').next().unwrap_or(cmd);
    let arg = |offset: usize| tokens.get(i + offset).map(|s| s.as_str());
    match (base, arg(1), arg(2)) {
        ("npm" | "pnpm" | "yarn" | "bun", Some("add" | "install" | "i"), _) => {
            Some((Ecosystem::Js, i + 2))
        }
        ("pip" | "pip3", Some("install"), _) => Some((Ecosystem::Pip, i + 2)),
        ("uv", Some("pip"), Some("install")) => Some((Ecosystem::Pip, i + 3)),
        ("cargo", Some("add"), _) => Some((Ecosystem::Cargo, i + 2)),
        ("go", Some("get"), _) => Some((Ecosystem::Go, i + 2)),
        _ => None,
    }
}

/// Extract install proposals from a shell command string (simple whitespace
/// tokenization per `&&`/`;`/`|` segment; no quoting awareness).
pub fn parse_install_command(command: &str) -> Vec<Proposal> {
    let normalized = command
        .replace("&&", "\n")
        .replace("||", "\n")
        .replace(';', "\n")
        .replace('|', "\n");
    let mut proposals = Vec::new();
    for segment in normalized.lines() {
        let tokens: Vec<String> = segment
            .split_whitespace()
            .map(|t| clean_token(t).to_string())
            .filter(|t| !t.is_empty())
            .collect();
        let Some((ecosystem, start)) = ecosystem_start(&tokens) else {
            continue;
        };
        let mut idx = start;
        while idx < tokens.len() {
            let token = tokens[idx].clone();
            idx += 1;
            if VALUE_FLAGS.contains(&token.as_str()) {
                idx += 1; // also skip the flag value
                continue;
            }
            if token.starts_with('-') {
                continue;
            }
            if token == "."
                || token == ".."
                || token.starts_with("./")
                || token.starts_with("../")
                || token.starts_with('/')
                || token.contains("://")
                || token.starts_with("git+")
                || token.starts_with("file:")
            {
                continue;
            }
            let mut proposal = parse_spec(&token);
            if ecosystem == Ecosystem::Go {
                let last = proposal
                    .name
                    .trim_end_matches('/')
                    .rsplit('/')
                    .next()
                    .unwrap_or("")
                    .to_string();
                if last.is_empty() {
                    continue;
                }
                proposal.name = last;
            }
            proposals.push(proposal);
        }
    }
    proposals
}

pub fn days_from_civil(y: i64, m: i64, d: i64) -> i64 {
    let y_adj = if m <= 2 { y - 1 } else { y };
    let era = if y_adj >= 0 { y_adj } else { y_adj - 399 } / 400;
    let yoe = y_adj - era * 400;
    let mp = (m + 9) % 12;
    let doy = (153 * mp + 2) / 5 + d - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    era * 146_097 + doe - 719_468
}

pub fn parse_iso_days(value: &str) -> Option<i64> {
    let date = value.get(..10)?;
    let mut parts = date.split('-');
    let y: i64 = parts.next()?.parse().ok()?;
    let m: i64 = parts.next()?.parse().ok()?;
    let d: i64 = parts.next()?.parse().ok()?;
    if parts.next().is_some() {
        return None;
    }
    Some(days_from_civil(y, m, d))
}

pub fn today_days() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| (d.as_secs() / 86_400) as i64)
        .unwrap_or(i64::MIN)
}

fn lock_pin_lines(cwd: &Path) -> Option<Vec<String>> {
    let content = fs::read_to_string(cwd.join("toolchain.lock.json")).ok()?;
    let value: Value = serde_json::from_str(&content).ok()?;
    let pins = value.get("pins")?.as_array()?;
    Some(
        pins.iter()
            .map(|pin| {
                let id = pin.get("id").and_then(|v| v.as_str()).unwrap_or("?");
                let version = pin
                    .get("pinned_version")
                    .and_then(|v| v.as_str())
                    .filter(|s| !s.is_empty())
                    .or_else(|| {
                        pin.get("latest_stable")
                            .and_then(|v| v.as_str())
                            .filter(|s| !s.is_empty())
                    });
                match version {
                    Some(v) => format!("{id}@{v}"),
                    None => id.to_string(),
                }
            })
            .collect(),
    )
}

pub fn session_start_context(cwd: &Path, db: &FirewallDb, now_days: i64) -> String {
    let fingerprint = db.meta_get("catalog_fingerprint").unwrap_or("unknown");
    let generated = db.meta_get("generated_at").unwrap_or("unknown");
    let mut text = format!("ToolChain catalog fingerprint {fingerprint} generated {generated}");
    if let Some(gen_days) = db.meta_get("generated_at").and_then(parse_iso_days) {
        let age = now_days - gen_days;
        if age > 30 {
            text.push_str(&format!(
                "; WARNING: catalog is stale ({age}d old, >30d) - refresh with `npm run build:firewall-db`"
            ));
        }
    }
    match lock_pin_lines(cwd) {
        Some(pins) => {
            text.push_str(&format!(
                "; {} pinned dependencies in toolchain.lock.json",
                pins.len()
            ));
            if !pins.is_empty() {
                let shown = &pins[..pins.len().min(20)];
                text.push_str(&format!(": {}", shown.join(", ")));
                if pins.len() > 20 {
                    text.push_str(&format!(", +{} more", pins.len() - 20));
                }
            }
        }
        None => {
            text.push_str(&format!(
                "; no toolchain.lock.json found in {} (pins unknown)",
                cwd.display()
            ));
        }
    }
    text
}

pub fn pre_tool_use_deny(
    db: &FirewallDb,
    command: &str,
    policy: &LicensePolicy,
    max_cvss_block: f64,
) -> Option<String> {
    for proposal in parse_install_command(command) {
        let result = evaluate(&db.records, &proposal, policy, max_cvss_block);
        if result.verdict == FirewallVerdict::Block {
            let mut reason = format!(
                "ToolChain firewall: {} blocked ({}). {}",
                proposal.name,
                result.reason_codes.join(", "),
                result.note
            );
            if let Some(pin) = &result.pinned_version {
                reason.push_str(&format!(" Pin: {pin}."));
            }
            return Some(reason);
        }
    }
    None
}

/// Handle one hook payload. Returns JSON to print on stdout, or None to stay
/// silent (unknown never blocks; missing DB never blocks).
pub fn process_hook_input(input: &Value, db_path: &str) -> Option<String> {
    let event = input.get("hook_event_name")?.as_str()?;
    match event {
        "SessionStart" => {
            if !Path::new(db_path).exists() {
                return None;
            }
            let db = FirewallDb::open(db_path).ok()?;
            let cwd = input
                .get("cwd")
                .and_then(|v| v.as_str())
                .map(PathBuf::from)
                .or_else(|| std::env::current_dir().ok())
                .unwrap_or_else(|| PathBuf::from("."));
            let context = session_start_context(&cwd, &db, today_days());
            Some(
                json!({
                    "hookSpecificOutput": {
                        "hookEventName": "SessionStart",
                        "additionalContext": context
                    }
                })
                .to_string(),
            )
        }
        "PreToolUse" => {
            if input.get("tool_name").and_then(|v| v.as_str()) != Some("Bash") {
                return None;
            }
            if !Path::new(db_path).exists() {
                return None;
            }
            let db = FirewallDb::open(db_path).ok()?;
            let command = input.get("tool_input")?.get("command")?.as_str()?;
            let reason = pre_tool_use_deny(&db, command, &LicensePolicy::NoCopyleft, 9.0)?;
            Some(
                json!({
                    "hookSpecificOutput": {
                        "hookEventName": "PreToolUse",
                        "permissionDecision": "deny",
                        "permissionDecisionReason": reason
                    }
                })
                .to_string(),
            )
        }
        _ => None,
    }
}
