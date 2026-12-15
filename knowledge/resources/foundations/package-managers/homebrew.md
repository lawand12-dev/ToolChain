---
schema_version: "2.0.0"
id: "tech:homebrew"
record_revision: 2
kind: "runtime_toolchain"
name: "Homebrew"
aliases: []
summary: "Package manager for macOS (and Linux) installing developer tools from formulae and GUI applications from casks into user space."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "Homebrew Contributors", "type": "community", "url": "https://brew.sh"}
external_ids:
  github_repo: "Homebrew/brew"
links:
  official_site: "https://brew.sh"
  documentation: "https://docs.brew.sh"
  repository: "https://github.com/Homebrew/brew"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-2-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-2-Clause licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "cross-platform"]
languages: ["Ruby"]
software_status:
  state: "active"
  replaced_by: null
  note: "Installs into /home/linuxbrew (Linux) or Apple Silicon/Intel prefixes on macOS without sudo."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "unversioned", "latest_stable": "7.0.21", "lts": null, "tracked_majors": [{"major": "7", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You develop on macOS/Linux and need current CLI tools, libraries, and GUI casks installed per-user without rebuilding from source."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need system-wide enterprise deployment or non-macOS/Linux targets; Homebrew formulae do not cover Windows natively."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fresh upstream tools and easy services versus tap/formula trust management and non-hermetic, rolling releases."
      evidence_ids: ["ev-002"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Third-party taps are untrusted code: prefer core formulae/casks, and review Brewfiles before `brew bundle`."}
evidence:
  - {"id": "ev-001", "claim": "The Homebrew/brew repository LICENSE states Homebrew is distributed under the BSD 2-clause license.", "source_url": "https://github.com/Homebrew/brew/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Homebrew documentation describes installing formulae (CLI/toolchain packages) and casks (GUI applications).", "source_url": "https://docs.brew.sh", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official Homebrew/brew release 7.0.21 confirms Homebrew version 7.0.21."
    source_url: "https://github.com/Homebrew/brew/releases/tag/7.0.21"
    source_tier: "tier1_official_primary"
    version_scope: "7.0.21"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Nix site describes Nix as a declarative and reproducible system for builds and deployments."
    source_url: "https://nixos.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Homebrew is a rolling-release tool with no single latest_stable version to record."
spec:
  role: "package_manager"
  target_languages: ["system packages (macOS/Linux)"]
  install_methods: ["install_script"]
  lockfile_formats: ["Brewfile"]
  supported_specs: ["Homebrew formulae", "Homebrew casks"]
  native_targets: ["darwin-arm64", "darwin-x64", "linux-x64"]
relationships:
  - target_id: tech:nix
    relation: alternative_to
    status: verified
    evidence_ids: ["ev-004"]
  - target_id: tech:apt
    relation: alternative_to
    conditions: "Both are system package managers; Homebrew installs developer tools into a user-owned prefix on macOS and Linux while apt manages Debian system packages."
    status: conditional
    evidence_ids: ["ev-002"]
  - target_id: tech:chocolatey
    relation: alternative_to
    conditions: "Both install developer tooling from repositories; Homebrew targets macOS and Linux while Chocolatey targets Windows."
    status: conditional
    evidence_ids: ["ev-002"]
---

# Homebrew

## Overview
Homebrew is the missing package manager for macOS and Linux developer machines: it installs open-source tools from formulae and GUI apps from casks into a user-owned prefix, no `sudo` required. Declarative `Brewfile`s (`brew bundle`) reproduce a machine setup, and services integration keeps daemons managed. Bottles (prebuilt binaries) make most installs instant.

## When to use
- You develop on macOS/Linux and need current CLI tools, libraries, and GUI casks installed per-user without rebuilding from source.
- Developer laptops on macOS, Linuxbrew containers/CI images, and reproducible machine setup via Brewfile.

## When to avoid
- You need system-wide enterprise deployment or non-macOS/Linux targets; Homebrew formulae do not cover Windows natively.
- Production servers needing signed, hermetic OS packages — prefer the distro package manager there.

## Installation and setup
Run the official Homebrew install script:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew --version
```

## Configuration and usage
A declarative `Brewfile` for reproducible setup:
```ruby
brew "git"
brew "ripgrep"

cask "firefox"
```

## Limitations and trade-offs
- Rolling releases mean tool versions drift between machines unless a Brewfile is pinned and shared.
- Third-party taps execute arbitrary Ruby at install time; trust is per-tap, not per-package.
- Fresh upstream tools and easy services versus tap/formula trust management and non-hermetic, rolling releases.

## Security and trust
- Add only trusted taps; `brew trust`-style review applies to formulae you did not write.
- Keep `brew update`/`brew upgrade` current for patched bottles of installed tools.

## Version notes
- Homebrew itself is rolling (no semver latest_stable); formulae track upstream releases individually.
- Pin critical tool versions in CI images rather than floating `brew install` at build time.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The Homebrew/brew repository LICENSE states Homebrew is distributed under the BSD 2-clause license. | github.com/Homebrew/brew/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Homebrew documentation describes installing formulae (CLI/toolchain packages) and casks (GUI applications). | docs.brew.sh | 2026-12-11 |

**Unknowns:** Homebrew is a rolling-release tool with no single latest_stable version to record.
