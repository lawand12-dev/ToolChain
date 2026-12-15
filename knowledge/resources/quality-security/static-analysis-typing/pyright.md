---
schema_version: 2.0.0
id: tech:pyright
record_revision: 3
kind: developer_tool
name: Pyright
aliases:
- pyright-langserver
- basedpyright-upstream
summary: Microsoft's fast static type checker for Python (written in TypeScript) with full language-server support, used by VS Code Pylance's open core and runnable as a CLI in CI.
primary_category: quality-security
subcategory: static-analysis-typing
tags:
- open-source
- typed
- python
- lsp
- cli-first
maintainer:
  name: Microsoft
  type: company
  url: https://microsoft.github.io/pyright/
external_ids:
  npm_package: pyright
  purl: pkg:npm/pyright
  github_repo: microsoft/pyright
  context7_id: /microsoft/pyright
links:
  official_site: https://microsoft.github.io/pyright/
  documentation: https://github.com/microsoft/pyright/blob/main/README.md
  repository: https://github.com/microsoft/pyright
  changelog: https://github.com/microsoft/pyright/releases
  security_advisories: https://github.com/microsoft/pyright/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source type checker (LICENSE.txt); Pylance's premium features are a separate VS Code offering.
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- Python
- TypeScript
software_status:
  state: active
  replaced_by: null
  note: Pyright 1.1.414 verified on 2026-12-11 from GitHub releases/latest; LICENSE.txt is MIT (GitHub license endpoint reports NOASSERTION; raw LICENSE.txt resolves to MIT).
verification:
  status: verified
  last_verified_at: '2026-12-15'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 1.1.414
  lts: null
  tracked_majors:
  - major: '1'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You want fast whole-program Python type checking in CI and editors, including strict mode, stub generation, and a language server.
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your codebase is untyped legacy Python and you need incremental adoption tooling more than checker speed (start with basic mode + mypy parity checks).
    evidence_ids:
    - ev-002
  - statement: You need Pylance-only premium features (some inference/reporting extras) in VS Code.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: Speed and editor integration with broad typing-spec conformance, traded against configuration complexity (pyrightconfig.json strictness knobs) vs mypy.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:mypy
  relation: alternative_to
  source_version_range: '>=1.1'
  target_version_range: '>=1.0'
  conditions: 'Static type checker alternative: Pyright is generally faster and stricter by default; mypy has a long incremental-adoption ecosystem.'
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:python
  relation: works_with
  source_version_range: '>=1.1'
  target_version_range: '>=3.10'
  conditions: Type-checks Python 3.x codebases via pyrightconfig.json / pyproject.toml [tool.pyright].
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:ruff
  relation: works_with
  source_version_range: '>=1.1'
  target_version_range: '>=0.9'
  conditions: 'Complementary gates: Ruff lints/formats while Pyright type-checks (ruff has no full type checker).'
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: 6.7
  permissions_required:
  - filesystem_read
  - network_outbound
  trust_notes: Pyright executes as a local analysis tool over your sources; declare dependencies via stub packages from PyPI (typeshed bundled) and pin versions — type stubs are supply-chain code too.
evidence:
- id: ev-001
  claim: Pyright 1.1.414 is the latest GitHub release of microsoft/pyright (2026-09-09) and its LICENSE.txt is the MIT License.
  source_url: https://github.com/microsoft/pyright/releases
  source_tier: tier1_official_primary
  version_scope: 1.1.414
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Pyright docs describe CLI/LSP usage, strict mode, type-checking rules, stub support, and pyrightconfig.json configuration.
  source_url: https://microsoft.github.io/pyright/#/getting-started
  source_tier: tier1_official_primary
  version_scope: 1.1.x
  observed_at: '2026-12-11'
- id: "ev-003"
  claim: "Official microsoft/pyright LICENSE.txt states the MIT License terms for the Pyright source code."
  source_url: "https://github.com/microsoft/pyright/blob/main/LICENSE.txt"
  source_tier: "tier1_official_primary"
  version_scope: null
  observed_at: "2026-12-15"
unknowns:
- Feature parity with the closed Pylance extension (some reports/inference) should be checked if your workflow depends on VS Code-only behavior.
spec:
  interface: cli
  install_methods:
  - npm
  - pip (pyright)
  - uvx
  - vscode_extension
  primary_workflows:
  - type-checking
  - language-server
  - stub-generation
  - ci-gating
  config_files:
  - pyrightconfig.json
  - pyproject.toml [tool.pyright]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: true
---

# Pyright

## Overview
Pyright is Microsoft's static type checker for Python, implemented in TypeScript. It provides a fast CLI checker plus a language server (the open core underlying VS Code's Pylance), targets the Python typing specification closely, and ships with bundled typeshed stubs. Configuration lives in `pyrightconfig.json` or `pyproject.toml`, with `--strict` enabling the full rule set for typed codebases.

## When to use
- CI type gates for Python services/libraries needing speed over large repos.
- Editor-integrated typing (hovertype, goto-def, auto-imports) via the Pyright/Pylance LSP.
- Gradual typing programmes: start in basic mode, tighten rules package by package.

## When to avoid
- Codebases that cannot yet tolerate a stricter checker — budget for annotation debt or start with mypy parity settings.
- Workflows depending on Pylance-only premium features.

## Installation and setup
```bash
npm install -D pyright@1.1.414
# or Python-native:
pip install "pyright==1.1.414"
npx pyright --version
```

## Configuration and usage
`pyrightconfig.json` at the repo root:

```json
{
  "include": ["src", "tests"],
  "exclude": ["**/node_modules", "**/__pycache__"],
  "typeCheckingMode": "strict",
  "pythonVersion": "3.12",
  "reportMissingImports": true,
  "reportUnnecessaryCast": true
}
```

```bash
npx pyright
npx pyright --outputjson | jq '.generalDiagnostics | length'
```

## Limitations and trade-offs
- Strict mode surfaces many trivial findings in legacy code — scope it per package.
- Some typing-spec corners are interpreted differently than mypy; expect a residue of `pyright: ignore` comments when both run.
- Pylance's closed extras (certain auto-inference) are not in this MIT build.

## Security and trust
- Pyright only reads sources and (optionally) downloads nothing beyond configured stub packages; pin `pyright` and stub packages in lockfiles.
- Treat third-party stub packages from PyPI as supply-chain inputs and review them like dependencies.

## Version notes
- `1.1.414` is the latest verified stable release (2026-09-09, observed 2026-12-11).
- Pyright releases frequently against the evolving typing spec; pin in devDependencies and bump deliberately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `1.1.414` and `MIT` license (LICENSE.txt) | GitHub microsoft/pyright releases + LICENSE.txt | 2026-12-11 |
| `ev-002` | CLI/LSP, strict mode, config, stub support | microsoft.github.io/pyright | 2026-12-11 |

**Unknowns:** Pylance-only feature parity should be checked for VS Code-centric workflows.
