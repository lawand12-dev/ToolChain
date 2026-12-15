---
schema_version: "2.0.0"
id: "tech:rhino"
record_revision: 2
kind: "runtime_toolchain"
name: "Rhino"
aliases: []
summary: "JavaScript engine written in Java for embedding JavaScript in Java applications, now in maintenance mode rather than active feature development."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["java", "javascript", "runtime", "embedded", "open-source"]
maintainer: {"name": "Mozilla", "type": "foundation", "url": "https://mozilla.github.io/rhino/"}
external_ids: {"github_repo": "mozilla/rhino"}
links:
  official_site: "https://mozilla.github.io/rhino/"
  documentation: "https://github.com/mozilla/rhino/blob/HEAD/README.md"
  repository: "https://github.com/mozilla/rhino"
  changelog: "https://github.com/mozilla/rhino/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MPL-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MPL-2.0 licensed open-source JavaScript engine for Java.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["JavaScript", "Java"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Mozilla Rhino is in maintenance mode: the engine is kept working for existing Java embeddings rather than actively adding new JavaScript features."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme": "semver", "latest_stable": "1.9.3", "lts": null, "tracked_majors": [{"major": "1", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You maintain a Java application that already embeds Rhino scripting and need a pure-Java engine with no native code."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You start a new Java embedding needing modern ECMAScript; GraalJS or Nashorn successors reach current features faster."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Pure-Java embeddability for legacy hosts versus maintenance-mode status and incomplete modern ECMAScript."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Rhino is written in Java and embeds into JVM applications, exposing Java objects to scripts.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:v8", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "V8 is the actively developed high-performance JavaScript engine; Rhino is the pure-Java maintenance engine.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:graalvm", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both bring JavaScript to the JVM; Rhino is a pure-Java maintenance-mode engine while GraalVM is a polyglot JDK with ahead-of-time compilation.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Embedded scripts run with host JVM privileges; sandbox untrusted scripts and restrict Java class access from scripting."}
evidence:
  - {"id": "ev-001", "claim": "The mozilla/rhino repository LICENSE states Rhino is distributed under the Mozilla Public License 2.0.", "source_url": "https://github.com/mozilla/rhino", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Mozilla presents Rhino as a JavaScript engine written in Java for embedding in Java applications, with development now in maintenance mode.", "source_url": "https://mozilla.github.io/rhino/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.9.3 confirmed via GitHub releases/latest redirects to tag Rhino1_9_3_Release in official mozilla/rhino repo; recorded in dotted form. (accessed 2026-12-12).", "source_url": "https://github.com/mozilla/rhino/releases/tag/Rhino1_9_3_Release", "source_tier": "tier1_official_primary", "version_scope": "1.9.3", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Rhino release minor was not recorded; check mozilla.github.io/rhino before pinning."
  - "Which modern ECMAScript features your legacy Rhino scripts rely on was not recorded."
spec:
  role: "runtime"
  target_languages: ["JavaScript"]
  install_methods: ["jar_download", "maven_dependency"]
  supported_specs: ["ECMAScript 5.1 core", "selected later features"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Rhino

## Overview
Rhino is Mozilla's JavaScript engine implemented entirely in Java, designed to embed JavaScript scripting inside Java applications and to run a JavaScript shell. Development is in maintenance mode: the project keeps the engine compatible and secure for existing users rather than chasing new ECMAScript editions. New JVM embeddings usually evaluate GraalJS instead, while Rhino remains where pure-Java operation and legacy scripts matter.

## When to use
- You maintain a Java application that already embeds Rhino scripting and need a pure-Java engine with no native code.
- Maintaining existing Java applications with embedded Rhino scripts and no-native-code requirements.

## When to avoid
- You start a new Java embedding needing modern ECMAScript; GraalJS or Nashorn successors reach current features faster.
- New JVM scripting features needing current ECMAScript, WebAssembly, or high-performance JIT execution.

## Installation and setup
Run the Rhino shell from the released jar:
```bash
curl -LO https://github.com/mozilla/rhino/releases/download/release-1.7.15/rhino-1.7.15.jar
java -jar rhino-1.7.15.jar --version
```

## Configuration and usage
Evaluate JavaScript in the Rhino shell:
```javascript
print("Hello from Rhino");
var total = 0;
for (var i = 1; i <= 100; i++) total += i;
print(total);
```

## Limitations and trade-offs
- Maintenance mode means new ECMAScript and security work arrives slowly compared with GraalJS or V8.
- Pure-Java interpretation/compilation cannot match V8-class JIT throughput for compute-heavy scripts.
- Pure-Java embeddability for legacy hosts versus maintenance-mode status and incomplete modern ECMAScript.

## Security and trust
- Scripts access Java objects you expose; audit the host bindings before running any untrusted script.
- For new deployments, plan migration to a maintained JVM JavaScript engine instead of deepening Rhino dependence.

## Version notes
- Rhino releases are 1.7.x maintenance releases; exact latest minor was not recorded.
- Treat Rhino as a maintenance dependency: upgrade for fixes, but do not plan new feature dependence on it.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The mozilla/rhino repository LICENSE states Rhino is distributed under the Mozilla Public License 2.0. | github.com/mozilla/rhino | 2026-12-11 |
| `ev-002` | Mozilla presents Rhino as a JavaScript engine written in Java for embedding in Java applications, with development now in maintenance mode. | mozilla.github.io/rhino/ | 2026-12-11 |

**Unknowns:** The exact latest stable Rhino release minor was not recorded; check mozilla.github.io/rhino before pinning. Which modern ECMAScript features your legacy Rhino scripts rely on was not recorded.
