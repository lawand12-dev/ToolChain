---
schema_version: "2.0.0"
id: "tech:openshift"
record_revision: 2
kind: "cloud_service"
name: "Red Hat OpenShift"
aliases: []
summary: "Enterprise Kubernetes application platform from Red Hat extending upstream Kubernetes with Operators, builds, routes/ingress, monitoring, and policy tooling, offered self-managed or as managed cloud services."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["kubernetes", "containers", "ci-cd", "security", "extensible"]
maintainer:
  name: "Red Hat"
  type: "company"
  url: "https://www.redhat.com"
links:
  official_site: "https://www.openshift.com"
  documentation: "https://docs.redhat.com/en/documentation/openshift_container_platform/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Proprietary subscription platform (self-managed or managed cloud offerings) priced by subscription terms; current prices belong on official Red Hat docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Red Hat OpenShift Service on AWS
      price_usd_month: null
      summary: Cloud-hosted on AWS; billed by AWS and managed and supported by Red Hat and AWS. No fixed monthly price shown.
    - name: Microsoft Azure Red Hat OpenShift
      price_usd_month: null
      summary: Cloud-hosted on Azure; billed by Azure and managed and supported by Red Hat and Microsoft. No fixed monthly price shown.
    - name: Red Hat OpenShift Dedicated
      price_usd_month: null
      summary: Cloud-hosted on Google Cloud; Red Hat bills for OpenShift and Google Cloud bills for infrastructure used. Managed and supported by Red Hat; no fixed monthly price shown.
    - name: Red Hat OpenShift on IBM Cloud
      price_usd_month: null
      summary: Cloud-hosted on IBM Cloud; billed by and managed by IBM, supported by Red Hat and IBM. No fixed monthly price shown.
    - name: Red Hat OpenShift Platform Plus
      price_usd_month: null
      summary: Self-managed edition; pricing varies based on sizing and subscription choices. Includes OpenShift Container Platform plus Advanced Cluster Management, Advanced Cluster Security, OpenShift Data Foundation Essentials, and Quay.
platforms: ["linux", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Versioned enterprise platform releases (major.minor train); managed offerings roll per service and exact latest release is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: '5'
  lts: null
  tracked_majors: [{"major": "5", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need an enterprise Kubernetes platform with supported installation/upgrades, Operators, integrated builds/CI, ingress routes, monitoring/logging, and policy controls."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a minimal self-managed upstream Kubernetes cluster, a lightweight local dev cluster, or no Red Hat subscription/support model."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Supported, opinionated enterprise platform lifecycle, traded against OpenShift-specific APIs/Operators and subscription cost/complexity versus vanilla Kubernetes."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenShift is built on upstream Kubernetes: standard manifests, kubectl, and the Kubernetes API work alongside OpenShift APIs/CLIs such as oc."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OpenShift clusters and platform resources can be provisioned/managed through cloud/IaC tooling and Kubernetes/OpenShift providers where supported."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Helm charts deploy containerised applications onto OpenShift Kubernetes clusters."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cluster_admin_kubeconfig", "cloud_credentials", "identity_provider_access"]
  trust_notes: "Cluster-admin kubeconfigs and cloud credentials are platform-root: scope them per team/environment, keep them in vaults/CI secrets, and audit Operators/RBAC changes like production deploys."
evidence:
  - id: "ev-001"
    claim: "Official Red Hat OpenShift site describes the enterprise Kubernetes platform and its managed/self-managed offerings; specific current pricing is not pinned here."
    source_url: "https://www.openshift.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OpenShift Container Platform documentation covers installation/upgrades, Operators, networking/routes, builds, monitoring, and security controls."
    source_url: "https://docs.redhat.com/en/documentation/openshift_container_platform/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Red Hat OpenShift site presents OpenShift as an enterprise Kubernetes platform with managed and self-managed offerings."
    source_url: "https://www.openshift.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:openshift: pricing.tiers (source: https://www.redhat.com/en/technologies/cloud-computing/openshift/pricing).'
    source_url: https://www.redhat.com/en/technologies/cloud-computing/openshift/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current OpenShift release, managed-service variants (ROSA/ARO etc.), regions, and subscription prices are not pinned here; check official Red Hat docs before committing."
spec:
  service_model: "paas"
  self_hostable: true
  api_styles: ["Kubernetes API", "OpenShift API", "CLI (oc)", "web console"]
  auth_methods: ["oauth", "oidc", "x509_client_certificates"]
  regions_summary: "Self-managed on your infrastructure or managed on major public clouds; exact offering/region list belongs on official Red Hat docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Kubernetes workloads/manifests are portable; OpenShift Routes, Builds, Operators, and platform integrations need translation elsewhere"
---

# Red Hat OpenShift

## Overview
Red Hat OpenShift is the enterprise Kubernetes application platform: upstream Kubernetes plus supported installation/upgrade lifecycles, Operators for day-2 automation, integrated source-to-image builds and CI, Routes ingress, and built-in monitoring/logging/policy. It is sold as a subscription platform you self-manage or as managed services on public clouds (for example ROSA/ARO), so record it as a platform service rather than a single hosted SaaS.

## When to use
- You need an enterprise Kubernetes platform with supported installation/upgrades, Operators, integrated builds/CI, ingress routes, monitoring/logging, and policy controls.

## When to avoid
- You want a minimal self-managed upstream Kubernetes cluster, a lightweight local dev cluster, or no Red Hat subscription/support model.

## Installation and setup
For managed OpenShift, provision the cluster through your cloud/Red Hat workflow; for self-managed, follow the official installer docs for your cloud/on-prem target, then log in with `oc`:

```bash
oc login https://<api-server-url>:6443
oc whoami
oc get nodes
```

## Configuration and usage
OpenShift extends Kubernetes with Routes and other platform CRDs; standard Deployments/Services still apply, with Routes exposing applications:

```yaml
apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: web
spec:
  to: {kind: Service, name: web}
  tls: {termination: edge}
```

## Limitations and trade-offs
- Platform opinions (supported installers, Operators, SCCs, Routes) simplify operations but add concepts a vanilla Kubernetes team must learn.
- Subscription/support economics and upgrade-channel discipline matter: version skew, EUS releases, and Operator lifecycle need explicit planning.

## Security and trust
- Treat cluster-admin access and cloud service credentials as production-root: separate platform admins from app namespaces and rotate kubeconfigs.
- Review SecurityContextConstraints, RBAC, image registries, and Operator permissions in Git; an over-privileged Operator is cluster code execution.

## Version notes
- OpenShift releases follow a major.minor train with support lifecycles per release; the exact latest stable release is not pinned — check official Red Hat release/support docs before upgrading clusters.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Red Hat OpenShift site describes the enterprise Kubernetes platform and its managed/self-managed offerings; specific current pricing is not pinned here. | openshift.com | 2026-12-11 |
| `ev-002` | Official OpenShift Container Platform documentation covers installation/upgrades, Operators, networking/routes, builds, monitoring, and security controls. | docs.redhat.com | 2026-12-11 |

**Unknowns:** Exact current OpenShift release, managed-service variants (ROSA/ARO etc.), regions, and subscription prices are not pinned here; check official Red Hat docs before committing.
