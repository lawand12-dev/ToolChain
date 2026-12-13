---
schema_version: "2.0.0"
id: "tech:simian-army"
record_revision: 2
kind: "developer_tool"
name: "Simian Army"
aliases: ["netflix-simian-army"]
summary: "Simian Army is Netflix's suite of chaos and resilience tools for AWS environments, including Chaos Monkey instance termination and Latency Monkey latency injection tools."
primary_category: "quality-security"
subcategory: "chaos-engineering"
tags: ["open-source", "distributed-systems", "observability", "workflows", "cli-first"]
maintainer:
  name: "Netflix"
  type: "company"
  url: "https://github.com/Netflix"
external_ids:
  github_repo: "Netflix/SimianArmy"
links:
  official_site: null
  documentation: null
  repository: "https://github.com/Netflix/SimianArmy"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/Netflix/SimianArmy/security/advisories"
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 open-source Netflix chaos-tool suite for AWS estates (historical reference implementation).", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Suite of AWS-focused monkeys (Chaos Monkey, Latency Monkey, Conformity Monkey, Janitor Monkey among others); a member record for Chaos Monkey exists separately, and Netflix successor tooling has moved on for new work."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5.3"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2016-02-24"
fit:
  use_when:
    - statement: "Platform teams studying or operating the classic Netflix AWS chaos pattern, where instance termination, latency, conformity, and cleanup monkeys run under explicit guardrails."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Kubernetes-native estates and new programmes better served by maintained platforms, and any AWS account without allowlists, steady-state checks, abort paths, and on-call owners."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Influential, AWS-native failure-injection patterns from real Netflix operations, balanced against dated platform assumptions and archived-era maintenance."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:chaos-monkey", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Chaos Monkey is a member of the Simian Army suite; compare the standalone Chaos Monkey record with the full Simian Army toolset.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:aws", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Simian Army monkeys act on AWS instances and services through cloud APIs in the account they are configured for.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:gremlin", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare the Simian Army AWS resilience-tool suite with Gremlin's managed multi-environment chaos platform.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_api_access", "instance_termination"]
  trust_notes: "AUTHORIZED/STAGING-FIRST ONLY: Simian Army monkeys terminate instances and inject latency in a real AWS account; run only in authorised scopes with allowlists, guardrails, abort paths, and owners on call."
evidence:
  - {id: "ev-001", claim: "Simian Army is released on GitHub under the Apache-2.0 license.", source_url: "https://github.com/Netflix/SimianArmy", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The Simian Army repository describes a suite of AWS resilience/chaos tools including Chaos Monkey, Latency Monkey, Conformity Monkey, and Janitor Monkey.", source_url: "https://github.com/Netflix/SimianArmy", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms Netflix/SimianArmy latest stable version 2.5.3 (accessed 2026-12-12).","source_url":"https://github.com/Netflix/SimianArmy/releases/tag/v2.5.3","source_tier":"tier2_registry_advisory","version_scope":"2.5.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:simian-army: versions.tracked_majors (source: https://github.com/Netflix/SimianArmy/releases).'
    source_url: https://github.com/Netflix/SimianArmy/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance status/versioning was not pinned here; check the Netflix repository before adopting for new work."
  - "Per-monkey configuration keys and AWS API assumptions vary by tool and version; verify for the pinned release and account shape."
spec:
  interface: "cli"
  install_methods: ["source_build", "docker"]
  primary_workflows: ["chaos_experiment", "instance_termination", "latency_injection"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Simian Army

## Overview
Simian Army is Netflix's suite of resilience tools for cloud environments, originally built for AWS. Its best-known member, Chaos Monkey, randomly terminates instances in production-like scopes; sibling monkeys inject latency (Latency Monkey), check that instances conform to expected configurations (Conformity Monkey), and clean up unused resources (Janitor Monkey). Together they embody the steady-state hypothesis: define normal behaviour, inject bounded failure, and verify the system copes.

## When to use
- Platform teams studying or operating the classic Netflix AWS chaos pattern, where instance termination, latency, conformity, and cleanup monkeys run under explicit guardrails.
- AWS estates running game days or continuous low-probability failure injection with dashboards, abort criteria, and owners watching steady-state metrics.

## When to avoid
- Kubernetes-native estates and new programmes better served by maintained platforms, and any AWS account without allowlists, steady-state checks, abort paths, and on-call owners.
- Running monkeys against production without written scope and blast-radius limits; termination and latency injection are real outages by design.

## Installation and setup
Build/run per the repository instructions for your AWS account (historical suite — verify maintenance first):

```bash
# See https://github.com/Netflix/SimianArmy setup docs
# Configure account/region/ASG allowlists before enabling any monkey
```

Start in a sandbox/staging account with dry observation only, then tiny probabilities, before any production-adjacent scope.

## Configuration and usage
Each monkey is configured separately with its own scope and schedule; a bounded pattern looks like:

```
# Per-monkey configuration (keys per pinned version):
# allowlist: staging account + named ASGs only
# probability: minimal; schedule window: business hours
# halt if: error budget burning OR steady-state probe failing
```

Enable one monkey at a time, observe dashboards, and expand scope gradually with explicit sign-off.

## Limitations and trade-offs
- Influential, AWS-native failure-injection patterns from real Netflix operations, balanced against dated platform assumptions and archived-era maintenance.
- Random fault injection without hypotheses produces incidents, not learning; the suite assumes mature observability that must exist first.

## Security and trust
- AUTHORIZED/STAGING-FIRST ONLY: Simian Army monkeys terminate instances and inject latency in a real AWS account; run only in authorised scopes with allowlists, guardrails, abort paths, and owners on call.
- Monkey credentials are highly privileged (termination and cloud APIs); scope them per account/tool, audit their use, and rotate them like production admin access.

## Version notes
- Check the repository's current maintenance status; successor Netflix chaos projects may be the supported path for new work, and per-monkey APIs differ.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Simian Army is released on GitHub under the Apache-2.0 license. | https://github.com/Netflix/SimianArmy | 2026-12-11 |
| `ev-002` | The Simian Army repository describes a suite of AWS resilience/chaos tools including Chaos Monkey, Latency Monkey, Conformity Monkey, and Janitor Monkey. | https://github.com/Netflix/SimianArmy | 2026-12-11 |

**Unknowns:** Exact maintenance status/versioning was not pinned here; check the Netflix repository before adopting for new work. Per-monkey configuration keys and AWS API assumptions vary by tool and version; verify for the pinned release and account shape.
