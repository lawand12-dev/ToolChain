---
schema_version: "2.0.0"
id: "tech:rystic"
record_revision: 1
kind: "cloud_service"
name: "Rystic"
aliases: []
summary: "Simulator platform for testing AI agents against simulated GitHub, Linear, Slack, and verified UIs with settable state and fault/latency injection, instead of live APIs."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "free-tier", "testing", "evaluation", "sandbox", "y-combinator"]
maintainer:
  name: "Rystic"
  type: "company"
  url: "https://www.rystic.ai"
links:
  official_site: "https://www.rystic.ai"
  documentation: "https://www.rystic.ai/docs"
  repository: null
  changelog: null
  pricing: "https://www.rystic.ai/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Seat-based simulator access: Free covers GitHub/Linear/Slack for 10 hours/month, Pro adds the full catalog, verified UIs, and $100 usage credit per seat."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0; GitHub/Linear/Slack simulators, 1 seat, 10 hours/month, every scenario, settable state, latency/fault injection, no card."
    - name: "Pro"
      price_usd_month: 89.99
      summary: "$89.99/seat/month; full simulator catalog, verified UIs, $100 usage credit/seat, $0.012 per simulator-minute past the pool, 14-day card-required trial."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom; every simulator plus custom builds, unlimited seats local and CI, fully offline runs, RL-environment resale rights, one-week trial then contract."
platforms: ["cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Installable CLI plus hosted simulators; pricing footer states YC F26. Tagline: test against a simulator, not the live API."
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
    - statement: "You evaluate agents that act through GitHub/Linear/Slack (or verified UIs) and need deterministic, settable state plus latency/fault injection on demand."
      evidence_ids: ["ev-001"]
    - statement: "You want RL environments/agent evals at scale, including fully offline local/CI execution on Enterprise."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your evals must hit the real third-party APIs and their live data behavior; simulators deliberately replace that."
      evidence_ids: ["ev-001"]
    - statement: "You only need unit tests/mocks inside one repo with no simulated external services or UIs."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Deterministic simulated services/UIs with fault injection and offline Enterprise mode, traded against simulator fidelity limits and per-seat plus simulator-minute pricing on Pro."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["simulator_scenarios", "outbound_https"]
  trust_notes: "Simulators replace live third-party APIs in tests, which reduces accidental production side effects; still keep real credentials out of scenarios, and note Enterprise offline mode keeps runs fully local/CI for sensitive evals."
evidence:
  - id: "ev-001"
    claim: "Official Rystic pricing page describes simulators for GitHub, Linear, and Slack (plus a full catalog on Pro) with settable state, latency/fault injection, and verified UIs; footer states YC F26."
    source_url: "https://www.rystic.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0 (10 hours/month, 1 seat), Pro $89.99/seat/month with $100 credit/seat, and Enterprise custom with offline local/CI runs."
    source_url: "https://www.rystic.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Rystic in the F26 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/rystic"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:rystic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:rystic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:rystic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:rystic: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:rystic: license.spdx (source: https://www.rystic.ai/pricing).'
    source_url: https://www.rystic.ai/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact CLI commands/API surface were not pinned here; check official docs/simulator catalog before designing evals around specific simulators."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["simulator services (GitHub/Linear/Slack catalog)", "CLI", "verified UIs"]
  auth_methods: ["github_oauth", "google_oauth"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free: GitHub/Linear/Slack, 1 seat, 10 hours/month, every scenario (per pricing page)."
  data_portability: "Scenarios/state are platform objects; export scenario definitions/fixtures before leaving, as simulator runtime state is Rystic-managed (Enterprise can run offline)."
---

# Rystic

## Overview
Rystic lets agents be tested against simulators instead of live APIs: GitHub, Linear, and Slack simulators are free (10 hours/month, 1 seat, every scenario), Pro unlocks the full catalog with verified UIs, and scenarios support settable state plus latency and fault injection. It ships an installable CLI, targets RL environments and agent evals at scale on Enterprise, and can run fully offline locally and in CI.

## When to use
- You evaluate agents that act through GitHub/Linear/Slack (or verified UIs) and need deterministic, settable state plus latency/fault injection on demand.
- You want RL environments/agent evals at scale, including fully offline local/CI execution on Enterprise.

## When to avoid
- Your evals must hit the real third-party APIs and their live data behavior; simulators deliberately replace that.
- You only need unit tests/mocks inside one repo with no simulated external services or UIs.

## Installation and setup
Sign up free with GitHub or Google (no card), install the CLI per the docs, and start simulated GitHub/Linear/Slack scenarios; Pro trials run 14 days with a card and cancel cleanly inside the trial.

## Configuration and usage
Build scenarios with settable state and inject latency/faults to exercise agent recovery paths. Pro includes $100 usage credit per seat; usage past the pool bills $0.012 per simulator-minute.

## Limitations and trade-offs
- Free tier excludes verified UIs and caps at 10 simulator-hours/month on 1 seat.
- Pro is $89.99/seat/month plus $0.012/simulator-minute beyond included credit — long RL/eval runs need Enterprise planning.
- Enterprise (offline, custom builds, unlimited seats) is contract-priced with a one-week trial, not self-serve.

## Security and trust
- Testing against simulators avoids live-API side effects and credential exposure, but scenario state can still encode sensitive fixtures — sanitize seeded data.
- Enterprise fully-offline local/CI runs keep eval traffic in your boundary for regulated workloads.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | www.rystic.ai/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | www.rystic.ai/pricing | 2026-12-12 |
| `ev-003` | YC listing for Rystic (per triage verification) | ycombinator.com/companies/rystic | 2026-12-12 |

**Unknowns:** Exact CLI commands/API surface were not pinned here; check official docs/simulator catalog before designing evals around specific simulators. Hosted service license identifier recorded as unknown per record policy.
