---
schema_version: "2.0.0"
id: "tech:archil"
record_revision: 3
kind: "cloud_service"
name: "Archil"
aliases: []
summary: "High-performance S3-compatible filesystem service connecting AI agents and sandboxes to persistent data, with serverless tool calls, bring-your-own-bucket storage, and sandbox compute."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["managed-saas", "object-storage", "database", "api-first", "sandbox", "y-combinator"]
maintainer:
  name: "Archil"
  type: "company"
  url: "https://archil.com"
links:
  official_site: "https://archil.com"
  documentation: "https://docs.archil.com"
  repository: null
  changelog: null
  pricing: "https://archil.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Free plan with hard caps, then monthly-minimum plans ($10 Developer, $500 Team) where metered usage counts toward the minimum; storage $0.20/GiB-month active."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0/month with hard caps: 5 file systems, 1,000 tool calls, 1 hour of sandboxes, 10 GB per disk."
    - name: "Developer"
      price_usd_month: 10
      summary: "$10/month minimum; 1,000 file systems, 20 concurrent sandboxes, external mounts, BYO bucket."
    - name: "Team"
      price_usd_month: 500
      summary: "$500/month minimum; 25,000 file systems, 250 concurrent sandboxes, 3 workspaces, SOC 2 and Slack support."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom monthly minimum; unlimited capacity, BYOC/on-prem, SSO/SCIM, 24/7 support and SLA."
platforms: ["cloud", "linux", "macos"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; Enterprise supports BYOC in your own cloud account."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need a persistent, fast filesystem layer that AI agents/sandboxes can mount and share, backed by S3-compatible storage."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want agent tool calls (Bash/Python/Node) against persistent files without managing object storage yourself, or with your own bucket."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a general-purpose relational/document database rather than a filesystem/object-storage layer."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Managed disks and BYO-bucket portability are convenient, traded against monthly-minimum billing and per-GB egress outside Archil ($0.07/GB)."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:cloudflare-r2"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Archil is an S3-compatible filesystem connecting agents and sandboxes to persistent data with bring-your-own-bucket storage, while Cloudflare R2 is S3-compatible object storage with zero egress fees."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Archil provides an S3-compatible filesystem over buckets in AWS and GCP regions, while AWS S3 itself is raw object storage."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Archil mounts persistent disks into the sandboxes and containers where agent code runs."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_key", "s3_bucket_credentials", "outbound_https"]
  trust_notes: "With BYO bucket each file is written as an ordinary object readable by any S3 tool; encryption at rest and in transit (TLS) are included, SOC 2 on Team+."
evidence:
  - id: "ev-001"
    claim: "Official pricing/docs describe Archil as a high-performance filesystem connecting AI to data, with S3 API access and disks in AWS/GCP regions."
    source_url: "https://archil.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing page lists Free $0, Developer $10/mo minimum, Team $500/mo minimum, Enterprise custom, plus usage rates ($0.20/GiB-month active storage)."
    source_url: "https://archil.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Y Combinator directory page lists Archil in the Fall 2024 batch."
    source_url: "https://www.ycombinator.com/companies/archil"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Archil Terms of Service govern use of the Archil filesystem service."
    source_url: "https://archil.com/legal/terms"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Proprietary service license terms were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["S3 API", "REST API", "filesystem mount"]
  auth_methods: ["api_key"]
  regions_summary: "AWS us-east-1, us-west-2, eu-west-1; GCP us-central1 (disks generally available)"
  compliance_certifications: ["SOC 2 (Team)", "HIPAA DPA/BAA available (Enterprise)"]
  sla_uptime: "Included on Enterprise"
  free_tier_limits: "5 file systems (10 GB/disk), 1,000 tool calls, 1 sandbox-hour/mo, hard caps with no overage"
  data_portability: "BYO bucket writes ordinary S3 objects readable without Archil; managed disks export via S3 API or mount-and-copy"
---

# Archil

## Overview
Archil is a high-performance filesystem service connecting AI systems to persistent data. Agents and sandboxes mount Archil disks and run serverless tool calls (Bash, Python, Node) against them, with an S3-compatible API for external access. Paid plans can bring your own S3/GCS/R2 bucket, so files remain ordinary objects readable by any S3 tool.

## When to use
- You need a persistent, fast filesystem layer that AI agents/sandboxes can mount and share, backed by S3-compatible storage.
- You want agent tool calls (Bash, Python, Node) against persistent files without managing object storage yourself, or with your own bucket.

## When to avoid
- You need a general-purpose relational/document database rather than a filesystem/object-storage layer.

## Installation and setup
Create an account and a disk from the docs, then mount it or call the S3 API:

```bash
# Start free at https://archil.com/pricing — 5 disks up to 10 GB each
```

## Configuration and usage
Metered usage (active storage $0.20/GiB-month, tool calls $0.05/1,000, CPU $0.055/vCPU-hour) counts toward your plan's monthly minimum — it is not a fee added on top. Transfer within Archil is free; egress out is $0.07/GB on Developer/Team.

## Limitations and trade-offs
- Managed disks and BYO-bucket portability are convenient, traded against monthly-minimum billing and egress charges outside Archil.
- Free has hard caps with no overage and no external mounts.

## Security and trust
- Encryption at rest and TLS in transit are included; sandbox egress can be allowlisted or credential-brokered on Developer+.
- With BYO bucket, deleting the disk leaves your bucket objects intact; Enterprise adds SSO/SCIM and BYOC.

## Version notes
- The hosted service is `unversioned` here; no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | High-performance S3-compatible filesystem | archil.com/pricing | 2026-12-12 |
| `ev-002` | Free $0, Developer $10, Team $500, usage rates | archil.com/pricing | 2026-12-12 |
| `ev-003` | YC Fall 2024 company page | ycombinator.com/companies/archil | 2026-12-12 |

**Unknowns:** Proprietary service license terms were not pinned here.
