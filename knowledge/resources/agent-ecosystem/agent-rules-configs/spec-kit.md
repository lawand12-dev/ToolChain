---
schema_version: "2.0.0"
id: "tech:spec-kit"
record_revision: 1
kind: "developer_tool"
name: "GitHub Spec Kit"
aliases: ["spec-kit", "specify-cli", "Specify CLI"]
summary: "MIT-licensed GitHub toolkit that scaffolds spec-driven development workflows — constitution, specs, plans, and tasks — plus per-agent instruction files for AI coding assistants."
primary_category: "agent-ecosystem"
subcategory: "agent-rules-configs"
tags: ["open-source", "documentation", "cli-first", "python", "evidence-first"]
maintainer:
  name: "GitHub"
  type: "company"
  url: "https://github.com"
external_ids:
  github_repo: "github/spec-kit"
  purl: "pkg:pypi/specify-cli"
  pypi_package: "specify-cli"
  context7_id: "/github/spec-kit"
links:
  official_site: null
  documentation: "https://github.github.com/spec-kit/"
  repository: "https://github.com/github/spec-kit"
  changelog: "https://github.com/github/spec-kit/releases"
  security_advisories: "https://github.com/github/spec-kit/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source toolkit published on PyPI as specify-cli; the coding agents it targets bill model usage separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Python", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by GitHub; v1.5.0 verified on 2026-12-11 via GitHub releases and PyPI specify-cli 1.5.0."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.5.0"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a repeatable spec-driven workflow (constitution, functional spec, implementation plan, tasks) that coding agents execute against instead of free-form prompting."
      evidence_ids: ["ev-002"]
    - statement: "Your team uses multiple coding agents and wants one scaffolded harness (`.specify/` templates and per-agent command files) generated consistently for each."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You only need a short AGENTS.md repo-instructions file and have no spec/plan/task artifacts to maintain."
      evidence_ids: ["ev-002"]
    - statement: "Your changes are small bug fixes where spec-plan-task ceremony costs more than the fix."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Structured specs improve agent-output reviewability, at the cost of maintaining specification artifacts alongside the code they describe."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "resource:agents-md"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Spec Kit scaffolds repository instruction context that complements a root AGENTS.md for always-on agent guidance."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: ">=1.0"
    target_version_range: null
    conditions: "Maintained by GitHub and commonly paired with GitHub-hosted repositories and Actions-driven verification gates."
    status: "verified"
    evidence_ids: ["ev-001"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Spec Kit CLI is distributed as a Python tool run through Python packaging runners such as uvx or pipx."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:lark
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:mcp
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:typer
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:cryptography
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pytest-cov
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pytest-xdist
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
security:
  execution_model: "prompt_instructions"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_write", "outbound_network"]
  trust_notes: "Generated constitution/spec files steer agents with shell access; review `.specify/` scripts and templates like CI workflows before running them on untrusted repos."
evidence:
  - id: "ev-001"
    claim: "GitHub Spec Kit v1.5.0 is published on GitHub under MIT, matching PyPI specify-cli 1.5.0."
    source_url: "https://github.com/github/spec-kit/releases/tag/v1.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.5.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Spec Kit documentation describes spec-driven workflows with constitution, specify, plan, and tasks phases and per-agent setup."
    source_url: "https://github.github.com/spec-kit/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for GitHub Spec Kit lists versioned releases and changes."
    source_url: "https://github.com/github/spec-kit/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for GitHub Spec Kit describes the product, its features, and intended use."
    source_url: "https://github.com/github/spec-kit"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:click for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: click>=8.2.1 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:lark for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: lark<2.0.0,>=1.3.1 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:mcp for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: mcp<3.0.0,>=2.2.0 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: packaging>=23.0 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:pathspec for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: pathspec>=0.12.0 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: pydantic<3.0.0,>=2.13.0 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: pyyaml>=6.0 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:rich for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: rich (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:typer for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: typer>=0.24.0 (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:cryptography for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: cryptography; extra == "test" (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pytest-cov for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: pytest-cov>=4.0; extra == "test" (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pytest-xdist for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: pytest-xdist>=3.0; extra == "test" (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:spec-kit: PyPI requires_dist of specify-cli@1.5.0: pytest>=7.0; extra == "test" (source: https://pypi.org/pypi/specify-cli/json).'
    source_url: https://pypi.org/pypi/specify-cli/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Supported-agent list and template script details change per release; confirm the exact `--ai` agent names for v1.5.0 in its release notes."
spec:
  interface: "cli"
  install_methods: ["pip", "uv_tool", "brew"]
  primary_workflows: ["spec_scaffolding", "agent_harness_setup", "plan_generation", "task_breakdown"]
  config_files: [".specify/", "specs/"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# GitHub Spec Kit

## Overview
GitHub Spec Kit is an MIT-licensed toolkit for spec-driven development with AI coding agents. Its `specify` CLI scaffolds a project harness — a `.specify/` directory with templates and scripts, a project constitution, and per-agent command/instruction files — then walks the team through phases: write a functional specification, produce an implementation plan, and break the plan into tasks that an agent executes against. The spec becomes the reviewed contract between humans and the agent instead of a chat prompt that evaporates.

## When to use
- Greenfield features or refactors where you want the agent's plan reviewed in a PR before code is written.
- Teams using several coding agents who need the same constitution/templates generated for each tool.
- Regulated or larger codebases where requirements traceability (spec -> plan -> tasks -> code) matters.

## When to avoid
- One-line fixes and exploratory spikes; use plain `AGENTS.md` instructions and direct prompting.
- Teams unwilling to keep generated spec artifacts updated as requirements change.

## Installation and setup
Install the pinned CLI from PyPI:

```bash
pip install specify-cli==1.5.0
```

Or with `uv tool install specify-cli==1.5.0`. Then scaffold a project harness for your chosen agent:

```bash
specify init my-project --ai claude
```

## Configuration and usage
After scaffolding, drive the workflow with slash commands inside your agent (names vary per agent integration):

```text
/specify      Author the functional spec from a feature description
/plan         Generate the technical implementation plan from the spec
/tasks        Break the plan into executable task list items
/implement    Execute tasks against spec + plan + constitution
```

Key artifacts: `.specify/memory/constitution.md` (non-negotiable project rules), `specs/<feature>/spec.md`, `plan.md`, and `tasks.md` — all Markdown, all reviewable in pull requests.

## Limitations and trade-offs
- Ceremony overhead: specs, plans, and task lists must be maintained or they drift from the shipped code.
- Agent integrations differ in generated command files and script paths; switching agents mid-project means re-scaffolding parts of the harness.
- The toolkit structures the conversation with agents; it does not itself verify that generated code satisfies the spec — keep tests/CI gates.

## Security and trust
- Generated scripts under `.specify/scripts/` can execute shell commands; review them before running on untrusted checkouts.
- Treat constitution and spec files as privileged instructions: a tampered spec can steer an agent into unsafe changes, so review them in PRs.
- Keep the deterministic verification (lint/typecheck/tests) outside the spec workflow in CI.

## Version notes
- `v1.5.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT; PyPI `specify-cli` 1.5.0).
- Templates and agent integrations evolve between minors; pin the CLI version per project and upgrade deliberately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.5.0` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Spec-driven constitution/spec/plan/tasks workflow | github.github.com/spec-kit | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact supported-agent names for `--ai` in v1.5.0 should be confirmed in that release's notes.
