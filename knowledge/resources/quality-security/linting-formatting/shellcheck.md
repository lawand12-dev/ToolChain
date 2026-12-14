---
schema_version: "2.0.0"
id: "tech:shellcheck"
record_revision: 1
kind: "developer_tool"
name: "ShellCheck"
aliases: ["koalaman-shellcheck"]
summary: "Static analysis tool for shell scripts that finds common bugs, quoting pitfalls, and portability issues in Bash, POSIX sh, dash, and ksh scripts."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "gpl", "linting", "cli-first", "ci-cd", "local-first"]
maintainer:
  name: "Vidar Holen"
  type: "individual"
  url: "https://www.shellcheck.net"
external_ids:
  github_repo: "koalaman/shellcheck"
links:
  official_site: "https://www.shellcheck.net"
  documentation: "https://www.shellcheck.net/wiki/Home"
  repository: "https://github.com/koalaman/shellcheck"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/koalaman/shellcheck/security/advisories"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-3.0-only open-source static analyser."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Implemented in Haskell; usually integrated via editor plugins, CI, or pre-commit hooks."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.12.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-03-05"
fit:
  use_when:
    - statement: "A repository contains shell scripts (CI helpers, installers, ops scripts) and wants quoting/bug pitfalls caught before runtime."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need to lint non-shell languages, or execute/test shell logic rather than statically analyse it."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Catches real-world quoting and word-splitting bugs statically, but aggressive checks (SC2086) need codebase-wide adoption days."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:emacs
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-005"]
  - target_id: tech:vim
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-006"]
  - target_id: tech:vscode
    relation: integrates_with
    status: conditional
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "Purely static analysis of shell scripts; safe to run on untrusted repositories."
evidence:
  - id: "ev-001"
    claim: "ShellCheck is released on GitHub under the GPL-3.0 license."
    source_url: "https://github.com/koalaman/shellcheck/blob/master/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official wiki documents ShellCheck checks, directives, and command-line usage for shell scripts."
    source_url: "https://www.shellcheck.net/wiki/Home"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms koalaman/shellcheck latest stable version 0.12.0 (accessed 2026-12-12)."
    source_url: https://github.com/koalaman/shellcheck/releases/tag/v0.12.0
    source_tier: tier2_registry_advisory
    version_scope: "0.12.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:shellcheck: versions.tracked_majors (source: https://github.com/koalaman/shellcheck/releases).'
    source_url: https://github.com/koalaman/shellcheck/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship integrates_with tech:emacs for tech:shellcheck: README editor integrations: "Emacs, through Flycheck or Flymake" (source: https://raw.githubusercontent.com/koalaman/shellcheck/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/koalaman/shellcheck/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: relationship integrates_with tech:vim for tech:shellcheck: README editor integrations: "Vim, through ALE, Neomake, Syntastic" (editor plugin integrations listed) (source:…'
    source_url: https://raw.githubusercontent.com/koalaman/shellcheck/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: relationship integrates_with tech:vscode for tech:shellcheck: README editor integrations list: "VSCode, through vscode-shellcheck" (source: https://raw.githubusercontent.com/koalaman/shellcheck/HEAD/README.md).'
    source_url: https://raw.githubusercontent.com/koalaman/shellcheck/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable ShellCheck version was not pinned in this entry; check GitHub releases before pinning."
  - "Editor/CI integration details vary by platform and need local verification."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "binary_release", "docker"]
  primary_workflows: ["linting", "ci_lint_gate", "script_review"]
  config_files: [".shellcheckrc"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# ShellCheck

## Overview
ShellCheck statically analyses Bash, POSIX sh, dash, and ksh scripts, flagging common bugs such as unquoted variables subject to word splitting/globbing, misleading `cd` failures, and non-portable constructs, with explanations for each diagnostic code.

## When to use
- CI/pre-commit gates over installer, deployment, and developer-environment shell scripts.
- Reviewing legacy shell code for quoting and portability traps before refactoring.

## When to avoid
- Non-shell languages, or when you need to execute shell logic under test (use bats/shunit-style tests).
- WebAssembly/browser contexts; ShellCheck targets local/CI analysis of script files.

## Installation and setup
Install ShellCheck with your package manager:

```bash
brew install shellcheck
shellcheck --version
# Debian/Ubuntu alternative: sudo apt-get install shellcheck
```

## Configuration and usage
Lint scripts directly, or set defaults in `.shellcheckrc`:

```
shellcheck scripts/*.sh
# Stricter CI gate:
shellcheck --severity=warning --enable=all scripts/deploy.sh
```

```bash
shellcheck scripts/deploy.sh
```

## Limitations and trade-offs
- Fixing long-standing SC2086 (unquoted variable) warnings can require touching many call sites at once.
- Directive comments (`# shellcheck disable=...`) must be justified or they hide future bugs.

## Security and trust
- Static analysis does not execute the scripts it checks, making it safe for untrusted pull requests.
- Scripts it approves can still be dangerous at runtime; review shell code execution separately.

## Version notes
- Not pinned here; check GitHub releases and pin a version in CI images for stable diagnostics.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ShellCheck is released on GitHub under the GPL-3.0 license. | https://github.com/koalaman/shellcheck/blob/master/LICENSE.txt | 2026-12-11 |
| `ev-002` | Official wiki documents ShellCheck checks, directives, and command-line usage for shell scripts. | https://www.shellcheck.net/wiki/Home | 2026-12-11 |

**Unknowns:** Exact latest stable ShellCheck version was not pinned in this entry; check GitHub releases before pinning. Editor/CI integration details vary by platform and need local verification.
