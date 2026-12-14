---
schema_version: "2.0.0"
id: "tech:pascal"
record_revision: 1
kind: "language"
name: "Pascal"
aliases: []
summary: "Structured, strongly typed imperative language designed for teaching, still used via Free Pascal in systems and legacy applications."
primary_category: "foundations"
subcategory: "languages"
tags: [typed, systems-programming, compiler, cross-platform]
maintainer: {"name": "Free Pascal team", "type": "community", "url": "https://www.freepascal.org/"}
links:
  official_site: "https://www.freepascal.org/"
  documentation: "https://freepascal.org/docs.var/"
  repository: "https://gitlab.com/freepascal.org/fpc/source"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": null, "status": "unknown", "evidence_ids": ["ev-001"]}
pricing: {"model":"open_source_free","summary":"Pascal via Free Pascal Compiler: GPLv2 compiler with modified-LGPL runtime per the official freepascal.org GitLab repository.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"GPLv2-licensed compiler sources in the official FPC repository."}]}
platforms: [linux, macos, windows, cross-platform]
languages: ["Pascal", "Object Pascal"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "ISO Pascal is standardised; Free Pascal Object Pascal is the living open implementation."
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: "You maintain Delphi/Free Pascal codebases or teach structured programming with a strict, compiled, Pascal dialect."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a mainstream app where C++/Rust/Go ecosystems and hiring dominate Object Pascal."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Disciplined structured typing and fast native compiles versus a shrinking ecosystem outside legacy Delphi code."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:c", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C is the mainstream systems language; Pascal trades C flexibility for structured strong typing.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:cpp", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "C++ covers systems programming with templates and a far larger ecosystem than Object Pascal.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Local tooling runs with user privileges; audit third-party inputs before building or executing them."}
evidence:
  - {"id": "ev-001", "claim": "Free Pascal licensing documentation describes differing terms for the compiler and its runtime libraries, while historic Pascal compilers were commercial, so no single SPDX covers Pascal.", "source_url": "https://www.freepascal.org/license.html", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Free Pascal site presents Free Pascal as a Pascal compiler system producing fast native executables for many platforms.", "source_url": "https://www.freepascal.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://gitlab.com/freepascal.org/fpc/source). The official FPC GitLab repository License section states the compiler is licensed under GPL v2 and run-time fil…","source_url":"https://gitlab.com/freepascal.org/fpc/source","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - "No single SPDX identifier was recorded: Free Pascal mixes GPL and library licences; historic compilers differ."
  - "The exact latest stable Free Pascal release was not recorded; check freepascal.org before pinning."
spec:
  paradigms: ["imperative", "procedural", "object-oriented"]
  typing_discipline: "static, strong, nominal; subranges and enumerations"
  memory_model: "Stack and heap with manual allocation; no garbage collection in ISO Pascal"
  execution_modes: ["ahead_of_time_native"]
  standard_body: "ISO/IEC JTC1 SC22"
  package_ecosystems: []
  interop_targets: ["C (external calling conventions)"]
  edition_or_spec: "ISO 7185 Pascal; Object Pascal (Free Pascal)"
---

# Pascal

## Overview
Pascal was designed to teach structured programming: block structure, strong static typing with subranges and enumerations, and compile-time checking catch whole classes of errors early. The language standardised as ISO Pascal, and its Object Pascal descendant powers Delphi and the open Free Pascal compiler. It survives in legacy desktop and embedded codebases where that discipline paid off.

## When to use
- You maintain Delphi/Free Pascal codebases or teach structured programming with a strict, compiled, Pascal dialect.
- Maintaining Delphi/Free Pascal applications, teaching structured programming, and fast native legacy tools.

## When to avoid
- You start a mainstream app where C++/Rust/Go ecosystems and hiring dominate Object Pascal.
- Greenfield mainstream products where C++/Rust/Go/TypeScript ecosystems and hiring are decisive.

## Installation and setup
Install Free Pascal from your distribution:
```bash
sudo apt install -y fpc
fpc -iV
```

## Configuration and usage
A minimal program (`hello.pas`), compiled and run:
```pascal
program Hello;
begin
  WriteLn('Hello from Pascal');
end.
```

## Limitations and trade-offs
- Object Pascal libraries cannot be reused from mainstream ecosystems without bridges.
- Dialect differences between ISO Pascal, Turbo Pascal, Delphi, and Free Pascal complicate porting old code.
- Disciplined structured typing and fast native compiles versus a shrinking ecosystem outside legacy Delphi code.

## Security and trust
- Pascal compiles to native code with host privileges; audit legacy pointer code and external units.
- Pin the compiler dialect flags so legacy units compile as intended.

## Version notes
- Pin the Free Pascal release and dialect mode (`-Mobjfpc` vs `-Mdelphi`) per project.
- ISO Pascal features differ from Object Pascal extensions; check mode flags when porting.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Free Pascal licensing documentation describes differing terms for the compiler and its runtime libraries, while historic Pascal compilers were commercial, so no single SPDX covers Pascal. | www.freepascal.org/license.html | 2026-12-11 |
| `ev-002` | The Free Pascal site presents Free Pascal as a Pascal compiler system producing fast native executables for many platforms. | www.freepascal.org/ | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: Free Pascal mixes GPL and library licences; historic compilers differ. The exact latest stable Free Pascal release was not recorded; check freepascal.org before pinning.
