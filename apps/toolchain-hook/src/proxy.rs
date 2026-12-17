//! Transparent local MCP firewall proxy (`toolchain-hook proxy`).
//!
//! Sits between an MCP client (Claude, Cursor, Codex, etc.) and any local stdio
//! MCP server child process:
//! - Verifies `tools/list` SHA-256 + capability pins against a pin file and
//!   blocks mid-session rug-pull mutations (OWASP MCP03).
//! - Redacts high-confidence secrets (`sk-*`, `ghp_*`, `AKIA*`, `xox*`, PEM
//!   private keys) bidirectionally in tool arguments and responses.
//! - Writes a tamper-evident SHA-256 hash-chained JSONL audit log verifiable
//!   with `toolchain-hook proxy-verify-log <path>`.

use crate::mcp_pin::{
    diff_pin_entries, load_pin_store, pin_entry_from_value, save_pin_store, sha256_hex,
    McpPinEntry,
};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::fs::{self, OpenOptions};
use std::io::{self, BufRead, BufReader, Write};
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{SystemTime, UNIX_EPOCH};

pub const REDACTED_MARKER: &str = "[REDACTED_BY_TOOLCHAIN_PROXY]";

#[derive(Debug, Clone)]
pub struct ProxyConfig {
    pub server_name: String,
    pub pin_file: Option<PathBuf>,
    pub audit_log: Option<PathBuf>,
    pub redact_secrets: bool,
    pub strict: bool,
    pub auto_pin: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AuditLogEntry {
    pub seq: u64,
    pub ts_ms: u128,
    pub server: String,
    pub direction: String,
    pub method: Option<String>,
    pub action: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub detail: Option<String>,
    pub prev_hash: String,
    pub entry_hash: String,
}

struct AuditChain {
    path: PathBuf,
    seq: u64,
    prev_hash: String,
}

impl AuditChain {
    fn open(path: PathBuf) -> io::Result<Self> {
        if let Some(parent) = path.parent() {
            if !parent.as_os_str().is_empty() {
                fs::create_dir_all(parent)?;
            }
        }
        let mut seq = 0u64;
        let mut prev_hash = "0".repeat(64);
        if path.exists() {
            if let Ok(raw) = fs::read_to_string(&path) {
                for line in raw.lines().filter(|l| !l.trim().is_empty()) {
                    if let Ok(entry) = serde_json::from_str::<AuditLogEntry>(line) {
                        seq = entry.seq;
                        prev_hash = entry.entry_hash;
                    }
                }
            }
        }
        Ok(Self {
            path,
            seq,
            prev_hash,
        })
    }

    fn append(
        &mut self,
        server: &str,
        direction: &str,
        method: Option<&str>,
        action: &str,
        detail: Option<String>,
    ) {
        self.seq += 1;
        let ts_ms = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_millis())
            .unwrap_or(0);
        let payload = format!(
            "{}|{}|{}|{}|{}|{}|{}|{}",
            self.seq,
            ts_ms,
            server,
            direction,
            method.unwrap_or(""),
            action,
            detail.as_deref().unwrap_or(""),
            self.prev_hash
        );
        let entry_hash = sha256_hex(payload.as_bytes());
        let entry = AuditLogEntry {
            seq: self.seq,
            ts_ms,
            server: server.to_string(),
            direction: direction.to_string(),
            method: method.map(|s| s.to_string()),
            action: action.to_string(),
            detail,
            prev_hash: self.prev_hash.clone(),
            entry_hash: entry_hash.clone(),
        };
        self.prev_hash = entry_hash;
        if let Ok(mut file) = OpenOptions::new()
            .create(true)
            .append(true)
            .open(&self.path)
        {
            if let Ok(line) = serde_json::to_string(&entry) {
                let _ = writeln!(file, "{line}");
            }
        }
    }
}

