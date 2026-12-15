---
schema_version: "2.0.0"
id: "tech:depot"
record_revision: 2
kind: "developer_tool"
name: "Depot"
aliases: []
summary: "Fast remote container builds and CI runners replacing `docker buildx build` with native Intel/Arm cloud builders, persistent build cache, and drop-in CLI integration from local machines or any CI provider."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["managed-saas", "ci-cd", "containers", "cli-first"]
maintainer:
  name: "Depot"
  type: "company"
  url: "https://depot.dev"
links:
  official_site: "https://depot.dev"
  documentation: "https://depot.dev/docs"
  repository: null
  changelog: null
  pricing: "https://depot.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary SaaS billed by build/runner usage and plan; current prices belong on official Depot pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Developer
      price_usd_month: 20
      summary: '$20/mo: 1 user, 2,000 sandbox + 2,000 GitHub Actions + 500 container-build minutes/mo, 25 GB cache/registry/package storage, community support, 7-day trial'
    - name: Startup
      price_usd_month: 200
      summary: '$200/mo: unlimited users, 20,000 sandbox + 20,000 Actions + 5,000 build minutes/mo, 250 GB storage, user RBAC, email support; overage pay-per-second'
    - name: Business
      price_usd_month: null
      summary: 'Custom (schedule a call): custom usage/volume pricing, deploy in your AWS account, dedicated infra, GPU builds, static IPs/PrivateLink, SAML/SCIM SSO, audit logging, Slack Connect'
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted build/runner service rolls continuously; the depot CLI releases independently and is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "Your Docker/BuildKit builds are slow in CI or need native multi-arch images, and you want a drop-in remote builder with persistent cache without running your own build fleet."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Builds must stay entirely on your premises/network-isolated runners, are tiny enough for local/CI runners, or compliance forbids sending build contexts to a SaaS builder."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Much faster, cache-warm native builds from any CI, traded against SaaS build minutes/pricing and sending source/build context plus registry credentials to Depot."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "`depot build` is a drop-in replacement for `docker build`/Buildx commands against the same Dockerfiles and registries."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitHub Actions (and other CI) jobs install the depot CLI with a project token and run remote builds/runners in place of local build steps."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:buildx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Depot documentation presents depot build as a drop-in replacement for docker buildx build."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["depot_token", "registry_credentials", "outbound_network"]
  trust_notes: "Depot tokens and registry credentials can push images as you: scope tokens per project/repo in CI secrets, prefer short-lived registry auth, and review Depot project access like a build credential."
evidence:
  - id: "ev-001"
    claim: "Official Depot site describes fast remote Docker/container builds and CI runners; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://depot.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Depot documentation covers `depot build` as a Buildx drop-in, remote native builders, persistent cache, CLI setup, and CI provider integrations."
    source_url: "https://depot.dev/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Depot pricing page lists usage-based plans for remote container builds and CI runners."
    source_url: "https://depot.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing/build-minute allowances, builder sizes, and regions are not pinned here; check official Depot pricing/docs before moving production builds."
spec:
  interface: "cli"
  install_methods: ["install script", "Homebrew/package managers", "CI setup actions/steps"]
  primary_workflows: ["run remote Docker builds with persistent cache", "build native multi-arch images without emulation", "run CI jobs on Depot runners", "push images directly to registries"]
  config_files: ["Dockerfile/build context", "depot project configuration", "CI workflow files"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Depot

## Overview
Depot is a proprietary hosted build service: the `depot` CLI is a drop-in replacement for `docker buildx build` that runs builds on native Intel/Arm cloud builders with a persistent cache (no QEMU emulation for multi-arch), and Depot also offers CI runners. Local machines and existing CI providers delegate the build step to Depot, trading local/CI runner minutes for build speed.

## When to use
- Your Docker/BuildKit builds are slow in CI or need native multi-arch images, and you want a drop-in remote builder with persistent cache without running your own build fleet.

## When to avoid
- Builds must stay entirely on your premises/network-isolated runners, are tiny enough for local/CI runners, or compliance forbids sending build contexts to a SaaS builder.

## Installation and setup
Create a Depot project/token (store only in CI secret storage), install the CLI per official docs, then run a first build:

```bash
curl -L https://depot.dev/install-cli.sh | sh # verify current install method in official docs
export DEPOT_TOKEN="…" # from secret storage, never committed
depot build -t <your-registry>:<tag> --push .
```

## Configuration and usage
Swap the CI build step for `depot build` with the same flags/tags; keep registry login in your CI as today:

```yaml
- run: depot build -t ghcr.io/example/app:${{ github.sha }} --push .
  env: {DEPOT_TOKEN: "${{ secrets.DEPOT_TOKEN }}"}
```

## Limitations and trade-offs
- Source context, build secrets, and outbound registry pushes transit a SaaS builder: proprietary/regulated builds need a data-flow review first.
- Usage-based pricing and builder cache locality decide the win; small cached builds may not repay token/project overhead.

## Security and trust
- Scope Depot tokens per project/repository in CI secrets, rotate them, and prefer short-lived/OIDC registry credentials for pushes.
- Audit who can run builds under a project token and which registries it can push to — a build token is a supply-chain credential.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; the `depot` CLI releases independently and is not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Depot site describes fast remote Docker/container builds and CI runners; specific current pricing/plan limits are not pinned in this entry. | depot.dev | 2026-12-11 |
| `ev-002` | Official Depot documentation covers `depot build` as a Buildx drop-in, remote native builders, persistent cache, CLI setup, and CI provider integrations. | depot.dev | 2026-12-11 |

**Unknowns:** Exact current pricing/build-minute allowances, builder sizes, and regions are not pinned here; check official Depot pricing/docs before moving production builds.
