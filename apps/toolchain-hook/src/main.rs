mod audit_cmd;
mod db;
mod delta;
mod hook;
mod mcp_pin;
mod mcp_stdio;
mod policy;
mod proxy;
mod shim;
mod verdict;
mod vet_skill_cmd;

use clap::{Parser, Subcommand};
use std::env;
use std::fs;
use std::io::Read;
use std::path::{Path, PathBuf};
use std::process;

use db::FirewallDb;
use verdict::LicensePolicy;

#[derive(Parser)]
#[command(name = "toolchain-hook", about = "ToolChain dependency firewall hook & OS shim")]
struct Cli {
    #[arg(
        long,
        global = true,
        env = "TOOLCHAIN_FIREWALL_DB",
        default_value = "./generated/firewall.sqlite"
    )]
    db: String,
    #[arg(long, global = true, default_value_t = false)]
    json: bool,
    #[arg(long, global = true, env = "TOOLCHAIN_DELTAS")]
    deltas: Option<PathBuf>,
    #[arg(long, global = true, env = "TOOLCHAIN_OVERLAY")]
    overlay: Option<PathBuf>,
    #[command(subcommand)]
    command: Option<Command>,
}

#[derive(Subcommand)]
enum Command {
    /// Evaluate dependency specs (name[@version]) against the firewall DB.
    Check {
        specs: Vec<String>,
        #[arg(long = "license-policy", value_enum, default_value = "no-copyleft")]
        license_policy: LicensePolicy,
        #[arg(long = "max-cvss", default_value_t = 9.0)]
        max_cvss: f64,
    },
    /// Return exact verified latest stable version and license (<3 ms, zero Node).
    Pin {
        name: String,
    },
    /// Search firewall.sqlite records offline (<3 ms, zero Node).
    Search {
        query: String,
        #[arg(long)]
        kind: Option<String>,
        #[arg(long, default_value_t = 10)]
        limit: usize,
    },
    /// Audit a manifest or lockfile natively in Rust (supports --format sarif).
    Audit {
        path: PathBuf,
        #[arg(long = "license-policy", value_enum, default_value = "no-copyleft")]
        license_policy: LicensePolicy,
        #[arg(long = "max-cvss", default_value_t = 9.0)]
        max_cvss: f64,
        #[arg(long, default_value = "json")]
        format: String,
    },
    /// Static zero-execution security audit of SKILL.md / AGENTS.md / .cursor/rules (<2 ms).
    VetSkill {
        paths: Vec<PathBuf>,
    },
    /// Transparent local MCP firewall proxy (tool-pinning, mid-session rug-pull block, secret redaction, hash-chained audit log).
    Proxy {
        #[arg(long, default_value = "default")]
        server: String,
        #[arg(long = "pin-file")]
        pin_file: Option<PathBuf>,
        #[arg(long = "audit-log")]
        audit_log: Option<PathBuf>,
        #[arg(long = "redact-secrets", default_value_t = true)]
        redact_secrets: bool,
        #[arg(long, default_value_t = true)]
        strict: bool,
        #[arg(long = "auto-pin", default_value_t = false)]
        auto_pin: bool,
        #[arg(required = true, trailing_var_arg = true, allow_hyphen_values = true)]
        cmd: Vec<String>,
    },
    /// Verify integrity of a hash-chained proxy audit log.
    ProxyVerifyLog {
        path: PathBuf,
    },
    /// Run native pure-Rust MCP stdio server (<4 ms cold start, zero Node).
    McpStdio,
    /// Manage opt-in OS PATH package-manager shims (npm, pip, uv, cargo, go, ...).
    Shim {
        #[command(subcommand)]
        action: ShimAction,
    },
    /// Record or verify SHA-256 fingerprints of MCP server tools/list schemas (OWASP MCP03).
    McpPin {
        #[command(subcommand)]
        action: McpPinAction,
    },
}

#[derive(Subcommand)]
enum ShimAction {
    /// Create opt-in symlinks in ~/.local/share/toolchain/shims (never touches /usr/bin).
    Enable {
        #[arg(long)]
        dir: Option<PathBuf>,
    },
    /// Remove ToolChain shims from the shim directory.
    Disable {
        #[arg(long)]
        dir: Option<PathBuf>,
    },
    /// Show installed shims and PATH status.
    Status {
        #[arg(long)]
        dir: Option<PathBuf>,
    },
}

