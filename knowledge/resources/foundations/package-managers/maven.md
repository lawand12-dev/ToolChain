---
schema_version: "2.0.0"
id: "tech:maven"
record_revision: 2
kind: "runtime_toolchain"
name: "Apache Maven"
aliases: []
summary: "JVM build and dependency management tool driving declarative POM builds with a standard lifecycle and Maven Central resolution."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "java", "package-manager", "cli-first", "compiler"]
maintainer: {"name": "Apache Software Foundation", "type": "foundation", "url": "https://www.apache.org"}
external_ids:
  github_repo: "apache/maven"
links:
  official_site: "https://maven.apache.org"
  documentation: "https://maven.apache.org/guides/"
  repository: "https://github.com/apache/maven"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "Builds are declared in pom.xml; artifacts resolve from Maven Central by default."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "major_minor", "latest_stable": "3.10.3", "lts": null, "tracked_majors": [{"major": "3", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You maintain JVM projects (especially legacy/enterprise) declared in pom.xml and need Maven Central resolution plus the standard lifecycle."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You prefer code-based build scripts (Gradle Kotlin DSL) or greenfield Kotlin/Android work where Gradle is the platform default."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Convention-driven, uniform lifecycle versus verbose XML POMs and slower builds than Gradle on large multi-module projects."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:java", "relation": "requires", "source_version_range": null, "target_version_range": null, "conditions": "Maven builds and resolves dependencies for Java/JVM projects declared in pom.xml.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {target_id: "tech:gradle", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both build JVM projects, with Maven using a declarative POM lifecycle and Gradle using a flexible Groovy or Kotlin build DSL.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:ant", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Both automate JVM build tasks, with Maven and Gradle managing dependencies and Ant providing a minimal XML task runner.", status: "conditional", evidence_ids: ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "Maven", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Plugins execute at build time: pin plugin versions in the POM and audit settings.xml mirrors before enterprise builds."}
evidence:
  - {"id": "ev-001", "claim": "The apache/maven repository LICENSE states Apache Maven is distributed under the Apache License 2.0.", "source_url": "https://github.com/apache/maven/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Maven guides describe the POM project model, dependency management, and the standard build lifecycle.", "source_url": "https://maven.apache.org/guides/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 3.10.3 confirmed via Official Apache Maven download page: 'Apache Maven 3.10.3 is the latest release. It is the recommended version'; Maven 4.0.0-rc-7 shown as Preview. (accessed 2026-12-12).", "source_url": "https://maven.apache.org/download.cgi", "source_tier": "tier1_official_primary", "version_scope": "3.10.3", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Maven minor release (3.x vs 4.x line) was not recorded; check maven.apache.org/download before pinning."
spec:
  role: "package_manager"
  target_languages: ["Java"]
  install_methods: ["tarball_download", "homebrew", "sdkman"]
  lockfile_formats: []
  supported_specs: ["Maven Central", "POM model"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Apache Maven

## Overview
Apache Maven is the long-standing JVM build and dependency tool: projects declare coordinates, dependencies, and plugins in `pom.xml`, and Maven resolves artifacts from Maven Central (or mirrors) while driving a fixed lifecycle (compile, test, package, install). Its convention-over-configuration model made enterprise Java builds uniform for two decades.

## When to use
- You maintain JVM projects (especially legacy/enterprise) declared in pom.xml and need Maven Central resolution plus the standard lifecycle.
- Existing Maven-based JVM estates, libraries publishing to Maven Central, and CI consistency across many modules.

## When to avoid
- You prefer code-based build scripts (Gradle Kotlin DSL) or greenfield Kotlin/Android work where Gradle is the platform default.
- Android/Kotlin greenfield projects, where Gradle is the platform-standard build tool.

## Installation and setup
Install Maven via Homebrew on macOS (SDKMAN and tarball downloads are official equivalents):
```bash
brew install maven
mvn --version
```

## Configuration and usage
A minimal `pom.xml` skeleton (example coordinates):
```xml
<project>
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.example</groupId>
  <artifactId>hello</artifactId>
  <version>1.0.0</version>
</project>
```

## Limitations and trade-offs
- No native lockfile: transitive versions resolve per the nearest-definition rules, so use `dependencyManagement` and enforcer rules.
- Verbose XML and plugin-configuration inheritance slow large multi-module builds versus Gradle.
- Convention-driven, uniform lifecycle versus verbose XML POMs and slower builds than Gradle on large multi-module projects.

## Security and trust
- Build plugins run arbitrary code; pin every plugin version and mirror only to trusted repositories.
- Run OWASP dependency checks / OSV scans in CI; verify settings.xml has no untrusted mirrors.

## Version notes
- Maven ships 3.x maintenance releases alongside the 4.x line; exact latest stable minor was not recorded (see unknowns).
- Pin the Maven wrapper (`mvnw`) version per project for reproducible CI builds.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The apache/maven repository LICENSE states Apache Maven is distributed under the Apache License 2.0. | github.com/apache/maven/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Maven guides describe the POM project model, dependency management, and the standard build lifecycle. | maven.apache.org/guides/ | 2026-12-11 |

**Unknowns:** The exact latest stable Maven minor release (3.x vs 4.x line) was not recorded; check maven.apache.org/download before pinning.
