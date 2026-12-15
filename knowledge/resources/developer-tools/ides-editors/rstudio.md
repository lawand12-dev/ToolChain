---
schema_version: "2.0.0"
id: "tech:rstudio"
record_revision: 2
kind: "developer_tool"
name: "RStudio"
aliases: ["Posit RStudio", "RStudio IDE"]
summary: "Posit's integrated development environment for R and Python data work, combining editing, execution panes, plots, and publishing tools for Shiny and Quarto."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["editor", "desktop", "cross-platform", "local-first", "extensible"]
maintainer:
  name: "Posit"
  type: "company"
  url: "https://posit.co/"
external_ids:
  github_repo: "rstudio/rstudio"
links:
  official_site: "https://posit.co/products/open-source/rstudio/"
  documentation: "https://docs.posit.co/ide/user/"
  repository: "https://github.com/rstudio/rstudio"
license:
  spdx: AGPL-3.0-only
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source core plus commercial Posit editions; exact licence terms were not pinned as one SPDX record here."
  status: "unknown"
  tiers:
    - name: Basic
      price_usd_month: null
      summary: Fixed monthly price and billing basis not shown; for individuals and small teams, supports up to 10 developers and 50 viewers with 3 package repositories, plus one production and one staging instance.
    - name: Enhanced
      price_usd_month: null
      summary: Fixed monthly price and billing basis not shown; includes Basic features, supports up to 100 developers and 500 viewers with 10 package repositories, and includes two production and two staging instances.
    - name: Advanced
      price_usd_month: null
      summary: Fixed monthly price and billing basis not shown; includes Enhanced features, unlimited product instances and package repositories, and supports as many developers and viewers as needed; Posit Team pricing is based on named users.
platforms: ["linux", "macos", "windows"]
languages: ["R", "C++", "Python"]
software_status:
  state: "active"
  note: "Posit's long-standing IDE for R data science, also supporting Python, Quarto, and Shiny workflows in open-source and commercial editions."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.11.1"
  tracked_majors:
    - major: "2026"
      status: "current"
      released_at: null
fit:
  use_when:
    - {statement: "Your daily work is R analysis — scripts, notebooks, plots, and packages — and you want an IDE shaped around it.", evidence_ids: ["ev-002"]}
    - {statement: "You publish reproducible reports with Quarto/R Markdown or Shiny apps from the same environment you analyse in.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your work is general software engineering across many languages; VS Code or a polyglot IDE fits better than an R-centric tool.", evidence_ids: ["ev-002"]}
    - {statement: "You need a headless server-only workflow; RStudio Server or plain RScript/Quarto CLI fits deployment better than the desktop IDE.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "The deepest R-first IDE experience, traded against a narrower language focus and edition differences between the open-source core and Posit commercial builds.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:vscode", relation: "alternative_to", conditions: "Both are code editors with debugging and terminals; RStudio is purpose-built for R data work, VS Code is a general-purpose editor.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:python", relation: "works_with", conditions: "RStudio integrates Python via reticulate and supports Python notebooks, so R and Python analysis meet in one IDE.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:git", relation: "works_with", conditions: "RStudio integrates Git version control for R projects.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "RStudio executes R and Python code locally with your privileges; package installs from CRAN/GitHub are code execution, so review packages and project .Rprofile/output settings in untrusted clones."
evidence:
  - {id: "ev-001", claim: "Posit presents RStudio on its official site as an integrated development environment for R, with open-source and commercial editions.", source_url: "https://github.com/rstudio/rstudio", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official RStudio documentation documents RStudio's official product/documentation surface.", source_url: "https://docs.posit.co/ide/user/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Plans section: Open Source Edition listed Free under AGPL v3, and RStudio Desktop Pro described as a commercial license for organizations that cannot use AGPL software; no amount in highlights. (accessed 2026-12-12).", "source_url": "https://posit.co/products/open-source/rstudio", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 2026.11.1 confirmed via Posit RStudio docs landing: 'You are viewing version 2026.11.1. Verify that this is the latest version.' (official repo tag v2026.11.1+204 agrees). (accessed 2026-12-12).", "source_url": "https://docs.posit.co/ide/user/", "source_tier": "tier1_official_primary", "version_scope": "2026.11.1", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official COPYING file in rstudio/rstudio states RStudio is licensed under the AGPLv3 terms included in the file."
    source_url: "https://raw.githubusercontent.com/rstudio/rstudio/main/COPYING"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:rstudio: pricing.tiers (source: https://posit.co/pricing).'
    source_url: https://posit.co/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check posit.co before citing one."
  - "No single SPDX identifier is recorded here; RStudio editions mix open-source and commercial terms, so check Posit licensing before redistribution."
spec:
  interface: "gui"
  install_methods: ["installer"]
  primary_workflows: ["r_scripting", "data_analysis", "shiny_app_development", "rmarkdown_authoring"]
  config_files: ["~/.config/rstudio/", "~/.Rprofile"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# RStudio

## Overview
RStudio is the integrated development environment from Posit (formerly RStudio, Inc.) for working in R, with first-class support for Python, Quarto, and R Markdown. Its panes — source editor, console/environment, plots/help/output, and history/files — are arranged around interactive data analysis: run lines or chunks, inspect objects, render documents, and publish Shiny applications. An open-source desktop edition sits alongside Posit's commercial and server editions.

## When to use
- Your daily work is R analysis — scripts, notebooks, plots, and packages — and you want an IDE shaped around it.
- You publish reproducible reports with Quarto/R Markdown or Shiny apps from the same environment you analyse in.

## When to avoid
- Your work is general software engineering across many languages; VS Code or a polyglot IDE fits better than an R-centric tool.
- You need a headless server-only workflow; RStudio Server or plain RScript/Quarto CLI fits deployment better than the desktop IDE.

## Installation and setup
Install RStudio with the package manager for your platform:
```bash
# Download the installer for your OS from posit.co, then verify the Rsession works:
Rscript -e "sessionInfo()"
```

## Configuration and usage
IDE options persist per user; project-level behaviour comes from `.Rprofile` and project files, which execute on startup:
```bash
Rscript -e "'hello from R'"
# In RStudio: Tools > Global Options for interpreter, appearance, and package settings
```

## Limitations and trade-offs
- R-centric by design: general polyglot development across many languages is better served by VS Code or a language-specific IDE.
- Edition split matters: some enterprise features (server management, auditing) are commercial-only.
- Project `.Rprofile` files auto-execute; tidied defaults do not remove that trust decision when opening foreign projects.

## Security and trust
- Opening an untrusted RStudio project can run `.Rprofile` and package code; inspect startup files before trusting a clone.
- Posit commercial/server deployments handle user sessions server-side; apply the same auth and isolation as any shared dev server.

## Version notes
- Exact latest stable release was not pinned for this record; check posit.co product downloads for the current release.
- Licence terms differ by edition (open-source core vs commercial); no single SPDX identifier is pinned in this record.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | RStudio repository and editions | github.com | 2026-12-11 |
| `ev-002` | Official RStudio documentation | docs.posit.co | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check posit.co before citing one. No single SPDX identifier is recorded here; RStudio editions mix open-source and commercial terms, so check Posit licensing before redistribution.
