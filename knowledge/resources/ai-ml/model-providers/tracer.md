---
schema_version: "2.0.0"
id: "tech:tracer"
record_revision: 1
kind: "cloud_service"
name: "Tracer"
aliases: ["Tracer ML", "TRACER Research Lab"]
summary: "YC-backed AI research lab releasing open-weight models and systems — PIIX-560m for masking personal data/secrets, TRACER OSS surrogate routing, and Echo model composition."
primary_category: "ai-ml"
subcategory: "model-providers"
tags: ["open-source", "open-weights", "llm-api", "y-combinator"]
maintainer:
  name: "Tracer"
  type: "company"
  url: "https://tracerml.ai"
external_ids:
  github_repo: "adrida/tracer"
links:
  official_site: "https://tracerml.ai"
  documentation: https://app.tracerml.ai/docs
  repository: "https://github.com/adrida/tracer"
  changelog: null
  pricing: "https://tracerml.ai/research/pricing-capability"
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-004"]
pricing:
  model: "open_source_free"
  summary: "Tracer releases open code (MIT-licensed adrida/tracer) and open-weight models per tracerml.ai; no hosted pricing page exists (tracerml.ai/pricing returns 404)."
  status: "unknown"
  evidence_ids: ["ev-002","ev-012"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: MIT-licensed repository and open-weight model releases; hosted service pricing not published on pages checked.
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Research lab: hosted experiments at app.tracerml.ai plus open-weight releases; TRACER OSS repository is MIT-licensed (LICENSE fetched)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.3.0
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need to find and mask personal data and secrets in documents (25 kinds, sensitivity 0-8) with an open-weight model you can fine-tune on your own labelled documents."
      evidence_ids: ["ev-001"]
    - statement: "You are evaluating surrogate-model routing (TRACER OSS) or model composition (Echo) research directions from a public lab."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a conventional multi-provider LLM gateway with published per-token pricing; Tracer's fetched pages publish research, not gateway price tiers."
      evidence_ids: ["ev-001"]
    - statement: "You cannot validate PII-masking recall/precision on your own text — published figures (96.54% spans fully hidden at recall 8) come from Tracer's benchmarks."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Open-weight, fine-tunable PII masking and published research systems, traded against research-stage hosted access with no pinned product pricing or API contract here."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:posthog
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:supabase
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:unsloth
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:archil
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:assistant-ui
    relation: works_with
    status: unknown
    evidence_ids: ["ev-009"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_https"]
  trust_notes: "Model artifacts are public research releases: verify each artifact's license/terms and evaluate masking quality on your own data before processing regulated text; fine-tuning adapters train on your labelled documents locally per the homepage (adapter is 3.4 MB, base model unchanged)."
evidence:
  - id: "ev-001"
    claim: "Official Tracer homepage describes an AI research lab (YC S26) releasing PIIX-560m, an open-weight model that finds and masks personal data and secrets in 13 languages, plus TRACER OSS and Echo."
    source_url: "https://tracerml.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "The fetched pricing-capability research page contains no Tracer product tiers or service prices; its dollar figures are bids/prices in the Spirit transaction it analyzes."
    source_url: "https://tracerml.ai/research/pricing-capability"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Tracer in the S26 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/tracer"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub LICENSE for adrida/tracer is the MIT License text (fetched from the repository LICENSE file, 2026-12-12)."
    source_url: "https://raw.githubusercontent.com/adrida/tracer/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:posthog for tech:tracer: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:supabase for tech:tracer: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:unsloth for tech:tracer: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:archil for tech:tracer: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship works_with tech:assistant-ui for tech:tracer: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:tracer: links.documentation (source: https://app.tracerml.ai/docs).'
    source_url: https://app.tracerml.ai/docs
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: registry draft applied to tech:tracer: versions.latest_stable (source: https://github.com/adrida/tracer/releases/tag/v0.3.0).'
    source_url: https://github.com/adrida/tracer/releases/tag/v0.3.0
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-012
    claim: 'Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://github.com/adrida/tracer). adrida/tracer LICENSE fetched via GitHub MCP is the MIT License, the repo README presents TRACER as an open PyPI package, an…'
    source_url: https://github.com/adrida/tracer
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Hosted pricing/access terms for app.tracerml.ai models were not pinned here; the fetched pricing-capability page is a research paper, not a price list, so no tiers are recorded."
  - "License terms for individual open-weight model artifacts (e.g. PIIX-560m on Hugging Face) were not pinned here; the MIT finding covers the adrida/tracer repository."
  - "Exact API surface/auth for Echo and hosted PIIX endpoints was not pinned here; check official research/model pages."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["hosted model app (app.tracerml.ai)", "open-weight model downloads", "GitHub research code"]
  auth_methods: ["web_account_login"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Open-weight artifacts and MIT research code can be run/fine-tuned in your own stack; hosted experiment state at app.tracerml.ai is lab-managed."
---

# Tracer

## Overview
Tracer is an AI research lab backed by Y Combinator (homepage: YC S26) publishing models, benchmarks, papers, and systems. Its latest release, PIIX-560m, is an open-weight 560M-parameter model that detects 25 kinds of personal data/secrets and masks every character of each span in 13 languages, fine-tunable via small adapters on your labelled documents. Other releases include TRACER OSS (surrogate learning to replace expensive model calls with task-specific alternatives), Echo (model composition), and PrivacyBench+ (a corrected PII benchmark).

## When to use
- You need to find and mask personal data and secrets in documents (25 kinds, sensitivity 0-8) with an open-weight model you can fine-tune on your own labelled documents.
- You are evaluating surrogate-model routing (TRACER OSS) or model composition (Echo) research directions from a public lab.

## When to avoid
- You need a conventional multi-provider LLM gateway with published per-token pricing; Tracer's fetched pages publish research, not gateway price tiers.
- You cannot validate PII-masking recall/precision on your own text — published figures (96.54% spans fully hidden at recall 8) come from Tracer's benchmarks.

## Installation and setup
Try models hosted at app.tracerml.ai, download PIIX-560m weights from Hugging Face (Tracer-ML/PIIX-560m), or clone the MIT-licensed TRACER OSS repository from GitHub.

## Configuration and usage
For PIIX masking, set sensitivity (0-8) and optional type lists; optionally train a 3.4 MB adapter on a few hundred of your documents with the base model unchanged, then check it on held-out documents per the release page.

## Limitations and trade-offs
- Hosted access/pricing for the lab's models is not published on the fetched pages — no tiers are pinned in this record.
- published benchmark numbers are Tracer's own evaluations on PrivacyBench+/Arena-style data; your document distribution will differ.
- Model-artifact licenses can differ from the repository MIT license; verify per artifact before commercial use.

## Security and trust
- PII masking output is only as safe as its measured recall on your data: validate span coverage on held-out documents before trusting masked text downstream.
- Adapters are trained on your labelled documents; keep those documents inside your boundary and review adapter artifacts before sharing.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | tracerml.ai | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | tracerml.ai/research/pricing-capability | 2026-12-12 |
| `ev-003` | YC listing for Tracer (per triage verification) | ycombinator.com/companies/tracer | 2026-12-12 |
| `ev-004` | Fetched LICENSE text (see claim in frontmatter) | github.com/adrida/tracer | 2026-12-12 |

**Unknowns:** Hosted pricing/access terms for app.tracerml.ai models were not pinned here; the fetched pricing-capability page is a research paper, not a price list, so no tiers are recorded. License terms for individual open-weight model artifacts (e.g. PIIX-560m on Hugging Face) were not pinned here; the MIT finding covers the adrida/tracer repository. Exact API surface/auth for Echo and hosted PIIX endpoints was not pinned here; check official research/model pages.
