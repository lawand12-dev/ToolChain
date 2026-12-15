---
schema_version: "2.0.0"
id: "tech:grav"
record_revision: 2
kind: "framework"
name: "Grav CMS"
aliases: ["Grav"]
summary: "Open-source flat-file CMS powered by PHP, Markdown, and Twig for building fast content sites and API-first pages without a database."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "markdown", "api-first", "static-site"]
maintainer: {name: "Grav Team", type: "community", url: "https://getgrav.org"}
external_ids: {context7_id: "/getgrav/grav", github_repo: "getgrav/grav"}
links: {official_site: "https://getgrav.org", documentation: "https://learn.getgrav.org", repository: "https://github.com/getgrav/grav", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed open-source core; optional Grav Premium themes and plugins are paid separately, with current pricing not verified here."
  status: "unknown"
  evidence_ids: ["ev-001"]
  tiers:
    - name: Grav CMS
      price_usd_month: 0
      summary: Open-source, API-first flat-file CMS.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: null
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.2.44"
  lts: null
  tracked_majors:
    - major: '1'
      status: unknown
      released_at: "2018-06-20"
    - major: '2'
      status: current
      released_at: "2026-06-21"
fit:
  use_when:
    - {statement: "You want a fast flat-file PHP site from Markdown pages and Twig templates without operating a database.", evidence_ids: ["ev-002"]}
    - {statement: "Your editors can work from files or an admin plugin and Git-versioned content is valued.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need relational content tooling, multi-author workflows, or a database-backed headless API at scale.", evidence_ids: ["ev-002"]}
    - {statement: "Your stack is JavaScript/TypeScript and you do not want a PHP runtime to operate.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Flat-file content simplifies hosting and backups, but large or relational content models need plugins or a different CMS.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "Grav requires PHP 8.3 or higher per the official repository requirements.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:wordpress", relation: "alternative_to", status: "conditional", conditions: "WordPress is a database-backed CMS; Grav serves content from flat files on PHP.", evidence_ids: ["ev-002"]}
  - target_id: "tech:composer"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grav can be installed with Composer (composer create-project getgrav/grav) as one documented installation option alongside zip download."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Keep PHP and Grav plugins patched, avoid exposing admin to untrusted users, and treat uploaded media and Twig templates as trusted code only."
evidence:
  - {id: "ev-001", claim: "Grav core is distributed under the MIT License in the getgrav/grav repository on GitHub.", source_url: "https://github.com/getgrav/grav", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Grav documentation at learn.getgrav.org covers installation, content pages, Twig templating, plugins, admin, and configuration.", source_url: "https://learn.getgrav.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official getgrav/grav release 2.2.44 publishes version 2.2.44.", source_url: "https://github.com/getgrav/grav/releases/tag/2.2.44", source_tier: "tier1_official_primary", version_scope: "2.2.44", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official getgrav/grav releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/getgrav/grav/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:grav: pricing.tiers (source: https://getgrav.org/).'
    source_url: https://getgrav.org/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Grav installation documentation describes installing Grav with Composer via composer create-project getgrav/grav."
    source_url: "https://learn.getgrav.org/17/basics/installation"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Grav version was not verified in this revision; check the official Grav releases."
  - "Grav Premium pricing and plugin availability were not verified in this revision."
spec:
  domain: "flat_file_cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP server-rendered Twig templates from Markdown flat-file content with optional plugin API endpoints"
  install_command: "composer create-project getgrav/grav my-site"
  routing_model: "file_based"
  deployment_targets: ["linux", "macos", "windows", "cloud"]
  built_in_capabilities: ["flat_file_content", "admin_plugin", "twig_templating", "markdown"]
  starter_cli: null
---

# Grav CMS

## Overview
Grav CMS is a flat-file content management system powered by PHP, Markdown, and Twig. Content lives as structured Markdown files grouped in folders, themes render Twig templates, and plugins add admin tooling, forms, or API endpoints without a database requirement.

## When to use
- Documentation sites, blogs, and marketing pages that benefit from Git-versioned flat files.
- Small content sites where avoiding a database reduces operational burden.
- See the fit evidence IDs in the frontmatter for the documented basis of these conditions.

## When to avoid
- Relational content models, large multi-author editorial systems, or database-backed APIs.
- JavaScript-first stacks where adding a PHP runtime is unwanted complexity.

## Installation and setup
Create a Grav site with Composer, then install bundled dependencies:

```bash
composer create-project getgrav/grav my-site
cd my-site
bin/grav install
php -S localhost:8000 system/router.php
```

## Configuration and usage
A page is a Markdown file with YAML frontmatter under `user/pages/`. Example home page frontmatter and body:

```markdown
---
title: Home
---
# Welcome
Content served directly from this flat file.
```

## Limitations and trade-offs
- Flat files suit folder-sized content; querying large relational models is not Grav's strength.
- Twig templates and plugins are trusted PHP code and must be reviewed and patched.
- Optional premium themes and plugins add licence cost and vendor dependency.

## Security and trust
- Keep PHP and Grav plugins patched, avoid exposing admin to untrusted users, and treat uploaded media and Twig templates as trusted code only.
- Restrict file permissions on `user/` content and backups, and serve production sites over HTTPS.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Grav requires a recent PHP version; pin Grav, PHP, and plugin versions together and test upgrades in staging.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Grav core is distributed under the MIT License in the getgrav/grav repository on GitHub. | https://github.com/getgrav/grav | 2026-12-11 |
| `ev-002` | Official Grav documentation at learn.getgrav.org covers installation, content pages, Twig templating, plugins, admin, and configuration. | https://learn.getgrav.org | 2026-12-11 |

**Unknowns:** Exact latest stable Grav version was not verified in this revision; check the official Grav releases. Grav Premium pricing and plugin availability were not verified in this revision.
