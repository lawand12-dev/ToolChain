---
schema_version: "2.0.0"
id: "tech:acyclic-labs"
record_revision: 1
kind: "cloud_service"
name: "Acyclic Labs"
aliases: []
summary: "Agent-swarm research company building coordination infrastructure from laptop to datacenter scale, long-horizon many-agent RL environments/data, and SwarmBench \u2014 a benchmark measuring whether a model's own swarm beats it working alone."
primary_category: "ai-ml"
subcategory: "ai-evaluation-observability"
tags: ["benchmark", "evaluation", "multi-agent", "y-combinator"]
maintainer:
  name: "Acyclic Labs"
  type: "company"
  url: "https://acyclic.dev"
external_ids:
  github_repo: "acyclic-labs/sdk"
links:
  official_site: "https://acyclic.dev"
  documentation: "https://acyclic.dev/swarmbench"
  repository: "https://github.com/acyclic-labs/sdk"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "usage_based"
  summary: "Hosted swarms billed by token usage at provider list rates with no markup, plus sandbox time against Acyclic credit; no fixed monthly subscription price is published."
  status: "unknown"
  evidence_ids: ["ev-002","ev-010"]
  tiers:
    - name: Usage-based tokens
      price_usd_month: null
      summary: Per-1M-token rates vary by model (no fixed monthly price published); GPT-6.1 Sol listed at $2/$0.10/$10 per 1M input/cached/output tokens.
platforms: ["cloud", "linux", "macos"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You research or build multi-agent swarms and need coordination infrastructure, long-horizon RL environments, or evaluation (SwarmBench: 16 models, 15 tasks, 1,738 paired runs)."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You need a production single-agent framework today rather than swarm research/benchmarking, or published self-serve pricing."
      evidence_ids: ["ev-001", "ev-002"]
  tradeoffs:
    - statement: "Frontier-lab-style swarm capability outside frontier labs traded against an early, contact-gated product surface (CLI/agents/benchmark pages) with no published pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:agnost
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:autosana
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cekura
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:confident-ai
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:coval
    relation: works_with
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: null
evidence:
  - id: "ev-001"
    claim: "Official site: infrastructure for single-agent swarms from laptop to datacenter, traces/RL environments for long-horizon many-agent work, and evals; backed by Y Combinator."
    source_url: "https://acyclic.dev"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official SwarmBench page (22 Nov 2026): 16 models, 15 long agentic tasks, 1,738 paired runs; best swarm gain +3 points, delegation usually costs more."
    source_url: "https://acyclic.dev/swarmbench"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page (slug acyclic) lists Acyclic Labs in the Fall 2026 batch."
    source_url: "https://www.ycombinator.com/companies/acyclic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Apache License 2.0 text fetched from the acyclic-labs/sdk repository LICENSE (the GitHub repo linked as acyclic.dev/github)."
    source_url: "https://raw.githubusercontent.com/acyclic-labs/sdk/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agnost for tech:acyclic-labs: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:autosana for tech:acyclic-labs: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cekura for tech:acyclic-labs: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:confident-ai for tech:acyclic-labs: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:coval for tech:acyclic-labs: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: pricing model set to usage_based from official pricing page (source: https://acyclic.dev/guides/models). Acyclic''s official Models guide states prices are per million input/cached/output tokens billed at the provider rate with no mar…'
    source_url: https://acyclic.dev/guides/models
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact SwarmBench repository/license for benchmark code was not pinned here; Apache 2.0 is verified for the linked SDK repo."
  - "Partner/product pricing was not published on fetched pages."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["CLI"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Benchmark results are published openly on acyclic.dev/swarmbench"
---

# Acyclic Labs

## Overview
Agent-swarm research company building coordination infrastructure from laptop to datacenter scale, long-horizon many-agent RL environments/data, and SwarmBench — a benchmark measuring whether a model's own swarm beats it working alone.

## When to use
- You research or build multi-agent swarms and need coordination infrastructure, long-horizon RL environments, or evaluation (SwarmBench: 16 models, 15 tasks, 1,738 paired runs).

## When to avoid
- You need a production single-agent framework today rather than swarm research/benchmarking, or published self-serve pricing.

## Installation and setup
```bash
# See the CLI/agents pages from https://acyclic.dev (https://acyclic.dev/cli)
```

## Configuration and usage
Engage via the research/partner contact flow; public artifacts include the SwarmBench results and the open SDK repository linked from acyclic.dev/github.

## Limitations and trade-offs
- SwarmBench's own finding: no model's swarm clearly beats it alone overall (best +3 points), swarms cost 1.6-4.5x when delegating, and gains are task-specific.
- Product packaging/pricing beyond contact-gated access was not published on fetched pages.
- Frontier-lab-style swarm capability outside frontier labs traded against an early, contact-gated product surface (CLI/agents/benchmark pages) with no published pricing.

## Security and trust
- Swarm/RL workloads run many agents with tool access; scope environments and credentials as you would any autonomous-agent infrastructure.

## Version notes
- Hosted/local releases roll continuously; this entry is `unversioned` with no pinned stable version unless fetched above.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---:|:---|:---|:---:|
| `ev-001` | Official site: infrastructure for single-agent swarms from laptop to datacenter, traces... | acyclic.dev | 2026-12-12 |
| `ev-002` | Official SwarmBench page (22 Nov 2026): 16 models, 15 long agentic tasks, 1,738 paired ... | acyclic.dev | 2026-12-12 |
| `ev-003` | Official Y Combinator directory page (slug acyclic) lists Acyclic Labs in the Fall 2026... | www.ycombinator.com | 2026-12-12 |
| `ev-004` | Apache License 2.0 text fetched from the acyclic-labs/sdk repository LICENSE (the GitHu... | raw.githubusercontent.com | 2026-12-12 |

**Unknowns:** Exact SwarmBench repository/license for benchmark code was not pinned here; Apache 2.0 is verified for the linked SDK repo. Partner/product pricing was not published on fetched pages.
