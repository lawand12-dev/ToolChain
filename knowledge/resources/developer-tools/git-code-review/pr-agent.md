---
schema_version: "2.0.0"
id: "tech:pr-agent"
record_revision: 1
kind: "developer_tool"
name: "PR-Agent"
aliases: ["pr-agent", "The PR Agent"]
summary: "PR-Agent is an open-source AI code-review agent that reviews pull requests, describes changelists, suggests improvements, and answers questions in GitHub and GitLab."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["open-source", "code-review", "coding-agent", "cli-first", "ci-cd"]
maintainer:
  name: "The PR-Agent Community (formerly Qodo)"
  type: "community"
  url: "https://www.pr-agent.ai"
external_ids:
  github_repo: "The-PR-Agent/pr-agent"
  purl: "pkg:pypi/pr-agent"
  pypi_package: "pr-agent"
  context7_id: "/the-pr-agent/pr-agent"
links:
  official_site: "https://www.pr-agent.ai"
  documentation: "https://docs.pr-agent.ai/"
  repository: "https://github.com/The-PR-Agent/pr-agent"
  changelog: "https://github.com/The-PR-Agent/pr-agent/releases"
  security_advisories: "https://github.com/The-PR-Agent/pr-agent/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source agent you self-host; you pay only your LLM provider API usage. Qodo's commercial products are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community-maintained since Qodo handed the project over; v0.51.0 verified on 2026-12-11. Canonical repo is The-PR-Agent/pr-agent."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "0.51.0"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want automated AI PR reviews, changelist descriptions, and inline suggestions on GitHub or GitLab pull requests without a per-seat SaaS."
      evidence_ids: ["ev-002"]
    - statement: "You need a self-hosted review bot (CLI, GitHub Action, or Docker) that sends diffs to an LLM provider you choose and control."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your code cannot leave your perimeter to any LLM API; PR-Agent sends diffs to the configured model provider."
      evidence_ids: ["ev-002"]
    - statement: "You require deterministic, rule-based review gates only; LLM review output is advisory and non-deterministic."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Self-hosting removes per-seat review-bot fees, at the cost of operating the bot, funding model tokens per PR, and tuning prompts to avoid noisy reviews."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:gh-cli"
    relation: "works_with"
    source_version_range: ">=0.51"
    target_version_range: null
    conditions: "PR-Agent operates on GitHub pull requests (the same objects gh manages); reviewers commonly trigger and inspect its comments via GitHub."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: ">=0.51"
    target_version_range: null
    conditions: "PR-Agent runs as a GitHub Action on pull_request events to review, describe, and answer questions on PRs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:aiohttp
    relation: requires
    status: unknown
    evidence_ids: ["ev-003"]
  - target_id: tech:anthropic-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:litellm
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:loguru
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:openai-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pyjwt
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:tiktoken
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ujson
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:langfuse
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:gunicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:pydantic-settings
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:regex
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:msrest
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:google-cloud-aiplatform
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
security:
  execution_model: "mixed"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["github_token_pr_write", "outbound_network", "llm_api_key_env"]
  trust_notes: "PR-Agent reads diffs and posts comments with a scoped token; use a least-privilege bot token, pin the action to a release tag/digest, and never grant it write access beyond PR comments."
