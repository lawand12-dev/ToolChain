---
schema_version: "2.0.0"
id: "resource:online-boutique"
record_revision: 1
kind: "engineering_resource"
name: "Online Boutique (microservices-demo)"
aliases: ["Online Boutique", "microservices-demo", "GoogleCloudPlatform microservices demo"]
summary: "Apache-2.0 cloud-first microservices reference application by Google: an 11-service e-commerce store talking gRPC, deployable to any Kubernetes cluster to demo cloud-native patterns."
primary_category: "engineering-resources"
subcategory: "reference-implementations"
tags: ["open-source", "reference", "kubernetes", "containers", "rpc", "observability", "fullstack"]
maintainer:
  name: "Google Cloud Platform"
  type: "company"
  url: "https://github.com/GoogleCloudPlatform/microservices-demo"
external_ids:
  github_repo: "GoogleCloudPlatform/microservices-demo"
links:
  official_site: "https://github.com/GoogleCloudPlatform/microservices-demo"
  documentation: "https://github.com/GoogleCloudPlatform/microservices-demo/blob/main/README.md"
  repository: "https://github.com/GoogleCloudPlatform/microservices-demo"
  changelog: "https://github.com/GoogleCloudPlatform/microservices-demo/releases"
  security_advisories: "https://github.com/GoogleCloudPlatform/microservices-demo/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source sample application; cloud resources used to run it (GKE or any cluster) are billed separately."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud", "browser"]
languages: ["Go", "Python", "Java", "C#", "C++", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained reference app; v0.10.7 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.10.7"
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a complete multi-service e-commerce reference system to learn Kubernetes, gRPC, and service-mesh patterns against."
      evidence_ids: ["ev-002"]
    - statement: "You need a polyglot service topology (Go/Python/Java/C#/C++) to practice tracing, deployment, and failure isolation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need production auth, payments, or data durability; this is a demonstration codebase, not a product template."
      evidence_ids: ["ev-003"]
    - statement: "Your stack is a single deployable or serverless functions; the multi-service Kubernetes topology adds operational overhead you do not need."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Eleven realistic services in one clone start fast on any cluster, traded against demo-grade shortcuts in auth and storage."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: ">=0.10"
    target_version_range: null
    conditions: "Deploys to GKE or any Kubernetes cluster via release/kubernetes-manifests.yaml; services are containerized per component."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:grpc"
    relation: "works_with"
    source_version_range: ">=0.10"
    target_version_range: null
    conditions: "The eleven microservices communicate over gRPC, making the repo a reference for proto-first service contracts."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: ">=0.10"
    target_version_range: null
    conditions: "Services ship with distributed tracing instrumentation used to demo observability patterns end to end."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "workspace_read_write"]
  trust_notes: "Demo services intentionally simplify security (no real auth boundary, in-memory/session shortcuts); never expose an unmodified deployment to untrusted networks."
evidence:
  - id: "ev-001"
    claim: "Online Boutique v0.10.7 is published on GitHub by GoogleCloudPlatform under the Apache-2.0 license."
    source_url: "https://github.com/GoogleCloudPlatform/microservices-demo/releases/tag/v0.10.7"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.7"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Repository describes Online Boutique as a cloud-first microservices demo e-commerce app composed of 11 microservices in different languages talking over gRPC."
    source_url: "https://github.com/GoogleCloudPlatform/microservices-demo"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "README quickstart deploys Online Boutique to a Kubernetes cluster with kubectl apply -f ./release/kubernetes-manifests.yaml."
    source_url: "https://github.com/GoogleCloudPlatform/microservices-demo/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for GoogleCloudPlatform/microservices-demo lists the versioned release stream including v0.10.7."
    source_url: "https://github.com/GoogleCloudPlatform/microservices-demo/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.10.x"
    observed_at: "2026-12-11"
unknowns:
  - "Which optional integrations (Spanner, AlloyDB, Gemini features) are enabled in a given release tag's manifests should be checked in that tag's release notes before planning a learning path."
spec:
  resource_subtype: "reference_app"
  format: "Polyglot microservices source (11 services) + Kubernetes manifests (release/kubernetes-manifests.yaml)"
  intended_audience: "cloud-native engineers, Kubernetes learners, platform teams"
  included_stack_ids: ["tech:kubernetes", "tech:grpc", "tech:opentelemetry"]
  spec_version: "0.10.7"
  standard_body: "Google Cloud Platform"
  last_major_update: null
---

# Online Boutique (microservices-demo)

## Overview
Online Boutique is Google Cloud's Apache-2.0 reference implementation of a cloud-first microservices application: a web-based e-commerce store where users browse items, add them to a cart, and purchase them. It is composed of 11 microservices written in different languages (Go, Python, Java, C#, C++, JavaScript) that talk to each other over gRPC, and it deploys to GKE or any Kubernetes cluster from a single manifest file. Google uses it to demo GKE, service mesh, managed databases, and observability patterns.

## When to use
- Learning or teaching Kubernetes, gRPC, and multi-service operations with a complete, runnable system.
- Evaluating platform features (ingress, tracing, autoscaling, service mesh) against a realistic polyglot topology.
- Workshops and demos needing a canonical "online store" workload with known service boundaries.

## When to avoid
- Production use as-is: authentication, payments, and persistence are deliberately simplified for demonstration.
- Single-service or serverless architectures where eleven services add noise instead of signal.

## Installation and setup
Pin the verified release and deploy the released manifests to any cluster:

```bash
kubectl apply -f https://raw.githubusercontent.com/GoogleCloudPlatform/microservices-demo/v0.10.7/release/kubernetes-manifests.yaml
kubectl get pods
```

For local exploration, clone the tagged source and read `src/` service-by-service before applying manifests.

## Configuration and usage
The checkout flow exercises the service graph (`frontend → cartservice → checkoutservice → paymentservice`):

```bash
git clone --branch v0.10.7 https://github.com/GoogleCloudPlatform/microservices-demo.git
cd microservices-demo
kubectl apply -f release/kubernetes-manifests.yaml   # from the pinned tag
kubectl port-forward svc/frontend 8080:80
# browse http://localhost:8080, add items, check out
```

Service contracts live in `pb/` protobuf definitions shared across languages.

## Limitations and trade-offs
- Demo shortcuts: no hardened identity/payment flows, in-memory components where a real system needs durable stores.
- Eleven services are a lot of surface for beginners; clone-and-read service-by-service beats deploying everything blindly.
- Release manifests pin container images by tag — check the tag's notes for optional managed-service integrations.

## Security and trust
- Never expose an unmodified Online Boutique deployment to untrusted networks; its trust boundaries are illustrative, not hardened.
- Review manifests for resource requests and network policies before applying to shared clusters.

## Version notes
- `v0.10.7` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Pin both the manifest URL tag and image tags; `main` moves continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v0.10.7` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | 11 gRPC microservices, e-commerce demo | GitHub repository | 2026-12-11 |
| `ev-003` | Kubernetes quickstart manifests | Repository README | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Which optional integrations (Spanner, AlloyDB, Gemini features) are enabled in a given release tag's manifests should be checked in that tag's release notes before planning a learning path.
