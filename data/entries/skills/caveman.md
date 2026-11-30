---
schema_version: 1.0.0
id: skill-caveman
kind: agent_skill
name: Caveman
aliases:
  - caveman-dev
  - caveman skill
summary: 'Terse caveman voice: answer first, fluff gone, every technical fact kept. Compression for agent context and communication.'
categories:
  - ai-agent-skill
  - summarization
  - open-source
  - cli-first
  - indie-hack
primary_category: summarization
links:
  official_site: 'https://github.com/samber/cc-skills-caveman'
  documentation: 'https://github.com/samber/cc-skills-caveman#readme'
  repository: 'https://github.com/samber/cc-skills-caveman'
  package: null
  setup: 'https://github.com/samber/cc-skills-caveman#readme'
  pricing: null
  license: 'https://github.com/samber/cc-skills-caveman/blob/main/LICENSE'
  advisories: null
  changelog: null
evidence:
  - id: ev-caveman-001
    claim: 'Caveman provides terse voice compression: answer first, fluff gone, every technical fact kept.'
    source_url: 'https://github.com/samber/cc-skills-caveman'
    source_type: official_repository
    scope:
      versions:
        - 1.x
      platforms:
        - all
      notes: GitHub repository describes Caveman as terse caveman voice.
    observed_at: '2026-11-30'
    verification: verified_from_official_repository
    confidence: high
  - id: ev-caveman-002
    claim: MIT license is present in the upstream repository.
    source_url: 'https://github.com/samber/cc-skills-caveman/blob/main/LICENSE'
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
    - ev-caveman-002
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
    - statement: 'Compresses context files (CLAUDE.md, todo lists) into caveman format.'
      evidence_ids:
        - ev-caveman-001
    - statement: Provides quick-reference cards for skills and commands.
      evidence_ids:
        - ev-caveman-001
    - statement: 'Reviews code with one line per finding (location, problem, fix).'
      evidence_ids:
        - ev-caveman-001
  use_when:
    - statement: You need to compress agent context to save tokens.
      evidence_ids: []
    - statement: 'You want terse, technical communication without fluff.'
      evidence_ids: []
  avoid_when:
    - statement: 'You need verbose, explanatory documentation.'
      evidence_ids: []
  unknowns:
    - Long-term maintenance commitment from the maintainer.
  compatibility:
    - target_id: skill-ponytail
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
    - 'https://github.com/samber/cc-skills-caveman#readme'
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

# Caveman

## One-line summary
Terse caveman voice: answer first, fluff gone, every technical fact kept. Compression for agent context and communication.

## What it is
Caveman is an AI agent skill that provides terse voice compression: answer first, fluff gone, every technical fact kept. It compresses context files, creates quick-reference cards, and reviews code with one line per finding.

## Core capabilities

### Compression
- Compress CLAUDE.md, todo lists, and other context files
- Keep readable backup alongside compressed version

### Quick reference
- Generate skill/command reference cards
- One-shot display of help text

### Code review
- One line per finding: location, problem, fix
- Plain English explanations

## When it fits (use_when)

| Scenario | Fit signal |
|----------|-----------|
| Compress agent context to save tokens | Excellent |
| Terse technical communication | Excellent |
| Quick skill/command reference | Good |
| Verbose documentation needs | Poor |

## When to avoid (avoid_when)

| Scenario | Reason |
|----------|--------|
| Need detailed explanatory docs | Caveman removes fluff by design |
| Need narrative documentation | Not designed for prose |

## Compatibility

### Works with

| Target | Version constraint | Conditions | Evidence |
|--------|-------------------|------------|----------|
| Ponytail | — | Complementary skill | — |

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
# See https://github.com/samber/cc-skills-caveman
```

## Known limitations
- Removes explanatory prose by design
- Not suitable for narrative documentation

## Unknowns
These are explicitly not known, not assumed:
- Long-term maintenance commitment from the maintainer

## Evidence and sources

| Claim | Evidence ID | Source | Verification |
|-------|------------|--------|--------------|
| Terse caveman voice | ev-caveman-001 | GitHub repository | Verified from official repository |
| MIT license | ev-caveman-002 | Repository LICENSE | Verified from official repository |

## Related tools

| Tool | Relation | Notes |
|------|----------|-------|
| Ponytail | works_with | Complementary review skill |

## Version history

| Version | Date | Changes |
|---------|------|---------|
| Current | 2026 | Active |

## Maintenance

- Last release: Check GitHub
- Release cadence: Irregular
- Issue response: Community maintainer
- Security policy: None documented
