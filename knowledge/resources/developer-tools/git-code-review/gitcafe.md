---
schema_version: "2.0.0"
id: "tech:gitcafe"
record_revision: 1
kind: "cloud_service"
name: "GitCafe"
aliases: ["git.cafe", "Cafe CLI"]
summary: "Git hosting with code review and stacked pull requests that works standalone or stays in sync with GitHub, usable from the browser or the Cafe CLI."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["managed-saas", "git", "code-review", "cli-first", "api-first", "y-combinator"]
maintainer:
  name: "GitCafe"
  type: "company"
  url: "https://git.cafe"
links:
  official_site: "https://git.cafe"
  documentation: "https://git.cafe/docs/index.md"
  repository: null
  changelog: null
  pricing: "https://git.cafe/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free $0, Pro $20/month, Team $40/seat/month at 5x limits or $80/seat at 10x; private repos are free during the public beta."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month for public projects; 1 GiB repos, 2 GiB account storage, 10 GiB monthly outbound transfer."
    - name: "Pro"
      price_usd_month: 20
      summary: "$20/month for individuals with private work; 5 GiB repos, 50 GiB account storage, 100 GiB monthly outbound transfer."
    - name: "Team (5x)"
      price_usd_month: 40
      summary: "$40 per seat/month with 5x rate limits; 10 GiB repos, 250 GiB + 25 GiB per seat account storage."
    - name: "Team (10x)"
      price_usd_month: 80
      summary: "$80 per seat/month with 10x rate limits; 25 GiB repos, 1 TiB + 100 GiB per seat account storage."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom terms and invoicing via enterprise@gitcafe.dev."
platforms: ["cloud", "browser", "linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Git platform in public beta (private repos free during beta); GitHub import/sync is one-way or both-ways per repo."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want stacked pull requests reviewed and merged in order, standalone or synced with GitHub."
      evidence_ids: ["ev-001"]
    - statement: "You want browser review plus a CLI (bun install -g @gitcafe/cli) and agent skills for repos, issues, and PRs."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a mature self-hosted Git platform or a specific GitHub-only feature/ecosystem integration."
      evidence_ids: ["ev-001"]
    - statement: "Your repos exceed plan limits (largest Git object 50 MiB on Free to 250 MiB on Team 10x; LFS caps per plan)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Stacked-PR workflow and GitHub sync flexibility, traded against public-beta maturity and per-plan storage/transfer ceilings."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:caution
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:gitnexus
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_hosting_account", "github_sync_oauth", "outbound_network"]
  trust_notes: "Hosted repos and any GitHub sync connection are production trust: scope tokens per host (CAFE_HOST), review sync direction, and keep private-repo needs on paid plans after beta."
evidence:
  - id: "ev-001"
    claim: "Official GitCafe site describes Git hosting, code review, and stacked PRs usable alone or synced with GitHub, plus the Cafe CLI and agent skills."
    source_url: "https://git.cafe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0, Pro $20/month, Team $40/seat/month (5x) or $80/seat/month (10x), and Enterprise contact-sales, with per-plan repo/storage/transfer limits."
    source_url: "https://git.cafe/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists GitCafe (git.cafe) as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/gitcafe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:gitcafe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:gitcafe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:gitcafe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:gitcafe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitnexus for tech:gitcafe: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:gitcafe: license.spdx (source: https://git.cafe/pricing).'
    source_url: https://git.cafe/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Self-hosting availability, CI/runner features, and the product licence were not pinned here; the git-dot-cafe GitHub org holds only mirror fixtures/forks."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST API", "Git over HTTPS/SSH", "CLI"]
  auth_methods: ["oauth2", "api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "1 GiB repos, 2 GiB account storage, 10 GiB monthly outbound transfer, 1x API rate limits; private repos free during public beta."
  data_portability: "Standard Git: clone/mirror repos out at any time; issues/PRs and sync state need export via API."
---

# GitCafe

## Overview
GitCafe is Git hosting with code review and stacked pull requests: build on an open PR, review each change separately, and merge the stack in order. Use it on its own, or import from and keep code, issues, and pull requests in sync with GitHub (one-way or both). Work happens in the browser or with the Cafe CLI, which can also install coding-agent skills for the same workflow.

## When to use
- Large changes split into stacked PRs that are painful to review as one diff.
- You want GitHub-adjacent hosting with optional sync instead of a hard migration.

## When to avoid
- You depend on GitHub-only apps, runners, or marketplace integrations not yet covered.
- Repos/LFS/transfer needs exceed the plan table (Free caps at 1 GiB repos and 10 GiB/month outbound).

## Installation and setup
Create a free account, then use the browser or install the Cafe CLI:

```bash
bun install -g @gitcafe/cli
export CAFE_HOST="https://git.cafe/api"
cafe auth login
cafe auth http setup
cafe pr create
cafe skills install   # optional coding-agent skills
```

## Configuration and usage
From a local repository, `cafe pr create` opens the PR flow; keep `CAFE_HOST` set per host, and configure GitHub import/sync direction per repository in the web UI/docs.

## Limitations and trade-offs
- Public beta: private repositories are free during beta, and paid plans mainly raise size/storage/transfer/rate ceilings.
- Sync semantics (what syncs, which direction) are GitCafe/GitHub-specific and must be checked per repo.

## Security and trust
- CLI logins are stored per host: scope `CAFE_HOST` and tokens per environment, especially with GitHub sync OAuth connected.
- Enterprise terms/invoicing are sales-led; verify data handling before hosting sensitive private repos.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted platform is in public beta and rolls continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Git hosting, stacked PRs, GitHub sync, Cafe CLI | git.cafe | 2026-12-12 |
| `ev-002` | Free $0, Pro $20, Team $40/$80 per seat, Enterprise custom | git.cafe/pricing | 2026-12-12 |
| `ev-003` | YC Summer 2026 company page | ycombinator.com/companies/gitcafe | 2026-12-12 |

**Unknowns:** Self-hosting, CI features, and product licence were not pinned here.