evidence:
  - id: "ev-001"
    claim: "PR-Agent v0.51.0 is published on GitHub under the MIT License; the canonical repository is The-PR-Agent/pr-agent (transferred from qodo-ai/pr-agent)."
    source_url: "https://github.com/The-PR-Agent/pr-agent/releases/tag/v0.51.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.51.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official PR-Agent site describes an open-source AI PR reviewer that reviews code, describes pull requests, and suggests improvements across Git platforms."
    source_url: "https://www.pr-agent.ai"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: relationship requires tech:aiohttp for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: aiohttp<4,>=3.14.3 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: relationship requires tech:anthropic-api for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: anthropic>=0.69.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: fastapi<1,>=0.141.1 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:gitpython for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: GitPython<4,>=3.1.62 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: Jinja2==3.1.6 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:litellm for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: litellm==1.110.1 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:filelock for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: filelock<5,>=4.2.1 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:loguru for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: loguru==0.8.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:openai-api for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: openai>=1.55.3 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pyjwt for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: PyJWT<3,>=2.15.1 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: PyYAML==6.0.3 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:tiktoken for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: tiktoken==0.14.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ujson for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: ujson<7,>=5.13.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: urllib3<3,>=2.8.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: uvicorn<1,>=0.36.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: tenacity==8.2.3 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:langfuse for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: langfuse==4.18.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:gunicorn for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: gunicorn==26.2.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: pydantic==2.14.3 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:pydantic-settings for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: pydantic-settings==2.16.2 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: prometheus-client==0.26.0 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:regex for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: regex==2026.11.7 (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:msrest for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: msrest==0.7.1; extra == "azure" (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: boto3==1.43.126; extra == "codecommit" (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:google-cloud-aiplatform for tech:pr-agent: PyPI requires_dist of pr-agent@0.51.0: google-cloud-aiplatform==2.7.0; extra == "google" (source: https://pypi.org/pypi/pr-agent/json).'
    source_url: https://pypi.org/pypi/pr-agent/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Token cost per PR depends on model, diff size, and enabled tools; measure on your own repos before enabling auto-review on every PR."
spec:
  interface: "cli"
  install_methods:
    - "pip install pr-agent==0.51.0"
    - "GitHub Action (The-PR-Agent/pr-agent)"
    - "docker image (see project installation docs for the current registry path)"
  primary_workflows:
    - "pr_review"
    - "pr_description"
    - "inline_code_suggestions"
    - "answer_questions_on_pr"
    - "cli_local_review"
  config_files:
    - ".github/workflows/pr-agent.yml"
    - "configuration.toml"
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# PR-Agent

## Overview
PR-Agent is a community-maintained, MIT-licensed AI agent for pull-request review, originally created by Qodo and handed over to the community (canonical repo: `The-PR-Agent/pr-agent`; `qodo-ai/pr-agent` redirects there). It reviews diffs with an LLM you configure, writes PR descriptions, posts inline review comments and suggestions, and answers questions about a pull request. It runs as a CLI, a GitHub Action, a Docker service, or a hosted bot webhook.

## When to use
- Teams wanting first-pass AI review and auto-generated PR descriptions on GitHub/GitLab without per-seat SaaS pricing.
- Self-hosted review automation where you control the model provider, prompts, and data handling.

## When to avoid
- Repositories whose diffs cannot be sent to an external LLM API, even under your own API key.
- Workflows requiring deterministic approval gates; keep human reviewers and deterministic linters/tests as the enforcement layer.

## Installation and setup
CLI:

```bash
pip install pr-agent==0.51.0
```

Or run it in GitHub Actions (pin the release, do not float on a branch):

```yaml
# .github/workflows/pr-agent.yml
name: PR Agent
on:
  pull_request:
    types: [opened, reopened, review_requested, ready_for_review]

jobs:
  pr-agent:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
    steps:
      - uses: The-PR-Agent/pr-agent@v0.51.0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          OPENAI_KEY: ${{ secrets.OPENAI_KEY }}
```

## Configuration and usage
Configure the model provider and behavior through environment variables and PR-Agent's TOML configuration (for example `config.model`, `pr_reviewer` and `pr_description` toggles in `configuration.toml` or the Action's `config.*` inputs). Trigger a review locally with the CLI:

```bash
export OPENAI_KEY=...        # or your provider's key env var
pr-agent review --pr_url=https://github.com/OWNER/REPO/pull/123 \
  --issue_url=https://github.com/OWNER/REPO/issues/123
```

## Limitations and trade-offs
- 0.x versioning: commands, config keys, and prompt defaults change between releases; pin `v0.51.0` and re-tune after upgrades.
- LLM reviews can be noisy or wrong; cap auto-review scope (paths, size limits, ignored extensions) and require human approval.
- Every run spends model tokens proportional to diff size and enabled tools.

## Security and trust
- Run with a least-privilege token limited to reading the PR and writing comments; never give the bot repo-write or admin scopes.
- Diffs are sent to your configured LLM provider: review your data-residency and retention obligations, and exclude secrets files from review context.
- Pin the Action to a release tag or digest and review updates like any privileged CI dependency.

## Version notes
- `v0.51.0` is the latest verified stable GitHub release as of 2026-12-11 (2026-11-30).
- The repository moved from `qodo-ai/pr-agent` to `The-PR-Agent/pr-agent` after Qodo handed the project to the community; update Action references accordingly (old paths redirect).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.51.0`, `MIT` license, canonical `The-PR-Agent/pr-agent` repo | GitHub release | 2026-12-11 |
| `ev-002` | AI PR review, descriptions, and suggestions across Git platforms | pr-agent.ai | 2026-12-11 |

**Unknowns:** Per-PR token cost depends on model choice and diff size and must be measured on your own repositories.
