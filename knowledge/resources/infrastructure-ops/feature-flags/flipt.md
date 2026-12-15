---
schema_version: "2.0.0"
id: "tech:flipt"
record_revision: 2
kind: "cloud_service"
name: "Flipt"
aliases: []
summary: "Git-native open-source feature-flag service (GPL-3.0 server, MIT clients) with REST/gRPC APIs, real-time updates, and a hosted Pro tier billed flat at $200/month."
primary_category: "infrastructure-ops"
subcategory: "feature-flags"
tags: ["managed-saas", "self-hosted", "open-source", "feature-flags", "api-first", "free-tier"]
maintainer:
  name: "Flipt"
  type: "company"
  url: "https://flipt.io"
external_ids:
  github_repo: "flipt-io/flipt"
links:
  official_site: "https://flipt.io"
  documentation: "https://docs.flipt.io/"
  repository: "https://github.com/flipt-io/flipt"
  changelog: "https://github.com/flipt-io/flipt/releases"
  pricing: "https://flipt.io/pricing"
  security_advisories: null
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open Source is free forever to self-host; hosted Flipt Pro is listed at a flat $200/month with no per-seat fees on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Open Source"
      price_usd_month: 0
      summary: "Free forever self-hosted: unlimited feature flags, Git-native workflows, real-time updates, REST & gRPC APIs."
    - name: "Pro"
      price_usd_month: 200
      summary: "Flat $200/month hosted, no per-seat fees; everything in Open Source (official pricing page accessed 2026-12-12)."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "GPL-3.0 server with MIT-licensed client SDKs per the repository README; hosted Pro is a separate commercial tier."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.14.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2019-02-16'
    - major: '1'
      status: unknown
      released_at: '2020-10-31'
    - major: '2'
      status: current
      released_at: '2025-08-12'
fit:
  use_when:
    - statement: "You want feature flags as Git-managed code with REST/gRPC evaluation and real-time updates, self-hosted or on the hosted Pro tier."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You need a full experimentation/analytics suite, or your license policy cannot accept GPL-3.0 terms for the server component."
      evidence_ids: ["ev-001", "ev-003"]
  tradeoffs:
    - statement: "Git-native flag definitions review like code, traded against GPL-3.0 server obligations and a smaller hosted feature set than LaunchDarkly."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:launchdarkly"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Git-native open-source flag service alternative to LaunchDarkly SaaS, with flat-price hosted Pro."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-003"]
  - target_id: "tech:openfeature"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flipt documentation provides an OpenFeature integration overview for Flipt."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flipt v2 storage documentation states Flipt v2 stores all of its resources in git repositories."
    status: "verified"
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scope tokens per environment/service, review flag files in pull requests like production config, and pin the Flipt server and SDK versions you deploy."
evidence:
  - id: "ev-001"
    claim: "The flipt-io/flipt LICENSE is the GNU GPL version 3 text; the repository README states the client/Go SDK code is MIT-licensed."
    source_url: "https://github.com/flipt-io/flipt/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Flipt pricing lists Open Source free forever and Flipt Pro at $200/month flat with no per-seat fees."
    source_url: "https://flipt.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Flipt v2 documentation is the documentation home for the Git-native feature-flag service and its APIs/SDKs."
    source_url: "https://docs.flipt.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases page latest release was v2.14.2 when accessed on 2026-12-12."
    source_url: "https://github.com/flipt-io/flipt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.14.2"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official flipt-io/flipt releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/flipt-io/flipt/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official flipt-io/flipt releases page lists versioned releases used to classify tracked majors."
    source_url: "https://github.com/flipt-io/flipt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Flipt documentation provides an overview of OpenFeature and Flipt OpenFeature integrations."
    source_url: "https://docs.flipt.io/v2/integration/openfeature"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Flipt storage documentation states Flipt v2 stores all of its resources in git repositories."
    source_url: "https://docs.flipt.io/v2/configuration/storage.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Hosted Pro plan limits beyond the pricing-page summary were not pinned here."
  - "Only-vs-or-later GPL grant wording beyond the GPLv3 LICENSE text was not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "gRPC"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Open Source self-hosted: unlimited feature flags, free forever"
  data_portability: "Flag definitions live in Git as code and are portable; namespaces/history need re-creation elsewhere"
---

# Flipt

## Overview
Flipt is a Git-native open-source feature-flag service: flags, segments, and rules are declared in version-controlled files and evaluated through REST/gRPC APIs with real-time updates. The server is GPL-3.0 licensed while client SDK code is MIT; Flipt also sells a flat-priced hosted Pro tier, so this entry is classified as a cloud service.

## When to use
- You want feature flags as Git-managed code with REST/gRPC evaluation and real-time updates, self-hosted or on the hosted Pro tier.

## When to avoid
- You need a full experimentation/analytics suite, or your license policy cannot accept GPL-3.0 terms for the server component.

## Installation and setup
Run the Flipt server (official Docker image or hosted Pro), then point an SDK at it. Example with the official container image:

```bash
docker run -v "${PWD}:/etc/flipt" -p 8080:8080 ghcr.io/flipt-io/flipt:latest
```

## Configuration and usage
Define flags in a Git-tracked file (for example `flags/checkout.yml`), review changes via pull request, and evaluate from application code with an SDK:

```yaml
namespace: production
flags:
  - key: new-checkout
    enabled: true
```

## Limitations and trade-offs
- Git-native definitions are auditable but put flag-change throughput through your repo/review process.
- The GPL-3.0 server license applies to the service component; the MIT client license does not change that.

## Security and trust
- Scope tokens per environment/service and keep them in secret storage.
- Review flag files in pull requests like production config; pin server and SDK versions you deploy.

## Version notes
- Self-hosted releases are pinned here at `2.14.2` from the GitHub releases page (accessed 2026-12-12); the hosted tier rolls separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | flipt-io/flipt LICENSE is GPLv3 text; README states client/Go SDK code is MIT. | github.com | 2026-12-12 |
| `ev-002` | Official pricing lists Open Source free forever and Pro at $200/month flat. | flipt.io | 2026-12-12 |
| `ev-003` | Official Flipt v2 docs are the documentation home for the service and APIs/SDKs. | docs.flipt.io | 2026-12-12 |
| `ev-004` | GitHub releases latest was v2.14.2 when accessed. | github.com | 2026-12-12 |

**Unknowns:** Hosted Pro plan limits beyond the pricing-page summary were not pinned here. Only-vs-or-later GPL grant wording beyond the GPLv3 LICENSE text was not pinned here.
