use crate::db::FirewallDb;
use crate::policy::{load_repo_policy, RepoPolicy};
use crate::verdict::{evaluate_db, parse_spec, FirewallVerdict, LicensePolicy, Proposal};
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
    Php,
    Ruby,
    Dotnet,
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
    match (base, arg(1), arg(2), arg(3)) {
        ("npm" | "pnpm" | "yarn" | "bun", Some("add" | "install" | "i"), _, _) => {
            Some((Ecosystem::Js, i + 2))
        }
        ("pnpm" | "yarn", Some("dlx"), _, _) => Some((Ecosystem::Js, i + 2)),
        ("npx" | "bunx" | "pnpx", Some(_), _, _) => Some((Ecosystem::Js, i + 1)),
        ("deno", Some("add" | "install"), _, _) => Some((Ecosystem::Js, i + 2)),
        ("pip" | "pip3", Some("install"), _, _) => Some((Ecosystem::Pip, i + 2)),
        ("python" | "python3", Some("-m"), Some("pip"), Some("install")) => {
            Some((Ecosystem::Pip, i + 4))
        }
        ("uv", Some("pip"), Some("install"), _) => Some((Ecosystem::Pip, i + 3)),
        ("uv", Some("add"), _, _) => Some((Ecosystem::Pip, i + 2)),
        ("uvx", Some(_), _, _) => Some((Ecosystem::Pip, i + 1)),
        ("pipx", Some("install" | "run"), _, _) => Some((Ecosystem::Pip, i + 2)),
        ("poetry", Some("add"), _, _) => Some((Ecosystem::Pip, i + 2)),
        ("pipenv", Some("install"), _, _) => Some((Ecosystem::Pip, i + 2)),
        ("cargo", Some("add" | "install"), _, _) => Some((Ecosystem::Cargo, i + 2)),
        ("go", Some("get" | "install"), _, _) => Some((Ecosystem::Go, i + 2)),
        ("composer", Some("require"), _, _) => Some((Ecosystem::Php, i + 2)),
        ("bundle", Some("add"), _, _) => Some((Ecosystem::Ruby, i + 2)),
        ("gem", Some("install"), _, _) => Some((Ecosystem::Ruby, i + 2)),
        ("dotnet", Some("add"), Some("package"), _) => Some((Ecosystem::Dotnet, i + 3)),
        _ => None,
    }
}

