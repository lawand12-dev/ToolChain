---
schema_version: "2.0.0"
id: tech:kubescape
record_revision: 2
kind: developer_tool
name: Kubescape
aliases: []
summary: "Open-source Kubernetes security platform CLI that scans clusters, manifests, and Helm charts for misconfigurations and vulnerable container images."
primary_category: quality-security
subcategory: cloud-security-platforms
tags: [open-source, security, kubernetes, cli-first, vulnerability-scanning, containers, ci-cd]
maintainer:
  name: Kubescape
  type: foundation
  url: https://kubescape.io
external_ids:
  github_repo: kubescape/kubescape
links:
  official_site: https://kubescape.io
  documentation: https://kubescape.io/docs/
  repository: https://github.com/kubescape/kubescape
  changelog: https://github.com/kubescape/kubescape/releases
  pricing: null
  security_advisories: null
license:
  spdx: Apache-2.0
  status: verified
  evidence_ids: ["ev-001"]
pricing:
  model: open_source_free
  summary: "Apache-2.0 open-source Kubernetes security tool; any commercial ARMO offerings are separate."
  status: verified
  evidence_ids: ["ev-001", "ev-002"]
platforms: [linux, macos, windows]
languages: [Go]
software_status:
  state: active
  replaced_by: null
  note: "CNCF incubating project created by ARMO, per the repository README."
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: "4.0.21"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2021-08-12'
    - major: '1'
      status: eol
      released_at: '2021-08-31'
      snapshot_path: "knowledge/versions/tech-kubescape/1.md"
      migration_url: "https://api.github.com/repos/kubescape/kubescape/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2022-01-19'
      snapshot_path: "knowledge/versions/tech-kubescape/2.md"
      migration_url: "https://api.github.com/repos/kubescape/kubescape/releases?per_page=100&page=1"
    - major: '3'
      status: unknown
      released_at: '2023-10-22'
    - major: '4'
      status: current
      released_at: '2026-02-04'
fit:
  use_when:
  - statement: A platform team needs to scan Kubernetes clusters, YAML manifests, or Helm charts against frameworks such as NSA-CISA, MITRE ATT&CK, or CIS in CI.
    evidence_ids: ["ev-002"]
  - statement: You want container-image CVE scanning and posture results from one open-source CLI in development workflows.
    evidence_ids: ["ev-002"]
  avoid_when:
  - statement: You need multi-cloud account posture only, with no Kubernetes workloads, manifests, or images to scan.
    evidence_ids: ["ev-002"]
  - statement: You need runtime-only intrusion detection rather than configuration, posture, and image scanning from development to runtime.
    evidence_ids: ["ev-002"]
  tradeoffs:
  - statement: Broad Kubernetes coverage from manifest scanning to runtime features, at the cost of scoping cluster RBAC and framework downloads into your pipeline.
    evidence_ids: ["ev-002"]
relationships:
- target_id: tech:prowler
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Compare Kubescape's Kubernetes-focused open-source scanning with Prowler's multi-cloud security posture checks.
  status: conditional
  evidence_ids: ["ev-002"]
- target_id: "tech:kubernetes"
  relation: "requires"
  source_version_range: null
  target_version_range: null
  conditions: "Kubescape is a Kubernetes security platform that scans clusters, YAML files, and Helm charts."
  status: "verified"
  evidence_ids: ["ev-006"]
- target_id: "tech:helm"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Kubescape scans Helm charts for misconfigurations alongside clusters and YAML manifests."
  status: "verified"
  evidence_ids: ["ev-007"]
security:
  execution_model: local_code
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: [kubernetes_cluster_read_access, filesystem_read_write, outbound_network]
  trust_notes: "Cluster scans need Kubernetes read access: grant least-privilege RBAC, scan your own clusters/manifests only, and review findings before sharing reports that may describe cluster topology."
evidence:
- id: ev-001
  claim: kubescape/kubescape is licensed under Apache-2.0 per the repository LICENSE file.
  source_url: https://raw.githubusercontent.com/kubescape/kubescape/master/LICENSE
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-002
  claim: Kubescape README describes an open-source Kubernetes security platform scanning clusters, YAML files, and Helm charts, with image vulnerability scanning, installed via its install script.
  source_url: https://github.com/kubescape/kubescape/blob/master/README.md
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official Kubescape site presents Kubescape as an open-source Kubernetes security platform for end-to-end Kubernetes environment security.
  source_url: https://kubescape.io
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-12'
- id: "ev-004"
  claim: "Official kubescape/kubescape release v4.0.21 confirms latest stable version 4.0.21."
  source_url: "https://github.com/kubescape/kubescape/releases/tag/v4.0.21"
  source_tier: "tier1_official_primary"
  version_scope: "4.0.21"
  observed_at: "2026-12-15"
