---
schema_version: "2.0.0"
id: "tech:msvc"
record_revision: 2
kind: "runtime_toolchain"
name: "MSVC (Microsoft C++ compiler)"
aliases: []
summary: "Microsoft C and C++ compiler and toolchain for Windows development, producing native executables integrated with Visual Studio."
primary_category: "foundations"
subcategory: "compilers-toolchains"
tags: ["compiler", "systems-programming", "performance"]
maintainer: {name: "Microsoft", type: "company", url: "https://learn.microsoft.com/en-us/cpp/"}
links:
  official_site: "https://visualstudio.microsoft.com/"
  documentation: "https://learn.microsoft.com/en-us/cpp/build/reference/compiler-options"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Proprietary", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "freemium", summary: "Proprietary compiler distributed with Visual Studio editions under Microsoft terms; edition terms vary.", status: "unknown", evidence_ids: ["ev-001"], "tiers": [{name: "Enterprise standard", price_usd_month: 499.92, summary: "$499.92 per user/month, paid annually; renewal rate $214.09 per user/month after the first year. Includes Visual Studio Enterprise, Azure DevOps Basic + Test Plans, and $150 monthly Azure credit."}, {name: "Professional standard", price_usd_month: 99.99, summary: "$99.99 per user/month, paid annually; renewal rate $66.59 per user/month after the first year. Includes Visual Studio Professional, Azure DevOps Basic, and $50 monthly Azure credit."}, {name: "Enterprise monthly", price_usd_month: 250, summary: "$250 per user/month, billed month-to-month. Includes Visual Studio Enterprise and Azure DevOps Basic + Test Plans."}, {name: "Professional monthly", price_usd_month: 45, summary: "$45 per user/month, billed month-to-month. Includes Visual Studio Professional and Azure DevOps Basic."}, {name: "IDE standalone", price_usd_month: null, summary: "One-time purchase for $499; includes perpetual licensing without the other subscription benefits."}]}
platforms: ["windows"]
languages: ["C", "C++"]
software_status:
  state: "active"
  replaced_by: null
  note: "MSVC is the default native C/C++ toolchain for Windows development in Visual Studio."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "major_minor", latest_stable: "14.51", lts: null, tracked_majors: [{major: "14", status: "current", released_at: null}]}
fit:
  use_when:
    - statement: "You build native Windows C or C++ applications with Visual Studio, the Windows SDK, and Microsoft libraries."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a portable, open compiler across platforms, or LLVM-specific features; GCC or Clang fit better there."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Windows SDK and Visual Studio integration versus proprietary, Windows-centric tooling."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:cpp", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "MSVC is the principal compiler for C++ programs targeting Windows platforms.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:clang", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Clang also compiles C++ for Windows and other platforms as an alternative to MSVC.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:gcc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "GCC is a free compiler that also builds C and C++ programs on Windows and other platforms as an alternative to MSVC.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "MSVC builds produce native Windows executables; code-sign release binaries and audit third-party libraries before linking."}
evidence:
  - {"id": "ev-001", "claim": "Microsoft C++ documentation is published under Microsoft proprietary product terms rather than an SPDX licence.", "source_url": "https://learn.microsoft.com/en-us/cpp/build/reference/compiler-options", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Microsoft documentation describes MSVC compiler options for building C and C++ programs with Visual Studio.", "source_url": "https://learn.microsoft.com/en-us/cpp/build/reference/compiler-options", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Visual Studio page offers 'Get free downloads' and lists Community, Professional and Enterprise editions to download; no edition prices in highlights. (accessed 2026-12-12).", "source_url": "https://visualstudio.microsoft.com/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 14.51 confirmed via Microsoft Learn MSVC compiler-versioning table for Visual Studio 2026+: MSVC Build Tools 14.51 listed as Standard (14.50 Long-term below it; 14.52 marked Preview and excluded). (accessed 2026-12-12).", "source_url": "https://learn.microsoft.com/en-us/cpp/overview/compiler-versions", "source_tier": "tier1_official_primary", "version_scope": "14.51", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "The official Visual Studio site presents MSVC as the C++ compiler included with Visual Studio under Microsoft commercial terms."
    source_url: "https://visualstudio.microsoft.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:msvc: pricing.tiers (source: https://visualstudio.microsoft.com/vs/pricing/?tab=paid-subscriptions).'
    source_url: https://visualstudio.microsoft.com/vs/pricing/?tab=paid-subscriptions
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "No SPDX identifier was recorded: MSVC is proprietary Microsoft software distributed with Visual Studio editions."
  - "The exact latest MSVC toolset minor was not recorded; check Visual Studio release notes before pinning."
spec:
  role: "compiler"
  target_languages: ["C", "C++"]
  install_methods: ["visual_studio_installer", "build_tools_installer"]
  supported_specs: ["MSVC toolset", "Windows SDK"]
  native_targets: ["windows-x64", "windows-arm64"]
---

# MSVC (Microsoft C++ compiler)

## Overview
MSVC is Microsoft's C and C++ compiler and native toolchain for Windows, integrated with Visual Studio and the Windows SDK. It produces Windows executables and libraries, supports the MSVC ABI and Microsoft-specific extensions used by Windows APIs, and is the default compiler for native Windows development. The separate Build Tools installer provides the compiler without the full IDE.

## When to use
- You build native Windows C or C++ applications with Visual Studio, the Windows SDK, and Microsoft libraries.

## When to avoid
- You need a portable, open compiler across platforms, or LLVM-specific features; GCC or Clang fit better there.

## Installation and setup
Install Visual Studio or the Build Tools for Visual Studio with the C++ workload, then verify cl:
```powershell
'C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat'
cl
```

## Configuration and usage
Compile a minimal C++ program from a Developer Command Prompt:
```cpp
#include <cstdio>

int main() {
    std::printf("Hello from MSVC\n");
    return 0;
}
```

## Limitations and trade-offs
- MSVC targets Windows: code using MSVC-specific extensions does not port to GCC or Clang unchanged.
- Toolchain, SDK, and Visual Studio edition versions must align for reproducible builds.
- Deep Windows SDK and Visual Studio integration versus proprietary, Windows-centric tooling.

## Security and trust
- MSVC builds produce native Windows executables; code-sign release binaries and audit third-party libraries before linking.
- Pin the exact version you deploy and track upstream security advisories for your release line.

## Version notes
- MSVC toolsets are versioned by major/minor (for example 19.x lines); exact latest minor was not recorded.
- Pin the MSVC toolset and Windows SDK versions for reproducible Windows builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Microsoft C++ documentation is published under Microsoft proprietary product terms rather than an SPDX licence. | learn.microsoft.com/en-us/cpp/build/reference/compiler-options | 2026-12-11 |
| `ev-002` | Microsoft documentation describes MSVC compiler options for building C and C++ programs with Visual Studio. | learn.microsoft.com/en-us/cpp/build/reference/compiler-options | 2026-12-11 |

**Unknowns:** No SPDX identifier was recorded: MSVC is proprietary Microsoft software distributed with Visual Studio editions. The exact latest MSVC toolset minor was not recorded; check Visual Studio release notes before pinning.
