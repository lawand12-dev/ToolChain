---
schema_version: "2.0.0"
id: "tech:crossplane"
record_revision: 2
kind: "cloud_service"
name: "Crossplane"
aliases: []
summary: "Kubernetes-native control planes composing cloud resources and workloads as custom resources, managing infrastructure through declarative claims, compositions, and providers."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "self-hosted", "kubernetes", "iac"]
maintainer:
  name: "Crossplane community (CNCF)"
  type: "community"
  url: "https://www.crossplane.io"
external_ids:
  github_repo: "crossplane/crossplane"
links:
  official_site: "https://www.crossplane.io"
  documentation: "https://docs.crossplane.io/latest/"
  repository: "https://github.com/crossplane/crossplane"
  changelog: "https://github.com/crossplane/crossplane/releases"
  pricing: null
  security_advisories: "https://github.com/crossplane/crossplane/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source control plane self-hosted in your cluster; cloud resources it manages are billed by their providers."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Recorded as cloud_service per catalog brief; operationally Crossplane is a self-hosted in-cluster control plane, not a vendor-hosted SaaS."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.5.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-12-04'
    - major: '1'
      status: unknown
      released_at: '2020-12-15'
    - major: '2'
      status: current
      released_at: '2025-08-14'
fit:
  use_when:
    - statement: "You want platform-team APIs: developers claim databases/queues as Kubernetes resources while providers reconcile real cloud infrastructure."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only provision static cloud infrastructure from CI and Terraform state workflows already meet your needs without a control plane in-cluster."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Declarative, continuously reconciled cloud resources with composition, traded against running provider controllers and debugging reconciliation loops."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Crossplane installs into a Kubernetes cluster and exposes infrastructure through custom resources reconciled by provider controllers."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Control-plane IaC alternative to Terraform's imperative/state-file model: Crossplane reconciles continuously instead of applying on demand."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Crossplane is published as a Helm chart package on Artifact Hub for installation into Kubernetes clusters."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_rbac", "cloud_provider_credentials", "outbound_network"]
  trust_notes: "Provider ServiceAccounts hold real cloud credentials: scope them per provider/namespace, use workload identity where possible, and review Compositions like production code."
evidence:
  - id: "ev-001"
    claim: "The crossplane/crossplane repository publishes Crossplane under the Apache-2.0 license on GitHub."
    source_url: "https://github.com/crossplane/crossplane"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Crossplane documentation covers providers, claims, compositions, functions, packages, and in-cluster control plane operations."
    source_url: "https://docs.crossplane.io/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official crossplane/crossplane release v2.5.0 confirms latest stable version 2.5.0."
    source_url: "https://github.com/crossplane/crossplane/releases/tag/v2.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.5.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official crossplane/crossplane releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/crossplane/crossplane/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official crossplane/crossplane releases page lists published Crossplane releases used for tracked majors."
    source_url: "https://github.com/crossplane/crossplane/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Crossplane README links the Artifact Hub Helm package for Crossplane (artifacthub.io/packages/helm/crossplane/crossplane)."
    source_url: "https://github.com/crossplane/crossplane/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Crossplane release number is not pinned in this entry; check crossplane/crossplane releases before pinning."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["Kubernetes CRDs", "CLI (crossplane)", "provider controllers"]
  auth_methods: ["rbac", "oidc", "kubeconfig"]
  regions_summary: "Runs inside your own Kubernetes cluster; providers act on any supported cloud API region"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Infrastructure is declarative YAML plus cloud-side resources; provider credentials and composed resources need re-registration elsewhere"
---

# Crossplane

## Overview
Crossplane turns a Kubernetes cluster into a cloud control plane: providers (AWS, GCP, Azure, Kubernetes, and more) reconcile custom resources into real infrastructure, and Compositions let platform teams offer stable claims — a database, a queue, a whole environment — that encode organisation policy. Despite the `cloud_service` kind here, Crossplane is self-hosted in-cluster software; `self_hostable` records that honestly.

## When to use
- You want platform-team APIs: developers claim databases/queues as Kubernetes resources while providers reconcile real cloud infrastructure.

## When to avoid
- You only provision static cloud infrastructure from CI and Terraform state workflows already meet your needs without a control plane in-cluster.

## Installation and setup
Install the Crossplane control plane with Helm (pin the chart/version), then install a provider package and its credentials:

```bash
helm repo add crossplane-stable https://charts.crossplane.io/stable
helm install crossplane --namespace crossplane-system crossplane-stable/crossplane
kubectl get pods -n crossplane-system
```

## Configuration and usage
Applications consume claims; Compositions (owned by the platform team) map claims to provider resources:

```yaml
apiVersion: example.org/v1alpha1
kind: XPostgreSQLInstance
metadata:
  name: orders-db
spec:
  parameters:
    size: medium
  writeConnectionSecretToRef:
    name: orders-db-conn
```

## Limitations and trade-offs
- Reconciliation debugging (events, conditions, provider logs) is a new operational skill versus Terraform's plan/apply loop.
- Provider coverage and function maturity vary; some resources still need Terraform or cloud-native tooling beside Crossplane.

## Security and trust
- Provider credentials are production cloud power inside the cluster: isolate namespaces, apply least-privilege cloud IAM, and rotate secrets.
- Review Compositions and functions in Git; a bad composition can mis-provision every claim in its class.

## Version notes
- Crossplane follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases and provider compatibility.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The crossplane/crossplane repository publishes Crossplane under the Apache-2.0 license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Crossplane documentation covers providers, claims, compositions, functions, packages, and in-cluster control plane operations. | docs.crossplane.io | 2026-12-11 |

**Unknowns:** Latest stable Crossplane release number is not pinned in this entry; check crossplane/crossplane releases before pinning.
