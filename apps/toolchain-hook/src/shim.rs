use crate::db::FirewallDb;
use crate::hook::parse_install_command;
use crate::policy::load_repo_policy;
use crate::verdict::{evaluate, FirewallVerdict, LicensePolicy};
use std::env;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::{self, Command};

pub const SHIM_BINARIES: &[&str] = &[
    "npm", "pnpm", "yarn", "bun", "pip", "pip3", "uv", "cargo", "go",
];

pub fn default_shim_dir() -> PathBuf {
    if let Ok(xdg) = env::var("XDG_DATA_HOME") {
        if !xdg.trim().is_empty() {
            return PathBuf::from(xdg).join("toolchain").join("shims");
        }
    }
    if let Ok(home) = env::var("HOME") {
        if !home.trim().is_empty() {
            return PathBuf::from(home)
                .join(".local")
                .join("share")
                .join("toolchain")
                .join("shims");
        }
    }
    PathBuf::from(".toolchain/shims")
}

pub fn default_db_path() -> String {
    if let Ok(v) = env::var("TOOLCHAIN_FIREWALL_DB") {
        if !v.trim().is_empty() {
            return v;
        }
    }
    if let Ok(xdg) = env::var("XDG_DATA_HOME") {
        let p = PathBuf::from(xdg).join("toolchain").join("firewall.sqlite");
        if p.exists() {
            return p.to_string_lossy().to_string();
        }
    }
    if let Ok(home) = env::var("HOME") {
        let p = PathBuf::from(home)
            .join(".local")
            .join("share")
            .join("toolchain")
            .join("firewall.sqlite");
        if p.exists() {
            return p.to_string_lossy().to_string();
        }
    }
    "./generated/firewall.sqlite".to_string()
}

/// If argv[0]'s basename matches one of the shimmed package managers, return it.
pub fn invoked_as_shim(argv0: &str) -> Option<&'static str> {
    let base = Path::new(argv0)
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or(argv0);
    SHIM_BINARIES.iter().copied().find(|&name| name == base)
}

/// Resolve the real package manager binary on PATH, skipping `self_exe` and `shim_dir`
/// so recursive self-exec is impossible.
pub fn resolve_real_binary(
    bin_name: &str,
    path_var: &str,
    self_exe: Option<&Path>,
    shim_dir: Option<&Path>,
) -> Option<PathBuf> {
    let self_canon = self_exe.and_then(|p| fs::canonicalize(p).ok());
    let shim_canon = shim_dir.and_then(|p| fs::canonicalize(p).ok());

    for dir in env::split_paths(path_var) {
        if let Some(ref sc) = shim_canon {
            if fs::canonicalize(&dir).ok().as_ref() == Some(sc) {
                continue;
            }
        }
        let candidate = dir.join(bin_name);
        if !candidate.is_file() {
            continue;
        }
        if let Some(ref me) = self_canon {
            if fs::canonicalize(&candidate).ok().as_ref() == Some(me) {
                continue;
            }
        }
        return Some(candidate);
    }
    None
}

#[derive(Debug, PartialEq, Eq)]
pub enum ShimDecision {
    Allow,
    Warn(Vec<String>),
    Block(Vec<String>),
}

/// Evaluate a shimmed command (`bin_name` + `args`) against the local firewall DB.
/// Pure decision helper (easy to test without spawning child processes).
pub fn evaluate_shim_command(
    bin_name: &str,
    args: &[String],
    db_path: &str,
    cwd: &Path,
    bypass: bool,
    strict_unknown: bool,
) -> ShimDecision {
    if bypass {
        return ShimDecision::Allow;
    }
    let mut full_tokens = Vec::with_capacity(args.len() + 1);
    full_tokens.push(bin_name.to_string());
    full_tokens.extend(args.iter().cloned());
    let joined = full_tokens.join(" ");

    let proposals = parse_install_command(&joined);
    if proposals.is_empty() {
        return ShimDecision::Allow;
    }

    if !Path::new(db_path).exists() {
        return ShimDecision::Allow; // fail-open when DB is not installed
    }
    let Ok(db) = FirewallDb::open_indexed(db_path) else {
        return ShimDecision::Allow;
    };

    let policy = load_repo_policy(cwd);
    let license_policy = policy
        .as_ref()
        .map(|p| p.effective_license_policy())
        .unwrap_or(LicensePolicy::NoCopyleft);
    let max_cvss = policy
        .as_ref()
        .map(|p| p.effective_max_cvss())
        .unwrap_or(9.0);

    let mut blocks = Vec::new();
    let mut warns = Vec::new();

    for proposal in &proposals {
        let res = evaluate(&db.records, proposal, &license_policy, max_cvss);
        match res.verdict {
            FirewallVerdict::Block => {
                let pin_hint = res
                    .pinned_version
                    .as_deref()
                    .map(|v| format!(" (safe pin: {v})"))
                    .unwrap_or_default();
                blocks.push(format!(
                    "[BLOCK] {} — {}{}",
                    proposal.name,
                    res.reason_codes.join(", "),
                    pin_hint
                ));
            }
            FirewallVerdict::Unknown => {
                let msg = format!(
                    "[UNKNOWN] {} — not verified in local ToolChain catalog",
                    proposal.name
                );
                if strict_unknown {
                    blocks.push(msg);
                } else {
                    warns.push(msg);
                }
            }
            FirewallVerdict::Pass => {}
        }
    }

    if !blocks.is_empty() {
        ShimDecision::Block(blocks)
    } else if !warns.is_empty() {
        ShimDecision::Warn(warns)
    } else {
        ShimDecision::Allow
    }
}

