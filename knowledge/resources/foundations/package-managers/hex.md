---
schema_version: "2.0.0"
id: "tech:hex"
record_revision: 2
kind: "runtime_toolchain"
name: "Hex"
aliases: []
summary: "Package manager and repository for Elixir and Erlang packages, integrated with Mix to fetch, publish, and lock Hex dependencies for the BEAM ecosystem."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "Hex Community", "type": "community", "url": "https://hex.pm"}
external_ids: {"github_repo": "hexpm/hex"}
links:
  official_site: "https://hex.pm"
  documentation: "https://hexdocs.pm/hex/"
  repository: "https://github.com/hexpm/hex"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source package manager.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Elixir"]
software_status:
  state: "active"
  replaced_by: null
  note: "Installed as a Mix archive (`mix local.hex`); hex.pm is the public repository, with private mirrors supported."
verification: {"status": "partially_verified", "last_verified_at": '2026-12-15', "review_interval_days": 180}
versions: {"scheme":"semver","latest_stable":"2.8.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2018-01-16"},{"major":"1","status":"unknown","released_at":"2021-12-13"},{"major":"2","status":"current","released_at":"2022-10-30"}]}
fit:
  use_when:
    - statement: "You build Elixir/Erlang projects with Mix and need to fetch deps from hex.pm, publish packages, or run a private Hex repository."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You work outside Elixir/Erlang; Hex has no role in other ecosystems, and OTP-only tooling without Mix does not use it."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Mix integration and a curated ecosystem versus BEAM-only scope and Mix-version coupling."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:elixir", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Hex installs as a Mix archive and supplies the dependencies Elixir projects declare in mix.exs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - target_id: "tech:erlang"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hex is the package manager for the Erlang/Elixir ecosystem, integrated with Mix."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hex CI runs via the GitHub Actions workflow linked by the README CI badge."
    status: "conditional"
    evidence_ids: ["ev-007"]
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Hex fetches signed packages from hex.pm/private mirrors; commit mix.lock and verify mirror TLS/API keys in CI."}
evidence:
  - {"id": "ev-001", "claim": "The hexpm/hex repository LICENSE states Hex is distributed under the Apache License 2.0.", "source_url": "https://github.com/hexpm/hex/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Hex documentation describes Hex as a package manager for the Erlang ecosystem that integrates with Mix for fetching and publishing packages.", "source_url": "https://hexdocs.pm/hex/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - id: "ev-003"
    claim: "Official hexpm/hex release v2.8.0 publishes version 2.8.0."
    source_url: "https://github.com/hexpm/hex/releases/tag/v2.8.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.8.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official hexpm/hex releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/hexpm/hex/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official hexpm/hex releases page publishes the tracked Hex release history including older majors."
    source_url: "https://github.com/hexpm/hex/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hex README describes Hex as a package manager for the Erlang ecosystem providing tasks that integrate with Mix."
    source_url: "https://github.com/hexpm/hex/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Hex README shows a CI badge linking the hexpm/hex CI workflow on GitHub Actions."
    source_url: "https://github.com/hexpm/hex/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Hex release minor was not recorded; check hexdocs.pm/hex changelog before pinning a Hex version."
spec:
  role: "package_manager"
  target_languages: ["Elixir", "Erlang"]
  install_methods: ["mix_local_hex"]
  lockfile_formats: ["mix.lock"]
  supported_specs: ["hex.pm repository", "Mix dependencies"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Hex

## Overview
Hex is the package manager and public repository for Elixir and Erlang. It installs as a Mix archive, integrates with `mix deps.get`/`mix deps.unlock`, resolves versions into `mix.lock`, and provides `mix hex.publish` for libraries. Organisations can point Hex at private repositories/mirrors while keeping the same Mix-native workflow.

## When to use
- You build Elixir/Erlang projects with Mix and need to fetch deps from hex.pm, publish packages, or run a private Hex repository.
- Any Mix-based Elixir app/library and teams mirroring hex.pm privately.

## When to avoid
- You work outside Elixir/Erlang; Hex has no role in other ecosystems, and OTP-only tooling without Mix does not use it.
- Non-BEAM languages and OTP release tooling that bypasses Mix entirely.

## Installation and setup
Install Hex as a Mix archive (requires Elixir):
```bash
mix local.hex
```

## Configuration and usage
Declare a dependency in `mix.exs`, then fetch with `mix deps.get`:
```elixir
defp deps do
  [
    {:phoenix, "~> 1.7"}
  ]
end
```

## Limitations and trade-offs
- Tied to Mix/Elixir versions; CI images must install matching Elixir/Hex versions or resolution shifts.
- Private repositories add mirror/API-key operational surface beyond the public hex.pm flow.
- Deep Mix integration and a curated ecosystem versus BEAM-only scope and Mix-version coupling.

## Security and trust
- Commit `mix.lock` and fetch with locked deps in CI; treat new Hex packages as trusted BEAM code with full node access.
- Protect Hex API keys/publish credentials like registry tokens and scope them per organisation.

## Version notes
- Hex follows semver and tracks Elixir/Mix releases; the exact latest stable minor was not recorded (see unknowns).
- Pin Elixir and Hex versions in CI (`mix local.hex <version>`) to keep dependency resolution reproducible.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The hexpm/hex repository LICENSE states Hex is distributed under the Apache License 2.0. | github.com/hexpm/hex/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Hex documentation describes Hex as a package manager for the Erlang ecosystem that integrates with Mix for fetching and publishing packages. | hexdocs.pm/hex/ | 2026-12-11 |

**Unknowns:** The exact latest stable Hex release minor was not recorded; check hexdocs.pm/hex changelog before pinning a Hex version.
