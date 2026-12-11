---
schema_version: 2.0.0
id: tech:ansible
record_revision: 1
kind: developer_tool
name: Ansible
aliases:
- ansible-core
summary: Agentless infrastructure configuration-management and provisioning tool (Python) that applies declarative YAML playbooks over SSH/WinRM to servers, networks, and cloud resources.
primary_category: infrastructure-ops
subcategory: iac-provisioning
tags:
- open-source
- iac
- cli-first
- python
- self-hosted
maintainer:
  name: Ansible Project
  type: community
  url: https://ansible.com
external_ids:
  github_repo: ansible/ansible
  pypi_package: ansible-core
  purl: pkg:pypi/ansible-core@2.22.1
links:
  official_site: https://ansible.com
  documentation: https://docs.ansible.com/ansible/latest/getting_started/
  repository: https://github.com/ansible/ansible
  changelog: https://github.com/ansible/ansible/releases
  security_advisories: https://github.com/ansible/ansible/security/advisories
license:
  spdx: GPL-3.0
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: GPLv3 open-source automation engine; Red Hat Ansible Automation Platform is the commercial support offering.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Python
- YAML
software_status:
  state: active
  replaced_by: null
  note: ansible-core v2.22.1 verified on GitHub (ansible/ansible) on 2026-12-11; the engine is GPL-3.0.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 2.22.1
  lts: null
  tracked_majors:
  - major: '2'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You operate existing hosts (VMs, bare metal, network devices) that need idempotent configuration over SSH without installing agents.
    evidence_ids:
    - ev-002
  - statement: You need to bootstrap and configure infrastructure provisioned by Terraform or a cloud console, including OS packages, users, and services.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: You are creating cloud infrastructure from scratch with state and drift detection as the core need; Terraform/OpenTofu model that lifecycle better.
    evidence_ids:
    - ev-002
  - statement: You need a real-time, push-based agent fleet with continuous compliance reporting; Ansible is pull-per-run orchestration (AWX/AAP add scheduling).
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Agentless simplicity and breadth of modules, at the cost of eventual consistency per run and YAML/task-graph debugging when plays grow large.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:terraform
  relation: alternative_to
  source_version_range: '>=2.19'
  target_version_range: null
  conditions: Terraform provisions infrastructure state; Ansible configures and operates what Terraform (or anything else) provisions.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: '>=2.19'
  target_version_range: 3.11+
  conditions: ansible-core runs on Python 3.11+ and executes modules in Python on managed hosts.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:docker
  relation: works_with
  source_version_range: '>=2.19'
  target_version_range: null
  conditions: Ansible manages Docker hosts/containers via community.docker collections and ships an official automation container image.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: pypi
  openssf_scorecard: null
  permissions_required:
  - outbound_ssh
  - workspace_read_write
  trust_notes: 'Ansible Vault files and SSH keys are crown jewels: encrypt vaulted secrets, pass vault passwords via stdin/CI secrets (never --vault-password-file visible in process lists), and pin collections with requirements.yml + galaxy lock.'
evidence:
- id: ev-001
  claim: ansible-core v2.22.1 is published on GitHub (ansible/ansible) under GPL-3.0.
  source_url: https://github.com/ansible/ansible/releases
  source_tier: tier1_official_primary
  version_scope: 2.22.1
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Ansible getting-started documentation covers installation, inventory, and first playbooks.
  source_url: https://docs.ansible.com/ansible/latest/getting_started/
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official playbook documentation explains plays, tasks, modules, handlers, and variables.
  source_url: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Ansible license documentation states Ansible is released under GPLv3+.
  source_url: https://docs.ansible.com/ansible/latest/getting_started/license.html
  source_tier: tier1_official_primary
  version_scope: 2.x
  observed_at: '2026-12-11'
unknowns:
- Galaxy collection versions are released independently of ansible-core; pin collections in requirements.yml rather than assuming the core release bundles current collection code.
spec:
  interface: cli
  install_methods:
  - pip
  - pipx
  - apt
  - dnf
  - docker
  - portable_tarball
  primary_workflows:
  - configuration_management
  - provisioning
  - deployment_orchestration
  - ad_hoc_commands
  config_files:
  - ansible.cfg
  - inventory.ini
  - playbook.yml
  - requirements.yml
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Ansible

## Overview
Ansible is the agentless configuration-management engine from the `ansible/ansible` project (ansible-core, GPL-3.0): a single control node runs YAML playbooks that declaratively apply modules to managed hosts over SSH or WinRM, gathering facts and reporting per-task changes. Collections from Galaxy extend it to cloud APIs, network devices, Kubernetes, and container platforms. It complements rather than replaces provisioning tools — Terraform creates the machines and state, Ansible makes them usable, secure, and configured.

## When to use
- You operate existing hosts (VMs, bare metal, network devices) that need idempotent configuration over SSH without installing agents.
- You need to bootstrap and configure infrastructure provisioned by Terraform or a cloud console, including OS packages, users, and services.
- Your team prefers declarative YAML tasks and a huge module/collection library over writing imperative provisioning scripts.

## When to avoid
- You are creating cloud infrastructure from scratch with state and drift detection as the core need; Terraform/OpenTofu model that lifecycle better.
- You need a real-time, push-based agent fleet with continuous compliance reporting; Ansible is pull-per-run orchestration (AWX/AAP add scheduling).

## Installation and setup
Install the pinned ansible-core into an isolated environment:

```bash
pipx install ansible-core==2.22.1
ansible --version
```

## Configuration and usage
Declare desired host state in a playbook and an inventory:

```yaml
- hosts: webservers
  become: true
  tasks:
    - name: Install NGINX
      ansible.builtin.package:
        name: nginx
        state: present
    - name: Deploy site config
      ansible.builtin.copy:
        src: files/site.conf
        dest: /etc/nginx/conf.d/site.conf
      notify: Restart NGINX
  handlers:
    - name: Restart NGINX
      ansible.builtin.service:
        name: nginx
        state: restarted
```

Run it against the inventory (check mode first in CI):

```bash
ansible-playbook -i inventory.ini site.yml --check --diff
```

## Limitations and trade-offs
- State lives in your inventory/variables, not a central statefile: drift between runs is possible and large environments need disciplined variable layering.
- Performance is fork-bound: very large fleets need tuning (pipelining, mitogen strategy, or AWX execution environments).
- GPL-3.0 copyleft applies to the engine code; embedding unmodified ansible-core is fine for operations use, but redistribution scenarios need legal review.

## Security and trust
- Vault-encrypt secrets and inject the vault password from your CI secret store via environment/stdin; never commit plaintext variables.
- Ansible runs with the SSH user's privileges on every host: use least-privilege `become` rules, disable password SSH, and audit playbooks like code in review.

## Version notes
`v2.22.1` (2026-11-30) is the latest verified ansible-core release as of 2026-12-11.
The `ansible` community package bundles collections on its own cadence; pin `ansible-core` plus `requirements.yml` collections for reproducible runs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | ansible-core v2.22.1 is published on GitHub (ansible/ansible) under GPL-3.0. | github.com | 2026-12-11 |
| `ev-002` | Official Ansible getting-started documentation covers installation, inventory, and first playbooks. | docs.ansible.com | 2026-12-11 |
| `ev-003` | Official playbook documentation explains plays, tasks, modules, handlers, and variables. | docs.ansible.com | 2026-12-11 |
| `ev-004` | Official Ansible license documentation states Ansible is released under GPLv3+. | docs.ansible.com | 2026-12-11 |

**Unknowns:** Galaxy collection versions are released independently of ansible-core; pin collections in requirements.yml rather than assuming the core release bundles current collection code.
