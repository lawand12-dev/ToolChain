---
schema_version: "2.0.0"
id: "tech:openhack"
record_revision: 1
kind: "cloud_service"
name: "OpenHack"
aliases: []
summary: "AI security engineer platform that scans codebases with AI, manages and autofixes vulnerabilities, reviews PRs for security, and reports secret/supply-chain risk."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["managed-saas", "free-tier", "security", "sast", "vulnerability-scanning", "code-review", "y-combinator"]
maintainer:
  name: "OpenHack"
  type: "company"
  url: "https://openhack.com"
links:
  official_site: "https://openhack.com"
  documentation: "https://openhack.com/docs"
  repository: null
  changelog: null
  pricing: "https://openhack.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free pay-as-you-go tier with usage beyond included allowances; Enterprise is custom with pooled AI credits at custom allowances/rates."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free (Pay as you go)"
      price_usd_month: 0
      summary: "$0; 1 project, 5 free PR security reviews/month, 1 free full scan (one-time), basic SCA, OpenHack CLI access."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; unlimited repos/projects/read-only users, AI codebase scanning (Mythos), vuln management/autofix, SSO/SAML, audit logs, BYO infra/key, custom SLA."
platforms: ["cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted platform plus CLI; pricing page displays SOC2/HIPAA/GDPR compliance report badges via its trust site."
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
    - statement: "You ship fast and want AI codebase scanning, vulnerability management with autofix PRs, and security review on pull requests without hiring a large AppSec team."
      evidence_ids: ["ev-001"]
    - statement: "You need secret scanning (including git history), SBOM export, malicious-dependency detection, and compliance reports (SOC2/HIPAA/GDPR) in one platform."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Code cannot leave your VPC even for scanning and the Enterprise BYO-infrastructure option does not fit — self-host SAST/SCA tooling instead."
      evidence_ids: ["ev-001"]
    - statement: "You only need dependency CVE alerts on a package manager, with no codebase scanning, PR review, or autofix workflow."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Always-on AI scanning plus autofix and PR reviews in one platform, traded against custom Enterprise pricing/pooled AI-credit rates and sending code context to a vendor platform (mitigated by BYO options)."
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
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["repository_access", "outbound_https"]
  trust_notes: "Codebase scanning sends repository context to the platform (Enterprise allows bring-your-own infrastructure/key and custom data residency): start with the free tier on a non-sensitive repo, review autofix PRs like any other change, and confirm retention terms before enterprise rollout."
evidence:
  - id: "ev-001"
    claim: "Official OpenHack pricing page describes an AI codebase-scanning and vulnerability-management platform with PR security reviews, secret scanning, supply-chain analysis, and an 'always on AI security engineer' footer."
    source_url: "https://openhack.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free (Pay as you go) at $0 with 1 project and 5 free PR reviews/month, and Enterprise at custom pricing with pooled AI credits."
    source_url: "https://openhack.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists OpenHack (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/openhack"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:openhack: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:openhack: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:openhack: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:openhack: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:openhack: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:openhack: license.spdx (source: https://openhack.com/pricing).'
    source_url: https://openhack.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Enterprise/workload rates beyond the free allowances are custom and were not pinned here; obtain a quote for scan/PR-review volume."
  - "Exact model-routing and data-retention behavior for AI scanning was not pinned here; check official docs/privacy terms before connecting production repositories."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["web platform", "CLI", "GitHub/Slack/Linear integrations"]
  auth_methods: ["account_login", "sso", "saml"]
  regions_summary: "Enterprise offers custom data residency (per pricing page)"
  compliance_certifications: ["SOC2, HIPAA, GDPR compliance reports (Enterprise, per comparison table)"]
  sla_uptime: "Enterprise offers custom SLA with priority phone/email support"
  free_tier_limits: "Free: 1 project, 5 free PR reviews/month, 1 free one-time full scan, basic SCA (per pricing page)."
  data_portability: "Findings export as SBOM/reports and fixes land as PRs in your repos; project context, AI-credit pools, and history are OpenHack-managed."
---

# OpenHack

## Overview
OpenHack positions itself as an always-on AI security engineer: AI codebase scanning (with its Mythos offering on Enterprise), AI vulnerability management and autofix that opens fix PRs, PR security reviews, secret scanning including git history, and supply-chain analysis with SBOM export. Enterprise adds model choice with no lock-in, SSO/SAML with audit logs and advanced RBAC, custom data residency, on-premise/BYO-infrastructure deployment, and BYOK.

## When to use
- You ship fast and want AI codebase scanning, vulnerability management with autofix PRs, and security review on pull requests without hiring a large AppSec team.
- You need secret scanning (including git history), SBOM export, malicious-dependency detection, and compliance reports (SOC2/HIPAA/GDPR) in one platform.

## When to avoid
- Code cannot leave your VPC even for scanning and the Enterprise BYO-infrastructure option does not fit — self-host SAST/SCA tooling instead.
- You only need dependency CVE alerts on a package manager, with no codebase scanning, PR review, or autofix workflow.

## Installation and setup
Get started free (1 project, CLI access) at app.openhack.com and connect a repository; Enterprise onboarding is guided via demo. GitHub, Slack, Linear, Vanta, and CLI integrations are listed on the pricing comparison.

## Configuration and usage
Run the free full scan and monthly PR reviews first; Enterprise pools AI credits org-wide at custom allowances/rates. Choose any model (no model lock-in) and scope repositories/projects/users per your RBAC model.

## Limitations and trade-offs
- Only two tiers are published: Free (PAYG, 1 project, 5 PR reviews/month, one-time full scan) and Enterprise custom — no self-serve mid-tier dollars were shown.
- Beyond free allowances, usage is pay-as-you-go/custom, so scan volume drives cost on Enterprise pooled credits.
- Several headline capabilities (AI autofix, business-impact prioritization, false-positive filtering) are marked Enterprise-only in the comparison.

## Security and trust
- Autofix opens pull requests rather than pushing to protected branches; keep required reviews/CI on fix PRs and audit logs on Enterprise.
- Enterprise supports SSO/SAML, audit logs, advanced RBAC, custom data residency, BYOK, and on-premise deployment — use these controls where repository sensitivity requires them.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | openhack.com/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | openhack.com/pricing | 2026-12-12 |
| `ev-003` | YC listing for OpenHack (per triage verification) | ycombinator.com/companies/openhack | 2026-12-12 |

**Unknowns:** Enterprise/workload rates beyond the free allowances are custom and were not pinned here; obtain a quote for scan/PR-review volume. Exact model-routing and data-retention behavior for AI scanning was not pinned here; check official docs/privacy terms before connecting production repositories. Hosted service license identifier recorded as unknown per record policy.