- id: "ev-005"
  claim: "Official kubescape/kubescape releases page lists versioned releases."
  source_url: "https://github.com/kubescape/kubescape/releases"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-006"
  claim: "Official Kubescape README presents Kubescape as an open-source Kubernetes security platform and describes scanning clusters against security benchmarks."
  source_url: "https://github.com/kubescape/kubescape/blob/master/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
- id: "ev-007"
  claim: "Official Kubescape README describes misconfiguration scanning of clusters, YAML files, and Helm charts, with an example scanning a Helm chart path."
  source_url: "https://github.com/kubescape/kubescape/blob/master/README.md"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Commercial ARMO platform features and pricing beyond the open-source CLI were not pinned here.
- In-cluster operator and runtime-security component scope for a given deployment was not pinned here.
spec:
  interface: cli
  install_methods: ["install_script: curl -s https://raw.githubusercontent.com/kubescape/kubescape/master/install.sh | /bin/bash", "Homebrew", "Krew"]
  primary_workflows: ["kubernetes_manifest_scanning", "helm_chart_scanning", "cluster_posture_scanning", "container_image_scanning"]
  config_files: []
  ci_integration: true
  offline_capable: null
  lsp_or_ide_support: false
---

# Kubescape

## Overview
Kubescape is an open-source Kubernetes security platform (a CNCF incubating project created by ARMO) with a CLI that scans clusters, YAML manifests, and Helm charts against frameworks such as NSA-CISA, MITRE ATT&CK, and CIS Benchmarks, and container images for CVEs. Findings cover misconfigurations from development into runtime, with optional in-cluster components for continuous posture and admission control.

## When to use
- A platform team needs to scan Kubernetes clusters, YAML manifests, or Helm charts against frameworks such as NSA-CISA, MITRE ATT&CK, or CIS in CI.
- You want container-image CVE scanning and posture results from one open-source CLI in development workflows.

## When to avoid
- You need multi-cloud account posture only, with no Kubernetes workloads, manifests, or images to scan.
- You need runtime-only intrusion detection rather than configuration, posture, and image scanning from development to runtime.

## Installation and setup
Install the CLI with the official install script (Homebrew and Krew are also documented):

```bash
curl -s https://raw.githubusercontent.com/kubescape/kubescape/master/install.sh | /bin/bash
```

## Configuration and usage
Run a first scan against local manifests or a cluster, for example:

```bash
kubescape scan framework nsa --target-type file path/to/manifests/
# or scan a live cluster with kubescape scan; see https://kubescape.io/docs/
```

## Limitations and trade-offs
- Broad Kubernetes coverage from manifest scanning to runtime features, at the cost of scoping cluster RBAC and framework downloads into your pipeline.
- Posture findings still need owner triage; a clean scan is not proof a cluster is secure against runtime compromise.

## Security and trust
- Cluster scans need Kubernetes read access: grant least-privilege RBAC and scan only clusters you own or operate.
- Review findings before sharing reports that may describe cluster topology, images, and workloads.

## Version notes
- Latest stable recorded as `4.0.21` from the GitHub releases page on 2026-12-12; pin the CLI version in CI and re-check framework/rule updates on upgrade.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | kubescape/kubescape is licensed under Apache-2.0 per the repository LICENSE file. | https://raw.githubusercontent.com/kubescape/kubescape/master/LICENSE | 2026-12-12 |
| `ev-002` | Kubescape README describes an open-source Kubernetes security platform scanning clusters, YAML files, and Helm charts, with image vulnerability scanning, installed via its install script. | https://github.com/kubescape/kubescape/blob/master/README.md | 2026-12-12 |
| `ev-003` | Official Kubescape site presents Kubescape as an open-source Kubernetes security platform for end-to-end Kubernetes environment security. | https://kubescape.io | 2026-12-12 |
| `ev-004` | GitHub latest release confirms kubescape/kubescape latest stable version 4.0.21 (accessed 2026-12-12). | https://github.com/kubescape/kubescape/releases/tag/v4.0.21 | 2026-12-12 |

**Unknowns:** Commercial ARMO platform features and pricing beyond the open-source CLI were not pinned here. In-cluster operator and runtime-security component scope for a given deployment was not pinned here.
