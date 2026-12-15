---
schema_version: "2.0.0"
id: "resource:realworld"
record_revision: 2
kind: "engineering_resource"
name: "RealWorld"
aliases: ["realworld-spec", "Conduit"]
summary: "Medium.com clone specification with 20+ framework implementations serving as a canonical full-stack CRUD/auth reference application."
primary_category: "engineering-resources"
subcategory: "reference-implementations"
tags: ["open-source", "reference", "open-standard", "fullstack", "http-framework", "auth"]
maintainer:
  name: "Thinkster / RealWorld contributors"
  type: "community"
  url: "https://realworld.io"
external_ids:
  github_repo: "gothinkster/realworld"
links:
  official_site: "https://realworld.io"
  documentation: "https://realworld.gitbook.io/realworld"
  repository: "https://github.com/gothinkster/realworld"
  changelog: null
  security_advisories: "https://github.com/gothinkster/realworld/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed specification and reference implementations repository."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["TypeScript", "JavaScript", "Python", "Go", "Java"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Long-lived community spec; the gothinkster/realworld repository publishes no versioned releases, so it is recorded as unversioned."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 365
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want a shared, framework-agnostic spec (JWT auth, articles, comments, follows) to compare or learn backend/frontend stacks against."
      evidence_ids: ["ev-002"]
    - statement: "You are evaluating a framework by building the same Conduit app in it and running the spec's API tests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a production starter template with current tooling (prefer maintained starter templates instead)."
      evidence_ids: ["ev-002"]
    - statement: "Your app needs features beyond the spec's deliberately small CRUD surface."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One spec, dozens of implementations makes framework comparison fair, while individual implementations age at different rates."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:create-t3-app"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: ">=7.40"
    conditions: "Create T3 App is a maintained starter; RealWorld is a cross-framework learning/comparison spec."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "A FastAPI RealWorld implementation exists among the linked framework implementations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "RealWorld defines a conduit application specification implemented across stacks including React frontends."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Reference implementations run locally; audit any cloned implementation's auth/JWT handling before reusing patterns in production."
evidence:
  - id: "ev-001"
    claim: "gothinkster/realworld LICENSE is MIT; the repository has no versioned GitHub releases."
    source_url: "https://github.com/gothinkster/realworld/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "RealWorld spec defines a Medium.com clone (Conduit) with JWT auth, articles, comments, tags, and follows across many implementations."
    source_url: "https://realworld.gitbook.io/realworld"
    source_tier: "tier1_official_primary"
    version_scope: "evergreen"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official repository for RealWorld contains source code, README, and project documentation."
    source_url: "https://github.com/gothinkster/realworld"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official security page for RealWorld provides the project vulnerability reporting and advisory channel."
    source_url: "https://github.com/gothinkster/realworld/security/advisories"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
unknowns:
  - "Maintenance state varies widely per linked implementation; verify tests and dependency freshness in the specific repo before adopting one."
spec:
  resource_subtype: "reference_app"
  format: "API/frontend specification with linked per-framework implementations"
  intended_audience: "framework learners, backend/frontend engineers, tutorial authors"
  included_stack_ids: []
  spec_version: null
  standard_body: "Thinkster / RealWorld community"
  last_major_update: null
---

# RealWorld

## Overview
RealWorld ("Conduit") is a canonical exercise: build a Medium.com clone — JWT authentication, articles, comments, tags, favourites, and follows — in whatever stack you are learning. A single API/frontend specification is implemented in dozens of frameworks, making RealWorld the fairest apples-to-apples way to compare stacks and to learn full-stack development. The spec repository itself has no releases; each implementation carries its own versioning.

## When to use
- Learning or evaluating a framework by building the same real CRUD app in it.
- Teaching full-stack patterns (auth, validation, routing, state) with a shared test surface.
- Benchmarking framework ergonomics across languages.

## When to avoid
- Production scaffolding: implementations are teaching references, not hardened starters.
- Products needing billing, roles, realtime, or admin features outside the spec.

## Installation and setup
There is no single RealWorld install. Read the spec, then clone the implementation for your stack and follow its README (pinned here to the spec repo clone):

```bash
git clone https://github.com/gothinkster/realworld.git
cd realworld                # spec + links to per-framework implementations
# Example shape for most implementations:
#   git clone <implementation-repo> && cd <app> && <its install/test commands>
```

## Configuration and usage
The spec's API surface is the contract every implementation targets:

```http
POST /api/users/login
Content-Type: application/json

{ "user": { "email": "jake@jake.jake", "password": "jakejake" } }
```

```http
GET /api/articles?author=jake&tag=expert
Authorization: Token <jwt>
```

Implementations pass by satisfying these endpoints, the frontend routes (`#/`, `#/article/:slug`, `#/settings`), and the official API test suite.

## Limitations and trade-offs
- Spec scope is deliberately small: no pagination edge cases beyond basics, no roles/permissions model.
- Implementation quality and freshness differ; some are unmaintained.
- Older implementations may use dated tooling patterns.

## Security and trust
- Spec JWT handling is illustrative: production apps need modern password hashing, token expiry/rotation, and secret management.
- Audit any implementation before copying its auth code.

## Version notes
- Unversioned: `gothinkster/realworld` publishes no GitHub releases, so `latest_stable` is null by design.
- Pin the specific implementation repository/commit you study, not the spec repo.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT licence, no releases | GitHub LICENSE | 2026-12-11 |
| `ev-002` | Conduit specification (auth, articles, comments) | realworld.gitbook.io | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Per-implementation maintenance state varies; verify each linked repo independently.