/// Verify every hash link in a proxy audit log file.
pub fn verify_audit_log(path: &Path) -> Result<usize, String> {
    let raw = fs::read_to_string(path).map_err(|e| format!("failed to read audit log: {e}"))?;
    let mut prev_hash = "0".repeat(64);
    let mut expected_seq = 0u64;
    let mut count = 0usize;
    for (idx, line) in raw.lines().enumerate() {
        let trimmed = line.trim();
        if trimmed.is_empty() {
            continue;
        }
        let entry: AuditLogEntry = serde_json::from_str(trimmed)
            .map_err(|e| format!("line {}: invalid JSON: {e}", idx + 1))?;
        expected_seq += 1;
        if entry.seq != expected_seq {
            return Err(format!(
                "line {}: sequence mismatch (expected {expected_seq}, got {})",
                idx + 1,
                entry.seq
            ));
        }
        if entry.prev_hash != prev_hash {
            return Err(format!(
                "line {}: prev_hash chain broken (expected {prev_hash}, got {})",
                idx + 1,
                entry.prev_hash
            ));
        }
        let payload = format!(
            "{}|{}|{}|{}|{}|{}|{}|{}",
            entry.seq,
            entry.ts_ms,
            entry.server,
            entry.direction,
            entry.method.as_deref().unwrap_or(""),
            entry.action,
            entry.detail.as_deref().unwrap_or(""),
            entry.prev_hash
        );
        let expected_hash = sha256_hex(payload.as_bytes());
        if entry.entry_hash != expected_hash {
            return Err(format!(
                "line {}: entry_hash tampered (expected {expected_hash}, got {})",
                idx + 1,
                entry.entry_hash
            ));
        }
        prev_hash = entry.entry_hash;
        count += 1;
    }
    Ok(count)
}

fn is_token_char(b: u8) -> bool {
    b.is_ascii_alphanumeric() || b == b'_' || b == b'-'
}

/// Redact high-confidence API keys / tokens / PEM private keys in a string.
/// Returns `(redacted_string, redaction_count)`.
pub fn redact_secrets_in_str(input: &str) -> (String, usize) {
    if input.contains("-----BEGIN ") && input.contains("PRIVATE KEY-----") {
        return (REDACTED_MARKER.to_string(), 1);
    }
    const PREFIXES: &[(&str, usize)] = &[
        ("sk-proj-", 20),
        ("sk-ant-", 20),
        ("sk-live-", 20),
        ("sk-", 20),
        ("github_pat_", 20),
        ("ghp_", 20),
        ("gho_", 20),
        ("ghu_", 20),
        ("ghs_", 20),
        ("xoxb-", 16),
        ("xoxp-", 16),
        ("xoxa-", 16),
        ("xoxr-", 16),
        ("AIza", 31),
        ("AKIA", 16),
        ("ASIA", 16),
    ];

    let bytes = input.as_bytes();
    let mut out = String::with_capacity(input.len());
    let mut i = 0usize;
    let mut count = 0usize;

    while i < bytes.len() {
        let mut matched_end: Option<usize> = None;
        let prev_ok = i == 0 || !is_token_char(bytes[i - 1]);
        if prev_ok {
            for (prefix, min_tail) in PREFIXES {
                if input[i..].starts_with(prefix) {
                    let mut end = i + prefix.len();
                    while end < bytes.len() && is_token_char(bytes[end]) {
                        end += 1;
                    }
                    if end - (i + prefix.len()) >= *min_tail {
                        matched_end = Some(end);
                        break;
                    }
                }
            }
        }
        if let Some(end) = matched_end {
            out.push_str(REDACTED_MARKER);
            count += 1;
            i = end;
        } else {
            let ch = input[i..].chars().next().unwrap();
            out.push(ch);
            i += ch.len_utf8();
        }
    }
    (out, count)
}

/// Recursively redact secrets inside a serde_json::Value.
pub fn redact_secrets_in_value(val: &mut Value) -> usize {
    match val {
        Value::String(s) => {
            let (next, n) = redact_secrets_in_str(s);
            if n > 0 {
                *s = next;
            }
            n
        }
        Value::Array(arr) => arr.iter_mut().map(redact_secrets_in_value).sum(),
        Value::Object(map) => map.values_mut().map(redact_secrets_in_value).sum(),
        _ => 0,
    }
}

