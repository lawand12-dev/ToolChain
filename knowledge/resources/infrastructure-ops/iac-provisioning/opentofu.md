---
schema_version: "2.0.0"
id: "tech:opentofu"
record_revision: 1
kind: "developer_tool"
name: "OpenTofu"
aliases: ["tofu", "opentofu-cli"]
summary: "Linux Foundation open-source Infrastructure as Code CLI forked from Terraform with HCL compatibility, native state encryption, and community provider registry."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "go", "cli-first", "local-first", "extensible"]
maintainer:
  name: "OpenTofu (Linux Foundation)"
  type: "foundation"
  url: "https://opentofu.org"
external_ids:
  purl: "pkg:golang/github.com/opentofu/opentofu"
  github_repo: "opentofu/opentofu"
  context7_id: "/opentofu/opentofu"
links:
  official_site: "https://opentofu.org"
  documentation: "https://opentofu.org/docs/"
  repository: "https://github.com/opentofu/opentofu"
  changelog: "https://github.com/opentofu/opentofu/releases"
  security_advisories: "https://github.com/opentofu/opentofu/security/advisories"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source CLI governed under the Linux Foundation with a public provider and module registry."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go", "HCL"]
software_status:
  state: "active"
  replaced_by: null
  note: "CNCF/Linux Foundation governed IaC engine; v1.13.11 is the verified latest stable release."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.13.11"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://opentofu.org/docs/intro/migration/"
fit:
  use_when:
    - statement: "You want declarative HCL infrastructure provisioning across AWS, GCP, Azure, Cloudflare, and Kubernetes under an OSI-approved MPL-2.0 license."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You need client-side state and plan encryption built directly into the IaC engine without external wrapper tooling."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your team prefers imperative general-purpose programming languages (TypeScript, Python, Go) with loops and unit testing libraries over HCL."
      evidence_ids: ["ev-002"]
    - statement: "Your organization is contractually locked into proprietary HCP Terraform Enterprise features that require the upstream HashiCorp binary."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Maintains drop-in HCL and provider protocol compatibility while adding native state encryption, though diverging features require verifying syntax if sharing modules with Terraform users."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=1.6"
    target_version_range: null
    conditions: "Runs cleanly inside pinned container images for reproducible CI plan/apply pipelines and can manage Docker resources via providers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cloudflare-workers"
    relation: "works_with"
    source_version_range: ">=1.6"
    target_version_range: null
    conditions: "Provisions Cloudflare DNS, Workers routes, KV namespaces, R2 buckets, and Access policies via the official Cloudflare provider."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenTofu provisions Kubernetes clusters and their supporting cloud infrastructure."
    status: "verified"
    evidence_ids:
      - "ev-002"
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["cloud_provider_credentials", "remote_state_access", "outbound_network"]
  trust_notes: "State files contain sensitive outputs and secrets; enable OpenTofu client-side state encryption, lock .terraform.lock.hcl in Git, and verify provider checksums."
evidence:
  - id: "ev-001"
    claim: "OpenTofu v1.13.11 is released on GitHub under the MPL-2.0 open-source license."
    source_url: "https://github.com/opentofu/opentofu/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.13.11"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official OpenTofu docs cover HCL provisioning, client-side state encryption, provider registry, and Terraform migration."
    source_url: "https://opentofu.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official site for OpenTofu describes the product, its features, and intended use."
    source_url: "https://opentofu.org"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official repository for OpenTofu contains source code, README, and project documentation."
    source_url: "https://github.com/opentofu/opentofu"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Long-term HCL feature divergence between newer OpenTofu 1.x minors and upstream BSL Terraform releases should be reviewed when publishing shared modules."
