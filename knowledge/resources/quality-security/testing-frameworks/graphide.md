---
schema_version: "2.0.0"
id: "tech:graphide"
record_revision: 1
kind: "cloud_service"
name: "Graphide"
aliases: []
summary: "GitHub Actions CI runner platform that scales jobs up to 4x on demand while billing you for a quarter-size machine by the second, after 5,000 free minutes a month."
primary_category: "quality-security"
subcategory: "testing-frameworks"
tags: ["managed-saas", "free-tier", "ci-cd", "testing", "performance", "y-combinator"]
maintainer:
  name: "Graphide"
  type: "company"
  url: "https://graphide.com"
links:
  official_site: "https://graphide.com"
  documentation: "https://graphide.com/docs"
  repository: null
  changelog: null
  pricing: "https://graphide.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Self-serve usage after 5,000 free minutes/month: billed by the second (15s minimum) at $0.0020 per billed CPU minute, scaling to $0.0005 at full 4x; Enterprise/heavy CI is one fixed monthly quote."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Self serve"
      price_usd_month: null
      summary: "Free up to 5,000 minutes/month, then pay by the second: graphide-small $0.004/min billed (2 vCPU, scales to 8) up to xxlarge $0.128/min billed (64 vCPU, scales to 256)."
    - name: "Enterprise and heavy CI"
      price_usd_month: null
      summary: "One fixed monthly price based on current CI volume, predictable invoicing, dedicated runner pools and founder onboarding; quote only."
platforms: ["cloud", "linux", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "GitHub Actions runner change only (`runs-on: graphide-small`); Linux and Windows on x64/ARM64, macOS jobs stay on GitHub per pricing page."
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
    - statement: "Your GitHub Actions suite is slow/expensive on fixed-size runners and tests parallelize well when the machine scales up mid-job."
      evidence_ids: ["ev-001"]
    - statement: "You want per-second billing and 5,000 free minutes/month instead of whole-minute rounding on oversized fixed runners."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Workflows need macOS runners (pricing page: macOS jobs stay on GitHub) or non-GitHub-Actions CI."
      evidence_ids: ["ev-001"]
    - statement: "Jobs are mostly setup/downloads that cannot use extra CPUs, so 4x scale-up buys little (Graphide's own benchmark caveat)."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Pay for quarter-size, scale to 4x, by-the-second billing with 5,000 free minutes, traded against GitHub-Actions-only workflows and benchmark-dependent speedups."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:acyclic-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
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
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["github_actions_workflows", "repository_secrets_in_jobs"]
  trust_notes: "CI runners execute your build/test code with your repository secrets: keep secrets scoped to jobs that need them, review the one-line workflow change in PR, and note optional test caching reuses passing results (30% rate) so only enable it where stale-result risk is acceptable."
evidence:
  - id: "ev-001"
    claim: "Official Graphide pricing page describes CI runners that pay for a quarter of the top machine size and scale up to 4x when tests need power, billed by the second; footer states backed by Y Combinator."
    source_url: "https://graphide.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists 5,000 free minutes/month then per-second billing ($0.0020/billed CPU minute, $0.0005 at full scale), with shared/benchmark rate tables and a fixed-price Enterprise option."
    source_url: "https://graphide.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Graphide (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/graphide"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:acyclic-labs for tech:graphide: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:agnost for tech:graphide: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:autosana for tech:graphide: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cekura for tech:graphide: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:confident-ai for tech:graphide: co-members of collection yc-ai-quality-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-ai-quality-startups).'
    source_url: https://toolchain.run/collections#yc-ai-quality-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:graphide: license.spdx (source: https://graphide.com/pricing).'
    source_url: https://graphide.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Fixed Enterprise monthly prices are quote-based and were not pinned here."
  - "Benchmark speedups on the pricing page are Graphide-measured (22 repositories/migrations, Nov 2026 notes); reproduce on your own suite before switching runners."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["GitHub Actions runner labels (graphide-*)", "customer dashboard"]
  auth_methods: ["github_account_login"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "5,000 free minutes/month on self-serve (per pricing page)."
  data_portability: "Only workflow YAML changes; test code/results stay yours, while runner capacity, caching, and billing state are Graphide-managed."
---

# Graphide

## Overview
Graphide CI replaces GitHub-hosted runners with dynamic labels: you pay for a quarter of the top machine size (e.g. graphide-small bills 2 vCPU, scales to 8), the runner scales up to 4x when tests need power, and billing is by the second with a 15-second minimum. A whole suite can run on one runner while Graphide splits execution, and optional test caching bills unchanged passing tests at 30% of the normal rate. Linux and Windows workflows on x64/ARM64 are supported; macOS stays on GitHub.

## When to use
- Your GitHub Actions suite is slow/expensive on fixed-size runners and tests parallelize well when the machine scales up mid-job.
- You want per-second billing and 5,000 free minutes/month instead of whole-minute rounding on oversized fixed runners.

## When to avoid
- Workflows need macOS runners (pricing page: macOS jobs stay on GitHub) or non-GitHub-Actions CI.
- Jobs are mostly setup/downloads that cannot use extra CPUs, so 4x scale-up buys little (Graphide's own benchmark caveat).

## Installation and setup
Change `runs-on: ubuntu-latest` to a Graphide label (e.g. `graphide-small`) in your workflow — the pricing page shows this as the core switch — or point a coding agent at graphide.com/setup.md. Start with 5,000 free minutes/month.

```yaml
# Remove: runs-on: ubuntu-latest
runs-on: graphide-small   # bills 2 vCPU, scales up to 8 vCPU
```

## Configuration and usage
Choose the label whose billed size fits your steady state; scaling to 4x handles test bursts. Optionally enable test caching to cut up to ~50% off bills on average per the pricing page, and use the estimator/benchmarks docs to size labels.

## Limitations and trade-offs
- GitHub Actions only, and macOS jobs remain on GitHub runners — heterogeneous suites keep two runner bills.
- Speedups depend on how much of the job is setup, caching, and parallelizable work (Graphide's stated caveat); I/O-bound suites gain less.
- Enterprise fixed pricing is quote-based; self-serve cost still scales with billed CPU minutes × scale.

## Security and trust
- Runners execute repository code in Graphide capacity: apply the same secrets hygiene as any hosted runner and review workflow diffs before merging the label change.
- Published security/benchmarks docs are linked from the pricing page; verify runner isolation and data handling there for regulated repos.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | graphide.com/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | graphide.com/pricing | 2026-12-12 |
| `ev-003` | YC listing for Graphide (per triage verification) | ycombinator.com/companies/graphide | 2026-12-12 |

**Unknowns:** Fixed Enterprise monthly prices are quote-based and were not pinned here. Benchmark speedups on the pricing page are Graphide-measured (22 repositories/migrations, Nov 2026 notes); reproduce on your own suite before switching runners. Hosted service license identifier recorded as unknown per record policy.