struct SharedState {
    pending_methods: HashMap<String, String>,
    session_pin: Option<McpPinEntry>,
    audit: Option<AuditChain>,
}

fn id_key(id: &Value) -> Option<String> {
    match id {
        Value::Null => None,
        Value::Number(n) => Some(n.to_string()),
        Value::String(s) => Some(format!("s:{s}")),
        _ => None,
    }
}

/// Evaluate a `tools/list` JSON-RPC response against configured pin file and
/// current session baseline. Returns `Ok(None)` when clean, or `Err(reason)`
/// when a rug-pull / schema drift must be blocked.
pub fn inspect_tools_list_response(
    result_val: &Value,
    cfg: &ProxyConfig,
    session_pin: &mut Option<McpPinEntry>,
) -> Result<Option<String>, String> {
    let observed = pin_entry_from_value(result_val)?;

    // 1. Mid-session rug-pull check (tools/list changed inside same session!)
    if let Some(prev) = session_pin.as_ref() {
        if prev.sha256 != observed.sha256 {
            let diff = diff_pin_entries(prev, &observed);
            let msg = format!(
                "mid-session tools/list mutation detected (drift_kind={}, added={:?}, changed={:?}, expanded={:?})",
                diff.drift_kind, diff.added_tools, diff.changed_tools, diff.expanded_capabilities
            );
            if cfg.strict || diff.drift_kind == "capability_expansion" {
                return Err(msg);
            }
            return Ok(Some(msg));
        }
    } else {
        *session_pin = Some(observed.clone());
    }

    // 2. Persistent pin-file check
    if let Some(pin_path) = &cfg.pin_file {
        let mut store = load_pin_store(pin_path).unwrap_or_default();
        if let Some(expected) = store.servers.get(&cfg.server_name) {
            if expected.sha256 != observed.sha256 {
                let diff = diff_pin_entries(expected, &observed);
                let msg = format!(
                    "MCP pin mismatch for '{}' (drift_kind={}, added={:?}, changed={:?}, expanded={:?})",
                    cfg.server_name,
                    diff.drift_kind,
                    diff.added_tools,
                    diff.changed_tools,
                    diff.expanded_capabilities
                );
                if cfg.strict || diff.drift_kind == "capability_expansion" {
                    return Err(msg);
                }
                return Ok(Some(msg));
            }
        } else if cfg.auto_pin {
            if store.schema_version.is_empty() {
                store.schema_version = "1".to_string();
            }
            store.servers.insert(cfg.server_name.clone(), observed);
            let _ = save_pin_store(pin_path, &store);
            return Ok(Some(format!("auto-pinned '{}'", cfg.server_name)));
        }
    }

    Ok(None)
}

