---
schema_version: "2.0.0"
id: "tech:sparkles"
record_revision: 1
kind: "cloud_service"
name: "Sparkles"
aliases: []
summary: "Shared online development environment where team members run CLI coding agents (Claude Code, Codex, OpenCode) in isolated cloud sandboxes and ship the results as pull requests."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["managed-saas", "free-tier", "coding-agent", "sandbox", "y-combinator"]
maintainer:
  name: "Sparkles"
  type: "company"
  url: "https://sparkles.dev"
links:
  official_site: "https://sparkles.dev"
  documentation: https://docs.sparkles.dev/
  repository: null
  changelog: null
  pricing: "https://sparkles.dev/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Credit plans shared across the organization: one credit equals $0.10 of model inference, unused credits roll over, annual billing includes 2 months free."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Credits"
      price_usd_month: 50
      summary: "$50/month for 500 credits/month, shared org-wide; bigger plans (up to 20,000 credits at $1,800/month per homepage FAQ) reduce per-credit price up to 10%."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom; SAML SSO/SCIM, VPC or self-hosted deployment, invoicing/custom volume pricing, dedicated support, security review and DPA."
platforms: ["browser", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted environment rolls continuously; first organization receives 100 free credits with no credit card required."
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
    - statement: "Non-engineers and engineers on one team should each be able to start a run and ship a reviewable PR without a local IDE setup."
      evidence_ids: ["ev-001"]
    - statement: "You want a choice of real CLI agents (Claude Code, Codex, OpenCode) and models in one shared, org-credited workspace."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a single-developer local IDE experience rather than a shared hosted environment (the homepage contrasts Sparkles with one-engineer IDEs)."
      evidence_ids: ["ev-001"]
    - statement: "Your repositories or secrets cannot leave your own infrastructure and you cannot use the Enterprise VPC/self-hosted deployment."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Whole-team sandbox agents with org-shared credits and live streaming, traded against credit-metered inference costs and repository code/secrets syncing to Sparkles sandboxes."
      evidence_ids: ["ev-002"]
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
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["github_token", "sandbox_secrets_sync", "outbound_https"]
  trust_notes: "Agents run in disposable cloud sandboxes and can only propose changes as pull requests; the homepage states secrets sync from Doppler/Infisical vaults, model API keys never enter the sandbox, and stored tokens are encrypted AES-256 at rest with TLS 1.3 in transit."
evidence:
  - id: "ev-001"
    claim: "Official Sparkles site describes an online development environment where agents work in isolated sandboxes on existing GitHub repositories and hand back reviewable pull requests; it lists Y Combinator among backers."
    source_url: "https://sparkles.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists a Credits plan at $50/month for 500 credits (1 credit = $0.10 of inference, rollover, annual 2 months free) and Enterprise custom."
    source_url: "https://sparkles.dev/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Sparkles (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/sparkles"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:sparkles: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:sparkles: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:sparkles: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:sparkles: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:sparkles: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:sparkles: links.documentation (source: https://docs.sparkles.dev/).'
    source_url: https://docs.sparkles.dev/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:sparkles: license.spdx (source: https://sparkles.dev/pricing).'
    source_url: https://sparkles.dev/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact credit consumption per model/agent runtime beyond the $0.10-per-credit definition was not pinned here; check official pricing before budgeting team usage."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["web app", "Slack integration", "GitHub pull-request workflow"]
  auth_methods: ["web_account_login", "saml_sso", "scim"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "First organization: 100 free credits, no credit card required (per pricing page)."
  data_portability: "Changes land as GitHub pull requests; sandboxes are disposable and org project/credit state is Sparkles-managed."
---

# Sparkles

## Overview
Sparkles connects to your GitHub repositories, creates an isolated cloud sandbox per project, and runs a real CLI coding agent (Claude Code, Codex, or OpenCode) whose commands and edits stream live to the browser or Slack. Finished work returns as a draft or ready pull request, with your CI checks, reviews, and branch protections unchanged. Its homepage FAQ contrasts it with single-engineer IDEs and from-scratch app builders: it works on repositories you already have and is shared with the whole organization.

## When to use
- Non-engineers and engineers on one team should each be able to start a run and ship a reviewable PR without a local IDE setup.
- You want a choice of real CLI agents (Claude Code, Codex, OpenCode) and models in one shared, org-credited workspace.

## When to avoid
- You need a single-developer local IDE experience rather than a shared hosted environment (the homepage contrasts Sparkles with one-engineer IDEs).
- Your repositories or secrets cannot leave your own infrastructure and you cannot use the Enterprise VPC/self-hosted deployment.

## Installation and setup
Sign up (first organization gets 100 free credits, no card), import a GitHub repository, and start a run from the web app or by @mentioning Sparkles in Slack.

## Configuration and usage
Pick the agent and model per run; credits are shared across the organization and consumed at each model's actual inference price (1 credit = $0.10). Connect integrations once (3,000+ listed) and every agent run gets them without per-run setup.

## Limitations and trade-offs
- Costs meter through credits at real inference prices; heavy multi-agent usage draws the shared org balance, though unused credits roll over.
- At least one team member needs a GitHub account with repository access; other members are simply invited.
- VPC/self-hosted deployment, SAML SSO/SCIM, and invoicing are Enterprise-only.

## Security and trust
- Sandboxed runs can only propose changes as pull requests, so production is reached only through your normal review/CI/merge path.
- Per the homepage, secrets sync from Doppler/Infisical, model API keys never enter the sandbox, and stored tokens use AES-256 at rest and TLS 1.3 in transit.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | sparkles.dev | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | sparkles.dev/pricing | 2026-12-12 |
| `ev-003` | YC listing for Sparkles (per triage verification) | ycombinator.com/companies/sparkles | 2026-12-12 |

**Unknowns:** Exact credit consumption per model/agent runtime beyond the $0.10-per-credit definition was not pinned here; check official pricing before budgeting team usage. Hosted service license identifier recorded as unknown per record policy.