#[derive(Subcommand)]
enum McpPinAction {
    /// Record a trusted SHA-256 fingerprint for an MCP server's tools/list JSON.
    Record {
        #[arg(long)]
        server: String,
        #[arg(long)]
        file: PathBuf,
        #[arg(long, default_value = ".toolchain/mcp-pins.json")]
        pins: PathBuf,
    },
    /// Verify an MCP server's tools/list JSON against its pinned SHA-256 (exit 2 on drift).
    Verify {
        #[arg(long)]
        server: String,
        #[arg(long)]
        file: PathBuf,
        #[arg(long, default_value = ".toolchain/mcp-pins.json")]
        pins: PathBuf,
    },
}

fn main() {
    // Multi-call OS shim dispatch: if invoked via symlink named `npm`, `pip`, `cargo`, etc.
    let raw_args: Vec<String> = env::args().collect();
    if let Some(argv0) = raw_args.first() {
        if let Some(bin_name) = shim::invoked_as_shim(argv0) {
            shim::run_shim_invocation(bin_name, &raw_args[1..]);
        }
    }

    let cli = Cli::parse();
    let db_path = cli.db.clone();
    let json_mode = cli.json;
    let mut overlays = delta::RuntimeOverlays::load_default();
    if let Some(ref dp) = cli.deltas {
        overlays.merge_deltas_file(dp);
    }
    if let Some(ref op) = cli.overlay {
        overlays.merge_overlay_file(op);
    }
    match cli.command {
        Some(Command::Check {
            specs,
            license_policy,
            max_cvss,
        }) => {
            if !Path::new(&db_path).exists() {
                eprintln!(
                    "error: ToolChain firewall DB not found at {db_path}; \
                     run `npm run build:firewall-db` to build it"
                );
                process::exit(2);
            }
            let db = match FirewallDb::open_indexed(&db_path) {
                Ok(db) => db,
                Err(e) => {
                    eprintln!("error: failed to open firewall DB at {db_path}: {e}");
                    process::exit(2);
                }
            };
            let mut results: Vec<verdict::CheckResult> = specs
                .iter()
                .map(|spec| {
                    let proposal = verdict::parse_spec(spec);
                    verdict::evaluate_db(&db, &proposal, &license_policy, max_cvss)
                })
                .collect();
            overlays.apply(&mut results, max_cvss);
            let any_blocked = results
                .iter()
                .any(|r| r.verdict == verdict::FirewallVerdict::Block);
            println!(
                "{}",
                serde_json::to_string_pretty(&results).unwrap_or_else(|_| "[]".to_string())
            );
            if any_blocked {
                process::exit(2);
            }
        }
        Some(Command::Pin { name }) => {
            let db = match FirewallDb::open_indexed(&db_path) {
                Ok(db) => db,
                Err(e) => {
                    eprintln!("error: failed to open firewall DB at {db_path}: {e}");
                    process::exit(2);
                }
            };
            let out = audit_cmd::run_pin(&db, &name);
            println!(
                "{}",
                serde_json::to_string_pretty(&out).unwrap_or_else(|_| "{}".to_string())
            );
            if !out.found {
                process::exit(4);
            }
        }
        Some(Command::Search { query, kind, limit }) => {
            let db = match FirewallDb::open_indexed(&db_path) {
                Ok(db) => db,
                Err(e) => {
                    eprintln!("error: failed to open firewall DB at {db_path}: {e}");
                    process::exit(2);
                }
            };
            let items = audit_cmd::run_search(&db, &query, kind.as_deref(), limit);
            println!(
                "{}",
                serde_json::to_string_pretty(&serde_json::json!({
                    "total": items.len(),
                    "items": items
                }))
                .unwrap_or_else(|_| "{}".to_string())
            );
        }
        Some(Command::Audit {
            path,
            license_policy,
            max_cvss,
            format,
        }) => {
            let db = match FirewallDb::open_indexed(&db_path) {
                Ok(db) => db,
                Err(e) => {
                    eprintln!("error: failed to open firewall DB at {db_path}: {e}");
                    process::exit(2);
                }
            };
            match audit_cmd::run_audit_manifest(&db, &path, &license_policy, max_cvss, &overlays) {
                Ok(report) => {
                    if format.eq_ignore_ascii_case("sarif") {
                        let sarif = audit_cmd::audit_to_sarif(&report);
                        println!(
                            "{}",
                            serde_json::to_string_pretty(&sarif)
                                .unwrap_or_else(|_| "{}".to_string())
                        );
                    } else {
                        println!(
                            "{}",
                            serde_json::to_string_pretty(&report)
                                .unwrap_or_else(|_| "{}".to_string())
                        );
                    }
                    if report.block > 0 {
                        process::exit(2);
                    }
                }
                Err(e) => {
                    eprintln!("error: {e}");
                    process::exit(1);
                }
            }
        }
        Some(Command::VetSkill { paths }) => {
            let targets = if paths.is_empty() {
                vec![PathBuf::from(".")]
            } else {
                paths
            };
            let report = vet_skill_cmd::vet_skill_paths(&targets);
            println!(
                "{}",
                serde_json::to_string_pretty(&report).unwrap_or_else(|_| "{}".to_string())
            );
            if report.verdict == "block" {
                process::exit(2);
            }
        }
        Some(Command::Proxy {
            server,
            pin_file,
            audit_log,
            redact_secrets,
            strict,
            auto_pin,
            cmd,
        }) => {
            let Some((program, rest)) = cmd.split_first() else {
                eprintln!("error: proxy requires a target command after `--`");
                process::exit(1);
            };
            let cfg = proxy::ProxyConfig {
                server_name: server,
                pin_file,
                audit_log,
                redact_secrets,
                strict,
                auto_pin,
            };
            let code = proxy::run_stdio_proxy(program, rest, cfg);
            process::exit(code);
        }
        Some(Command::ProxyVerifyLog { path }) => match proxy::verify_audit_log(&path) {
            Ok(count) => {
                if json_mode {
                    println!(
                        "{}",
                        serde_json::json!({ "ok": true, "entries": count, "path": path.display().to_string() })
                    );
                } else {
                    println!("OK: verified {count} hash-chained audit log entries in {}", path.display());
                }
            }
            Err(e) => {
                if json_mode {
                    println!(
                        "{}",
                        serde_json::json!({ "ok": false, "error": e, "path": path.display().to_string() })
                    );
                } else {
                    eprintln!("TAMPERED: {e}");
                }
                process::exit(2);
            }
        },
        Some(Command::McpStdio) => {
            let db = match FirewallDb::open_indexed(&db_path) {
                Ok(db) => db,
                Err(e) => {
                    eprintln!("error: failed to open firewall DB at {db_path}: {e}");
                    process::exit(2);
                }
            };
            let code = mcp_stdio::run_mcp_stdio(&db, &overlays);
            process::exit(code);
        }
        Some(Command::Shim { action }) => match action {
            ShimAction::Enable { dir } => {
                let shim_dir = dir.unwrap_or_else(shim::default_shim_dir);
                let exe = match env::current_exe() {
                    Ok(p) => p,
                    Err(e) => {
                        eprintln!("error: cannot locate current binary: {e}");
                        process::exit(1);
                    }
                };
                match shim::enable_shims(&shim_dir, &exe) {
                    Ok(created) => {
                        println!(
                            "Enabled {} shims in {}: {}",
                            created.len(),
                            shim_dir.display(),
                            created.join(", ")
                        );
                        println!("Add to your shell profile:");
                        println!("  export PATH=\"{}:$PATH\"", shim_dir.display());
                        println!("Bypass any single command with: TOOLCHAIN_BYPASS=1 <cmd>");
                    }
                    Err(e) => {
                        eprintln!("error: {e}");
                        process::exit(1);
                    }
                }
            }
            ShimAction::Disable { dir } => {
                let shim_dir = dir.unwrap_or_else(shim::default_shim_dir);
                match shim::disable_shims(&shim_dir) {
                    Ok(removed) => {
                        println!(
                            "Disabled {} shims in {}",
                            removed.len(),
                            shim_dir.display()
                        );
                    }
                    Err(e) => {
                        eprintln!("error: {e}");
                        process::exit(1);
                    }
                }
            }
            ShimAction::Status { dir } => {
                let shim_dir = dir.unwrap_or_else(shim::default_shim_dir);
                let active = shim::active_shims(&shim_dir);
                let path_var = env::var("PATH").unwrap_or_default();
                let in_path = env::split_paths(&path_var).any(|p| p == shim_dir);
                if json_mode {
                    println!(
                        "{}",
                        serde_json::json!({
                            "shim_dir": shim_dir.display().to_string(),
                            "in_path": in_path,
                            "db_path": shim::default_db_path(),
                            "active": active,
                        })
                    );
                } else {
                    println!("Shim dir: {}", shim_dir.display());
                    println!("In PATH:  {}", if in_path { "yes" } else { "no" });
                    println!("DB path:  {}", shim::default_db_path());
                    println!(
                        "Active:   {}",
                        if active.is_empty() {
                            "(none)".to_string()
                        } else {
                            active.join(", ")
                        }
                    );
                }
            }
        },
        Some(Command::McpPin { action }) => match action {
            McpPinAction::Record { server, file, pins } => {
                let raw = match fs::read_to_string(&file) {
                    Ok(s) => s,
                    Err(e) => {
                        eprintln!("error: failed to read {}: {e}", file.display());
                        process::exit(1);
                    }
                };
                match mcp_pin::record_pin(&pins, &server, &raw) {
                    Ok(entry) => {
                        println!(
                            "Pinned MCP server `{server}` ({} tools) -> sha256:{} in {}",
                            entry.tool_count,
                            entry.sha256,
                            pins.display()
                        );
                    }
                    Err(e) => {
                        eprintln!("error: {e}");
                        process::exit(1);
                    }
                }
            }
            McpPinAction::Verify { server, file, pins } => {
                let raw = match fs::read_to_string(&file) {
                    Ok(s) => s,
                    Err(e) => {
                        eprintln!("error: failed to read {}: {e}", file.display());
                        process::exit(1);
                    }
                };
                match mcp_pin::verify_pin(&pins, &server, &raw) {
                    Ok(mcp_pin::PinVerifyStatus::Match(entry)) => {
                        if json_mode {
                            println!(
                                "{}",
                                serde_json::json!({
                                    "status": "match",
                                    "server": server,
                                    "tool_count": entry.tool_count,
                                    "sha256": entry.sha256,
                                })
                            );
                        } else {
                            println!(
                                "PASS: MCP server `{server}` matches pin ({} tools, sha256:{})",
                                entry.tool_count, entry.sha256
                            );
                        }
                    }
                    Ok(mcp_pin::PinVerifyStatus::Unpinned(actual)) => {
                        if json_mode {
                            println!(
                                "{}",
                                serde_json::json!({
                                    "status": "unpinned",
                                    "server": server,
                                    "tool_count": actual.tool_count,
                                    "sha256": actual.sha256,
                                })
                            );
                        } else {
                            eprintln!(
                                "UNKNOWN: MCP server `{server}` has no recorded pin in {} (current sha256:{})",
                                pins.display(),
                                actual.sha256
                            );
                        }
                        process::exit(3);
                    }
                    Ok(mcp_pin::PinVerifyStatus::Drift { expected, actual }) => {
                        let diff = mcp_pin::diff_pin_entries(&expected, &actual);
                        if json_mode {
                            println!(
                                "{}",
                                serde_json::json!({
                                    "status": "drift",
                                    "server": server,
                                    "expected_sha256": expected.sha256,
                                    "actual_sha256": actual.sha256,
                                    "diff": diff,
                                })
                            );
                        } else {
                            eprintln!(
                                "BLOCK: OWASP MCP03 schema drift ({}) detected for `{server}`!\n  expected: sha256:{} ({} tools)\n  actual:   sha256:{} ({} tools)",
                                diff.drift_kind,
                                expected.sha256,
                                expected.tool_count,
                                actual.sha256,
                                actual.tool_count
                            );
                            if !diff.expanded_capabilities.is_empty() {
                                eprintln!(
                                    "  expanded capabilities: {}",
                                    diff.expanded_capabilities.join(", ")
                                );
                            }
                            if !diff.added_tools.is_empty() {
                                eprintln!("  added tools: {}", diff.added_tools.join(", "));
                            }
                        }
                        process::exit(2);
                    }
                    Err(e) => {
                        eprintln!("error: {e}");
                        process::exit(1);
                    }
                }
            }
        },
        None => {
            let mut input = String::new();
            if std::io::stdin().read_to_string(&mut input).is_err() {
                return;
            }
            let Ok(value) = serde_json::from_str::<serde_json::Value>(&input) else {
                return;
            };
            if let Some(out) = hook::process_hook_input(&value, &db_path) {
                println!("{out}");
            }
        }
    }
}
