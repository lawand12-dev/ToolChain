---
schema_version: "2.0.0"
id: "tech:graalvm"
record_revision: 2
kind: "runtime_toolchain"
name: "GraalVM"
aliases: []
summary: "High-performance JDK distribution adding ahead-of-time native-image compilation and polyglot runtime support to Java workloads."
primary_category: "foundations"
subcategory: "runtimes"
tags: ["open-source", "runtime", "compiler", "java", "performance", "cross-platform"]
maintainer: {"name": "Oracle", "type": "company", "url": "https://www.oracle.com"}
external_ids:
  github_repo: "oracle/graal"
links:
  official_site: "https://www.graalvm.org"
  documentation: "https://www.graalvm.org/latest/docs/"
  repository: "https://github.com/oracle/graal"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "GPL-2.0-only", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": null, "status": "verified", "evidence_ids": ["ev-002"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Community builds are GPLv2-with-classpath-exception; Oracle builds are commercially licensed."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "25.6", "lts": null, "tracked_majors": [{"major": "25", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You deploy JVM services needing fast startup and small native binaries (serverless, CLI tools) via Native Image, or polyglot Graal languages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You rely on deep reflection, dynamic proxies, or agent-based tooling that conflicts with closed-world native-image assumptions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Native-image startup and footprint wins come with longer builds, reflection-configuration burden, and edition/licensing complexity."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "GraalVM is a JDK distribution: ordinary Java bytecode runs on it, optionally compiled ahead-of-time with Native Image.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:v8", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both run JavaScript; GraalVM embeds its JavaScript engine in a polyglot JDK while V8 is the standalone engine behind Chrome and Node.js.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:truffleruby", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "TruffleRuby implements Ruby on the GraalVM runtime, bringing Ruby code to GraalVM polyglot execution.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "Maven", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write"], "trust_notes": "Verify whether you are on Community or Oracle builds; licensing and support differ materially between editions."}
evidence:
  - {"id": "ev-001", "claim": "The oracle/graal repository distributes GraalVM community components under GPLv2 with the Classpath exception.", "source_url": "https://github.com/oracle/graal/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The GraalVM site describes GraalVM as a JDK with Native Image ahead-of-time compilation and polyglot language support.", "source_url": "https://www.graalvm.org/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 25.6 confirmed via Official GraalVM homepage banner: 'GraalVM 25.6 is here! Explore the latest GraalVM feature release.' Downloads page lists 25.6 (Innovation) above 25.0 (LTS). See caveats. (accessed 2026-12-12).", "source_url": "https://www.graalvm.org/", "source_tier": "tier1_official_primary", "version_scope": "25.6", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Community GraalVM is GPL-2.0-only per record licence; Oracle GraalVM page states free to use in production under GraalVM Free Terms, with some JDK 17 CPU releases under OTN licence (distribution-specific ambiguity). (accessed…", "source_url": "https://www.graalvm.org/downloads/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Edition licensing (Community GPLv2+CE vs Oracle commercial terms) must be checked per deployment; pricing is left unknown here."
  - "The exact latest stable GraalVM release was not recorded; check graalvm.org/downloads before pinning a JDK."
spec:
  role: "runtime"
  target_languages: ["Java", "JavaScript"]
  install_methods: ["tarball_download", "homebrew", "sdkman"]
  supported_specs: ["Java SE", "HotSpot JVM"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# GraalVM

## Overview
GraalVM is a JDK distribution whose Graal compiler and Native Image tool compile Java bytecode ahead-of-time into standalone native executables with fast startup and small memory footprint. It also hosts polyglot runtimes for languages such as JavaScript. Closed-world assumptions (no runtime bytecode generation by default) are the core trade-off.

## When to use
- You deploy JVM services needing fast startup and small native binaries (serverless, CLI tools) via Native Image, or polyglot Graal languages.
- Lambda/serverless JVM functions, native CLI executables, and microservices where cold start dominates.

## When to avoid
- You rely on deep reflection, dynamic proxies, or agent-based tooling that conflicts with closed-world native-image assumptions.
- Frameworks depending on runtime proxies/reflection without reachability metadata, or shops unwilling to tune native-image config.

## Installation and setup
Download a GraalVM JDK tarball for your OS/architecture from graalvm.org/downloads, then unpack it:
```bash
tar -xzf graalvm-*.tar.gz
export JAVA_HOME="$HOME/graalvm"
export PATH="$JAVA_HOME/bin:$PATH"
native-image --version
```

## Configuration and usage
A minimal Java program, compilable with `native-image HelloWorld`:
```java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello from GraalVM");
    }
}
```

## Limitations and trade-offs
- Native Image needs reachability metadata for reflection, resources, and proxies; builds fail closed without it.
- Peak throughput can trail the server JIT on long-running dense workloads; measure before converting services.
- Native-image startup and footprint wins come with longer builds, reflection-configuration burden, and edition/licensing complexity.

## Security and trust
- Native binaries remove the JVM attack surface but bake configuration in at build time — rebuild on JDK security releases.
- Confirm your edition's license terms before redistribution; Community and Oracle builds differ.

## Version notes
- GraalVM releases are tied to JDK major versions on its own train; exact latest stable was not recorded (see unknowns).
- Match the GraalVM JDK major to your project's Java level and framework's native-image support matrix.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The oracle/graal repository distributes GraalVM community components under GPLv2 with the Classpath exception. | github.com/oracle/graal/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | The GraalVM site describes GraalVM as a JDK with Native Image ahead-of-time compilation and polyglot language support. | www.graalvm.org/ | 2026-12-11 |

**Unknowns:** Edition licensing (Community GPLv2+CE vs Oracle commercial terms) must be checked per deployment; pricing is left unknown here. The exact latest stable GraalVM release was not recorded; check graalvm.org/downloads before pinning a JDK.
