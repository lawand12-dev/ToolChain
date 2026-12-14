---
schema_version: "2.0.0"
id: "tech:objective-c"
record_revision: 1
kind: "language"
name: Objective-C
aliases: []
summary: Object-oriented superset of C adding Smalltalk-style messaging, historically used for macOS and iOS frameworks and still present in Apple codebases.
primary_category: "foundations"
subcategory: "languages"
tags: [systems-programming, mobile, cross-platform]
maintainer: {name: Apple, type: company, url: 'https://www.apple.com'}
links:
  official_site: https://developer.apple.com/documentation/objective-c
  documentation: https://clang.llvm.org/docs/ObjectiveCABI.html
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: null, status: unknown, evidence_ids: [ev-001]}
pricing: {"model":"open_source_free","summary":"Objective-C via Clang/LLVM (Apache-2.0) with Apple's language guide freely published in the Apple Developer archive; Apple toolchains themselves are separate.","status":"unknown","evidence_ids":["ev-001","ev-003"],"tiers":[{"name":"Free","price_usd_month":0,"summary":"Apache-2.0 LLVM/Clang implementation and free Apple archive documentation."}]}
platforms: [macos, ios]
languages: [Objective-C, C]
software_status:
  state: "maintenance"
  replaced_by: null
  note: Superseded by Swift for new Apple-platform code; still required to maintain legacy frameworks.
verification: {status: partially_verified, last_verified_at: '2026-12-11', review_interval_days: 180}
versions: {scheme: unversioned, latest_stable: null, lts: null, tracked_majors: []}
fit:
  use_when:
    - statement: You maintain legacy macOS/iOS frameworks or C codebases that expose Objective-C APIs, categories, and runtimes.
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: You start new Apple-platform code; Swift is the supported path for new apps and frameworks.
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: Direct C interop and dynamic messaging versus verbose syntax and manual memory idioms pre-ARC.
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: 'tech:c', relation: works_with, source_version_range: null, target_version_range: null, conditions: Objective-C is a strict superset of C and interoperates directly with C APIs., status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:swift', relation: alternative_to, source_version_range: null, target_version_range: null, conditions: Swift is Apple's modern replacement for Objective-C on macOS and iOS., status: verified, evidence_ids: [ev-002]}
  - {target_id: 'tech:clang', relation: works_with, source_version_range: null, target_version_range: null, conditions: Clang/LLVM compiles Objective-C and implements the modern Objective-C ABI., status: verified, evidence_ids: [ev-002]}
security: {execution_model: local_code, osv_ecosystem: null, openssf_scorecard: null, permissions_required: [filesystem_read_write], trust_notes: Objective-C code runs natively; audit unsafe C pointers and legacy manual retain/release paths.}
evidence:
  - {id: ev-001, claim: 'GCC documentation describes Objective-C support and the GNU Objective-C runtime, whose licensing differs from Apple''s proprietary runtime components.', source_url: 'https://gcc.gnu.org/onlinedocs/gcc/Objective-C.html', source_tier: tier1_official_primary, version_scope: all, observed_at: '2026-12-11'}
  - {id: ev-002, claim: 'Apple''s Objective-C documentation describes classes, protocols, categories, and messaging as the foundation of Cocoa frameworks.', source_url: 'https://developer.apple.com/documentation/objective-c', source_tier: tier1_official_primary, version_scope: current, observed_at: '2026-12-11'}
  - {"id":"ev-003","claim":"Staging draft evidence: pricing model set to open_source_free from official pricing page (source: https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjectiveC/Introduction/introObjectiveC.html). Apple's archived Objective-C guide is…","source_url":"https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/ObjectiveC/Introduction/introObjectiveC.html","source_tier":"tier1_official_primary","version_scope":null,"observed_at":"2026-12-14"}
unknowns:
  - 'No single SPDX identifier was recorded: licensing varies between the GNU runtime (GPL with runtime exception), Clang/LLVM, and Apple''s proprietary Objective-C runtime.'
  - The exact current state of Apple's Objective-C language specification was not recorded.
spec:
  paradigms: [object-oriented, imperative]
  typing_discipline: dynamic at messaging boundaries; static C base
  memory_model: Reference counting (manual retain/release or ARC); no GC on modern Apple platforms
  execution_modes: [ahead_of_time_native]
  standard_body: Apple (de facto)
  package_ecosystems: []
  interop_targets: [C, Foundation/Cocoa frameworks]
  edition_or_spec: null
---

# Objective-C

## Overview
Objective-C extends C with Smalltalk-style message passing: objects receive messages at runtime, protocols and categories extend classes, and the runtime powers introspection and dynamic dispatch. It built Cocoa and remains embedded throughout Apple frameworks, though Swift is the path for new code. Every Objective-C construct is also valid C.

## When to use
- You maintain legacy macOS/iOS frameworks or C codebases that expose Objective-C APIs, categories, and runtimes.
- Maintaining or interoperating with legacy macOS/iOS frameworks, C libraries exposed as ObjC classes, and runtime-driven Apple APIs.

## When to avoid
- You start new Apple-platform code; Swift is the supported path for new apps and frameworks.
- New macOS/iOS development — write Swift and bridge to any remaining ObjC only where required.

## Installation and setup
Install the Xcode command-line tools (provides clang with Objective-C support):
```bash
xcode-select --install
clang --version
```

## Configuration and usage
A minimal Foundation program:
```objectivec
#import <Foundation/Foundation.h>

int main(void) {
    @autoreleasepool {
        NSLog(@"Hello from Objective-C");
    }
    return 0;
}
```

## Limitations and trade-offs
- Verbose bracket syntax and header-heavy style slow greenfield work versus Swift.
- Pre-ARC codebases carry manual retain/release bug risk throughout legacy code.
- Direct C interop and dynamic messaging versus verbose syntax and manual memory idioms pre-ARC.

## Security and trust
- Objective-C inherits C's unsafe pointer surface; audit casts and C interop boundaries.
- Favour ARC in mixed codebases and nullability annotations to cut retain-cycle bugs.

## Version notes
- Objective-C is unversioned and frozen as a language; features land via runtimes and Foundation.
- Treat new ObjC features as legacy-only; route new APIs through Swift.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GCC documentation describes Objective-C support and the GNU Objective-C runtime, whose licensing differs from Apple's proprietary runtime components. | gcc.gnu.org/onlinedocs/gcc/Objective-C.html | 2026-12-11 |
| `ev-002` | Apple's Objective-C documentation describes classes, protocols, categories, and messaging as the foundation of Cocoa frameworks. | developer.apple.com/documentation/objective-c | 2026-12-11 |

**Unknowns:** No single SPDX identifier was recorded: licensing varies between the GNU runtime (GPL with runtime exception), Clang/LLVM, and Apple's proprietary Objective-C runtime. The exact current state of Apple's Objective-C language specification was not recorded.