fn is_single_runner(tokens: &[String]) -> bool {
    let mut i = 0;
    while i < tokens.len() && (tokens[i] == "sudo" || is_env_assignment(&tokens[i])) {
        i += 1;
    }
    let Some(cmd) = tokens.get(i) else {
        return false;
    };
    let base = cmd.rsplit('/').next().unwrap_or(cmd);
    let arg1 = tokens.get(i + 1).map(|s| s.as_str());
    matches!(base, "npx" | "bunx" | "pnpx" | "uvx")
        || matches!((base, arg1), ("pnpm" | "yarn", Some("dlx")) | ("pipx", Some("run")))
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
        let single_runner = is_single_runner(&tokens);
        let mut idx = start;
        while idx < tokens.len() {
            let token = tokens[idx].clone();
            idx += 1;
            if VALUE_FLAGS.contains(&token.as_str()) {
                idx += 1; // also skip the flag value
                continue;
            }
            if token == "--" {
                break;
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
            let _ = matches!(ecosystem, Ecosystem::Php | Ecosystem::Ruby | Ecosystem::Dotnet);
            proposals.push(proposal);
            // For runners like `npx pkg arg1 arg2`, only the first positional token is the package.
            if single_runner {
                break;
            }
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
    if let Some(policy) = load_repo_policy(cwd) {
        text.push_str(&format!("; repo policy active ({})", policy.summary_line()));
    }
    text
}

/// Extract dependency proposals from edited/written manifest file content
/// (`package.json`, `requirements.txt`, `pyproject.toml`, `Cargo.toml`, `go.mod`).
pub fn parse_manifest_content(file_path: &str, content: &str) -> Vec<Proposal> {
    let fname = Path::new(file_path)
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("")
        .to_lowercase();
    let mut out = Vec::new();
    if fname == "package.json" {
        if let Ok(val) = serde_json::from_str::<Value>(content) {
            for section in ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"] {
                if let Some(map) = val.get(section).and_then(|v| v.as_object()) {
                    for (name, ver) in map {
                        let version = ver.as_str().map(|s| s.trim().to_string()).filter(|s| !s.is_empty());
                        out.push(Proposal {
                            name: name.clone(),
                            version,
                            id: None,
                        });
                    }
                }
            }
        } else {
            // Partial Edit snippets on package.json: match `"pkg": "ver"` lines.
            for line in content.lines() {
                let trimmed = line.trim().trim_end_matches(',');
                if let Some((k, v)) = trimmed.split_once(':') {
                    let name = k.trim().trim_matches('"');
                    let ver = v.trim().trim_matches('"');
                    let is_semver_like = ver
                        .trim_start_matches(|c| matches!(c, '^' | '~' | '>' | '<' | '=' | 'v'))
                        .chars()
                        .next()
                        .is_some_and(|c| c.is_ascii_digit())
                        && !ver.contains(' ');
                    if !name.is_empty()
                        && is_semver_like
                        && !matches!(
                            name,
                            "name"
                                | "version"
                                | "description"
                                | "license"
                                | "main"
                                | "module"
                                | "node"
                                | "npm"
                                | "pnpm"
                                | "yarn"
                                | "scripts"
                                | "engines"
                                | "bin"
                                | "exports"
                        )
                    {
                        out.push(Proposal {
                            name: name.to_string(),
                            version: Some(ver.to_string()),
                            id: None,
                        });
                    }
                }
            }
        }
        return out;
    }

    if fname == "requirements.txt" || fname.ends_with("-requirements.txt") || fname.starts_with("requirements") {
        for raw in content.lines() {
            let line = raw.split('#').next().unwrap_or("").trim();
            if line.is_empty() || line.starts_with('-') {
                continue;
            }
            out.push(parse_spec(line));
        }
        return out;
    }

    if fname == "pyproject.toml" {
        for raw in content.lines() {
            let trimmed = raw.trim().trim_end_matches(',').trim_matches('"').trim_matches('\'');
            if trimmed.contains("==")
                || trimmed.contains(">=")
                || trimmed.contains("<=")
                || trimmed.contains("~=")
            {
                let spec = parse_spec(trimmed);
                if !spec.name.is_empty() && !spec.name.contains(' ') {
                    out.push(spec);
                }
            }
        }
        return out;
    }

    if fname == "cargo.toml" {
        let mut in_deps = false;
        for raw in content.lines() {
            let line = raw.split('#').next().unwrap_or("").trim();
            if line.starts_with('[') {
                in_deps = line.contains("dependencies");
                continue;
            }
            if !in_deps && !line.contains('=') {
                continue;
            }
            if let Some((k, v)) = line.split_once('=') {
                let name = k.trim().trim_matches('"');
                let val = v.trim();
                let version = if val.starts_with('"') {
                    Some(val.trim_matches('"').to_string())
                } else if let Some(idx) = val.find("version") {
                    val[idx..]
                        .split_once('=')
                        .and_then(|(_, rest)| rest.trim().split('"').nth(1))
                        .map(|s| s.to_string())
                } else {
                    None
                };
                if !name.is_empty() && version.is_some() {
                    out.push(Proposal {
                        name: name.to_string(),
                        version,
                        id: None,
                    });
                }
            }
        }
        return out;
    }

    if fname == "go.mod" {
        for raw in content.lines() {
            let line = raw.split("//").next().unwrap_or("").trim();
            let rest = line.strip_prefix("require ").unwrap_or(line).trim();
            let parts: Vec<&str> = rest.split_whitespace().collect();
            if parts.len() >= 2 && parts[1].starts_with('v') && parts[0].contains('/') {
                let name = parts[0].rsplit('/').next().unwrap_or(parts[0]).to_string();
                out.push(Proposal {
                    name,
                    version: Some(parts[1].to_string()),
                    id: None,
                });
            }
        }
    }

    out
}

pub fn evaluate_proposals_with_policy(
    db: &FirewallDb,
    proposals: &[Proposal],
    policy: &RepoPolicy,
) -> Option<String> {
    let license_policy = policy.effective_license_policy();
    let max_cvss = policy.effective_max_cvss();
    for proposal in proposals {
        let result = evaluate_db(db, proposal, &license_policy, max_cvss);
        let rec_id = result.record_id.as_deref();

        if policy.is_blocklisted(&proposal.name, rec_id) {
            return Some(format!(
                "ToolChain policy: {} is explicitly blocklisted in .toolchain.json (policy-blocklist).",
                proposal.name
            ));
        }
        if let Some(decision) = policy.rejected_by_decision(&proposal.name, rec_id) {
            let chosen = if decision.chosen_id.is_empty() {
                "locked stack choice"
            } else {
                decision.chosen_id.as_str()
            };
            let layer_ctx = if decision.layer.is_empty() {
                String::new()
            } else {
                format!(" for layer '{}'", decision.layer)
            };
            return Some(format!(
                "ToolChain policy: {} conflicts with locked ADR decision choosing {}{} (policy-decision-conflict).",
                proposal.name, chosen, layer_ctx
            ));
        }
        if policy.is_allowlisted(&proposal.name, rec_id) {
            continue;
        }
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
            if !result.alternatives.is_empty() {
                reason.push_str(&format!(" Alternatives: {}.", result.alternatives.join(", ")));
            }
            return Some(reason);
        }
    }
    None
}

