---
schema_version: "2.0.0"
id: "tech:raml"
record_revision: 1
kind: "engineering_resource"
name: "RAML"
aliases: ["RESTful API Modeling Language"]
summary: "RESTful API Modeling Language specification for designing APIs with YAML-based resource types, traits, data types, and reusable fragments."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-standard", "api-first", "documentation"]
maintainer: {name: "MuleSoft", type: "company", url: "https://raml.org"}
links: {official_site: "https://raml.org", documentation: null, repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Specification document; tooling licences vary by implementation."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["cross-platform"]
languages: []
software_status:
  state: "maintenance"
  replaced_by: null
  note: "RAML remains used in MuleSoft-centred ecosystems; OpenAPI is the more common general choice for new APIs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You design an API in the RAML ecosystem and need resource types, traits, and reusable fragments.", evidence_ids: ["ev-002"]}
    - {statement: "Your organization standardizes API design on RAML tooling and MuleSoft workflows.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need the most widely supported contract format for new public APIs; OpenAPI fits better.", evidence_ids: ["ev-002"]}
    - {statement: "Your tooling chain only understands OpenAPI or GraphQL schemas.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "RAML models reusable API design fragments richly, traded against a narrower modern tooling ecosystem than OpenAPI.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "resource:openapi-specification", relation: "alternative_to", status: "conditional", conditions: "OpenAPI is the broadly adopted HTTP API description format; RAML is the earlier YAML modelling alternative.", evidence_ids: ["ev-002"]}
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "RAML is a specification, not executable code: validate generated clients and servers, and do not trust API descriptions from untrusted sources as code."
evidence:
  - {id: "ev-001", claim: "raml.org presents RAML as the RESTful API Modeling Language specification; exact specification licence terms were not pinned here.", source_url: "https://raml.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The RAML specification describes YAML-based resources, types, traits, overlays, and reusable fragments for API design.", source_url: "https://raml.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official site presents RAML as a simple but powerful syntax for modelling APIs in easy-to-read plain text; no price is stated on the official page. (accessed 2026-12-12).", "source_url": "https://raml.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact RAML specification licence terms were not pinned in this revision."
  - "Exact current RAML workgroup stewardship was not pinned in this revision."
spec:
  resource_subtype: "open_standard"
  format: "YAML-based API specification language"
  intended_audience: "API designers, architects, and developers"
  spec_version: "1.0"
  standard_body: null
  last_major_update: null
---
# RAML

## Overview
RAML is a specification language for RESTful APIs.
APIs are modelled in YAML with resource types and traits.
Data types describe payloads in reusable fragments.
Overlays and libraries share design decisions across APIs.
RAML predates OpenAPI dominance in HTTP contract tooling.
MuleSoft-centred estates still model APIs with RAML.

For evaluation, compare RAML against the fit, licence, and platform conditions recorded in the frontmatter.
Recorded platforms are ["cross-platform"], with languages [].
The decision usually turns on fit and operating cost rather than feature lists alone.

## When to use
- API design in RAML-standardized organizations.
- Reusable resource types and traits across many APIs.
- MuleSoft ecosystem projects modelling contracts first.
- Fragment libraries for consistent API design patterns.
- See the fit evidence IDs in the frontmatter for the documented basis.

- Recorded licence position: spdx: null (see the licence evidence in the frontmatter).
- Platform fit: ["cross-platform"] environments matching the languages listed above.

## When to avoid
- New public APIs needing universal OpenAPI tooling support.
- GraphQL-first APIs where schema languages differ.
- Teams without RAML-trained designers or generators.
- APIs needing the largest client-generation ecosystem.

- Environments outside the recorded platforms need a different record or companion tooling.
- Teams that cannot accept the unknowns listed at the end of this record should verify them first.

## Installation and setup
There is no runtime to install for the specification.
Adopt a RAML parser or modelling tool for your editor:

```bash
# No runtime to install: author RAML 1.0 YAML
# and validate it with your RAML tooling.
```

Pin the exact version you deploy and record it with your lockfile or deployment manifest.
Verify downloads or packages come from the official source linked in the frontmatter.
Test the pinned build in staging before promoting it to production.
- Record the installation source and version in your project documentation.
- Keep a clean-environment reinstall in your release checklist.

## Configuration and usage
Model one resource in RAML 1.0 YAML:

```yaml
#%RAML 1.0
title: Orders API
version: v1
/orders:
  get:
    description: List orders
    responses:
      200:
        body:
          application/json:
            type: array
```
Reuse types and traits through library fragments.
Generate clients or docs with RAML-capable tooling.

- Keep secrets and credentials out of examples copied into production configuration.
- Re-test the pinned version after framework or runtime upgrades.
- Document the local setup so a second operator can reproduce the build.
Keep this example aligned with the pinned major documented in Version notes.

## Limitations and trade-offs
- Tooling support is narrower than OpenAPI today.
- RAML expertise is concentrated in MuleSoft estates.
- Conversion to OpenAPI loses some fragment modelling.
- Specification stewardship is less visible than OpenAPI.

- Exact RAML specification licence terms were not pinned in this revision.
- Exact current RAML workgroup stewardship was not pinned in this revision.

## Security and trust
- RAML documents themselves do not execute code.
- Treat generated clients and servers as code to review.
- Do not load untrusted overlays or libraries blindly.
- License claims are evidenced by ev-001; product claims by ev-002.

- Review the evidence links in the frontmatter before trusting licence or pricing claims.
- Re-check upstream advisories for the pinned version before each release.
- Treat the unknowns below as open checks, not as confirmed negatives.

## Version notes
- RAML 1.0 is the specification line recorded here.
- Pin parser and generator versions per API project.
- Exact stewardship details are not pinned where unverified; see Unknowns.
- Revalidate generated artifacts after tool upgrades.

- Review this record before the 180-day verification interval elapses.
- Major migrations should be rehearsed on a copy of real configuration first.
- Exact latest-stable versions are intentionally not invented where unverified.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | RAML is presented at raml.org as an API modelling specification; licence not pinned here. | https://raml.org/ | 2026-12-11 |
| `ev-002` | RAML models APIs in YAML with types, traits, and fragments. | https://raml.org/ | 2026-12-11 |

**Unknowns:** Exact RAML specification licence terms were not pinned in this revision.
Exact current RAML workgroup stewardship was not pinned in this revision.
