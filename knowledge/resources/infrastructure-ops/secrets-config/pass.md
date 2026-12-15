---
schema_version: "2.0.0"
id: "tech:pass"
record_revision: 2
kind: "developer_tool"
name: "pass (Unix password manager)"
aliases: []
summary: "Standard Unix password manager storing each secret as a GPG-encrypted file in ~/.password-store, managed with pass commands and optionally versioned and synced via git."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source", "gpl", "secrets", "cli-first", "local-first", "git"]
maintainer:
  name: "Jason A. Donenfeld (ZX2C4)"
  type: "individual"
  url: "https://www.passwordstore.org/"
links:
  official_site: "https://www.passwordstore.org/"
  documentation: "https://git.zx2c4.com/password-store/tree/"
  repository: "https://git.zx2c4.com/password-store"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later open-source shell script, free to use; GPG/git tooling and backups are your own."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos"]
languages: ["Shell"]
software_status:
  state: "active"
  replaced_by: null
  note: "Long-lived ZX2C4 upstream shell script (official site lists a current release); exact latest stable is not pinned here — check passwordstore.org."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.7.4"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want a scriptable, local-first password store as plain GPG-encrypted files in ~/.password-store, manipulated with standard Unix tools and synced via git."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need team sharing/auditing, polished browser autofill, or server-managed account recovery — use a team password manager (Passbolt/Bitwarden/1Password class) instead."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Transparent Unix-philosophy store you fully control with no server, traded against GPG key management, backup, and recovery being entirely on you."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:passbolt"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Single-user local GPG file store synced by git, where Passbolt instead provides a server-based team password manager with sharing/audit."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:bitwarden"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CLI/files-first local store for Unix/scripting workflows, where Bitwarden provides hosted/self-hosted vaults with client apps and sync."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "pass uses git to commit each store change so the encrypted password store can be pushed and pulled between machines."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["gpg_private_key", "filesystem_access"]
  trust_notes: "Security is your GPG private key plus store backups: use a hardware-backed/smartcard key where possible, keep encrypted backups of key and ~/.password-store, and mind clipboard/agent timeouts."
evidence:
  - id: "ev-001"
    claim: "Official passwordstore.org: each password lives in a GPG-encrypted file under ~/.password-store, manipulated with standard Unix tools (insert/generate/show/edit, clipboard, git tracking); pass is licensed GPLv2+."
    source_url: "https://www.passwordstore.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official site documents setup with `pass init <GPG key ID>`, optional `pass git init` in the store, and one git commit per manipulation so `pass git push`/`pull` sync the store."
    source_url: "https://www.passwordstore.org/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 1.7.4 confirmed via Official password-store site: 'The latest version is 1.7.4' and tarball listed as 'Version 1.7.4 Latest'. (accessed 2026-12-12)."
    source_url: https://www.passwordstore.org/
    source_tier: tier1_official_primary
    version_scope: "1.7.4"
    observed_at: '2026-12-12'
unknowns:
  - "Latest stable release, supported GPG implementations, and extension/compatible-client status are not pinned here; check passwordstore.org and the pass man page."
spec:
  interface: "cli"
  install_methods: ["OS packages per official site (apt-get install pass, brew install pass, etc.)", "tarball make install per official site"]
  primary_workflows: ["pass init <gpg-key-id> create the password store", "pass insert/generate/edit/show/copy/remove manage entries", "pass git init/push/pull version and sync the store"]
  config_files: ["~/.password-store/<entry>.gpg files", "GPG keyring and gpg-agent configuration"]
  ci_integration: null
  offline_capable: true
  lsp_or_ide_support: false
---

# pass (Unix password manager)

## Overview
pass is the standard Unix password manager from ZX2C4: each password is a GPG-encrypted file whose filename is the site/resource title, living under `~/.password-store` in folder hierarchies you choose. It is a short shell script over GPG and ordinary Unix file tools — `pass insert/generate/show/edit` entries, copy to clipboard via gpg-agent, and optionally commit every change to a git repository inside the store so `pass git push/pull` syncs machines. There is no server, account, or proprietary format.

## When to use
- You want a scriptable, local-first password store as plain GPG-encrypted files in ~/.password-store, manipulated with standard Unix tools and synced via git.

## When to avoid
- You need team sharing/auditing, polished browser autofill, or server-managed account recovery — use a team password manager (Passbolt/Bitwarden/1Password class) instead.

## Installation and setup
Install `pass` from your OS package manager (official site lists apt/brew/etc. and a tarball `make install`), ensure GPG is set up, then initialise the store with your key ID:

```bash
pass init "Your Name <you@example.com>" # GPG key ID, per official site; creates ~/.password-store
pass generate Email/example.com 15      # example entry; --no-symbols/-n and -c/--clip options exist
pass show Email/example.com             # decrypt and print (or -c for clipboard)
```

## Configuration and usage
Organise entries as paths, add free-form lines after the password line if you like, and version the whole store with git:

```bash
mkdir -p ~/.password-store/Email # or store folders directly as files/dirs
pass insert Business/example-login # prompts; -m/--multiline for multi-line entries
pass git init                      # optional: one commit per manipulation from then on
pass git remote add origin <your-store-remote> # sync between machines via pass git push/pull
```

## Limitations and trade-offs
- No sharing server, recovery service, or polished client UX out of the box: multi-user/team sharing means per-folder GPG keys or third-party clients/extensions, evaluated separately.
- Portability is platform-shaped: native on Unix/macOS, while Windows/other platforms rely on community clients (listed on the official site) rather than the shell script itself.

## Security and trust
- Your GPG private key is the vault: protect it (ideally hardware-backed), use a strong-agent setup, and keep offline encrypted backups of both the key and `~/.password-store`.
- Clipboard auto-clear and gpg-agent caching trade convenience against exposure windows; the git history only ever holds GPG ciphertext, but entry names/paths leak metadata.

## Version notes
- pass releases are tagged upstream (official site lists a current stable); the exact latest stable is not pinned here — check passwordstore.org/man page and your distro package version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official passwordstore.org: each password lives in a GPG-encrypted file under ~/.password-store, manipulated with standard Unix tools (insert/generate/show/edit, clipboard, git tracking); pass is licensed GPLv2+. | passwordstore.org | 2026-12-11 |
| `ev-002` | Official site documents setup with `pass init <GPG key ID>`, optional `pass git init` in the store, and one git commit per manipulation so `pass git push`/`pull` sync the store. | passwordstore.org | 2026-12-11 |

**Unknowns:** Latest stable release, supported GPG implementations, and extension/compatible-client status are not pinned here; check passwordstore.org and the pass man page.
