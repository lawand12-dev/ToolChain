---
schema_version: "2.0.0"
id: "resource:twelve-factor"
record_revision: 2
kind: "engineering_resource"
name: "The Twelve-Factor App"
aliases: ["12factor", "Twelve-Factor Methodology"]
summary: "Canonical methodology for building SaaS web apps: twelve declarative factors (config, processes, port binding, concurrency, disposability, logs, and more) for portable cloud deployment."
primary_category: "engineering-resources"
subcategory: "learning-references"
tags: ["open-source", "reference", "documentation", "evidence-first", "ci-cd", "containers"]
maintainer:
  name: "Adam Wiggins and 12factor contributors"
  type: "community"
  url: "https://12factor.net"
external_ids:
  github_repo: "12factor/12factor"
links:
  official_site: "https://12factor.net"
  documentation: "https://12factor.net/build-release-run"
  repository: "https://github.com/12factor/12factor"
  changelog: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-003"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed public methodology text; free to read, quote, and adopt."
  status: "verified"
  evidence_ids: ["ev-003"]
platforms: ["cross-platform", "linux", "macos", "windows", "cloud"]
languages: ["Markdown"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Frozen canonical text (site unchanged since 2016) still used as the reference baseline; verified on 2026-12-11 via 12factor.net and the MIT-licensed repo."
verification:
  status: "verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You are designing a new web service for cloud/container deployment and need a checklist for config, processes, and release discipline."
      evidence_ids: ["ev-001"]
    - statement: "You are auditing an existing service for deployability: env-based config, stateless processes, log-as-event-stream output."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You treat the twelve factors as law for non-web batch or embedded software where port binding and disposability do not apply."
      evidence_ids: ["ev-001"]
    - statement: "You need prescriptive tooling rather than principles; pair the methodology with concrete platform docs (Docker, Kubernetes)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vendor-neutral portability across clouds, traded against deliberately abstract guidance that needs local interpretation."
      evidence_ids: ["ev-001"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Container images embody the build/release/run separation and dependency isolation the factors prescribe."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Kubernetes deployments operationalize stateless processes, config injection, and disposability at platform scale."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "resource:owasp-asvs"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ASVS covers application security verification; Twelve-Factor covers deployment architecture — complementary reference baselines."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CI pipelines enforce build/release separation and dev/prod parity checks derived from the factors."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Methodology text contains no executable surface; the security-relevant practice it advocates (config in environment, never in code) must keep secrets out of repositories."
evidence:
  - id: "ev-001"
    claim: "12factor.net presents the twelve-factor methodology: declarative setup, clean OS contract, portability across execution environments, and continuous deployment suitability."
    source_url: "https://12factor.net/"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The build-release-run chapter prescribes strict separation of build and run stages with unique immutable release IDs combining build and config."
    source_url: "https://www.12factor.net/build-release-run"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The 12factor/12factor GitHub repository LICENSE is the MIT license."
    source_url: "https://github.com/12factor/12factor/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "The 12factor/12factor repository holds the website source for the methodology text."
    source_url: "https://github.com/12factor/12factor"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
unknowns:
  - "Whether the stewards will publish an updated edition addressing modern concerns (e.g. sidecars, serverless) is unknown; the 2016 text remains the canonical reference."
spec:
  resource_subtype: "learning_reference"
  format: "Web reference site (twelve chapters, Markdown/HTML source in 12factor/12factor)"
  intended_audience: "backend engineers, platform engineers, engineering managers"
  included_stack_ids: ["tech:docker", "tech:kubernetes"]
  spec_version: null
  standard_body: "12factor contributors (originally Adam Wiggins)"
  last_major_update: null
---

# The Twelve-Factor App

## Overview
The Twelve-Factor App is the canonical methodology for building modern web applications as SaaS services: twelve factors — I. Codebase, II. Dependencies, III. Config, IV. Backing services, V. Build/release/run, VI. Processes, VII. Port binding, VIII. Concurrency, IX. Disposability, X. Dev/prod parity, XI. Logs, XII. Admin processes — that together optimize for declarative setup automation, a clean contract with the operating system, portability between execution environments, and continuous deployment. It applies to apps in any language with any backing services, and underpins container and cloud-native practice.

## When to use
- Designing a new service for Docker/Kubernetes/cloud deployment and needing a shared vocabulary for config, statelessness, and release discipline.
- Auditing an existing app: are secrets in env or code? Can processes be killed safely? Are logs stdout streams?
- Onboarding engineers moving from VM/pet servers to containers and platform deployment.

## When to avoid
- Non-web domains (embedded, batch HPC) where port binding, concurrency-by-process, and dev/prod parity translate poorly.
- As a substitute for platform-specific runbooks; each factor still needs concrete implementation choices.

## Installation and setup
There is nothing to install — the reference is a website. Clone the text to read or mirror it offline:

```bash
git clone https://github.com/12factor/12factor.git
```

## Configuration and usage
A minimal twelve-factor-conformant service skeleton:

```dockerfile
# III. Config in environment / V. Build stage produces an immutable release
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

```bash
# III. Config + IV. Backing services via environment, XI. logs to stdout
DATABASE_URL=postgres://db:5432/app PORT=5000 npm start
# V. Build, release, run stay strictly separate; release ID is immutable
```

## Limitations and trade-offs
- Principles are deliberately abstract; two teams can both claim compliance with very different architectures.
- Written in 2011-2012 for Heroku-style platforms; sidecars, service meshes, and serverless need extrapolation.
- The site text is frozen since 2016, so edge guidance reflects that era's platform norms.

## Security and trust
- Factor III (config in environment) is a security control: secrets must never be committed with code.
- Treat the methodology as design guidance, not a compliance checklist; verify with ASVS-style security baselines separately.

## Version notes
- Unversioned canonical text at 12factor.net (MIT-licensed source); verified 2026-12-11. No release stream exists in the repository (last push 2016), matching neighbor convention for learning references.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Methodology goals: declarative, portable, continuously deployable | 12factor.net | 2026-12-11 |
| `ev-002` | Build/release/run separation with immutable releases | 12factor.net/build-release-run | 2026-12-11 |
| `ev-003` | `MIT` license | Repository LICENSE | 2026-12-11 |
| `ev-004` | Website source repository | GitHub repository | 2026-12-11 |

**Unknowns:** Whether stewards will publish an updated edition for sidecars/serverless eras is unknown; the 2016 text remains the canonical reference.
