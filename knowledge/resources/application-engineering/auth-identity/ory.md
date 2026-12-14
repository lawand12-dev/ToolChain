---
schema_version: "2.0.0"
id: "tech:ory"
record_revision: 1
kind: "cloud_service"
name: "ORY Stack"
aliases: ["Ory", "ORY Hydra ecosystem"]
summary: "Open-source OAuth2/OIDC and identity infrastructure (Hydra, Kratos, Keto, Oathkeeper) for building login, consent, and permissions systems."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["self-hosted", "auth", "api-first", "security"]
maintainer: {name: "ORY", type: "company", url: "https://www.ory.sh"}
external_ids: {github_repo: "ory/hydra"}
links: {official_site: "https://www.ory.sh", documentation: "https://www.ory.sh/docs/", repository: "https://github.com/ory/hydra", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "ORY combines open-source components with paid enterprise/cloud offerings; confirm current ORY stack pricing and component licensing before budgeting."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Ory Network Developer
      price_usd_month: 0
      summary: Free; usage-based pricing with no included usage charges; 1 member, 2 development environments.
    - name: Ory Network Production
      price_usd_month: null
      summary: $770/year; usage-based, with $21.00 included monthly credit; 1 production environment, 3 staging environments, and 5 development environments.
    - name: Ory Network Growth
      price_usd_month: null
      summary: $9,350/year; usage-based, with $255.00 included monthly credit; 2 production environments, 5 staging environments, and 20 development environments.
    - name: Ory Network Enterprise
      price_usd_month: null
      summary: Custom pricing; usage-based, with enterprise usage pricing on request; custom production, staging, and development environment limits; includes multi-region deployments and a 99.99% uptime SLA.
    - name: Ory Continuous Security License
      price_usd_month: null
      summary: Custom quote; self-hosted plan for continuous CVE patch delivery with guaranteed CVE resolution SLAs.
    - name: Ory Enterprise License
      price_usd_month: null
      summary: Custom quote; self-hosted plan with full hosting control, multi-region deployment flexibility, premium enterprise integrations, and support with SLAs.
platforms: ["linux", "macos", "windows", "cloud", "browser"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2016-08-09'
    - major: '1'
      status: eol
      released_at: '2019-06-27'
      snapshot_path: "knowledge/versions/tech-ory/1.md"
      migration_url: "https://api.github.com/repos/ory/hydra/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2022-10-27'
    - major: '25'
      status: unknown
      released_at: '2025-11-07'
    - major: '26'
      status: current
      released_at: '2026-03-20'
fit:
  use_when:
    - {statement: "You build OAuth2/OIDC login and consent flows with Hydra, identity/user flows with Kratos, and permissions with Keto.", evidence_ids: ["ev-002"]}
    - {statement: "You want composable, API-first identity infrastructure you self-host or run via ORY cloud/enterprise.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a single batteries-included IAM admin product rather than composable identity components.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot operate multiple identity services (Hydra/Kratos/Keto) and their datastores.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "ORY's composable Hydra/Kratos/Keto model is powerful, but stack-wide licensing is mixed (Hydra Apache-2.0 is only one component) and operations span several services.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:keycloak", relation: "alternative_to", status: "conditional", conditions: "Keycloak is an integrated IAM server; ORY composes separate Hydra (OAuth2/OIDC), Kratos (identity), and Keto (permissions) services.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:auth0", relation: "alternative_to", status: "conditional", conditions: "Auth0 is a managed identity SaaS; ORY is composable open-source/enterprise identity infrastructure you integrate and operate.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:clerk", relation: "alternative_to", status: "conditional", conditions: "Clerk is a hosted frontend-first auth product; ORY provides backend identity/OAuth infrastructure components.", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "ORY components issue tokens and store identities: use short-lived clients/secrets, TLS everywhere, least-privilege admin APIs, and patch each component."
evidence:
  - {id: "ev-001", claim: "Ory Hydra is Apache-2.0 in ory/hydra, but the ORY Stack spans multiple components with differing terms, so no single SPDX identifier is claimed for the stack here.", source_url: "https://github.com/ory/hydra/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official ORY Hydra repository and ORY documentation describe Hydra as an OpenID Certified OAuth2/OIDC server within the ORY identity stack.", source_url: "https://www.ory.sh/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms ory/hydra latest stable version 26.2.0 and license Apache-2.0 (accessed 2026-12-12).","source_url":"https://github.com/ory/hydra/releases/tag/v26.2.0","source_tier":"tier2_registry_advisory","version_scope":"26.2.0","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Spectrum from free OSS self-hosted Ory, to Ory Enterprise License for self-hosted production and Ory Network managed SaaS (a SaaS plan shown at $770/year), per official Ory pricing page. (accessed 2026-12-12).", "source_url": "https://www.ory.sh/pricing", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ory: versions.tracked_majors (source: https://github.com/ory/hydra/releases).'
    source_url: https://github.com/ory/hydra/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:ory: pricing.tiers (source: https://www.ory.com/pricing).'
    source_url: https://www.ory.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-007
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/ory/hydra/releases?per_page=100&page=1). github releases ory/hydra: major 0 last tag v0.11.14 published 2018-07-09; major 2 first tag v2.0.1 pu…'
    source_url: https://api.github.com/repos/ory/hydra/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable versions per ORY component (Hydra/Kratos/Keto/Oathkeeper) were not verified in this revision."
  - "Stack-wide licensing per component and ORY Enterprise/Cloud pricing were not pinned in this revision; only Hydra Apache-2.0 is evidenced (ev-001)."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "OAuth 2.0", "OpenID Connect", "Identity APIs"]
  auth_methods: ["oauth2", "oidc", "passwordless", "mfa", "social_login"]
  free_tier_limits: null
  data_portability: "Identities and consent data live in your Hydra/Kratos deployments; export via component APIs before any cloud migration."
---

# ORY Stack

## Overview
ORY Stack is composable identity infrastructure: Hydra is an OAuth2/OIDC server handling login/consent and tokens, Kratos provides identity and user lifecycles, Keto provides relationship-based permissions, and Oathkeeper is a gateway. Applications combine the components their flows need instead of one monolithic IAM. Licensing is mixed across the stack; Hydra's Apache-2.0 terms are evidenced here, but no single stack-wide SPDX is claimed.

## When to use
- OAuth2/OIDC providers with custom login/consent UIs powered by Hydra.
- Identity, permissions, and gateway systems composed from Kratos/Keto/Oathkeeper.

## When to avoid
- Teams wanting one integrated IAM admin console (Keycloak) or pure SaaS auth (Auth0/Clerk).
- Products unable to operate several identity services and datastores.

## Installation and setup
Run Hydra locally in dev mode with Docker to prototype OAuth2/OIDC flows:
```bash
docker run -d --name hydra -p 4444:4444 -p 4445:4445 oryd/hydra:v2.2.0 serve all --dev
```

## Configuration and usage
Register a confidential OAuth client against a local Hydra instance:
```bash
curl -s http://localhost:4445/admin/clients \
  -H "Content-Type: application/json" \
  -d '{"client_id":"my-app","grant_types":["authorization_code"],"response_types":["code"], "redirect_uris":["http://localhost:3000/callback"]}' 
```

## Limitations and trade-offs
- Mixed stack licensing: do not assume every ORY component is Apache-2.0; Hydra is evidenced, the stack is not.
- Operations span multiple services, datastores, migrations, and secrets.
- Login/consent UIs are yours to build; libraries like Clerk/Keycloak themes are not included.

## Security and trust
- ORY components issue tokens and store identities: use short-lived clients/secrets, TLS everywhere, least-privilege admin APIs, and patch each component.
- Keep Hydra admin APIs on private networks and mint short-lived, audience-scoped tokens.
- License status is unknown stack-wide in SPDX terms (see ev-001 for Hydra only); product claims are evidenced by ev-002.

## Version notes
- ORY components (Hydra, Kratos, Keto) version independently; pin compatible component versions and follow each release train.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Ory Hydra is Apache-2.0 in ory/hydra, but the ORY Stack spans multiple components with differing terms, so no single SPDX identifier is claimed for the stack here. | https://github.com/ory/hydra/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official ORY Hydra repository and ORY documentation describe Hydra as an OpenID Certified OAuth2/OIDC server within the ORY identity stack. | https://www.ory.sh/docs/ | 2026-12-11 |

**Unknowns:** Exact latest stable versions per ORY component (Hydra/Kratos/Keto/Oathkeeper) were not verified in this revision. Stack-wide licensing per component and ORY Enterprise/Cloud pricing were not pinned in this revision; only Hydra Apache-2.0 is evidenced (ev-001).
