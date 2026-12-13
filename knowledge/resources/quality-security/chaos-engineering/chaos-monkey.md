---
schema_version: "2.0.0"
id: "tech:chaos-monkey"
record_revision: 2
kind: "developer_tool"
name: "Chaos Monkey"
aliases: ["netflix-chaos-monkey"]
summary: "Chaos Monkey is Netflix's original chaos-engineering tool that randomly terminates instances/services in production-like environments to test resilience against failures."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "observability", "cli-first", "local-first", "distributed-systems"]
maintainer:
  name: "Netflix"
  type: "company"
  url: "https://github.com/Netflix"
external_ids:
  github_repo: "Netflix/chaosmonkey"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Netflix/chaosmonkey"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/Netflix/chaosmonkey/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source Netflix chaos tool (historical reference implementation)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Netflix has moved successor efforts elsewhere (Chaos Kong/Simian Army lineage); treat Chaos Monkey as reference/legacy pattern."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.1.3"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2023-01-20"
fit:
  use_when:
    - statement: "A platform team wants the classic randomly-terminate-instances resilience pattern in a controlled staging/production-like scope."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Uncontrolled production without guardrails, blast-radius limits, or steady-state hypotheses; modern Kubernetes targets fit Chaos Mesh/Litmus better."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Historically influential simple failure injection, balanced against dated platform assumptions and archived-era maintenance."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:chaos-mesh"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Netflix Chaos Monkey instance termination with Chaos Mesh Kubernetes fault injection."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:litmuschaos"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Chaos Monkey with LitmusChaos Kubernetes-native experiments."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:simian-army"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Chaos Monkey is the instance-termination member of the Simian Army suite, whose other monkeys add latency and conformity checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_api_access", "instance_termination"]
  trust_notes: "AUTHORIZED/STAGING ONLY: Chaos Monkey terminates real instances; run only in authorised staging/sandbox scopes with guardrails, abort paths, and owners on call."
evidence:
  - id: "ev-001"
    claim: "Chaos Monkey is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/Netflix/chaosmonkey"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Chaos Monkey repository describes randomly terminating instances to test resilience of systems."
    source_url: "https://github.com/Netflix/chaosmonkey"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "GitHub latest release confirms Netflix/chaosmonkey latest stable version 2.1.3 (accessed 2026-12-12)."
    source_url: https://github.com/Netflix/chaosmonkey/releases/tag/v2.1.3
    source_tier: tier2_registry_advisory
    version_scope: "2.1.3"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:chaos-monkey: versions.tracked_majors (source: https://github.com/Netflix/chaosmonkey/releases).'
    source_url: https://github.com/Netflix/chaosmonkey/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance status/versioning was not pinned here; check the Netflix repo before adopting."
  - "Modern Netflix chaos tooling has successor projects; confirm current recommendations before new adoption."
spec:
  interface: "cli"
  install_methods: ["binary_release", "docker"]
  primary_workflows: ["chaos_experiment", "instance_termination"]
  config_files: ["chaosmonkey.properties"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Chaos Monkey

## Overview
Chaos Monkey, created by Netflix as part of the Simian Army, is the original chaos-engineering tool: it randomly terminates instances/virtual machines during normal operations to force engineers to build services resilient to constant failure. It embodies the steady-state hypothesis pattern (define normal behaviour, inject failure, watch recovery) rather than a modern Kubernetes-native experiment platform.

## When to use
- Learning/applying classic chaos principles in cloud-instance estates with strict guardrails.
- Game-day exercises in staging/production-like environments with explicit abort criteria.

## When to avoid
- Any environment without authorisation, blast-radius limits, and on-call owners.
- Kubernetes-native fault programmes where Chaos Mesh/LitmusChaos integrate natively.

## Installation and setup
Build/run per the repository instructions for your cloud account (historical tool — verify maintenance first):

```bash
# See https://github.com/Netflix/chaosmonkey setup docs
# Configure account/region allowlists before any termination
```

## Configuration and usage
Define a bounded experiment scope in configuration:

```
# chaosmonkey.properties (illustrative):
# group/account allowlist, probability, schedule window
# Enable only after dashboards/alerts for steady-state exist
```

Start with dry observations and tiny probability in staging; define abort if error budget burns.

## Limitations and trade-offs
- Reference-era assumptions (instance types, regions) may not match current clouds/Kubernetes.
- Random termination without hypotheses produces incidents, not learning.

## Security and trust
- AUTHORIZED/STAGING ONLY: never enable against production without written scope, guardrails, and rollback/abort.
- Credentials for termination APIs are highly privileged; scope and audit them separately.

## Version notes
- Check the repository's current maintenance status; successor Netflix chaos projects may be the supported path for new work.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Chaos Monkey is released on GitHub under the Apache-2.0 license. | https://github.com/Netflix/chaosmonkey | 2026-12-11 |
| `ev-002` | The Chaos Monkey repository describes randomly terminating instances to test resilience of systems. | https://github.com/Netflix/chaosmonkey | 2026-12-11 |

**Unknowns:** Exact maintenance status/versioning was not pinned here; check the Netflix repo before adopting. Modern Netflix chaos tooling has successor projects; confirm current recommendations before new adoption.
