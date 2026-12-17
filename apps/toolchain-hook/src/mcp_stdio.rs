//! Native pure-Rust stdio MCP server (`toolchain-hook mcp-stdio`).
//!
//! Zero Node.js runtime, <4 ms cold start, ~4 MB RSS. Serves fast offline
//! firewall & pinning tools directly from `firewall.sqlite` + runtime deltas.

use crate::audit_cmd::{parse_manifest_proposals, run_pin, run_search};
use crate::db::FirewallDb;
use crate::delta::RuntimeOverlays;
use crate::verdict::{self, LicensePolicy, Proposal};
use crate::vet_skill_cmd::vet_skill_paths;
use serde_json::{json, Value};
use std::io::{self, BufRead, Write};
use std::path::PathBuf;

fn tool_definitions() -> Value {
    json!([
        {
            "name": "pin_for",
            "description": "Return exact verified latest stable version and license for a tool/package from firewall.sqlite (<3ms).",
            "inputSchema": {
                "type": "object",
                "properties": { "name": { "type": "string" } },
                "required": ["name"]
            }
        },
        {
            "name": "check_dependencies",
            "description": "Evaluate proposed packages (name + optional version) for EOL majors, high-CVSS CVEs, deprecated records, license policy, and zero-day deltas.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "proposals": {
                        "type": "array",
                        "items": {
                            "type": "object",
                            "properties": {
                                "name": { "type": "string" },
                                "version": { "type": "string" },
                                "ecosystem": { "type": "string" }
                            },
                            "required": ["name"]
                        }
                    },
                    "license_policy": { "type": "string", "enum": ["no-copyleft", "permissive-only", "any"] },
                    "max_cvss": { "type": "number" }
                },
                "required": ["proposals"]
            }
        },
        {
            "name": "search_resources",
            "description": "Fast offline prefix/substring lookup across firewall.sqlite records.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "query": { "type": "string" },
                    "kind": { "type": "string" },
                    "limit": { "type": "integer", "minimum": 1, "maximum": 50 }
                },
                "required": ["query"]
            }
        },
        {
            "name": "vet_skill",
            "description": "Static zero-execution security audit of SKILL.md / AGENTS.md / .cursor/rules files.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "paths": { "type": "array", "items": { "type": "string" } }
                },
                "required": ["paths"]
            }
        },
        {
            "name": "audit_project_manifest",
            "description": "Audit manifest or lockfile content (package.json, Cargo.toml, requirements.txt, go.mod, uv.lock, pnpm-lock.yaml) against firewall.sqlite + deltas.",
            "inputSchema": {
                "type": "object",
                "properties": {
                    "filename": { "type": "string" },
                    "content": { "type": "string" },
                    "license_policy": { "type": "string", "enum": ["no-copyleft", "permissive-only", "any"] },
                    "max_cvss": { "type": "number" }
                },
                "required": ["filename", "content"]
            }
        }
    ])
}

fn parse_policy(raw: Option<&str>) -> LicensePolicy {
    match raw.unwrap_or("no-copyleft") {
        "permissive-only" => LicensePolicy::PermissiveOnly,
        "any" => LicensePolicy::Any,
        _ => LicensePolicy::NoCopyleft,
    }
}

