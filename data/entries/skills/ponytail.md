---
schema_version: 1.0.0
id: skill-ponytail
kind: agent_skill
name: Ponytail
aliases:
  - ponytail-dev
  - ponytail skill
summary: 'Lazy senior dev mode: the smallest change that fully solves the task, with code review, audit, debt tracking, and gain measurement.'
categories:
  - ai-agent-skill
  - code-review-ai
  - summarization
  - open-source
  - cli-first
  - indie-hack
primary_category: ai-agent-skill
links:
  official_site: 'https://github.com/samber/cc-skills-ponytail'
  documentation: 'https://github.com/samber/cc-skills-ponytail#readme'
  repository: 'https://github.com/samber/cc-skills-ponytail'
  package: null
  setup: 'https://github.com/samber/cc-skills-ponytail#readme'
  pricing: null
  license: 'https://github.com/samber/cc-skills-ponytail/blob/main/LICENSE'
  advisories: null
  changelog: null
evidence:
  - id: ev-ponytail-001
    claim: 'Ponytail provides code review, audit, debt tracking, and gain measurement for AI coding agents.'
    source_url: 'https://github.com/samber/cc-skills-ponytail'
    source_type: official_repository
    scope:
      versions:
        - 1.x
      platforms:
        - all
      notes: GitHub repository describes Ponytail as lazy senior dev mode.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
  - id: ev-ponytail-002
    claim: MIT license is present in the upstream repository.
    source_url: 'https://github.com/samber/cc-skills-ponytail/blob/main/LICENSE'
    source_type: official_repository
    scope:
      notes: License file in the offstream repository.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-ponytail-002
pricing:
  summary: null
  model: open_source
  source_url: null
  checked_at: null
  evidence_ids: []
  status: unknown
lifecycle:
  status: active
  checked_at: '2026-11-30'
profile:
  languages: []
  runtime: []
  platforms: []
  capabilities:
    - statement: Provides quality code review for changes and pull requests.
      evidence_ids:
        - ev-ponytail-001
    - statement: Tracks technical debt through shortcut comments.
      evidence_ids:
        - ev-ponytail-001
    - statement: 'Measures code, cost, and speed savings from benchmarks.'
      evidence_ids:
        - ev-ponytail-001
  use_when:
    - statement: You need lightweight code review without heavy tooling.
      evidence_ids: []
    - statement: You want to track deferred technical debt in code comments.
      evidence_ids: []
  avoid_when:
    - statement: You need enterprise-grade security scanning or compliance.
      evidence_ids: []
  unknowns:
    - Long-term maintenance commitment from the maintainer.
  compatibility:
    - target_id: skill-caveman
      relation: works_with
      version_constraint: null
      status: verified
      evidence_ids: []
  transports: []
  package:
    ecosystem: ''
    name: ''
    version: ''
  permissions: []
  setup_links:
    - 'https://github.com/samber/cc-skills-ponytail#readme'
api:
  rest_endpoint: null
  realtime_endpoint: null
  graphql_endpoint: null
  authentication:
    - none
  sdk_languages: []
  cli_commands: []
  rate_limits:
    free_tier:
      requests_per_second: null
      concurrent_connections: null
    paid_tier: null
  regions: []
  compliance: []
  sla:
    uptime: null
    support_response: null
  lock_in:
    database_portable: null
    auth_portable: null
    storage_portable: null
---

# Ponytail

## One-line summary
Lazy senior dev mode: the smallest change that fully solves the task, with code review, audit, debt tracking, and gain measurement.

## What it is
Ponytail is an AI agent skill that provides lazy senior dev behavior: smallest change that fully solves the task, code review, audit, debt tracking (shortcut comments), and gain measurement. It helps agents produce production-ready code without over-engineering.

## Core capabilities

### Code review
- Quality review of changes: logic, safety, real-world load, test coverage, performance
- Each finding explained in plain English

### Audit
- Quality audit of a whole repo: bugs, security holes, risky code, slow paths
- Ranked findings explained in plain English

### Debt tracking
- List shortcut comments as a debt ledger
- One-shot report, changes nothing

### Gain measurement
- Show measured savings from benchmarks (code, cost, speed)
- One-shot display

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| Lightweight code review for agent changes | Excellent |
| Track technical debt via code comments | Excellent |
| Measure benchmark savings | Good |
| Enterprise security scanning | Poor |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Need SAST/DAST security scanning | Ponytail is not a security scanner |
| Need compliance reporting | No compliance features |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| Caveman | — | Complementary skill | — |

## Pricing

| Factor | Detail |
|--------|--------|
| Cost | Free |
| License | MIT |
| Paid features | None |
| Commercial support | Community only |

## Setup

```bash
# Install as an OpenCode skill
# See https://github.com/samber/cc-skills-ponytail
```

## Known limitations
- Not a security scanner
- No compliance or enterprise features
- Single maintainer; limited bandwidth

## Unknowns
These are explicitly not known, not assumed:
- Long-term maintenance commitment from the maintainer

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Lazy senior dev skill | ev-ponytail-001 | GitHub repository | Verified from official repository |
| MIT license | ev-ponytail-002 | Repository LICENSE | Verified from official repository |

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| Caveman | works_with | Complementary compression skill |
| Ponytail-review | part_of | Same skill family |
| Ponytail-audit | part_of | Same skill family |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| Current | 2026 | Active |

## Maintenance

- Last release: Check GitHub
- Release cadence: Irregular
- Issue response: Community maintainer
- Security policy: None documented
