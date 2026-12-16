mod db;
mod hook;
mod policy;
mod verdict;

use clap::{Parser, Subcommand};
use std::io::Read;
use std::path::Path;
use std::process;

use db::FirewallDb;
use verdict::LicensePolicy;

#[derive(Parser)]
#[command(name = "toolchain-hook", about = "ToolChain dependency firewall hook")]
struct Cli {
    #[arg(
        long,
        global = true,
        env = "TOOLCHAIN_FIREWALL_DB",
        default_value = "./generated/firewall.sqlite"
    )]
    db: String,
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
}

fn main() {
    let cli = Cli::parse();
    let db_path = cli.db.clone();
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
            let db = match FirewallDb::open(&db_path) {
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
                    verdict::evaluate(&db.records, &proposal, &license_policy, max_cvss)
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
