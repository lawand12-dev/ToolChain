---
schema_version: "2.0.0"
id: "tech:amazon-eks"
record_revision: 2
kind: "cloud_service"
name: "Amazon EKS"
aliases: ["EKS", "Amazon Elastic Kubernetes Service"]
summary: "Amazon Web Services managed Kubernetes control plane for running container workloads on AWS, with managed node groups, Fargate profiles and IAM integration."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["managed-saas", "kubernetes", "containers", "api-first"]
maintainer: {name: "Amazon Web Services", type: "company", url: "https://aws.amazon.com/eks/"}
external_ids: {}
links: {official_site: "https://aws.amazon.com/eks/", documentation: "https://docs.aws.amazon.com/eks/latest/userguide/", repository: null, changelog: null, pricing: "https://aws.amazon.com/eks/pricing/", security_advisories: null}
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Managed control-plane hourly charge plus worker-node and supporting AWS costs; exact rates were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Standard Kubernetes version support
      price_usd_month: null
      summary: $0.10 per cluster per hour.
    - name: Extended Kubernetes version support
      price_usd_month: null
      summary: $0.60 per cluster per hour ($0.10 standard support plus $0.50); applies after standard support ends.
platforms: ["cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Rolling AWS service; you choose a supported Kubernetes minor version per cluster and upgrade on AWS's support window."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "rolling"
  latest_stable: "1.37"
  lts: null
  tracked_majors: [{major: "1", status: "current", released_at: null}]
fit:
  use_when:
    - {statement: "You run containerised workloads on Kubernetes and want AWS to operate the control plane while you own nodes and add-ons.", evidence_ids: ["ev-001", "ev-002"]}
    - {statement: "You need IAM-integrated pods (IRSA), AWS load balancers and VPC-native networking for cluster workloads.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You need a fully self-managed control plane or a single-node local cluster instead of a hosted AWS service.", evidence_ids: ["ev-001"]}
    - {statement: "Your workloads are simple containers that a PaaS or serverless service can run without Kubernetes operations.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Managed control plane and AWS integrations traded against per-cluster hourly cost, upgrade windows and add-on lifecycle duties.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:kubernetes", relation: "requires", status: "verified", conditions: "EKS runs upstream Kubernetes; clusters expose the standard Kubernetes API with AWS-managed control-plane components.", evidence_ids: ["ev-001"]}
  - {target_id: "tech:docker", relation: "works_with", status: "conditional", conditions: "Container images built for OCI runtimes run on EKS node groups regardless of where they were built.", evidence_ids: ["ev-001"]}
  - target_id: "tech:amazon-ec2"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "EKS managed node groups run Kubernetes worker nodes on Amazon EC2 capacity."
    status: "verified"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["aws_iam_credentials", "kubeconfig_access"]
  trust_notes: "Map IAM principals deliberately with access entries, scope IRSA roles per service account, and audit cluster-admin bindings."
evidence:
  - {id: "ev-001", claim: "Official EKS user guide covers cluster creation, managed node groups, Fargate profiles, IAM roles for service accounts and add-ons.", source_url: "https://docs.aws.amazon.com/eks/latest/userguide/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Amazon EKS product page describes running Kubernetes on AWS with a managed control plane and worker nodes.", source_url: "https://aws.amazon.com/eks/", source_tier: "tier1_official_primary", version_scope: "rolling", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.37 confirmed via Official Amazon EKS docs 'Available versions on standard support': '1.37 1.36 1.35' currently available; release calendar lists 1.37 (EKS release Oct 1, 2026) as newest. (accessed 2026-12-12).", "source_url": "https://docs.aws.amazon.com/eks/latest/userguide/kubernetes-versions.html", "source_tier": "tier1_official_primary", "version_scope": "1.37", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official Amazon EKS pricing page presents EKS clusters under commercial usage-based pricing."
    source_url: "https://aws.amazon.com/eks/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable release is not pinned for this rolling AWS service (null); supported Kubernetes minor versions rotate on AWS's schedule."
  - "Exact control-plane, node and load-balancer prices by Region were not pinned; confirm them on the live pricing page before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["Kubernetes API", "REST (EKS API)", "AWS SDKs"]
  auth_methods: ["AWS IAM authentication", "OIDC/IRSA service-account roles", "kubeconfig credentials"]
  regions_summary: "AWS Regions worldwide; each cluster is deployed in one Region across Availability Zones"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "High for container workloads and manifests; AWS load balancer, storage and IAM integrations are service-specific."
---

# Amazon EKS

## Overview
Amazon EKS is the managed Kubernetes service on AWS. AWS operates the cluster control plane (API server, etcd and scheduler) for a supported Kubernetes minor version, while you supply worker nodes through managed node groups or serverless Fargate profiles, plus add-ons such as networking, ingress and storage drivers. Workloads use the standard Kubernetes API, with IAM integrated through access entries and IRSA pod roles.

## When to use
- You run containerised workloads on Kubernetes and want AWS to operate the control plane while you own nodes and add-ons.
- You need IAM-integrated pods (IRSA), AWS load balancers and VPC-native networking for cluster workloads.

## When to avoid
- You need a fully self-managed control plane or a single-node local cluster instead of a hosted AWS service.
- Your workloads are simple containers that a PaaS or serverless service can run without Kubernetes operations.

## Installation and setup
EKS is hosted; create a cluster with the AWS CLI or console, then point kubectl at it:

```bash
aws eks create-cluster --name my-cluster --version 1.31 \
  --role-arn arn:aws:iam::123456789012:role/eks-cluster-role \
  --resources-vpc-config subnetIds=subnet-0123456789abcdef0,subnet-0fedcba9876543210
aws eks update-kubeconfig --name my-cluster --region eu-west-1
kubectl cluster-info
```

Replace versions, role ARNs and subnets with values from your own AWS account; supported versions rotate.

## Configuration and usage
Grant a pod its own AWS permissions with an IRSA-bound service account instead of node-wide credentials:

```bash
kubectl create serviceaccount --namespace default aws-reader
# Annotate/bind the service account to an IAM role scoped to the APIs the pod needs,
# then deploy workloads referencing that service account.
kubectl get nodes
```

Manage add-ons (VPC CNI, CoreDNS, kube-proxy, EBS CSI) as cluster add-ons with pinned versions.

## Limitations and trade-offs
- Managed control plane and AWS integrations traded against per-cluster hourly cost, upgrade windows and add-on lifecycle duties.
- You still operate nodes or Fargate capacity, ingress, observability and application upgrades yourself.
- Kubernetes minor-version upgrades must be planned; extended support windows change pricing.

## Security and trust
- Map IAM principals deliberately with EKS access entries; avoid standing cluster-admin mappings for humans.
- Scope IRSA roles per service account so a compromised pod cannot borrow node-wide AWS permissions.
- Enable control-plane audit logging and restrict the public API endpoint with endpoint access controls.

## Version notes
- EKS is a rolling AWS service with no pinned latest_stable in this record (null per policy); pin the Kubernetes minor version per cluster explicitly.
- Re-check control-plane, node and load-balancer pricing on the live AWS pricing page before budgeting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Clusters, node groups, Fargate, IRSA, add-ons | docs.aws.amazon.com/eks | 2026-12-11 |
| `ev-002` | Official Amazon EKS product overview | aws.amazon.com/eks | 2026-12-11 |

**Unknowns:** Latest stable release is not pinned for this rolling AWS service (null); supported Kubernetes minor versions rotate on AWS's schedule. Exact control-plane, node and load-balancer prices by Region were not pinned; confirm them on the live pricing page before budgeting.
