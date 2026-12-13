---
schema_version: "2.0.0"
id: "tech:mkdocs-material"
record_revision: 2
kind: "framework"
name: "Material for MkDocs"
aliases: ["mkdocs-material", "Material theme for MkDocs"]
summary: "MIT-licensed documentation framework built on MkDocs: a Material Design theme and plugin set turning Markdown sources into a fast, searchable static documentation site."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source", "documentation", "static-site", "python", "full-text-search", "cli-first"]
maintainer:
  name: "Squidfunk"
  type: "community"
  url: "https://squidfunk.github.io/mkdocs-material/"
external_ids:
  github_repo: "squidfunk/mkdocs-material"
  pypi_package: "mkdocs-material"
  purl: "pkg:pypi/mkdocs-material"
  context7_id: "/squidfunk/mkdocs-material"
links:
  official_site: "https://squidfunk.github.io/mkdocs-material/"
  documentation: "https://squidfunk.github.io/mkdocs-material/getting-started/"
  repository: "https://github.com/squidfunk/mkdocs-material"
  changelog: "https://github.com/squidfunk/mkdocs-material/releases"
  security_advisories: "https://github.com/squidfunk/mkdocs-material/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source theme and plugins; some community plugins and sponsor extras are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "browser"]
languages: ["Python", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; 9.8.2 verified on 2026-12-11 via GitHub releases and PyPI."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "9.8.2"
  lts: null
  tracked_majors:
    - major: "9"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "Your project docs are Markdown and you want instant search, navigation, and a polished Material Design theme with minimal configuration."
      evidence_ids: ["ev-002"]
    - statement: "You prefer a Python/Docker toolchain and versioned documentation sets for libraries and CLIs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your docs site needs React/MDX components or tight integration with a JavaScript app; use Docusaurus instead."
      evidence_ids: ["ev-003"]
    - statement: "You need a full marketing site with arbitrary pages and CTAs rather than a documentation tree."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Fastest path from Markdown to a professional docs site, at the cost of the MkDocs plugin ceiling versus JS frameworks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:docusaurus"
    relation: "alternative_to"
    source_version_range: ">=9.0"
    target_version_range: null
    conditions: "Both generate documentation sites; Docusaurus is React/MDX-based, Material for MkDocs builds on the Python MkDocs generator."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vitepress"
    relation: "alternative_to"
    source_version_range: ">=9.0"
    target_version_range: null
    conditions: "Both are lightweight Markdown docs generators; VitePress is Vite/Vue-based, Material for MkDocs is MkDocs/Python-based."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:astro-starlight"
    relation: "alternative_to"
    source_version_range: ">=9.0"
    target_version_range: null
    conditions: "Both theme Markdown docs; Starlight rides the Astro web framework, Material for MkDocs is a standalone MkDocs theme."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: ">=9.0"
    target_version_range: ">=3.8"
    conditions: "Published as a Python package installed with pip or run via the official Docker image."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:markdown
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:gitpython
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: 5.6
  permissions_required: ["workspace_read_write", "outbound_network"]
  trust_notes: "MkDocs plugins execute at build time; pin mkdocs-material and plugins in requirements, and review third-party plugin code before enabling it in CI."
evidence:
  - id: "ev-001"
    claim: "Material for MkDocs 9.8.2 is published on GitHub and PyPI under the MIT license."
    source_url: "https://github.com/squidfunk/mkdocs-material/releases/tag/9.8.2"
    source_tier: "tier1_official_primary"
    version_scope: "9.8.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official getting-started guide describes Material for MkDocs as a documentation framework on MkDocs, installable with pip (mkdocs-material==9.*) or Docker."
    source_url: "https://squidfunk.github.io/mkdocs-material/getting-started/"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official site and repository present Material for MkDocs as a MkDocs theme providing navigation, search, and customization for project documentation."
    source_url: "https://squidfunk.github.io/mkdocs-material/"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for squidfunk/mkdocs-material lists the versioned release stream including 9.8.2."
    source_url: "https://github.com/squidfunk/mkdocs-material/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: colorama>=0.4 (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: jinja2>=3.1.6 (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:markdown for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: markdown>=3.8.1 (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: pygments>=2.20.0 (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: requests>=2.33.0 (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:gitpython for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: gitpython>=3.2.1; extra == "git" (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:mkdocs-material: PyPI requires_dist of mkdocs-material@9.8.2: pillow>=13.0.0; extra == "imaging" (source: https://pypi.org/pypi/mkdocs-material/json).'
    source_url: https://pypi.org/pypi/mkdocs-material/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Compatibility matrices between specific 9.8.x patches and third-party MkDocs plugins should be checked in each plugin's docs before pinning in production CI."
spec:
  domain: "documentation_static_site"
  primary_languages: ["Python", "Markdown"]
  rendering_or_execution_model: "Python static site generation: MkDocs renders Markdown to HTML with the Material theme, client-side search index"
  install_command: "pip install mkdocs-material==9.8.2"
  routing_model: "filesystem_docs_with_directory_urls"
  deployment_targets: ["github_pages", "gitlab_pages", "netlify", "cloudflare_pages", "static_hosts"]
  built_in_capabilities: ["instant_search", "navigation", "versioning", "code_annotations", "i18n"]
  starter_cli: "mkdocs new my-docs"
---

# Material for MkDocs

## Overview
Material for MkDocs is an MIT-licensed documentation framework built on the Python MkDocs static site generator. It ships a Material Design theme with instant client-side search, structured navigation, code annotations, tabs, and versioning support, plus a curated plugin ecosystem. Documentation authors write Markdown (with common extensions) and a `mkdocs.yml`; the framework renders a fast, accessible site deployable to any static host.

## When to use
- Library, CLI, and internal-tool documentation written in Markdown with nav/search/versioning needs.
- Python-centric teams that prefer pip/Docker builds and GitHub Pages deployment.
- Docs that need annotated code samples, content tabs, and API-cross-referencing plugins.

## When to avoid
- MDX/React-component-driven docs or sites sharing components with a JS application (choose Docusaurus or Starlight).
- Marketing pages and arbitrary landing pages beyond a documentation tree.

## Installation and setup
Install the pinned package into a virtual environment (or use the official Docker image):

```bash
pip install mkdocs-material==9.8.2
mkdocs --version
```

## Configuration and usage
Minimal `mkdocs.yml` plus content layout:

```yaml
site_name: My Project
theme:
  name: material
  features:
    - navigation.instant
    - navigation.tracking
markdown_extensions:
  - pymdownx.highlight
  - pymdownx.superfences
nav:
  - Home: index.md
  - Guide: guide.md
```

```bash
mkdocs serve        # local preview with live reload
mkdocs build --strict
```

## Limitations and trade-offs
- MkDocs plugin ecosystem is smaller than the JavaScript docs ecosystem; exotic features may need custom plugins.
- Theming beyond Material's design system means overriding templates, which couples upgrades to upstream changes.
- Search quality is client-side over the built index; very large doc sets need tuning or an external search service.

## Security and trust
- MkDocs plugins run arbitrary Python at build time; pin versions and audit plugins before enabling them in CI.
- The Docker image bundles a selected plugin set; extend it via a custom Dockerfile rather than floating tags.

## Version notes
- `9.8.2` is the latest verified stable release as of 2026-12-11 (GitHub release, MIT; PyPI `mkdocs-material 9.8.2` matches).
- Pin the exact package version in `requirements.txt`; minor upgrades can change theme markup and search behavior.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `9.8.2` and `MIT` license | GitHub release | 2026-12-11 |
| `ev-002` | Framework on MkDocs; pip/Docker install | Official getting started | 2026-12-11 |
| `ev-003` | Theme, navigation, and search positioning | Official site | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Compatibility between specific 9.8.x patches and third-party MkDocs plugins should be checked in each plugin's docs before pinning in production CI.
