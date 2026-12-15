---
schema_version: "2.0.0"
id: "tech:falco"
record_revision: 2
kind: "developer_tool"
name: "Falco"
aliases: ["Falco runtime security", "falcosecurity falco"]
summary: "Open-source runtime security monitoring for Linux hosts and containers that detects anomalous syscalls and container activity with rules and alerts, defensively."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "security", "runtime", "containers", "kubernetes", "observability", "metrics"]
maintainer:
  name: "Falco Security (Linux Foundation)"
  type: "foundation"
  url: "https://falco.org/"
external_ids:
  github_repo: "falcosecurity/falco"
links:
  official_site: "https://falco.org/"
  documentation: "https://falco.org/docs/"
  repository: "https://github.com/falcosecurity/falco"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source software (CNCF project)."
  status: "verified"
platforms: ["linux"]
languages: ["C++", "Go"]
software_status:
  state: "active"
  note: "CNCF runtime-security project: kernel/container event streams evaluated against detection rules with alert outputs."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.45.2"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2016-05-17"
fit:
  use_when:
    - {statement: "You run containers/Kubernetes and want host-level detection of anomalous behaviour (shells in containers, privilege escalation, sensitive-file access).", evidence_ids: ["ev-002"]}
    - {statement: "You need authorized, defensive runtime monitoring on systems you own, with rule-based alerts routed to your responders.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You lack a response process for alerts; Falco without triage is noise, not security.", evidence_ids: ["ev-002"]}
    - {statement: "Your fleet is not Linux/container based; Falco's probes and drivers assume Linux kernels (or supported cloud parsers).", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Deep runtime detection from kernel events, traded against privileged probe deployment, rule tuning, and alert-fatigue management.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:kubernetes", relation: "works_with", conditions: "Falco commonly deploys as a Kubernetes DaemonSet, watching every node's containers and forwarding alerts.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sysdig", relation: "alternative_to", conditions: "Both consume kernel event streams; Falco evaluates detection rules and alerts defensively, Sysdig is the interactive inspection CLI.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Falco README demo environment runs through docker-compose on a Docker host."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Falco is defensive monitoring for systems you own or are authorized to administer: deploy only on authorized hosts, because its probes observe sensitive activity and alerts require a staffed response process."
evidence:
  - {id: "ev-001", claim: "The official falcosecurity/falco repository publishes Falco under the Apache-2.0 licence as a runtime security tool for containers and hosts.", source_url: "https://github.com/falcosecurity/falco", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Falco documentation documents Falco's official product/documentation surface.", source_url: "https://falco.org/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official falcosecurity/falco release 0.45.2 confirms version 0.45.2 exists as a published GitHub release.", source_url: "https://github.com/falcosecurity/falco/releases/tag/0.45.2", source_tier: "tier1_official_primary", version_scope: "0.45.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official falcosecurity/falco releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/falcosecurity/falco/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Falco README describes a demo environment provided via a docker-compose file that can be started on a Docker host."
    source_url: "https://raw.githubusercontent.com/falcosecurity/falco/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check falco.org or GitHub releases before citing one."
  - "Driver vs modern eBPF probe support varies by kernel; verify your kernel support path before fleet rollout."
spec:
  interface: "daemon"
  install_methods: ["installer", "docker", "kubernetes"]
  primary_workflows: ["runtime_threat_detection", "container_security_monitoring", "syscall_anomaly_alerting"]
  config_files: ["/etc/falco/falco.yaml"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Falco

## Overview
Falco is the CNCF's open-source runtime security monitoring system: a daemon that taps Linux kernel and container events (via its driver or modern eBPF probe) and evaluates them against detection rules — a shell spawning inside a production container, a process reading `/etc/shadow`, unexpected outbound connections. Alerts stream to stdout, files, or webhook-style outputs for your incident response. It is strictly defensive tooling for infrastructure you own or are authorized to monitor: the same visibility that catches intruders also demands authorised deployment and a human response process.

## When to use
- You run containers/Kubernetes and want host-level detection of anomalous behaviour (shells in containers, privilege escalation, sensitive-file access).
- You need authorized, defensive runtime monitoring on systems you own, with rule-based alerts routed to your responders.

## When to avoid
- You lack a response process for alerts; Falco without triage is noise, not security.
- Your fleet is not Linux/container based; Falco's probes and drivers assume Linux kernels (or supported cloud parsers).

## Installation and setup
Install Falco with the package manager for your platform:
```bash
# Container/daemon install per official docs; Kubernetes: DaemonSet via Helm
docker run -d --privileged falcosecurity/falco:latest
```

## Configuration and usage
Rules, outputs, and drivers are configured in `falco.yaml` plus rule files; prefer the modern eBPF probe where supported and alert conservatively first:
```bash
falco --version
# tune rules, then route alerts (stdout/file/HTTP output) to your on-call channel
```

## Limitations and trade-offs
- Privileged footprint: probes/drivers need kernel trust decisions and capacity planning on every node.
- Default rules alert loudly; untuned Falco creates fatigue faster than insight.
- Detection is not prevention: Falco observes and alerts, it does not block (pair with admission/runtime policy for enforcement).

## Security and trust
- Deploy only on systems you own or are explicitly authorized to monitor; Falco's visibility is sensitive by design.
- Alert payloads contain process and file details; route them over authenticated channels and retain like security logs.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of falcosecurity/falco for the current release.
- Falco is Apache-2.0 licensed under the Linux Foundation/CNCF umbrella.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Falco repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Falco documentation | falco.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check falco.org or GitHub releases before citing one. Driver vs modern eBPF probe support varies by kernel; verify your kernel support path before fleet rollout.