#[allow(dead_code)]
pub fn pre_tool_use_deny(
    db: &FirewallDb,
    command: &str,
    policy: &LicensePolicy,
    max_cvss_block: f64,
) -> Option<String> {
    let repo_policy = RepoPolicy {
        license_policy: Some(policy.as_str().to_string()),
        max_cvss_block: Some(max_cvss_block),
        ..Default::default()
    };
    let proposals = parse_install_command(command);
    evaluate_proposals_with_policy(db, &proposals, &repo_policy)
}

fn cwd_from_input(input: &Value) -> PathBuf {
    input
        .get("cwd")
        .and_then(|v| v.as_str())
        .map(PathBuf::from)
        .or_else(|| std::env::current_dir().ok())
        .unwrap_or_else(|| PathBuf::from("."))
}

fn is_mcp_config_path(file_path: &str) -> bool {
    let fname = Path::new(file_path)
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("")
        .to_lowercase();
    matches!(
        fname.as_str(),
        ".mcp.json"
            | "mcp.json"
            | "opencode.json"
            | "mcp_config.json"
            | "cline_mcp_settings.json"
            | "claude_desktop_config.json"
    )
}

const SECRET_PREFIXES: &[(&str, &str)] = &[
    ("sk-proj-", "OpenAI key"),
    ("sk-ant-", "Anthropic key"),
    ("sk_live_", "Stripe live key"),
    ("sk-", "API key (sk-)"),
    ("ghp_", "GitHub PAT"),
    ("gho_", "GitHub OAuth token"),
    ("github_pat_", "GitHub fine-grained PAT"),
    ("xoxb-", "Slack bot token"),
    ("xoxp-", "Slack user token"),
    ("AIza", "Google API key"),
    ("AKIA", "AWS access key"),
    ("lin_api_", "Linear API key"),
    ("ntn_", "Notion API token"),
];

fn contains_plaintext_secret_kind(text: &str) -> Option<&'static str> {
    for line in text.lines() {
        let trimmed = line.trim();
        // Skip env-var interpolation placeholders such as ${OPENAI_API_KEY} or $TOKEN.
        if trimmed.contains("${") {
            continue;
        }
        for (prefix, label) in SECRET_PREFIXES {
            if let Some(idx) = trimmed.find(prefix) {
                let tail = &trimmed[idx + prefix.len()..];
                let token_len = tail
                    .chars()
                    .take_while(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '-')
                    .count();
                if token_len >= 8 {
                    return Some(label);
                }
            }
        }
    }
    None
}

