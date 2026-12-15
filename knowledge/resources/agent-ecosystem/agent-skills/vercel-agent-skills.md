---
schema_version: 2.0.0
id: skill:vercel-agent-skills
record_revision: 2
kind: agent_skill
name: Vercel Agent Skills
aliases:
- vercel-labs/agent-skills
- vercel-skills
summary: Vercel's official collection of agentskills.io-format skills for coding agents, covering React/Next.js best practices, deployment optimisation, and web design reviews.
primary_category: agent-ecosystem
subcategory: agent-skills
tags:
- agent-skill
- agentskills-io
- react
- nextjs
maintainer:
  name: Vercel
  type: company
  url: https://vercel.com
external_ids:
  github_repo: vercel-labs/agent-skills
  context7_id: /vercel-labs/agent-skills
links:
  official_site: https://skills.sh/vercel-labs/agent-skills
  documentation: https://github.com/vercel-labs/agent-skills/blob/main/README.md
  repository: https://github.com/vercel-labs/agent-skills
  changelog: https://github.com/vercel-labs/agent-skills/releases
  security_advisories: null
license:
  spdx: MIT
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: free
  summary: Installable at no charge via skills tooling / Vercel's documented add commands; reuse rights are not stated (no licence file found).
  status: verified
  evidence_ids:
  - ev-002
  - ev-003
platforms:
- cross-platform
languages:
- Markdown
software_status:
  state: active
  replaced_by: null
  note: Official Vercel skill pack (vercel-optimize, react-best-practices, web-design-guidelines, etc.) distributed via skills.sh.
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: unversioned
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
  - statement: You want Vercel-engineering guidance (React/Next.js performance, Vercel cost optimisation, UI-guideline reviews) inside your coding agent.
    evidence_ids:
    - ev-001
    - ev-002
  - statement: You deploy on Vercel and want the official skills pack installed via npx skills add for any agentskills.io client.
    evidence_ids:
    - ev-004
  avoid_when:
  - statement: You require a stated OSI licence before vendoring skill content into your own products.
    evidence_ids:
    - ev-001
  - statement: You need pinned semver skill releases (only commit-hash snapshot releases exist).
    evidence_ids:
    - ev-003
  tradeoffs:
  - statement: High-install official pack (millions of skills.sh installs) traded against unstated licence terms and unversioned snapshot releases.
    evidence_ids:
    - ev-001
    - ev-003
relationships:
- target_id: resource:agentskills-spec
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: README states skills follow the Agent Skills (agentskills.io) format.
  status: verified
  evidence_ids:
  - ev-001
- target_id: tech:skills-cli
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Installed and managed via the skills CLI (`npx skills add vercel-labs/agent-skills`).
  status: verified
  evidence_ids:
  - ev-004
- target_id: skill:anthropic-skills
  relation: works_with
  source_version_range: null
  target_version_range: null
  conditions: Both publish agentskills.io packs via skills.sh; Vercel's pack specialises in React/Next.js/Vercel guidance.
  status: verified
  evidence_ids:
  - ev-001
security:
  execution_model: prompt_instructions
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: Skills are packaged instructions and scripts; review skill folders/scripts before global install and pin a commit in team setups.
evidence:
- id: ev-001
  claim: Repository README lists vercel-optimize, react-best-practices, web-design-guidelines and states skills follow the Agent Skills format; no root LICENSE file found via GitHub API.
  source_url: https://github.com/vercel-labs/agent-skills/blob/main/README.md
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
- id: "ev-002"
  claim: "Official vercel-labs/agent-skills README lists its Agent Skills packs following the Agent Skills format."
  source_url: "https://github.com/vercel-labs/agent-skills/blob/main/README.md"
  source_tier: "tier1_official_primary"
  version_scope: "unversioned"
  observed_at: "2026-12-15"
- id: ev-003
  claim: GitHub releases publish commit-hash snapshot tags (e.g. agent-skills-5a37a63..., 2026-11-20), not semantic versions.
  source_url: https://github.com/vercel-labs/agent-skills/releases
  source_tier: tier1_official_primary
  version_scope: snapshot
  observed_at: '2026-12-11'
- id: ev-004
  claim: Vercel getting-started docs instruct installing Vercel Skills with `npx skills add vercel-labs/agent-skills` for compatible agents.
  source_url: https://vercel.com/docs/getting-started-with-vercel
  source_tier: tier1_official_primary
  version_scope: unversioned
  observed_at: '2026-12-11'
unknowns:
- No root licence file was found; redistribute or vendor only after confirming terms with Vercel.
- Releases are commit-hash snapshots, not semver; pin a commit for reproducible installs.
spec:
  spec_standard: agentskills.io
  compatible_agents:
  - claude-code
  - codex
  - cursor
  - opencode
  trigger_summary: Activates for Vercel cost/performance optimisation, React and Next.js best practices, and web interface guideline reviews.
  has_executable_scripts: true
  install_command: npx skills add vercel-labs/agent-skills
  allowed_tools: []
  bundled_dirs: []
  content_hash_sha256: null
---

# Vercel Agent Skills

## Overview
Vercel Agent Skills (`vercel-labs/agent-skills`) is Vercel's official agentskills.io-format skill pack for AI coding agents. The README catalogues skills such as `vercel-optimize` (audit a deployed Vercel project for cost/performance/caching issues), React/Next.js best-practices rules, and web-design-guideline reviews. It is distributed through skills.sh and the `npx skills add` flow documented by Vercel.

## When to use
- React/Next.js performance work or Vercel bill/performance audits inside an agent session.
- Deploying on Vercel and wanting first-party framework/deployment guidance in any compatible agent.

## When to avoid
- Vendoring skill text into redistributed products while licence terms are unstated.
- Reproducible installs needing semver releases (pin a commit hash instead).

## Installation and setup
```bash
npx skills add vercel-labs/agent-skills
# single skill: npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices
```

## Configuration and usage
Install the full pack or individual skills; the host agent loads a skill when the task matches its description. Vercel's getting-started docs also point non-plugin agents at this command.

## Limitations and trade-offs
- No root LICENSE file was found via the GitHub API, so reuse/redistribution rights are recorded as unknown.
- GitHub publishes commit-hash snapshot releases rather than semantic versions.

## Security and trust
- Review packaged instructions/scripts before installing globally; pin a reviewed commit.
- Treat optimisation advice as prompt guidance, not executed automation, until scripts are audited.

## Version notes
Recorded as `unversioned` with no `latest_stable`: releases are commit-hash snapshots (e.g. `agent-skills-5a37a63...`, 2026-11-20), not a semver train, so no version is invented.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Skill catalogue and agentskills.io format; no root licence | GitHub README | 2026-12-11 |
| `ev-002` | skills.sh pack listing and install scale | skills.sh/vercel-labs | 2026-12-11 |
| `ev-003` | Commit-hash snapshot releases | GitHub releases | 2026-12-11 |
| `ev-004` | Vercel docs install command | vercel.com/docs/getting-started-with-vercel | 2026-12-11 |

**Unknowns:** Licence unstated; snapshot (non-semver) releases only.
