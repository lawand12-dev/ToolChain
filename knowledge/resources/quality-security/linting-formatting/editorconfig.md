---
schema_version: "2.0.0"
id: "tech:editorconfig"
record_revision: 1
kind: "developer_tool"
name: "EditorConfig"
aliases: ["editorconfig-spec"]
summary: "EditorConfig is an open file format (.editorconfig) that IDE/editor plugins read to apply consistent charset, line endings, indentation, and trailing-whitespace settings across editors."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "open-standard", "formatting", "editor", "local-first", "cross-platform"]
maintainer:
  name: "EditorConfig contributors"
  type: "community"
  url: "https://editorconfig.org"
links:
  official_site: "https://editorconfig.org"
  documentation: "https://spec.editorconfig.org/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: BSD-2-Clause
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Free open specification implemented by editors and core libraries; individual core-library licences vary and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["INI"]
software_status:
  state: "active"
  replaced_by: null
  note: "The .editorconfig file sets properties (indent_style/size, end_of_line, charset, trim_trailing_whitespace, insert_final_newline); editors with plugins apply them on open."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 0.17.2
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "A multi-editor team wants one checked-in .editorconfig setting baseline whitespace/encoding behaviour without per-editor settings files."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Enforcing code style in CI (formatters/linters do that) or editors without EditorConfig support where settings silently no-op."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One tiny universal config for editor behaviour, balanced against no enforcement and implementation variance between editors."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:prettier"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Keep Prettier as CI formatter of record while .editorconfig aligns editor whitespace behaviour."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:biome"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair .editorconfig editor defaults with Biome formatting/linting enforced in CI."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read"]
  trust_notes: "EditorConfig is inert data read by editors; it grants no execution, but editor plugins parsing it still run locally-trusted code."
evidence:
  - id: "ev-001"
    claim: "EditorConfig is an open specification published by the EditorConfig project (editorconfig.org/spec); no single SPDX licence is pinned for the specification here."
    source_url: "https://spec.editorconfig.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official EditorConfig documentation describes the .editorconfig file format, sections/globs, and supported properties such as indentation, charset, and line endings."
    source_url: "https://editorconfig.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:editorconfig: versions.latest_stable (source: https://spec.editorconfig.org/).'
    source_url: https://spec.editorconfig.org/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:editorconfig: license.spdx (source: https://raw.githubusercontent.com/editorconfig/specification/master/LICENSE).'
    source_url: https://raw.githubusercontent.com/editorconfig/specification/master/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Licences of individual EditorConfig core libraries/plugins vary and were not pinned here; check the implementation you ship."
  - "Property support varies by editor/plugin; verify each property in each editor your team uses."
spec:
  interface: "cli"
  install_methods: ["editor_plugin", "core_library"]
  primary_workflows: ["editor_configuration"]
  config_files: [".editorconfig"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# EditorConfig

## Overview
EditorConfig defines a small INI-style file, `.editorconfig`, placed in a repository root. Editors and IDEs with EditorConfig plugins read the nearest matching sections (glob patterns) and apply properties such as `indent_style`, `indent_size`, `end_of_line`, `charset`, `trim_trailing_whitespace`, and `insert_final_newline` when editing files, regardless of editor brand.

## When to use
- Mixed-editor teams aligning basic whitespace/encoding defaults with one checked-in file.
- Repos where spurious line-ending/indent churn comes from differing local editor settings.

## When to avoid
- As a CI style gate; EditorConfig has no formatter/linter and cannot fail a build.
- Editors lacking plugin support, where the file is silently ignored.

## Installation and setup
Add `.editorconfig` at the repository root and enable the plugin in your editor:

```bash
printf '[*]\ncharset = utf-8\nend_of_line = lf\nindent_style = space\nindent_size = 2\n' > .editorconfig
```

Most modern IDEs support EditorConfig natively or via a bundled/official plugin; verify per editor.

## Configuration and usage
Scope properties by glob section:

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true

[*.py]
indent_style = space
indent_size = 4

[Makefile]
indent_style = tab
```

Keep language formatters (Prettier/Biome/Ruff) authoritative in CI; treat EditorConfig as editor ergonomics.

## Limitations and trade-offs
- No enforcement: files can still be committed non-conforming from unsupported editors or scripts.
- Property/glob support differs subtly between core implementations and editor plugins.

## Security and trust
- `.editorconfig` is passive data; risk comes from the editor plugins that parse and apply it.
- Review property changes like any config change if your editor automation acts on them.

## Version notes
- The specification evolves properties gradually; check the spec changelog before relying on newer keys across all editors.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | EditorConfig is an open specification published by the EditorConfig project; no single SPDX licence is pinned for the specification here. | https://spec.editorconfig.org/ | 2026-12-11 |
| `ev-002` | Official EditorConfig documentation describes the .editorconfig file format, sections/globs, and supported properties. | https://editorconfig.org/ | 2026-12-11 |

**Unknowns:** Licences of individual EditorConfig core libraries/plugins vary and were not pinned here; check the implementation you ship. Property support varies by editor/plugin; verify each property in each editor your team uses.
