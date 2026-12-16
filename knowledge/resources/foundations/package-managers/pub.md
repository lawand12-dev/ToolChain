---
schema_version: "2.0.0"
id: "tech:pub"
record_revision: 2
kind: "runtime_toolchain"
name: "Pub (Dart)"
aliases: []
summary: "Dart package manager resolving pub.dev dependencies declared in pubspec.yaml, managing the pub cache, and producing reproducible pubspec.lock builds."
primary_category: "foundations"
subcategory: "package-managers"
tags: ["open-source", "dart", "package-manager", "cli-first", "cross-platform"]
maintainer: {"name": "Dart Team (Google)", "type": "company", "url": "https://dart.dev"}
external_ids: {"github_repo": "dart-lang/pub"}
links:
  official_site: "https://dart.dev/tools/pub"
  documentation: "https://dart.dev/tools/pub/cmd/pub-get"
  repository: "https://github.com/dart-lang/pub"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "BSD-3-Clause", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "BSD-3-Clause licensed open-source tool.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["Dart"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ships with the Dart SDK (`dart pub`) and powers Flutter's package resolution too."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-16", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": null, "lts": null, "tracked_majors": []}
fit:
  use_when:
    - statement: "You build Dart or Flutter packages/apps and need pub.dev dependency resolution, version solving, and publishing from pubspec.yaml."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You work outside Dart/Flutter; Pub only resolves Dart packages and has no role in other ecosystems' builds."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Integrated solving/publishing with the SDK versus Dart-only scope and hosted-workspace limitations versus larger monorepo tools."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:dart", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pub is part of the Dart SDK and resolves the dependencies in a Dart package's pubspec.yaml.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:flutter", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Flutter delegates Dart package resolution to Pub for apps and plugins using pubspec.yaml.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": null, "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Pub packages run tooling hooks at publish/activation time; commit pubspec.lock for apps and verify publishers on pub.dev."}
evidence:
  - {"id": "ev-001", "claim": "The dart-lang/pub repository LICENSE states Pub is distributed under the BSD 3-clause license.", "source_url": "https://github.com/dart-lang/pub/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Dart documentation describes Pub as the package manager for Dart applications and shared packages using pubspec.yaml.", "source_url": "https://dart.dev/tools/pub/cmd/pub-get", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "The repository README on the main branch states 'Pub is the package manager for Dart' and links the pub tool documentation at dart.dev/tools/pub/cmd.", "source_url": "https://github.com/dart-lang/pub/blob/main/README.md", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-16"}
  - {"id": "ev-004", "claim": "The Dart packages documentation describes using the pub package manager to get packages from pub.dev, the local filesystem, or Git repositories, with pubspec.yaml and dart pub get.", "source_url": "https://dart.dev/tools/pub/packages", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-16"}
unknowns:
  - "The exact latest stable Pub release tracks Dart SDK releases; no independent latest_stable is recorded — check Dart SDK releases before pinning."
spec:
  role: "package_manager"
  target_languages: ["Dart"]
  install_methods: ["bundled_with_dart_sdk", "flutter_sdk"]
  lockfile_formats: ["pubspec.lock"]
  supported_specs: ["pub.dev hosted packages", "pubspec.yaml", "path/git dependencies"]
  native_targets: ["linux-x64", "linux-arm64", "darwin-arm64", "windows-x64"]
---

# Pub (Dart)

## Overview
Pub is the official package manager shipped with the Dart SDK. Packages declare dependencies, SDK constraints, and executables in `pubspec.yaml`; `dart pub get` solves a compatible version set from pub.dev (or path/git sources), caches packages, generates Dart entrypoints, and writes `pubspec.lock`. Flutter uses the same solver for app and plugin dependencies.

## When to use
- You build Dart or Flutter packages/apps and need pub.dev dependency resolution, version solving, and publishing from pubspec.yaml.
- Dart CLI/library packages and Flutter apps/plugins resolving hosted dependencies.

## When to avoid
- You work outside Dart/Flutter; Pub only resolves Dart packages and has no role in other ecosystems' builds.
- Non-Dart builds and polyglot monorepos needing cross-language dependency graphs.

## Installation and setup
Pub ships with the Dart SDK; verify it with:
```bash
dart --version
dart pub --version
```

## Configuration and usage
A minimal `pubspec.yaml`, resolved with `dart pub get`:
```yaml
name: hello
description: Sample package.
environment:
  sdk: ^3.0.0
dependencies:
  collection: ^1.18.0
```

## Limitations and trade-offs
- Version solving is Dart-only; polyglot repos still need external tooling for other languages.
- Hosted publishing assumes pub.dev practices (verified publishers, examples) that library authors must maintain.
- Integrated solving/publishing with the SDK versus Dart-only scope and hosted-workspace limitations versus larger monorepo tools.

## Security and trust
- Commit `pubspec.lock` for applications and use `dart pub get --offline` caches deliberately in locked-down CI.
- Review new pub.dev publishers before depending on them; activated packages run code with your permissions.

## Version notes
- Pub versions track Dart SDK releases rather than an independent scheme; no independent latest_stable is recorded (see unknowns).
- Pin the Dart SDK constraint in `pubspec.yaml` (`sdk: ^3.x`) so solver behaviour is reproducible across machines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The dart-lang/pub repository LICENSE states Pub is distributed under the BSD 3-clause license. | github.com/dart-lang/pub/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Dart documentation describes Pub as the package manager for Dart applications and shared packages using pubspec.yaml. | dart.dev/tools/pub/cmd/pub-get | 2026-12-11 |

**Unknowns:** The exact latest stable Pub release tracks Dart SDK releases; no independent latest_stable is recorded — check Dart SDK releases before pinning.
