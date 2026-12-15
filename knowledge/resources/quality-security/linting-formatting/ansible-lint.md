---
schema_version: "2.0.0"
id: "tech:ansible-lint"
record_revision: 2
kind: "developer_tool"
name: "ansible-lint"
aliases: ["ansiblelint"]
summary: "ansible-lint is the official linter for Ansible content that checks playbooks, tasks, roles, collections, and variable files against built-in and community rules."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "yaml", "iac", "cli-first", "ci-cd", "local-first", "python"]
maintainer:
  name: "Ansible contributors"
  type: "community"
  url: "https://ansible.readthedocs.io/projects/lint/"
external_ids:
  github_repo: "ansible/ansible-lint"
links:
  official_site: "https://ansible.readthedocs.io/projects/lint/"
  documentation: "https://ansible.readthedocs.io/projects/lint/rules/"
  repository: "https://github.com/ansible/ansible-lint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/ansible/ansible-lint/security/advisories"
license:
  spdx: "GPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Open-source official Ansible linter; no SPDX licence is pinned for ansible-lint here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs ansible-core parsing plus rules (syntax, naming, handlers, vars, galaxy metadata) with --fix and profile levels; pairs with ansible-core tooling."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "26.11.1"
  lts: null
  tracked_majors:
    - major: '4'
      status: eol
      released_at: '2020-08-18'
    - major: '5'
      status: eol
      released_at: '2021-02-09'
      snapshot_path: "knowledge/versions/tech-ansible-lint/5.md"
      migration_url: "https://api.github.com/repos/ansible/ansible-lint/releases?per_page=100&page=1"
    - major: '6'
      status: unknown
      released_at: '2022-03-15'
    - major: '24'
      status: unknown
      released_at: '2024-02-07'
    - major: '25'
      status: unknown
      released_at: '2025-01-20'
    - major: '26'
      status: current
      released_at: '2026-01-08'
fit:
  use_when:
    - statement: "CI gates for playbooks/roles/collections where naming, handler, and structure rules must fail review."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Running or deploying playbooks; ansible-lint is static analysis only (use ansible-playbook syntax/lint modes in a lab for execution checks)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rule sets move quickly with ansible-core releases; pinning lint and core versions together avoids parser skew."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:ansible"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ansible-lint checks Ansible playbooks/roles/collections for the ansible-core automation platform."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:yaml"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ansible-lint parses the YAML playbooks, roles, and inventories it checks for Ansible projects."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:pre-commit"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "ansible-lint can run as a pre-commit hook to check Ansible content before changes are committed."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "ansible-lint parses Ansible YAML locally without running playbooks; pin versions/profiles and review custom rules as code."
evidence:
  - id: "ev-001"
    claim: "ansible-lint is the official Ansible project's linter published on GitHub; no SPDX licence is pinned for it here."
    source_url: "https://github.com/ansible/ansible-lint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ansible-lint documentation describes rules, profiles, configuration (.ansible-lint), and CLI usage."
    source_url: "https://ansible.readthedocs.io/projects/lint/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official ansible/ansible-lint release v26.11.1 confirms ansible-lint version 26.11.1."
    source_url: "https://github.com/ansible/ansible-lint/releases/tag/v26.11.1"
    source_tier: "tier1_official_primary"
    version_scope: "26.11.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official ansible/ansible-lint releases page publishes the 26.x release history used for tracked majors."
    source_url: "https://github.com/ansible/ansible-lint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official ansible/ansible-lint releases page lists versioned ansible-lint releases."
    source_url: "https://github.com/ansible/ansible-lint/releases"
    source_tier: "tier1_official_primary"
    version_scope: "26.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable ansible-lint version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Licence terms were not pinned here; verify the licence of the exact distribution you ship."
  - "Rule/profile defaults change between releases; pin the profile used in CI."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "docker"]
  primary_workflows: ["ansible_linting", "ci_lint_gate", "autofix"]
  config_files: [".ansible-lint", ".config/ansible-lint.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# ansible-lint

## Overview
ansible-lint is the official linter for Ansible. It loads playbooks, roles, tasks, handlers, variables, and collection metadata through ansible-core's parser, then applies built-in rules (syntax-check, name casing, block/loop conventions, role/galaxy metadata, variable scoping) organised into profiles from `basic` to `production`, with `--fix` for auto-fixable findings and skip-list configuration.

## When to use
- CI gates for playbooks/roles/collections where naming, handler, and structure rules must fail review.
- Teams adopting a profile ladder (`basic` -> `moderate` -> `safety` -> `production`) for existing Ansible estates.

## When to avoid
- Running or deploying playbooks; ansible-lint is static analysis only (use ansible-playbook syntax/lint modes in a lab for execution checks).
- Non-Ansible YAML; plain YAML schema/lint tools fit generic manifests better.

## Installation and setup
Install ansible-lint pinned with a matching ansible-core:

```bash
pip install ansible-lint
ansible-lint --version
```

pipx isolation avoids ansible-core version collisions between projects sharing one workstation.

## Configuration and usage
Pin a profile and skip justified rules:

```yaml
# .ansible-lint
profile: safety
skip_list:
  - name[template]
  - yaml[line-length]
exclude_paths:
  - .cache/
  - roles/local/
```

```bash
ansible-lint playbooks/site.yml
ansible-lint --fix            # only reviewed auto-fixes
```

Use `ansible-lint -L` to list rules and `# noqa` comments sparingly with justification; keep the profile constant per repo so CI and editor results match.

## Limitations and trade-offs
- Rule sets move quickly with ansible-core releases; pinning lint and core versions together avoids parser skew.
- Deep semantic errors (wrong module args against a live inventory) still need `ansible-playbook --syntax-check` and lab runs.

## Security and trust
- ansible-lint parses local YAML and executes no playbook tasks; custom rules/plugins are Python code and must be reviewed/pinned.
- Lint output may include variable names/paths; scrub before sharing logs from sensitive automation repos.

## Version notes
- ansible-lint minors add/retire rules and raise profile strictness; diff findings on a branch before raising the pinned profile.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ansible-lint is the official Ansible project's linter published on GitHub; no SPDX licence is pinned for it here. | https://github.com/ansible/ansible-lint | 2026-12-11 |
| `ev-002` | Official ansible-lint documentation describes rules, profiles, configuration (.ansible-lint), and CLI usage. | https://ansible.readthedocs.io/projects/lint/ | 2026-12-11 |

**Unknowns:** Exact latest stable ansible-lint version was not pinned in this entry; check PyPI/GitHub releases before pinning. Licence terms were not pinned here; verify the licence of the exact distribution you ship. Rule/profile defaults change between releases; pin the profile used in CI.
