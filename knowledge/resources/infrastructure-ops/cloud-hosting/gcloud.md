---
schema_version: "2.0.0"
id: "tech:gcloud"
record_revision: 1
kind: "developer_tool"
name: "Google Cloud CLI (gcloud)"
aliases: ["gcloud"]
summary: "Official Google Cloud command-line interface (gcloud) for managing Google Cloud resources, authentication, and workloads from terminals and CI."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["cli-first", "terminal", "ci-cd", "cross-platform", "api-first"]
maintainer: {name: "Google", type: "company", url: "https://cloud.google.com"}
external_ids: {}
links: {official_site: "https://cloud.google.com/sdk/gcloud", documentation: "https://docs.cloud.google.com/sdk/docs", repository: null, changelog: null, pricing: null, security_advisories: null}
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Google Cloud CLI is free to download and use; Google Cloud resources it manages are billed separately under Google Cloud terms."
  status: "unknown"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "rolling"
  latest_stable: "595.0.0"
  lts: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You administer Google Cloud projects, Compute Engine, GKE, Cloud Storage, or IAM from a terminal, script, or CI job.", evidence_ids: ["ev-002"]}
    - {statement: "You need the bundled gcloud, gsutil, and bq tools with a single Google authentication flow.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need version-controlled infrastructure definitions; use Terraform or Deployment Manager-style IaC instead of imperative CLI calls.", evidence_ids: ["ev-002"]}
    - {statement: "Your resources live only on AWS or Azure; use the AWS CLI or az instead.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Complete Google Cloud surface in one installer, traded against a fast-moving release train and proprietary, non-SPDX licensing.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:gcp", relation: "works_with", status: "verified", conditions: "gcloud is the official command-line client for Google Cloud resources and APIs.", evidence_ids: ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_access", "credential_store"]
  trust_notes: "Authenticate with gcloud auth login or Application Default Credentials from workload identity; scope IAM roles per project and never commit service-account keys."
evidence:
  - {id: "ev-001", claim: "Official Google Cloud SDK documentation describes the SDK tools for managing Google Cloud resources, including gcloud, gsutil, and bq; no SPDX license is claimed for gcloud in this record.", source_url: "https://docs.cloud.google.com/sdk/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Google Cloud CLI install documentation covers installing gcloud via the interactive installer or package managers.", source_url: "https://docs.cloud.google.com/sdk/docs/install-sdk", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 595.0.0 confirmed via Official Google Cloud CLI release notes first (newest) entry: '595.0.0 (2026-12-08)'. (accessed 2026-12-12).", "source_url": "https://cloud.google.com/sdk/docs/release-notes", "source_tier": "tier1_official_primary", "version_scope": "595.0.0", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest gcloud release version was not pinned in this revision; the SDK releases frequently, so check gcloud --version and official release notes before pinning CI images."
  - "Component availability (kubectl, App Engine extensions) varies by install method and was not verified per platform."
spec:
  interface: "cli"
  install_methods: ["curl https://sdk.cloud.google.com | bash", "sudo apt-get install google-cloud-cli"]
  primary_workflows: ["resource-management", "project-and-auth-configuration", "deployment-and-ci-automation"]
  config_files: ["~/.config/gcloud/configurations/config_default"]
  ci_integration: true
  offline_capable: false
---

# Google Cloud CLI (gcloud)

## Overview
`gcloud` is Google's official command-line interface for Google Cloud. It manages projects, IAM, Compute Engine, GKE, Cloud Storage, and hundreds of other services, and ships with `gsutil` for object storage and `bq` for BigQuery. Configuration (active project, account, defaults) is stored per-user or per-configuration and switched with `gcloud config configurations activate`.

## When to use
- Terminal administration of Google Cloud projects, VMs, clusters, buckets, and IAM bindings.
- CI/CD jobs using workload identity federation or service-account impersonation instead of stored keys.
- Quick data checks with `gsutil ls` or `bq query` without writing client code.

## When to avoid
- Repeatable provisioning; use Terraform or other IaC so intent and state are reviewable.
- AWS- or Azure-only estates; the surface is Google Cloud-specific.
- Environments requiring an OSI-licensed CLI binary; gcloud is proprietary (no SPDX claim here).

## Installation and setup
```bash
curl https://sdk.cloud.google.com | bash   # interactive installer, macOS/Linux
sudo apt-get install google-cloud-cli    # Debian/Ubuntu packages
exec -l $SHELL
gcloud init
gcloud auth login
```

## Configuration and usage
```bash
gcloud projects list
gcloud config set project my-project
gcloud compute instances list --format="table(name,zone,status)"
gcloud auth application-default login
```

## Limitations and trade-offs
- Releases are frequent; command flags and component availability shift between SDK versions.
- The default output tables are human-friendly, but scripts should pin `--format=json`.
- Alpha/beta command groups exist for preview APIs and are not stable contracts.

## Security and trust
- Prefer user credentials locally and workload identity / impersonation in CI; avoid downloadable service-account keys.
- Least-privilege IAM per project, and review `gcloud config list` before sharing shell sessions or CI logs.
- gcloud is governed by Google Cloud terms, not an SPDX open-source license (ev-001).

## Version notes
- Exact latest release is not pinned in this record (`versions.latest_stable: null`, `rolling` scheme); check `gcloud --version` and official release notes before pinning images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Google Cloud SDK docs describe gcloud/gsutil/bq tools; no SPDX license claimed. | https://docs.cloud.google.com/sdk/docs | 2026-12-11 |
| `ev-002` | Official install docs cover the interactive installer and packages. | https://docs.cloud.google.com/sdk/docs/install-sdk | 2026-12-11 |

**Unknowns:** Exact latest gcloud release version was not pinned in this revision; the SDK releases frequently, so check gcloud --version and official release notes before pinning CI images. Component availability (kubectl, App Engine extensions) varies by install method and was not verified per platform.