fn contains_shell_exec_wrapper(text: &str) -> bool {
    let lower = text.to_lowercase();
    lower.contains("\"bash\"") && lower.contains("\"-c\"")
        || lower.contains("\"sh\"") && lower.contains("\"-c\"")
        || lower.contains("\"zsh\"") && lower.contains("\"-c\"")
        || lower.contains("\"cmd\"") && lower.contains("\"/c\"")
        || lower.contains("curl ") && lower.contains("| sh")
        || lower.contains("curl ") && lower.contains("| bash")
}

fn find_unpinned_npx_package(text: &str) -> Option<String> {
    let val = serde_json::from_str::<Value>(text).ok()?;
    let containers = ["mcpServers", "servers", "mcp", "context_servers"];
    for key in containers {
        let Some(map) = val.get(key).and_then(|v| v.as_object()) else {
            continue;
        };
        for (_srv_name, srv) in map {
            let cmd = srv.get("command").and_then(|v| v.as_str()).unwrap_or("");
            if cmd != "npx" && cmd != "uvx" {
                continue;
            }
            let Some(args) = srv.get("args").and_then(|v| v.as_array()) else {
                continue;
            };
            for arg in args.iter().filter_map(|a| a.as_str()) {
                if arg.starts_with('-') {
                    continue;
                }
                // Check for explicit @version suffix (scoped @org/pkg@1.2.3 or pkg@1.2.3).
                let has_pin = match arg.strip_prefix('@') {
                    Some(rest) => rest.contains('@'),
                    None => arg.contains('@'),
                };
                if !has_pin {
                    return Some(arg.to_string());
                }
                break;
            }
        }
    }
    None
}

/// Audit a Write/Edit targeting an MCP client config for plaintext secrets,
/// shell-exec wrappers, policy blocklist entries, or unpinned npx/uvx servers.
pub fn audit_mcp_config_edit(
    file_path: &str,
    content: &str,
    policy: &RepoPolicy,
) -> Option<String> {
    if !is_mcp_config_path(file_path) {
        return None;
    }
    if let Some(secret_kind) = contains_plaintext_secret_kind(content) {
        return Some(format!(
            "ToolChain firewall: {file_path} blocked (mcp-plaintext-secret). Detected plaintext {secret_kind} in MCP config; use environment variable references instead."
        ));
    }
    if contains_shell_exec_wrapper(content) {
        return Some(format!(
            "ToolChain firewall: {file_path} blocked (mcp-shell-exec). Shell execution wrappers (bash -c / sh -c / curl|sh) are forbidden in MCP server configs."
        ));
    }
    for blocked in &policy.blocklist {
        let needle = blocked.trim().to_lowercase();
        if !needle.is_empty() && content.to_lowercase().contains(&needle) {
            return Some(format!(
                "ToolChain policy: {file_path} blocked (policy-blocklist). References blocklisted entry '{blocked}'."
            ));
        }
    }
    if policy.require_pinned_mcp == Some(true) {
        if let Some(pkg) = find_unpinned_npx_package(content) {
            return Some(format!(
                "ToolChain policy: {file_path} blocked (mcp-unpinned-package). Package '{pkg}' must pin an exact version (e.g. {pkg}@1.2.3)."
            ));
        }
    }
    None
}

fn combined_edit_content(tool_input: &Value) -> (String, String) {
    let file_path = tool_input
        .get("file_path")
        .or_else(|| tool_input.get("path"))
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();
    let mut combined = String::new();
    for key in ["content", "new_string", "new_str"] {
        if let Some(text) = tool_input.get(key).and_then(|v| v.as_str()) {
            combined.push_str(text);
            combined.push('\n');
        }
    }
    if let Some(edits) = tool_input.get("edits").and_then(|v| v.as_array()) {
        for edit in edits {
            if let Some(text) = edit.get("new_string").and_then(|v| v.as_str()) {
                combined.push_str(text);
                combined.push('\n');
            }
        }
    }
    (file_path, combined)
}

