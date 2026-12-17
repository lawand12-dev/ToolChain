mod db;
mod hook;
mod mcp_pin;
mod policy;
mod shim;
mod verdict;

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
            let results: Vec<verdict::CheckResult> = specs
                .iter()
                .map(|spec| {
                    let proposal = verdict::parse_spec(spec);
                    verdict::evaluate_db(&db, &proposal, &license_policy, max_cvss)
                })
                .collect();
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
