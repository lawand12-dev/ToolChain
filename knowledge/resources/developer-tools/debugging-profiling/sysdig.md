---
schema_version: "2.0.0"
id: "tech:sysdig"
record_revision: 2
kind: "developer_tool"
name: "Sysdig"
aliases: ["sysdig cli", "Sysdig Open Source"]
summary: "Open-source system-call and container inspection CLI that traces kernel events with filters and chisels, for debugging and security analysis on Linux hosts."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["open-source", "security", "observability", "cli-first", "containers", "kubernetes", "systems-programming"]
maintainer:
  name: "Sysdig"
  type: "company"
  url: "https://sysdig.com/"
external_ids:
  github_repo: "draios/sysdig"
links:
  official_site: "https://sysdig.com/"
  documentation: "https://docs.sysdig.com/"
  repository: "https://github.com/draios/sysdig"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0-licensed open-source software; Sysdig sells commercial cloud/security products separately."
  status: "verified"
platforms: ["linux"]
languages: ["C++", "C"]
software_status:
  state: "active"
  note: "Sysdig's open-source kernel-event tracing CLI, sibling to the commercial Sysdig platform and historically the base for Falco rules."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.41.4"
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2014-04-07"
fit:
  use_when:
    - {statement: "You debug a container or host whose behaviour you cannot explain from logs, and need filtered syscall/event capture.", evidence_ids: ["ev-002"]}
    - {statement: "You want strace-class visibility with container/Kubernetes metadata attached to every event.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You only need the process table; htop/ps answer that without kernel tracing privileges.", evidence_ids: ["ev-002"]}
    - {statement: "You cannot grant the probe/root access Sysdig needs; unprivileged debugging belongs to language profilers.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Container-aware, filterable kernel tracing beyond strace, traded against privileged probe installation and high-volume event streams.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:strace", relation: "alternative_to", conditions: "Both trace syscalls of processes; Sysdig adds container context, filters, and chisels, strace is a minimal per-process tracer.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:falco", relation: "works_with", conditions: "Falco grew out of Sysdig's event model and driver; Sysdig remains the interactive inspection tool beside Falco's alerting.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Sysdig can run inside a Docker container with the host docker socket mounted, per its README."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Sysdig captures system-wide events including file paths and command lines; run it only on systems you own or are authorized to inspect, and treat captures like packet dumps."
evidence:
  - {id: "ev-001", claim: "The official draios/sysdig repository publishes Sysdig under the Apache-2.0 licence as a system-level visibility tool.", source_url: "https://github.com/draios/sysdig", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Sysdig documentation documents Sysdig's official product/documentation surface.", source_url: "https://docs.sysdig.com/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official draios/sysdig GitHub release 0.41.4 confirms latest stable version 0.41.4.", source_url: "https://github.com/draios/sysdig/releases/tag/0.41.4", source_tier: "tier1_official_primary", version_scope: "0.41.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official draios/sysdig GitHub releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/draios/sysdig/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official draios/sysdig README shows running Sysdig in a Docker container with the host Docker socket mounted for container visibility."
    source_url: "https://github.com/draios/sysdig/blob/dev/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Kernel driver/probe compatibility varies by kernel version; verify support before rolling out widely."
spec:
  interface: "cli"
  install_methods: ["apt", "homebrew", "binary_release"]
  primary_workflows: ["system_call_tracing", "container_inspection", "runtime_event_analysis"]
  config_files: []
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Sysdig

## Overview
Sysdig is an open-source CLI for system-level visibility on Linux: it taps kernel events (syscalls, file, network, process activity) and presents them with container and Kubernetes metadata, filter expressions, and pre-built analysis scripts called chisels. Where strace follows one process, Sysdig watches a whole containerised host and answers questions like "which container opened this file?" in one command. It needs a kernel probe and elevated privileges, and it is the interactive sibling of Falco's rule-based detection.

## When to use
- You debug a container or host whose behaviour you cannot explain from logs, and need filtered syscall/event capture.
- You want strace-class visibility with container/Kubernetes metadata attached to every event.

## When to avoid
- You only need the process table; htop/ps answer that without kernel tracing privileges.
- You cannot grant the probe/root access Sysdig needs; unprivileged debugging belongs to language profilers.

## Installation and setup
Install Sysdig with the package manager for your platform:
```bash
# Install per official docs for your distro (adds the sysdig package and probe):
sudo apt install sysdig && sysdig --version
```

## Configuration and usage
There is little config: behaviour is the filter expression and chisel you pass; capture to files for offline analysis with tcpdump-style care:
```bash
sudo sysdig -pc -d "container.name=web and fd.type=file" | head -20
```

## Limitations and trade-offs
- Privileged by necessity: loading the probe needs root/kernel-module trust decisions on every host.
- Event volume is enormous unfiltered; undisciplined captures fill disks and drown signal.
- Linux-centric: macOS/Windows observability stories differ (commercial Sysdig aside).

## Security and trust
- Captures contain sensitive paths, argv, and network metadata; store and share them like packet captures.
- Deploy only on systems you own or are authorized to monitor, and tell host owners when probes are loaded.

## Version notes
- Exact latest stable release was not pinned for this record; check GitHub releases of draios/sysdig for the current release.
- Sysdig open source is Apache-2.0; the commercial Sysdig platform is a separate product.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Sysdig repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Sysdig documentation | docs.sysdig.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Kernel driver/probe compatibility varies by kernel version; verify support before rolling out widely.
