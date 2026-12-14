---
schema_version: "2.0.0"
id: "tech:sphinx"
record_revision: 1
kind: "developer_tool"
name: "Sphinx"
aliases: ["Sphinx docs"]
summary: "Python documentation generator that builds reStructuredText/MyST projects into HTML, PDF, and other formats with cross-references, extensions, and API doc support."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "python", "static-site", "cli-first", "local-first"]
maintainer:
  name: "Sphinx contributors"
  type: "community"
  url: "https://www.sphinx-doc.org"
external_ids:
  github_repo: "sphinx-doc/sphinx"
  pypi_package: "Sphinx"
links:
  official_site: "https://www.sphinx-doc.org/en/master/"
  documentation: "https://www.sphinx-doc.org/en/master/usage/"
  repository: "https://github.com/sphinx-doc/sphinx"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause-licensed open-source software."
  status: "verified"
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Reference Python documentation builder, actively maintained and standard for Python project docs and autodoc API references."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.2.0"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2008-03-21'
    - major: '1'
      status: eol
      released_at: '2010-07-23'
      snapshot_path: "knowledge/versions/tech-sphinx/1.md"
      migration_url: "https://pypi.org/pypi/Sphinx/json"
    - major: '2'
      status: eol
      released_at: '2019-03-28'
      snapshot_path: "knowledge/versions/tech-sphinx/2.md"
      migration_url: "https://pypi.org/pypi/Sphinx/json"
    - major: '3'
      status: eol
      released_at: '2020-04-05'
      snapshot_path: "knowledge/versions/tech-sphinx/3.md"
      migration_url: "https://pypi.org/pypi/Sphinx/json"
    - major: '4'
      status: eol
      released_at: '2021-05-09'
      snapshot_path: "knowledge/versions/tech-sphinx/4.md"
      migration_url: "https://pypi.org/pypi/Sphinx/json"
    - major: '5'
      status: eol
      released_at: '2022-05-29'
      snapshot_path: "knowledge/versions/tech-sphinx/5.md"
      migration_url: "https://pypi.org/pypi/Sphinx/json"
    - major: '6'
      status: eol
      released_at: '2022-12-29'
      snapshot_path: "knowledge/versions/tech-sphinx/6.md"
      migration_url: "https://pypi.org/pypi/Sphinx/json"
    - major: '7'
      status: unknown
      released_at: '2023-04-29'
    - major: '8'
      status: unknown
      released_at: '2024-07-29'
    - major: '9'
      status: current
      released_at: '2025-11-30'
fit:
  use_when:
    - {statement: "You document a Python library and want autodoc API pages, cross-references, and intersphinx links to other projects.", evidence_ids: ["ev-002"]}
    - {statement: "You need rigorous structured documentation (reStructuredText/MyST) built to HTML or PDF in CI.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your docs are Markdown-only prose with no API reference needs; MkDocs Material or mdBook are lighter fits.", evidence_ids: ["ev-002"]}
    - {statement: "You want a JavaScript docs framework with interactive components; Sphinx outputs traditional generated documents.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The most capable Python-native documentation builder with a deep extension ecosystem, traded against reStructuredText complexity and a heavier legacy-config surface.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:mkdocs-material", relation: "alternative_to", conditions: "Both generate documentation sites; Sphinx (Python, RST/MyST, autodoc) targets API-heavy project docs, MkDocs Material targets Markdown-first prose sites.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "Sphinx runs on Python and its autodoc extension imports Python packages directly to generate API reference pages.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:defusedxml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "Sphinx extensions and autodoc import your package code during builds; only build trusted source trees in CI, and pin extension versions like any build dependency."
evidence:
  - {id: "ev-001", claim: "The official sphinx-doc/sphinx repository publishes Sphinx under the BSD 3-Clause licence terms.", source_url: "https://github.com/sphinx-doc/sphinx", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Sphinx's official documentation covers building projects, extensions, autodoc, and HTML/PDF output from reStructuredText sources.", source_url: "https://www.sphinx-doc.org/en/master/usage/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms Sphinx latest stable version 9.2.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/Sphinx/json","source_tier":"tier2_registry_advisory","version_scope":"9.2.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:sphinx: versions.tracked_majors (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: Jinja2>=3.1 (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: Pygments>=2.19 (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: docutils<0.24,>=0.21 (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: requests>=2.32.5 (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: packaging>=25.0 (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: colorama>=0.4.6; sys_platform == "win32" (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:defusedxml for tech:sphinx: PyPI requires_dist of Sphinx@9.2.0: defusedxml>=0.7.1; extra == "test" (source: https://pypi.org/pypi/Sphinx/json).'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/Sphinx/json). pypi releases: major 0 last published 2010-06-05; major 2 first published 2019-02-17; zero publishes since || pypi releases: major 1 las…'
    source_url: https://pypi.org/pypi/Sphinx/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check sphinx-doc.org before citing one."
  - "Third-party extension quality and maintenance vary widely; pin extensions in your docs requirements file."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx"]
  primary_workflows: ["python_api_documentation", "rst_and_myst_building", "html_and_pdf_publishing", "cross_reference_docs"]
  config_files: ["docs/conf.py", "docs/index.rst"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Sphinx

## Overview
Sphinx is the Python documentation generator: it turns reStructuredText (and MyST Markdown) sources into HTML, PDF via LaTeX, ePub, and other formats, with a rich cross-referencing system, an extension ecosystem, and autodoc that generates API pages from docstrings. It is the reference backend for Python project documentation (CPython itself is built with it) and the natural choice when documentation must track a Python codebase precisely.

## When to use
- You document a Python library and want autodoc API pages, cross-references, and intersphinx links to other projects.
- You need rigorous structured documentation (reStructuredText/MyST) built to HTML or PDF in CI.

## When to avoid
- Your docs are Markdown-only prose with no API reference needs; MkDocs Material or mdBook are lighter fits.
- You want a JavaScript docs framework with interactive components; Sphinx outputs traditional generated documents.

## Installation and setup
Install Sphinx with the package manager for your platform:
```bash
pip install sphinx
sphinx-build --version
```

## Configuration and usage
A Sphinx project is anchored by `conf.py` beside the master document (`index.rst`); build with warnings as errors in CI:
```bash
sphinx-quickstart docs --no-input -p MyProject -a 'Docs Team'
sphinx-build -b html -W docs docs/_build/html
```

## Limitations and trade-offs
- reStructuredText is powerful but steeper than Markdown; MyST narrows but does not remove the gap.
- Extension ecosystem is large and uneven: deprecated extensions and old themes are common compatibility traps.
- PDF output drags in a LaTeX toolchain; HTML-only projects should not pay that installation cost.

## Security and trust
- autodoc imports and executes your package's module code during builds; never build untrusted forks in privileged CI.
- Extensions are Python code with build privileges; pin them in requirements and review new docs dependencies.

## Version notes
- Exact latest stable release was not pinned for this record; check sphinx-doc.org release notes for the current release.
- Sphinx is BSD-3-Clause licensed; extension and theme releases are independent, so pin the full docs dependency set.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Sphinx repository and licence | github.com | 2026-12-11 |
| `ev-002` | Official Sphinx documentation | sphinx-doc.org | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check sphinx-doc.org before citing one. Third-party extension quality and maintenance vary widely; pin extensions in your docs requirements file.