/// Execute shim mode when `toolchain-hook` is invoked via a package-manager symlink.
pub fn run_shim_invocation(bin_name: &str, args: &[String]) -> ! {
    let bypass = env::var("TOOLCHAIN_BYPASS")
        .map(|v| v == "1" || v.eq_ignore_ascii_case("true"))
        .unwrap_or(false);
    let strict_unknown = env::var("TOOLCHAIN_SHIM_STRICT")
        .map(|v| v == "1" || v.eq_ignore_ascii_case("true"))
        .unwrap_or(false);
    let db_path = default_db_path();
    let cwd = env::current_dir().unwrap_or_else(|_| PathBuf::from("."));

    match evaluate_shim_command(bin_name, args, &db_path, &cwd, bypass, strict_unknown) {
        ShimDecision::Allow => {}
        ShimDecision::Warn(msgs) => {
            for m in msgs {
                eprintln!("toolchain-shim: {m}");
            }
        }
        ShimDecision::Block(msgs) => {
            eprintln!("toolchain-shim: blocked `{bin_name} {}`", args.join(" "));
            for m in msgs {
                eprintln!("  {m}");
            }
            eprintln!("  bypass once with: TOOLCHAIN_BYPASS=1 {bin_name} {}", args.join(" "));
            process::exit(2);
        }
    }

    let path_var = env::var("PATH").unwrap_or_default();
    let self_exe = env::current_exe().ok();
    let shim_dir = default_shim_dir();
    let Some(real_bin) = resolve_real_binary(
        bin_name,
        &path_var,
        self_exe.as_deref(),
        Some(shim_dir.as_path()),
    ) else {
        eprintln!("toolchain-shim: could not locate real `{bin_name}` on PATH");
        process::exit(127);
    };

    let status = Command::new(&real_bin).args(args).status();
    match status {
        Ok(s) => process::exit(s.code().unwrap_or(1)),
        Err(e) => {
            eprintln!(
                "toolchain-shim: failed to exec {}: {e}",
                real_bin.display()
            );
            process::exit(126);
        }
    }
}

/// Create opt-in symlinks in `shim_dir` pointing to `target_bin`.
pub fn enable_shims(shim_dir: &Path, target_bin: &Path) -> Result<Vec<String>, String> {
    fs::create_dir_all(shim_dir)
        .map_err(|e| format!("failed to create {}: {e}", shim_dir.display()))?;
    let mut created = Vec::new();
    for &bin in SHIM_BINARIES {
        let link_path = shim_dir.join(bin);
        if link_path.exists() || link_path.symlink_metadata().is_ok() {
            fs::remove_file(&link_path)
                .map_err(|e| format!("failed to replace {}: {e}", link_path.display()))?;
        }
        #[cfg(unix)]
        std::os::unix::fs::symlink(target_bin, &link_path)
            .map_err(|e| format!("failed to symlink {}: {e}", link_path.display()))?;
        #[cfg(not(unix))]
        fs::copy(target_bin, &link_path)
            .map_err(|e| format!("failed to copy shim {}: {e}", link_path.display()))?;
        created.push(bin.to_string());
    }
    Ok(created)
}

/// Remove only ToolChain shims from `shim_dir`.
pub fn disable_shims(shim_dir: &Path) -> Result<Vec<String>, String> {
    let mut removed = Vec::new();
    if !shim_dir.exists() {
        return Ok(removed);
    }
    for &bin in SHIM_BINARIES {
        let link_path = shim_dir.join(bin);
        if link_path.symlink_metadata().is_ok() {
            fs::remove_file(&link_path)
                .map_err(|e| format!("failed to remove {}: {e}", link_path.display()))?;
            removed.push(bin.to_string());
        }
    }
    Ok(removed)
}

/// List currently active shim names in `shim_dir`.
pub fn active_shims(shim_dir: &Path) -> Vec<String> {
    if !shim_dir.exists() {
        return Vec::new();
    }
    SHIM_BINARIES
        .iter()
        .filter(|&&bin| shim_dir.join(bin).symlink_metadata().is_ok())
        .map(|&b| b.to_string())
        .collect()
}