fn handle_tool_call(
    db: &FirewallDb,
    overlays: &RuntimeOverlays,
    name: &str,
    args: &Value,
) -> Result<Value, String> {
    match name {
        "pin_for" => {
            let q = args
                .get("name")
                .and_then(|v| v.as_str())
                .ok_or_else(|| "missing required parameter: name".to_string())?;
            Ok(serde_json::to_value(run_pin(db, q)).unwrap_or(Value::Null))
        }
        "search_resources" => {
            let q = args
                .get("query")
                .and_then(|v| v.as_str())
                .ok_or_else(|| "missing required parameter: query".to_string())?;
            let kind = args.get("kind").and_then(|v| v.as_str());
            let limit = args.get("limit").and_then(|v| v.as_u64()).unwrap_or(10) as usize;
            let items = run_search(db, q, kind, limit);
            Ok(json!({ "total": items.len(), "items": items }))
        }
        "check_dependencies" => {
            let arr = args
                .get("proposals")
                .and_then(|v| v.as_array())
                .ok_or_else(|| "missing required parameter: proposals".to_string())?;
            let proposals: Vec<Proposal> = arr
                .iter()
                .filter_map(|v| {
                    let n = v.get("name")?.as_str()?.to_string();
                    Some(Proposal {
                        name: n,
                        version: v.get("version").and_then(|x| x.as_str()).map(|s| s.to_string()),
                        id: v.get("id").and_then(|x| x.as_str()).map(|s| s.to_string()),
                    })
                })
                .collect();
            let policy = parse_policy(args.get("license_policy").and_then(|v| v.as_str()));
            let max_cvss = args.get("max_cvss").and_then(|v| v.as_f64()).unwrap_or(9.0);
            let mut results: Vec<verdict::CheckResult> = proposals
                .iter()
                .map(|p| verdict::evaluate_db(db, p, &policy, max_cvss))
                .collect();
            overlays.apply(&mut results, max_cvss);
            Ok(json!({ "results": results }))
        }
        "vet_skill" => {
            let paths: Vec<PathBuf> = args
                .get("paths")
                .and_then(|v| v.as_array())
                .ok_or_else(|| "missing required parameter: paths".to_string())?
                .iter()
                .filter_map(|v| v.as_str().map(PathBuf::from))
                .collect();
            let report = vet_skill_paths(&paths);
            Ok(serde_json::to_value(report).unwrap_or(Value::Null))
        }
        "audit_project_manifest" => {
            let filename = args
                .get("filename")
                .and_then(|v| v.as_str())
                .ok_or_else(|| "missing required parameter: filename".to_string())?;
            let content = args
                .get("content")
                .and_then(|v| v.as_str())
                .ok_or_else(|| "missing required parameter: content".to_string())?;
            let policy = parse_policy(args.get("license_policy").and_then(|v| v.as_str()));
            let max_cvss = args.get("max_cvss").and_then(|v| v.as_f64()).unwrap_or(9.0);
            let proposals = parse_manifest_proposals(filename, content);
            let mut results: Vec<verdict::CheckResult> = proposals
                .iter()
                .map(|p| verdict::evaluate_db(db, p, &policy, max_cvss))
                .collect();
            overlays.apply(&mut results, max_cvss);
            Ok(json!({ "filename": filename, "total": results.len(), "results": results }))
        }
        other => Err(format!("unknown tool: {other}")),
    }
}

pub fn run_mcp_stdio(db: &FirewallDb, overlays: &RuntimeOverlays) -> i32 {
    let stdin = io::stdin();
    let stdout = io::stdout();
    let mut out = stdout.lock();

    for line_res in stdin.lock().lines() {
        let Ok(line) = line_res else { break };
        if line.trim().is_empty() {
            continue;
        }
        let Ok(req) = serde_json::from_str::<Value>(&line) else {
            continue;
        };
        let id = req.get("id").cloned();
        let method = req.get("method").and_then(|v| v.as_str()).unwrap_or("");

        // JSON-RPC notifications have no id; do not reply.
        let Some(req_id) = id else {
            continue;
        };

        let resp = match method {
            "initialize" => json!({
                "jsonrpc": "2.0",
                "id": req_id,
                "result": {
                    "protocolVersion": "2025-11-25",
                    "capabilities": { "tools": { "listChanged": false } },
                    "serverInfo": {
                        "name": "toolchain-firewall-rust",
                        "version": env!("CARGO_PKG_VERSION")
                    }
                }
            }),
            "ping" => json!({ "jsonrpc": "2.0", "id": req_id, "result": {} }),
            "tools/list" => json!({
                "jsonrpc": "2.0",
                "id": req_id,
                "result": { "tools": tool_definitions() }
            }),
            "tools/call" => {
                let params = req.get("params").cloned().unwrap_or(Value::Null);
                let tool_name = params.get("name").and_then(|v| v.as_str()).unwrap_or("");
                let tool_args = params.get("arguments").cloned().unwrap_or_else(|| json!({}));
                match handle_tool_call(db, overlays, tool_name, &tool_args) {
                    Ok(payload) => json!({
                        "jsonrpc": "2.0",
                        "id": req_id,
                        "result": {
                            "content": [{ "type": "text", "text": serde_json::to_string(&payload).unwrap_or_default() }],
                            "structuredContent": payload
                        }
                    }),
                    Err(msg) => json!({
                        "jsonrpc": "2.0",
                        "id": req_id,
                        "result": {
                            "isError": true,
                            "content": [{ "type": "text", "text": msg }]
                        }
                    }),
                }
            }
            _ => json!({
                "jsonrpc": "2.0",
                "id": req_id,
                "error": { "code": -32601, "message": format!("Method not found: {method}") }
            }),
        };

        if writeln!(out, "{resp}").is_err() || out.flush().is_err() {
            break;
        }
    }
    0
}