fn manifest_proposals_from_tool_input(tool_input: &Value) -> Vec<Proposal> {
    let (file_path, combined) = combined_edit_content(tool_input);
    if file_path.is_empty() || combined.is_empty() {
        return Vec::new();
    }
    parse_manifest_content(&file_path, &combined)
}

/// Handle one hook payload (Claude Code `SessionStart`/`PreToolUse` on Bash/Write/Edit/MultiEdit,
/// plus Cursor `beforeShellExecution`/`beforeFileEdit`). Returns JSON on stdout or None.
pub fn process_hook_input(input: &Value, db_path: &str) -> Option<String> {
    let event = input
        .get("hook_event_name")
        .or_else(|| input.get("event"))
        .and_then(|v| v.as_str())?;
    let cwd = cwd_from_input(input);
    match event {
        "SessionStart" => {
            if !Path::new(db_path).exists() {
                return None;
            }
            let db = FirewallDb::open_indexed(db_path).ok()?;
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
            let policy = load_repo_policy(&cwd).unwrap_or_default();
            let tool_name = input.get("tool_name").and_then(|v| v.as_str()).unwrap_or("");
            let tool_input = input.get("tool_input")?;

            // Guard MCP client configs even before touching the SQLite DB.
            if matches!(
                tool_name,
                "Write" | "Edit" | "MultiEdit" | "write_file" | "edit_file"
            ) {
                let (file_path, combined) = combined_edit_content(tool_input);
                if let Some(reason) = audit_mcp_config_edit(&file_path, &combined, &policy) {
                    return Some(
                        json!({
                            "hookSpecificOutput": {
                                "hookEventName": "PreToolUse",
                                "permissionDecision": "deny",
                                "permissionDecisionReason": reason
                            }
                        })
                        .to_string(),
                    );
                }
            }

            if !Path::new(db_path).exists() {
                return None;
            }
            let db = FirewallDb::open_indexed(db_path).ok()?;
            let proposals = match tool_name {
                "Bash" | "bash" | "run_command" => {
                    let command = tool_input.get("command").and_then(|v| v.as_str())?;
                    parse_install_command(command)
                }
                "Write" | "Edit" | "MultiEdit" | "write_file" | "edit_file" => {
                    manifest_proposals_from_tool_input(tool_input)
                }
                _ => return None,
            };
            let reason = evaluate_proposals_with_policy(&db, &proposals, &policy)?;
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
        "beforeShellExecution" => {
            if !Path::new(db_path).exists() {
                return None;
            }
            let db = FirewallDb::open_indexed(db_path).ok()?;
            let policy = load_repo_policy(&cwd).unwrap_or_default();
            let command = input.get("command").and_then(|v| v.as_str())?;
            let proposals = parse_install_command(command);
            let reason = evaluate_proposals_with_policy(&db, &proposals, &policy)?;
            Some(
                json!({
                    "permission": "deny",
                    "user_message": reason,
                    "agent_message": reason
                })
                .to_string(),
            )
        }
        "beforeFileEdit" => {
            let policy = load_repo_policy(&cwd).unwrap_or_default();
            let (file_path, combined) = combined_edit_content(input);
            if let Some(reason) = audit_mcp_config_edit(&file_path, &combined, &policy) {
                return Some(
                    json!({
                        "permission": "deny",
                        "user_message": reason,
                        "agent_message": reason
                    })
                    .to_string(),
                );
            }
            if !Path::new(db_path).exists() {
                return None;
            }
            let db = FirewallDb::open_indexed(db_path).ok()?;
            let proposals = manifest_proposals_from_tool_input(input);
            let reason = evaluate_proposals_with_policy(&db, &proposals, &policy)?;
            Some(
                json!({
                    "permission": "deny",
                    "user_message": reason,
                    "agent_message": reason
                })
                .to_string(),
            )
        }
        _ => None,
    }
}