spec:
  interface: "cli"
  install_methods: ["homebrew", "apt", "dnf", "scoop", "docker", "binary_release"]
  primary_workflows: ["infrastructure_provisioning", "plan_and_apply", "state_management", "drift_detection"]
  config_files: ["main.tf", "providers.tf", "variables.tf", ".terraform.lock.hcl"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: true
---

# OpenTofu

## Overview
OpenTofu is a community-driven, Linux Foundation-governed Infrastructure as Code CLI written in Go and licensed under MPL-2.0. Forked from Terraform following HashiCorp's move to the Business Source License, OpenTofu preserves HCL configuration syntax, remote backend protocols, and provider plugin compatibility while introducing open features such as client-side state encryption, dynamic provider-defined functions, and early variable evaluation in backend blocks.

## When to use
- Declarative provisioning of cloud networks, IAM roles, Kubernetes clusters, DNS records, and SaaS resources stored and reviewed in Git.
- Teams migrating off Terraform who want an OSI-approved license, neutral foundation governance, and native state-file encryption.
- Multi-cloud CI/CD workflows requiring deterministic `plan` previews before applying infrastructure mutations.

## When to avoid
- Small single-server setups where a Docker Compose file or managed PaaS UI adds less operational overhead than maintaining state backends.
- Teams that strongly prefer writing infrastructure logic in TypeScript, Python, or Go (where Pulumi or CDKTF may fit better).
- Organizations tied to proprietary upstream SaaS features that explicitly reject the `tofu` binary.

## Installation and setup
Install `tofu` via Homebrew, OS package managers, or the official release installer:

```bash
# macOS / Linux (Homebrew)
brew install opentofu

# Verify installed binary version
tofu version
```

For reproducible CI runs, run the official container image pinned to a specific version:

```bash
docker run --rm -v "$PWD:/workspace" -w /workspace ghcr.io/opentofu/opentofu:1.13.11 validate
```

## Configuration and usage
Define providers, client-side state encryption, and resources in standard `.tf` files:

```hcl
terraform {
  required_version = ">= 1.13.0"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }

  encryption {
    key_provider "pbkdf2" "state_key" {
      passphrase = var.state_passphrase
    }
    method "aes_gcm" "default" {
      keys = key_provider.pbkdf2.state_key
    }
    state {
      method   = method.aes_gcm.default
      enforced = true
    }
  }
}
```

Execute the standard workflow from your workspace directory:

```bash
tofu init
tofu fmt -check -recursive
tofu validate
tofu plan -out=tfplan
tofu apply tfplan
```

## Limitations and trade-offs
- State locking and remote backends (S3 with lockfiles, GCS, PostgreSQL, or HTTP backends) must be configured properly to prevent concurrent apply corruption.
- Large monolithic state files slow down `tofu plan`; split infrastructure by blast radius and lifecycle (networking, data stores, app services).
- Using OpenTofu-exclusive features such as `encryption {}` blocks or ephemeral expressions prevents running the exact same root module with upstream Terraform.

## Security and trust
- Treat plan files (`tfplan`) and remote state as high-sensitivity secrets because they can contain generated passwords, tokens, and private keys.
- Commit `.terraform.lock.hcl` to version control so CI enforces cryptographic checksum verification of every downloaded provider binary.
- Use short-lived OIDC federation (AWS STS, GCP Workload Identity, Cloudflare scoped tokens) in CI rather than static long-lived admin keys.

## Version notes
- `v1.13.11` is the latest verified stable release as of 2026-12-01.
- OpenTofu follows SemVer on the `1.x` line; check the official migration guide before upgrading state schemas across minor versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.13.11` and `MPL-2.0` license | GitHub releases | 2026-12-01 |
| `ev-002` | HCL compatibility, state encryption, and migration docs | opentofu.org/docs | 2026-12-01 |
| `ev-003` | Official site | Official site | 2026-12-11 |
| `ev-004` | Official repository | GitHub repository | 2026-12-11 |

**Unknowns:** Future syntax divergence between OpenTofu and upstream BSL Terraform releases must be checked when authoring dual-compatible community modules.
