---
schema_version: 2.0.0
id: tech:semgrep
record_revision: 1
kind: developer_tool
name: Semgrep
aliases:
  - Semgrep CE
  - Semgrep CLI
summary: Fast polyglot static analysis (SAST) engine supporting lightweight YAML code-pattern rules across 30+ languages for security bug hunting and CI guardrails.
primary_category: quality-security
subcategory: static-analysis-typing
tags:
  - open-source
  - cli-first
  - sast
  - security
  - code-review
  - ci-cd
  - python
  - typescript
  - go
maintainer:
  name: Semgrep, Inc.
  type: company
  url: https://semgrep.dev
external_ids:
  github_repo: semgrep/semgrep
  purl: pkg:pypi/semgrep
  pypi_package: semgrep
  context7_id: /semgrep/semgrep
links:
  official_site: https://semgrep.dev
  documentation: https://semgrep.dev/docs
  repository: https://github.com/semgrep/semgrep
  changelog: https://github.com/semgrep/semgrep/releases
  pricing: https://semgrep.dev/pricing
  security_advisories: https://semgrep.dev/security
license:
  spdx: LGPL-2.1-only
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Semgrep Community Edition (single-file AST analysis) is LGPL-2.1; cross-file Pro taint analysis, Supply Chain, and Semgrep AppSec Platform are commercial.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: No charge for up to 10 contributors and 10 repositories via Semgrep infrastructure.
    - name: Teams
      price_usd_month: 30
      summary: Starting at $30 per month per contributor, with Code $30, Supply Chain $30, Secrets $15 options.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing via contact sales.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - OCaml
  - Python
  - YAML
software_status:
  state: active
  replaced_by: null
  note: Widely adopted lightweight SAST and custom guardrail linter for CI pull request checks.
verification:
  status: verified
  last_verified_at: '2026-12-12'
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 1.187.0
  tracked_majors: [{"major": "1", "status": "current", "released_at": "2022-12-01"}]
  lts: null
fit:
  use_when:
    - statement: You want fast CI security and architecture guardrails (banning raw SQL interpolation, unsafe HTML sinks, or deprecated internal APIs) written in readable YAML.
      evidence_ids:
        - ev-001
    - statement: You need one SAST CLI spanning TypeScript, Python, Go, Rust, Java, and Terraform inside pull requests.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need deep free open-source cross-file interprocedural taint tracking without paying for Semgrep Pro (consider CodeQL for open-source repos).
      evidence_ids:
        - ev-002
    - statement: You are scanning container images and OS package CVEs rather than first-party source code (use Trivy).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Community Edition runs intra-file analysis; cross-file dataflow and proprietary rule packs require commercial Semgrep Pro licenses.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:trivy
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: "Complementary AppSec pair: Semgrep scans source-code patterns while Trivy scans dependencies, containers, and IaC."
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:gitleaks
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Often paired with Gitleaks for dedicated git-history secret detection.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Semgrep scans run as CI jobs in GitHub Actions security pipelines.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:jsonschema
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:peewee
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:ruamel-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:structlog
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tomli
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:wcmatch
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
security:
  execution_model: local_code
  osv_ecosystem: PyPI
  openssf_scorecard: null
  permissions_required:
    - filesystem_read
  trust_notes: Pass --metrics=off in offline or confidential CI environments if telemetry must be disabled; review community rule packs before enforcing blocking CI gates.
evidence:
  - id: ev-001
    claim: Semgrep 1.187.0 (LGPL-2.1 CE) performs fast AST pattern matching and YAML SAST rules across 30+ languages.
    source_url: https://semgrep.dev/docs
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Semgrep pricing separates free Community Edition from commercial Pro cross-file analysis and AppSec Platform tiers.
    source_url: https://semgrep.dev/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official changelog or releases page for Semgrep lists versioned releases and changes.
    source_url: https://github.com/semgrep/semgrep/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Semgrep describes the product, its features, and intended use.
    source_url: https://semgrep.dev
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Semgrep pricing page lists Free Edition at no charge up to 10 contributors, Teams starting at $30, and custom Enterprise.
    source_url: https://semgrep.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-007
    claim: "Tracked majors (1) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted."
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: attrs>=21.3 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:click for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: click~=8.4.2 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: colorama~=0.4.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:jsonschema for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: jsonschema~=4.25.1 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: mcp==1.29.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: packaging>=21.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:peewee for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: peewee~=3.14 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: pyjwt[crypto]<3,>=2.15.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: requests~=2.22 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: rich>=13.5.2 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:ruamel-yaml for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: ruamel.yaml>=0.19.1 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:structlog for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: structlog~=26.1.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:tomli for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: tomli~=2.4.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: urllib3~=2.0 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:wcmatch for tech:semgrep: PyPI requires_dist of semgrep@1.189.0: wcmatch~=8.3 (source: https://pypi.org/pypi/semgrep/json).'
    source_url: https://pypi.org/pypi/semgrep/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact Pro per-contributor pricing and Semgrep Registry rule license terms vary by plan.
spec:
  interface: cli
  install_methods:
    - pip install semgrep
    - brew install semgrep
    - docker pull semgrep/semgrep
  primary_workflows:
    - sast-scanning
    - custom-guardrail-rules
    - pr-diff-audit
  config_files:
    - .semgrep.yml
    - .semgrepignore
---

# Semgrep

## Overview
Semgrep is a polyglot static analysis (SAST) engine that matches code patterns against abstract syntax trees using concise YAML rules written in target-language syntax. Teams use Semgrep both with curated OWASP security rule packs and with custom in-repo rules that prevent recurring team bugs in CI.

## When to use
- Enforcing security invariants (parameterized SQL, XSS sinks, safe JWT verification, SSRF checks) across TypeScript, Python, Go, and Java repositories in seconds.
- Writing custom team architecture rules in 10 lines of YAML without authoring compiler plugins.

## When to avoid
- Container image CVE scanning or SBOM generation (use Trivy).
- Complex multi-file interprocedural taint tracking on zero budget (Community Edition is single-file; CodeQL is free for public repos).

## Installation and setup
```bash
pip install semgrep
semgrep --version
```

## Configuration and usage
```yaml
rules:
  - id: no-raw-sql-template
    patterns:
      - pattern: db.execute(`... ${$X} ...`)
    message: Use parameterized SQL bindings instead of template interpolation.
    languages: [typescript, javascript]
    severity: ERROR
```
```bash
semgrep scan --config .semgrep.yml --error --metrics=off
```

## Limitations and trade-offs
- Broad registry packs (`p/default`) can produce false positives until tuned with `.semgrepignore` and per-rule triage.
- Cross-file taint analysis requires the commercial Pro engine.

## Security and trust
- Run with `--metrics=off` in air-gapped or private CI runners.
- Pin custom rules in-repo rather than executing unreviewed remote rule URLs directly in CI.

## Version notes
- `semgrep 1.187.0` (verified 2026-12-01 via PyPI): active v1 CLI release.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LGPL-2.1 SAST CLI (`semgrep 1.187.0`) and YAML rules | Semgrep docs / PyPI | 2026-12-01 |
| `ev-002` | Community Edition vs Pro cross-file pricing | Semgrep pricing | 2026-12-01 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact Pro per-contributor pricing and Semgrep Registry rule license terms vary by plan.
