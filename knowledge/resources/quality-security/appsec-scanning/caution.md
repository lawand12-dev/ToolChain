---
schema_version: "2.0.0"
id: "tech:caution"
record_revision: 1
kind: "cloud_service"
name: "Caution"
aliases: ["Caution Hosting"]
summary: "Verifiable compute hosting that runs containerized apps in AWS Nitro Enclaves with reproducible builds and hardware attestation tying source code to what runs."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["managed-saas", "security", "self-hosted", "y-combinator"]
maintainer:
  name: "Caution"
  type: "company"
  url: "https://caution.co"
links:
  official_site: "https://caution.co"
  documentation: "https://docs.caution.co"
  repository: "https://git.caution.co/public/platform"
  changelog: null
  pricing: "https://caution.co/pricing.html"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Fully managed is prepaid usage (compute from $210/mo at 730h for m5.xlarge, 1.5x AWS on-demand); BYOC is $250/first enclave/mo plus AWS costs."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Fully managed"
      price_usd_month: 210
      summary: "From $210/mo estimated for 2 vCPU/14 GiB at 730 running hours; prepaid credits, no platform fee, builds $0.26/hr, egress $0.09/GB."
    - name: "Bring your own compute"
      price_usd_month: 250
      summary: "$250/month for the first enclave and $125 per additional enclave (up to five), plus AWS infrastructure paid directly."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing when you host and manage everything on your own infrastructure."
platforms: ["cloud", "linux"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs on AWS Nitro Enclaves today (GCP/Azure/Intel TDX/AMD SEV-SNP listed as coming); platform code is published as open source on Caution's own Git."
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
    - statement: "You handle sensitive data or critical logic (custody/signing, payments, PHI, private AI inference) and must prove production matches reviewed source."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want confidential-compute deployment from Git push in minutes without building your own enclave platform."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your workload has no sensitivity/verification requirement; ordinary cloud hosting is cheaper and simpler."
      evidence_ids: ["ev-001"]
    - statement: "You need non-AWS hardware today; other clouds/TEEs are listed as coming next."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Hardware-backed isolation plus independent verification of every layer, traded against enclave sizing limits and per-deployment billing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:gitnexus
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_account", "git_push_access", "outbound_network"]
  trust_notes: "Verification requires reproducible builds: keep build inputs pinned, verify attestation with caution verify, and choose Enterprise/BYOC when Caution must have no access."
evidence:
  - id: "ev-001"
    claim: "Official Caution site describes verifiable hosting in trusted execution environments: deploy from Git in minutes, reproducible builds, and hardware attestation proving what runs."
    source_url: "https://caution.co"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists fully managed compute from $210/mo (m5.xlarge, 730h, 1.5x AWS on-demand), BYOC at $250 first enclave plus $125/additional, and Enterprise custom."
    source_url: "https://caution.co/pricing.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Caution (caution.co) as a Summer 2026 company."
    source_url: "https://www.ycombinator.com/companies/caution"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:caution: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:caution: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:caution: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:caution: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitnexus for tech:caution: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:caution: license.spdx (source: https://caution.co/pricing.html).'
    source_url: https://caution.co/pricing.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Licence of the published platform code and non-AWS hardware timelines were not pinned here."
spec:
  service_model: "paas"
  self_hostable: true
  api_styles: ["CLI", "Git-push deployment", "dashboard"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: "Fully managed enclaves run on dedicated EC2 instances in Caution's AWS account in us-west-2; BYOC/Enterprise regions follow your AWS account."
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Apps are containerized and deployable elsewhere; reproducible-build inputs and attestation evidence should be retained for independent verification."
---

# Caution

## Overview
Caution is secure hosting built on verifiable compute: applications deploy through a familiar Git workflow into AWS Nitro Enclaves, where workloads are isolated from the host and operators. Reproducible builds plus hardware-backed attestation tie the running workload to reviewed source code, build inputs, and configuration, so tampering during build or deployment is detectable instead of trusted away.

## When to use
- Custody/signing, payments, staking, oracles, PHI, or private LLM inference where proof of what ran matters to customers or regulators.
- You want that assurance without operating enclaves, builders, and attestation yourself (fully managed or BYOC).

## When to avoid
- Plain workloads with no verification requirement — enclave sizing and per-deployment billing buy you nothing.
- You need GCP/Azure or non-Nitro TEEs today; they are listed as coming.

## Installation and setup
Initialize the app, push to deploy a blue-green enclave per push, then verify attestation against a rebuild:

```bash
caution init
git push caution main
caution verify
```

## Configuration and usage
Containerize the app with reproducible build inputs; each push gets its own instance to verify before going live or rolling back. Deploy fully managed in Caution's AWS account (prepaid credits, $25 minimum balance), BYOC in your AWS account/VPC, or Enterprise on your own infrastructure.

## Limitations and trade-offs
- Every running deployment is billed until destroyed; fully managed compute is priced at 1.5x AWS on-demand.
- Independent verification depends on your builds actually being reproducible.

## Security and trust
- Data is protected in use inside the enclave; clients can verify measurements before sending secrets.
- Choose BYOC/Enterprise when Caution itself must have no access to your infrastructure or workloads.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted platform rolls continuously on AWS Nitro today.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Verifiable enclave hosting from Git, reproducible builds, attestation | caution.co | 2026-12-12 |
| `ev-002` | Managed from $210/mo est.; BYOC $250 first enclave; Enterprise custom | caution.co/pricing.html | 2026-12-12 |
| `ev-003` | YC Summer 2026 company page | ycombinator.com/companies/caution | 2026-12-12 |

**Unknowns:** Platform-code licence and non-AWS hardware timelines were not pinned here.
