---
schema_version: "2.0.0"
id: "tech:oss-fuzz"
record_revision: 3
kind: "developer_tool"
name: "OSS-Fuzz"
aliases: ["ossfuzz", "google-oss-fuzz"]
summary: "OSS-Fuzz is Google's continuous fuzzing service and framework that builds open-source projects with sanitizers and fuzz targets and reports crashes at scale."
primary_category: "quality-security"
subcategory: "fuzzing"
tags: ["open-source", "security", "testing", "ci-cd", "vulnerability-scanning", "self-hosted"]
maintainer:
  name: "Google"
  type: "company"
  url: "https://github.com/google/oss-fuzz"
external_ids:
  github_repo: "google/oss-fuzz"
links:
  official_site: "https://google.github.io/oss-fuzz/"
  documentation: "https://google.github.io/oss-fuzz/getting-started/new-project-guide/"
  repository: "https://github.com/google/oss-fuzz"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/google/oss-fuzz/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework; the hosted OSS-Fuzz service is free for qualifying open-source projects."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["C", "C++", "Go", "Rust", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted continuous fuzzing for open-source projects meeting inclusion criteria; the framework/infra can also be self-hosted via ClusterFuzz."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "An open-source project wants continuous, scalable fuzzing (libFuzzer/AFL++ engines, sanitizers, bisected crash reports) without running its own fleet."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Closed-source code that cannot be onboarded to the hosted service, or teams needing contract-backed SLA fuzzing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Free continuous fuzzing at Google scale, balanced against hosted-service onboarding criteria and upstream code/crash-report handling policies."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:clang"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OSS-Fuzz builds projects with Clang sanitizer instrumentation and libFuzzer-style fuzz targets."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:libfuzzer"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OSS-Fuzz runs guided in-process fuzz targets built around engines such as libFuzzer for continuous open-source fuzzing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aflplusplus"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "OSS-Fuzz continuous fuzzing supports AFL-family coverage-guided engines such as AFL++ alongside in-process targets."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "filesystem_read_write"]
  trust_notes: "Run on test builds, not production binaries: OSS-Fuzz builds instrumented test variants from your source; onboard only code you are authorised to submit and fuzz."
evidence:
  - id: "ev-001"
    claim: "The google/oss-fuzz repository LICENSE is the Apache License 2.0."
    source_url: "https://github.com/google/oss-fuzz/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The google/oss-fuzz repository describes OSS-Fuzz as continuous fuzzing for open-source software, deployed from guided in-process fuzzing experience."
    source_url: "https://github.com/google/oss-fuzz"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official OSS-Fuzz new-project guide documents setting up a new project for continuous fuzzing with OSS-Fuzz."
    source_url: "https://google.github.io/oss-fuzz/getting-started/new-project-guide/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current OSS-Fuzz service terms and project inclusion criteria were not pinned; check the official site before onboarding."
  - "Self-hosting ClusterFuzz capacity/cost for private fuzzing was not verified in this entry."
spec:
  interface: "daemon"
  install_methods: ["git_clone", "hosted_service"]
  primary_workflows: ["continuous_fuzzing", "crash_triage", "bisection"]
  config_files: ["project.yaml", "Dockerfile"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---
# OSS-Fuzz
## Overview
OSS-Fuzz is Google's continuous fuzzing platform for open-source software. Projects integrate fuzz targets with a `project.yaml` and build script; OSS-Fuzz builds them with sanitizers (AddressSanitizer, MemorySanitizer, UndefinedBehaviorSanitizer) and coverage-guided engines, runs them continuously, and reports reproducible crashes — historically thousands of vulnerabilities and stability bugs.
## When to use
- Qualifying open-source projects wanting free, continuous fuzzing at scale with crash bisection and reporting.
- Maintainers who want fuzzing integrated into the project lifecycle rather than ad-hoc local runs.
## When to avoid
- Closed-source codebases that cannot join the hosted service or meet its inclusion criteria.
- Teams needing private, SLA-backed fuzzing without self-hosting the infrastructure.
## Installation and setup
There is no local install for the hosted service: add your project to the official repository. Prepare a `project.yaml`, a `Dockerfile`, and a `build.sh` that builds your fuzz targets:

```bash
git clone https://github.com/google/oss-fuzz.git
# follow the new-project guide for projects/<your-project>/
```
## Configuration and usage
A minimal project integration pairs the three files above; targets are buildable locally with the OSS-Fuzz helper scripts before submission:

```bash
python3 infra/helper.py build_image <your-project>
python3 infra/helper.py build_fuzzers --sanitizer address <your-project>
python3 infra/helper.py run_fuzzer <your-project> <fuzz_target> -- -max_total_time=60
```
## Limitations and trade-offs
- Hosted onboarding has inclusion criteria and your source/crashes are handled under Google's OSS-Fuzz policies.
- Fuzzing builds are instrumented test builds, so results do not directly cover production binaries.
## Security and trust
- Run on test builds, not production binaries: OSS-Fuzz compiles sanitizer-instrumented variants and runs mutated inputs in its fleet, never your shipped binaries.
- Onboard only code you own or are authorised to submit; treat crash reports and testcases as sensitive until triaged/disclosed.
## Version notes
- OSS-Fuzz is a rolling hosted service plus a continuously updated framework repository; there is no stable release to pin.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify current service terms on the official site before onboarding.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The google/oss-fuzz repository LICENSE is the Apache License 2.0. | https://github.com/google/oss-fuzz/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The google/oss-fuzz repository describes OSS-Fuzz as continuous fuzzing for open-source software, deployed from guided in-process fuzzing experience. | https://github.com/google/oss-fuzz | 2026-12-11 |

**Unknowns:** Exact current OSS-Fuzz service terms and project inclusion criteria were not pinned; check the official site before onboarding. Self-hosting ClusterFuzz capacity/cost for private fuzzing was not verified in this entry.
