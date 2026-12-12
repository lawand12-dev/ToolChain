---
schema_version: "2.0.0"
id: "tech:dtrace"
record_revision: 1
kind: "developer_tool"
name: "DTrace"
aliases: ["dynamic tracing"]
summary: "Dynamic tracing framework and toolkit for observing kernel and user processes with low-overhead probes and the D scripting language, originating on Solaris and now on macOS and BSDs."
primary_category: "developer-tools"
subcategory: "debugging-profiling"
tags: ["debugging", "observability", "cli-first", "systems-programming", "local-first"]
maintainer:
  name: "DTrace community"
  type: "community"
  url: "https://dtrace.org"
links:
  official_site: "https://dtrace.org/"
  documentation: "https://docs.oracle.com/cd/E23823_01/html/819-5480/index.html"
license:
  spdx: null
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "DTrace ships with supported operating systems; exact licence terms differ by OS distribution and were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos"]
languages: ["C"]
software_status:
  state: "active"
  note: "Production dynamic tracing on Solaris, macOS, and BSDs; Linux tracing usually uses bpftrace/perf equivalents instead."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  tracked_majors: []
fit:
  use_when:
    - {statement: "You need safe, low-overhead production tracing of syscalls, locks, or latency without recompiling the target.", evidence_ids: ["ev-002"]}
    - {statement: "You are on Solaris, macOS, or a BSD where DTrace probes and provider scripts are available.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are on mainstream Linux and need DTrace scripts ported; use bpftrace or perf tooling there instead.", evidence_ids: ["ev-002"]}
    - {statement: "You need application-level profiling inside managed runtimes rather than kernel/user dynamic tracing.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Safe production observability with zero target instrumentation, traded against OS-dependent availability and D-language learning curve.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bpftrace", relation: "alternative_to", conditions: "Both do dynamic tracing with probe scripts; DTrace is native to Solaris/macOS/BSD, bpftrace brings the model to Linux eBPF.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:perf", relation: "alternative_to", conditions: "Both profile live systems; DTrace uses scripted probes across kernel and user space, perf focuses on perf events and sampling on Linux.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["target_process_control", "filesystem_read", "privileged_dtrace_provider"]
  trust_notes: "DTrace scripts run with kernel-level privileges via providers; only run scripts you have reviewed, and restrict dtrace group membership on shared hosts."
evidence:
  - {id: "ev-001", claim: "DTrace.org presents DTrace as a dynamic tracing technology originating on Solaris and available across several operating systems.", source_url: "https://dtrace.org/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Oracle's DTrace guide documents providers, probes, the D scripting language, and production tracing workflows.", source_url: "https://docs.oracle.com/cd/E23823_01/html/819-5480/index.html", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: dtrace.org states DTrace is included by default with various operating systems including Solaris, Mac OS X and FreeBSD (no standalone price stated). (accessed 2026-12-12).", "source_url": "https://dtrace.org/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; DTrace versions with each operating system."
  - "Licence terms differ by operating-system distribution (historically CDDL on Solaris); no single SPDX identifier is recorded here."
spec:
  interface: "cli"
  install_methods: ["os_package", "dnf", "apt"]
  primary_workflows: ["dynamic_tracing", "kernel_and_user_stack_profiling", "latency_analysis", "production_observability"]
  config_files: ["~/.dtrace", "/usr/lib/dtrace/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# DTrace

## Overview
DTrace is a dynamic tracing framework for observing operating-system kernels and running applications with low overhead and without recompiling targets. Providers expose probes (syscalls, scheduler events, user-level statically defined tracing points) that D scripts aggregate safely in production, making it a classic tool for latency and lock-contention investigations.

## When to use
- You need safe, low-overhead production tracing of syscalls, locks, or latency without recompiling the target.
- You are on Solaris, macOS, or a BSD where DTrace probes and provider scripts are available.

## When to avoid
- You are on mainstream Linux and need DTrace scripts ported; use bpftrace or perf tooling there instead.
- You need application-level profiling inside managed runtimes rather than kernel/user dynamic tracing.

## Installation and setup
DTrace ships with macOS and Solaris; on supported Linux-derived systems (e.g. Oracle Linux) install it from the OS packages:
```bash
sudo dnf install dtrace
sudo dtrace -V
```

## Configuration and usage
A minimal D script prints a greeting and exits; run it with privileges:
```bash
cat > hello.d <<'EOF'
#!/usr/sbin/dtrace -s
BEGIN { printf("hello from dtrace\n"); exit(0); }
EOF
sudo dtrace -s hello.d
```

## Limitations and trade-offs
- Availability is OS-dependent: no native DTrace on mainstream Linux, where scripts must be rewritten for bpftrace/eBPF.
- The D language and provider model have a learning curve compared with one-off perf commands.
- Script safety checks can reject probes/actions on hardened systems; some tracing needs root or dtrace-group rights.

## Security and trust
- DTrace runs with kernel-level privilege; treat scripts like root code and review them before running on shared hosts.
- Restrict who can run dtrace (group membership/`dtrace` privilege) — probed processes can expose sensitive arguments.

## Version notes
- Exact latest stable release was not pinned for this record; DTrace versions with each operating system.
- No single SPDX identifier is recorded: DTrace licence terms differ by OS distribution and implementation.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DTrace.org project overview | dtrace.org | 2026-12-11 |
| `ev-002` | Oracle DTrace guide documentation | docs.oracle.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; DTrace versions with each operating system. Licence terms differ by operating-system distribution (historically CDDL on Solaris); no single SPDX identifier is recorded here.
