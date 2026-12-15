---
schema_version: "2.0.0"
id: "tech:typo3"
record_revision: 2
kind: "framework"
name: "TYPO3"
aliases: ["TYPO3 CMS"]
summary: "Enterprise PHP content management system framework providing structured content, backend editing, extensions, and multi-site publishing for large websites."
primary_category: "application-engineering"
subcategory: "cms-content-platforms"
tags: ["open-source", "self-hosted", "fullstack", "ssr", "gpl", "extensible"]
maintainer: {name: "TYPO3 contributors", type: "community", url: "https://typo3.org"}
external_ids: {github_repo: "TYPO3/typo3"}
links: {official_site: "https://typo3.org", documentation: "https://docs.typo3.org", repository: "https://github.com/TYPO3/typo3", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "GPL-2.0-or-later"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "GPL-2.0-or-later licensed open-source project; comply with GPL terms when distributing modified TYPO3 code."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["PHP"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "TYPO3 follows an LTS-oriented maintenance cadence; confirm the current supported LTS line before committing to a project."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "14.3.13"
  lts: null
  tracked_majors: [{"major": "14", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You run a large multi-site or enterprise website in PHP and need TYPO3's backend, extensions, and permissions model.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer a GPL enterprise CMS with long-term releases and a structured content backend over a blogging platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need a lightweight single-site CMS or a headless-only API product without backend editing.", evidence_ids: ["ev-002"]}
    - {statement: "Your team cannot staff TYPO3's PHP backend and extension ecosystem.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "TYPO3 scales to complex publishing operations, traded against specialist knowledge and heavier platform operations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:php", relation: "requires", status: "verified", conditions: "TYPO3 CMS is a PHP application installed and run with Composer on a PHP web server.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:drupal", relation: "alternative_to", status: "conditional", conditions: "Drupal is an enterprise PHP CMS framework with a different module and entity model; TYPO3 centres on its backend page and content structure.", evidence_ids: ["ev-002"]}
  - target_id: "tech:wordpress"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "TYPO3 and WordPress are both PHP content management systems; TYPO3 targets enterprise sites with structured content while WordPress focuses on publishing and plugins."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Packagist"
  openssf_scorecard: null
  permissions_required: ["network_socket", "persistent_storage"]
  trust_notes: "Protect the TYPO3 backend with strong accounts and roles, keep TYPO3 and extensions patched under GPL terms, and back up database and fileadmin content."
evidence:
  - {id: "ev-001", claim: "TYPO3 CMS is distributed under the GNU General Public License v2.0 or later in the TYPO3/typo3 repository on GitHub.", source_url: "https://github.com/TYPO3/typo3/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official TYPO3 documentation covers Composer installation, backend editing, Fluid templates, extensions, and site management.", source_url: "https://docs.typo3.org", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 14.3.13 confirmed via Official TYPO3 GitHub tags page: newest tag is v14.3.13, above v13.4.41 (the parallel 13.4 LTS maintenance branch) and v14.3.12. (accessed 2026-12-12).", "source_url": "https://github.com/TYPO3/typo3/tags", "source_tier": "tier1_official_primary", "version_scope": "14.3.13", "observed_at": "2026-12-12"}
unknowns:
  - "Exact latest stable patch version and current LTS line were not verified in this revision; check official TYPO3 releases."
  - "TYPO3 extension ecosystem maintenance per extension was not pinned here."
spec:
  domain: "cms"
  primary_languages: ["PHP"]
  rendering_or_execution_model: "PHP request-response rendering pages with Fluid templates and backend editing"
  install_command: "composer create-project typo3/cms-base-distribution my-site"
  routing_model: "template_routing"
  deployment_targets: ["php_fpm", "apache", "nginx", "docker"]
  built_in_capabilities: ["backend_admin", "fluid_templates", "extensions", "multi_site"]
  starter_cli: "composer create-project typo3/cms-base-distribution my-site"
---

# TYPO3

## Overview
TYPO3 is an enterprise content management system written in PHP and released under the GPL. It provides a structured backend editor, page and content-tree modelling, Fluid templates, a large extension ecosystem, workflows, and multi-site management for large websites.

Its LTS-oriented release cadence targets institutions that value long support windows over rapid feature churn.

## When to use
- Enterprise and public-sector sites with complex multi-editor publishing.
- Multi-site platforms needing structured content, permissions, and extensions.

## When to avoid
- Small sites or blogs that need a lighter CMS surface.
- Headless-only products that do not need a backend editing experience.

## Installation and setup
```bash
composer create-project typo3/cms-base-distribution my-site
cd my-site
```

## Configuration and usage
Render a content heading with a Fluid template partial:

```html
{!-- Fluid partial --}
<h1>{data.title}</h1>
<p>{data.body}</p>
```

## Limitations and trade-offs
- Specialist TYPO3 knowledge is required for backend, TypoScript/Fluid, and extension work.
- Platform operations include PHP hosting, database, caching, and extension updates.
- LTS cadence means new platform features arrive deliberately rather than continuously.

## Security and trust
- Restrict backend accounts by role and keep TYPO3, extensions, and PHP patched.
- Back up the database and fileadmin storage and serve the backend over HTTPS.
- License claims are evidenced by ev-001 and product claims are evidenced by ev-002.

## Version notes
- TYPO3 follows LTS-oriented major releases; pin an LTS line and plan upgrades before its window ends.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | TYPO3 CMS is distributed under the GNU General Public License v2.0 or later in the TYPO3/typo3 repository on GitHub. | https://github.com/TYPO3/typo3/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official TYPO3 documentation covers Composer installation, backend editing, Fluid templates, extensions, and site management. | https://docs.typo3.org | 2026-12-11 |

**Unknowns:** Exact latest stable patch version and current LTS line were not verified in this revision; check official TYPO3 releases. TYPO3 extension ecosystem maintenance per extension was not pinned here.
