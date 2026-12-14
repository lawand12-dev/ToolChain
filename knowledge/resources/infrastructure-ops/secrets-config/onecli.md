---
schema_version: "2.0.0"
id: "tech:onecli"
record_revision: 1
kind: "cloud_service"
name: "OneCLI"
aliases: []
summary: "Secret manager for AI agents: a vault plus outbound proxy that injects service credentials into sandbox requests so no API key ever enters an agent sandbox."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "free-tier", "open-source", "self-hosted", "secrets", "y-combinator"]
maintainer:
  name: "OneCLI"
  type: "company"
  url: "https://onecli.sh"
external_ids:
  github_repo: "onecli/onecli"
links:
  official_site: "https://onecli.sh"
  documentation: "https://onecli.sh/docs"
  repository: "https://github.com/onecli/onecli"
  changelog: null
  pricing: "https://onecli.sh/pricing"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Credit-priced requests (1 credit per request, blocked requests and seats free on every plan); the vault/proxy is open source and free to self-host."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month; 5,000 credits/month, requests stop at the limit."
    - name: "Developer"
      price_usd_month: 20
      summary: "$20/month; 50,000 credits/month, then $3 per 5,000 extra credits, automatic top-up."
    - name: "Pro"
      price_usd_month: 90
      summary: "$90/month; 250,000 credits/month, then $2 per 5,000 extra credits, automatic top-up."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom volume pricing, SSO and a contract."
platforms: ["cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted vault rolls continuously; vault and proxy are Apache-2.0 open source on GitHub and free to run on your own servers."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 3.4.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Coding agents run in sandboxes (E2B, Daytona, Docker, any Linux) and need GitHub/Stripe/Anthropic-style keys without copying secrets into every sandbox."
      evidence_ids: ["ev-001"]
    - statement: "You want one CLI grant (`onecli grant`) instead of exporting GITHUB_TOKEN-style variables before each agent run."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your agents run in trusted local environments where plain environment variables are already acceptable and centrally logged."
      evidence_ids: ["ev-001"]
    - statement: "You need SSO-gated vault access on a self-serve plan; SSO is Enterprise-only on hosted pricing."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "One vault plus policy-checked proxy injection for many sandboxes, traded against per-request credit pricing on hosted plans (self-hosting is Apache-2.0 free)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:posthog
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:supabase
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:unsloth
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:archil
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:assistant-ui
    relation: works_with
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["vault_credentials", "outbound_proxy", "secrets_from_connected_vaults"]
  trust_notes: "Keys stay in the vault and are added by the proxy on the way out, with policy checked and calls logged per the homepage; grant only the services each sandbox needs, review proxy logs, and prefer self-hosting where credential custody must stay in-house."
evidence:
  - id: "ev-001"
    claim: "Official OneCLI site describes a vault and proxy that add keys to outbound requests so no key enters a sandbox, with one-command grants for agents; it states backing by Y Combinator and SOC 2 Type II."
    source_url: "https://onecli.sh"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0 (5,000 credits/month), Developer $20 (50,000), Pro $90 (250,000), and Enterprise custom, with blocked requests and seats free."
    source_url: "https://onecli.sh/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists OneCLI (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/onecli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub LICENSE for onecli/onecli is the Apache License 2.0 text (fetched from the repository LICENSE file, 2026-12-12)."
    source_url: "https://raw.githubusercontent.com/onecli/onecli/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:posthog for tech:onecli: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:supabase for tech:onecli: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:unsloth for tech:onecli: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:archil for tech:onecli: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:assistant-ui for tech:onecli: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:onecli: versions.latest_stable (source: https://github.com/onecli/onecli/releases/tag/v3.4.0).'
    source_url: https://github.com/onecli/onecli/releases/tag/v3.4.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact proxy protocol/policy-rule surface and vault integrations beyond the homepage list were not pinned here; check official docs before routing production credentials."
  - "SOC 2 Type II is stated on the homepage; the underlying report itself was not inspected for this record."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["credential-injecting outbound proxy", "CLI (`onecli grant`)", "hosted vault"]
  auth_methods: ["account_login", "sso"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type II (stated on official homepage)"]
  sla_uptime: null
  free_tier_limits: "Free: 5,000 credits/month, requests stop at limit; self-hosted Apache-2.0 is free (per pricing page)."
  data_portability: "Vault/proxy are Apache-2.0 on GitHub, so credentials and policy can move to a self-hosted deployment; hosted credit/log state is OneCLI-managed."
---

# OneCLI

## Overview
OneCLI is a secret manager built for AI agents: credentials live in its vault, the agent's sandbox holds no keys, and its proxy checks policy, injects the key into outbound requests, and logs the call. It works with Claude Code, Codex, Cursor, and other command-running agents, and connects to existing vaults such as 1Password and Bitwarden. The vault and proxy are Apache-2.0 open source; hosted plans meter requests in credits.

## When to use
- Coding agents run in sandboxes (E2B, Daytona, Docker, any Linux) and need GitHub/Stripe/Anthropic-style keys without copying secrets into every sandbox.
- You want one CLI grant (`onecli grant`) instead of exporting GITHUB_TOKEN-style variables before each agent run.

## When to avoid
- Your agents run in trusted local environments where plain environment variables are already acceptable and centrally logged.
- You need SSO-gated vault access on a self-serve plan; SSO is Enterprise-only on hosted pricing.

## Installation and setup
Hosted: create an account at app.onecli.sh. Locally: `curl -fsSL onecli.sh/start | sh` (macOS/Linux) or the PowerShell installer on Windows; self-hosting uses `curl -fsSL onecli.sh/install | sh` per the homepage and self-hosting guide.

```bash
curl -fsSL onecli.sh/start | sh          # macOS and Linux (local client)
curl -fsSL onecli.sh/install | sh        # self-host vault/proxy on your servers
```

## Configuration and usage
Run `onecli grant` so the agent can reach a service with no key in the sandbox; the proxy adds the credential outbound. Blocked requests are free and seats are free on every hosted plan.

## Limitations and trade-offs
- Hosted cost scales with request credits (Developer $20/50k credits, Pro $90/250k); high-volume agent traffic favors Pro top-up rates or self-hosting.
- SSO and contracts are Enterprise-only on the hosted pricing table.
- The one-command install scripts run publisher-provided shell code; pin/review them in locked-down environments.

## Security and trust
- No key enters the sandbox: the proxy checks policy, injects from the vault, and logs each call, so a compromised sandbox never holds the credential itself.
- Homepage states SOC 2 Type II; scope grants per service/sandbox and audit proxy logs like production credential use.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | onecli.sh | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | onecli.sh/pricing | 2026-12-12 |
| `ev-003` | YC listing for OneCLI (per triage verification) | ycombinator.com/companies/onecli | 2026-12-12 |
| `ev-004` | Fetched LICENSE text (see claim in frontmatter) | github.com/onecli/onecli | 2026-12-12 |

**Unknowns:** Exact proxy protocol/policy-rule surface and vault integrations beyond the homepage list were not pinned here; check official docs before routing production credentials. SOC 2 Type II is stated on the homepage; the underlying report itself was not inspected for this record.