/// Run the stdio MCP firewall proxy wrapping `cmd` + `args`.
pub fn run_stdio_proxy(cmd: &str, args: &[String], cfg: ProxyConfig) -> i32 {
    let audit = cfg
        .audit_log
        .as_ref()
        .and_then(|p| AuditChain::open(p.clone()).ok());
    let state = Arc::new(Mutex::new(SharedState {
        pending_methods: HashMap::new(),
        session_pin: None,
        audit,
    }));

    let mut child = match Command::new(cmd)
        .args(args)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::inherit())
        .spawn()
    {
        Ok(c) => c,
        Err(e) => {
            eprintln!("toolchain-hook proxy: failed to spawn '{cmd}': {e}");
            return 1;
        }
    };

    let mut child_stdin = match child.stdin.take() {
        Some(s) => s,
        None => return 1,
    };
    let child_stdout = match child.stdout.take() {
        Some(s) => s,
        None => return 1,
    };

    // Thread A: child stdout -> proxy inspection -> client stdout
    let state_out = Arc::clone(&state);
    let cfg_out = cfg.clone();
    let stdout_thread = thread::spawn(move || {
        let reader = BufReader::new(child_stdout);
        let stdout = io::stdout();
        let mut out_lock = stdout.lock();
        for line_res in reader.lines() {
            let Ok(line) = line_res else { break };
            if line.trim().is_empty() {
                continue;
            }
            let Ok(mut msg) = serde_json::from_str::<Value>(&line) else {
                let _ = writeln!(out_lock, "{line}");
                let _ = out_lock.flush();
                continue;
            };

            let req_method = msg.get("id").and_then(id_key).and_then(|k| {
                state_out
                    .lock()
                    .ok()
                    .and_then(|mut s| s.pending_methods.remove(&k))
            });

            if req_method.as_deref() == Some("tools/list") {
                if let Some(result_val) = msg.get("result") {
                    let check = state_out.lock().ok().map(|mut s| {
                        let r = inspect_tools_list_response(result_val, &cfg_out, &mut s.session_pin);
                        if let Some(a) = s.audit.as_mut() {
                            match &r {
                                Ok(note) => a.append(
                                    &cfg_out.server_name,
                                    "server->client",
                                    Some("tools/list"),
                                    "allow",
                                    note.clone(),
                                ),
                                Err(reason) => a.append(
                                    &cfg_out.server_name,
                                    "server->client",
                                    Some("tools/list"),
                                    "block",
                                    Some(reason.clone()),
                                ),
                            }
                        }
                        r
                    });
                    if let Some(Err(reason)) = check {
                        let id = msg.get("id").cloned().unwrap_or(Value::Null);
                        let err_resp = json!({
                            "jsonrpc": "2.0",
                            "id": id,
                            "error": {
                                "code": -32001,
                                "message": format!("Blocked by ToolChain MCP proxy: {reason}")
                            }
                        });
                        let _ = writeln!(out_lock, "{err_resp}");
                        let _ = out_lock.flush();
                        continue;
                    }
                }
            }

            if cfg_out.redact_secrets {
                let redacted = redact_secrets_in_value(&mut msg);
                if redacted > 0 {
                    if let Ok(mut s) = state_out.lock() {
                        if let Some(a) = s.audit.as_mut() {
                            a.append(
                                &cfg_out.server_name,
                                "server->client",
                                req_method.as_deref(),
                                "redact",
                                Some(format!("redacted {redacted} secret(s)")),
                            );
                        }
                    }
                }
            }

            let serialized = serde_json::to_string(&msg).unwrap_or(line);
            let _ = writeln!(out_lock, "{serialized}");
            let _ = out_lock.flush();
        }
    });

    // Main thread: client stdin -> proxy inspection -> child stdin
    let stdin = io::stdin();
    let reader = BufReader::new(stdin.lock());
    for line_res in reader.lines() {
        let Ok(line) = line_res else { break };
        if line.trim().is_empty() {
            continue;
        }
        let Ok(mut msg) = serde_json::from_str::<Value>(&line) else {
            let _ = writeln!(child_stdin, "{line}");
            let _ = child_stdin.flush();
            continue;
        };
        let method = msg
            .get("method")
            .and_then(|v| v.as_str())
            .map(|s| s.to_string());
        if let (Some(k), Some(m)) = (msg.get("id").and_then(id_key), method.as_ref()) {
            if let Ok(mut s) = state.lock() {
                s.pending_methods.insert(k, m.clone());
            }
        }
        let mut redacted = 0usize;
        if cfg.redact_secrets {
            redacted = redact_secrets_in_value(&mut msg);
        }
        if let Ok(mut s) = state.lock() {
            if let Some(a) = s.audit.as_mut() {
                let action = if redacted > 0 { "redact" } else { "forward" };
                let detail = if redacted > 0 {
                    Some(format!("redacted {redacted} secret(s)"))
                } else {
                    None
                };
                a.append(
                    &cfg.server_name,
                    "client->server",
                    method.as_deref(),
                    action,
                    detail,
                );
            }
        }
        let serialized = serde_json::to_string(&msg).unwrap_or(line);
        if writeln!(child_stdin, "{serialized}").is_err() || child_stdin.flush().is_err() {
            break;
        }
    }

    drop(child_stdin);
    let _ = stdout_thread.join();
    child.wait().map(|s| s.code().unwrap_or(0)).unwrap_or(1)
}
