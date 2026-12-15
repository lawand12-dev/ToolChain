---
schema_version: "2.0.0"
id: "tech:moment"
record_revision: 2
kind: "library"
name: "Moment.js"
aliases: ["Moment", "moment"]
summary: "Legacy JavaScript date library for parsing, validating, manipulating, and formatting dates across browsers and Node.js."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "frontend"]
maintainer: {name: "Moment.js contributors", type: "community", url: "https://momentjs.com"}
external_ids: {npm_package: "moment", purl: "pkg:npm/moment", github_repo: "moment/moment"}
links: {official_site: "https://momentjs.com", documentation: "https://momentjs.com/docs/", repository: "https://github.com/moment/moment", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source project."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["browser", "linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "maintenance"
  replaced_by: null
  note: "Legacy maintenance mode; the Moment team recommends alternatives such as date-fns, Day.js, or native Intl/Date APIs for new code."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.31.0"
  lts: null
  tracked_majors: [{"major": "2", "status": "current", "released_at": "2013-02-08"}]
fit:
  use_when:
    - {statement: "You maintain legacy code already built on Moment parsing, locales, and mutable chainable date objects.", evidence_ids: ["ev-002"]}
    - {statement: "You must reproduce existing Moment formatting behaviour exactly while planning a migration.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are starting new code; prefer date-fns, Day.js, or native Intl/Date APIs per the team's maintenance-mode guidance.", evidence_ids: ["ev-002"]}
    - {statement: "Bundle size matters and Moment's mutable-object plus locale model would ship unused weight.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Moment is familiar and battle-tested in legacy apps, but its mutability, size, and maintenance status make it a poor default for new work.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "conditional", conditions: "Moment ships TypeScript definitions consumed by TypeScript projects maintaining legacy date code.", evidence_ids: ["ev-002"]}
  - target_id: "tech:luxon"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Moment team recommends Luxon as an alternative for new projects; Moment remains for legacy maintenance."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:dayjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Moment team states Day.js may be considered as an alternative; Day.js differs in API and bundle approach."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Moment runs in-process and mutates date objects; validate parsed input strictly and do not trust format strings built from user data."
evidence:
  - {id: "ev-001", claim: "Moment.js is distributed under the MIT License in the moment/moment repository on GitHub.", source_url: "https://github.com/moment/moment/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Moment.js documentation describes parsing, manipulating, and formatting dates, and the project documents its legacy maintenance status.", source_url: "https://momentjs.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official moment/moment release 2.31.0 confirms latest stable version 2.31.0.", source_url: "https://github.com/moment/moment/releases/tag/2.31.0", source_tier: "tier1_official_primary", version_scope: "2.31.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official moment/moment releases page publishes the versioned release history used for tracked majors.", source_url: "https://github.com/moment/moment/releases", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-005", claim: "Official Moment project-status update names Luxon among libraries taking advantage of Intl and recommends alternatives to Moment for new projects.", source_url: "https://momentjs.com/news/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-006", claim: "Official Moment project-status update states Day.js reports IE8-and-higher compatibility and that users may wish to consider Day.js as an alternative.", source_url: "https://momentjs.com/news/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
unknowns:
  - "The Moment team places Moment.js in legacy maintenance mode and recommends alternatives (such as date-fns, Day.js, or native Intl/Date APIs) for new projects; migration scope per codebase was not pinned in this revision."
  - "Exact latest stable patch version was not verified in this revision; check the official Moment.js releases."
spec:
  package_ecosystem: "npm"
  package_name: "moment"
  install_command: "npm install moment"
  module_formats: ["cjs"]
  typescript_types: "bundled"
---

# Moment.js

## Overview
Moment.js is a legacy JavaScript date library for parsing, validating, manipulating, and formatting dates. Its mutable, chainable date objects and broad locale support made it ubiquitous, but the project is now in maintenance mode and its team recommends alternatives for new code.

## When to use
- Maintaining existing applications already built on Moment parsing, locales, and formatting.
- Reproducing legacy date behaviour exactly during a planned migration.

## When to avoid
- New projects: prefer date-fns, Day.js, or native Intl/Date APIs instead of Moment.
- Bundles where Moment's size and locale data are not needed.

## Installation and setup
```bash
npm install moment
```

## Configuration and usage
```typescript
import moment from "moment";

// Legacy maintenance only: prefer date-fns/Day.js/native Intl in new code.
const due = moment("2026-12-11").add(7, "days");
const label = due.format("YYYY-MM-DD");
const valid = moment("2026-12-11", "YYYY-MM-DD").isValid();
```

## Limitations and trade-offs
- Moment is familiar and battle-tested in legacy apps, but its mutability, size, and maintenance status make it a poor default for new work.
- Mutable objects make accidental mutation of shared dates easy; clone deliberately.
- Locale and timezone behaviour requires explicit configuration and testing.

## Security and trust
- Moment runs in-process and mutates date objects; validate parsed input strictly and do not trust format strings built from user data.
- Check `isValid()` after parsing; invalid dates otherwise propagate silently into formatted output.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Moment 2.x is the legacy maintenance line; the team recommends alternatives for new projects rather than steering users to new features.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Moment.js is distributed under the MIT License in the moment/moment repository on GitHub. | https://github.com/moment/moment/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Moment.js documentation describes parsing, manipulating, and formatting dates, and the project documents its legacy maintenance status. | https://momentjs.com/docs/ | 2026-12-11 |

**Unknowns:** The Moment team places Moment.js in legacy maintenance mode and recommends alternatives (such as date-fns, Day.js, or native Intl/Date APIs) for new projects; migration scope per codebase was not pinned in this revision. Exact latest stable patch version was not verified in this revision; check the official Moment.js releases.
