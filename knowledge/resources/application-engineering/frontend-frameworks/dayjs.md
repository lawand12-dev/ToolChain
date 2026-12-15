---
schema_version: "2.0.0"
id: "tech:dayjs"
record_revision: 2
kind: "library"
name: "Day.js"
aliases: ["dayjs"]
summary: "Fast, lightweight JavaScript date library with a Moment-compatible API for parsing, manipulation, formatting, and plugins, weighing about 2 KB."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend", "performance"]
maintainer: {name: "iamkun and Day.js contributors", type: "community", url: "https://day.js.org"}
external_ids: {context7_id: "/iamkun/dayjs", npm_package: "dayjs", purl: "pkg:npm/dayjs", github_repo: "iamkun/dayjs"}
links: {official_site: "https://day.js.org", documentation: "https://day.js.org/docs/en/installation", repository: "https://github.com/iamkun/dayjs", changelog: null, pricing: null, security_advisories: null}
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
languages: ["JavaScript", "TypeScript"]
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
  latest_stable: "1.11.23"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2018-04-10"
    - major: '2'
      status: unknown
      released_at: "2022-04-29"
fit:
  use_when:
    - {statement: "You want a Moment-compatible chainable date API at roughly 2 KB, with immutable objects and a plugin system.", evidence_ids: ["ev-002"]}
    - {statement: "You are migrating from Moment and want familiar parse/format/manipulate calls without Moment's weight.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You prefer explicit pure functions and composability over a chainable date object (date-fns territory).", evidence_ids: ["ev-002"]}
    - {statement: "You need a required Day.js plugin that is unmaintained for your target version; verify plugin status first.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Day.js trades Moment's breadth for a tiny core plus plugins, so advanced locales and timezone behaviour depend on the plugins you enable.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "Day.js ships with TypeScript types used by TypeScript date-handling code.", evidence_ids: ["ev-002"]}
  - target_id: "tech:moment"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Day.js README positions Day.js as a 2kB alternative to Moment.js with a largely Moment-compatible API."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:date-fns"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Day.js (chainable Moment-compatible object) and date-fns (pure modular functions) are alternative date libraries with different API styles."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "Day.js runs in-process; validate parsed input and plugin-supplied format data from untrusted sources before use."
evidence:
  - {id: "ev-001", claim: "Day.js is distributed under the MIT License in the iamkun/dayjs repository on GitHub.", source_url: "https://github.com/iamkun/dayjs/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Day.js documentation describes a fast, lightweight date library with a Moment-compatible API, plugins, and installation guides.", source_url: "https://day.js.org/docs/en/installation", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official iamkun/dayjs release v1.11.23 confirms latest stable version 1.11.23.", source_url: "https://github.com/iamkun/dayjs/releases/tag/v1.11.23", source_tier: "tier1_official_primary", version_scope: "1.11.23", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official iamkun/dayjs releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/iamkun/dayjs/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Day.js README describes Day.js as a fast 2kB alternative to Moment.js with the same modern API and a largely Moment.js-compatible API."
    source_url: "https://github.com/iamkun/dayjs/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official date-fns README describes date-fns as a modular, immutable date utility toolset (like Lodash for dates)."
    source_url: "https://github.com/date-fns/date-fns/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official Day.js releases."
  - "Individual plugin maturity and version alignment were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "dayjs"
  install_command: "npm install dayjs"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# Day.js

## Overview
Day.js is a fast, lightweight JavaScript date library with a familiar, Moment-compatible API. Its immutable core weighs about 2 KB and gains locales, timezones, and advanced formatting through an extensible plugin system.

## When to use
- Moment-style parsing, manipulation, and formatting without Moment's bundle weight.
- Migrations from Moment where chainable API familiarity lowers churn.

## When to avoid
- Codebases preferring pure-function date helpers (date-fns) over a chainable object.
- Requirements needing an unmaintained plugin; verify plugin status for your version first.

## Installation and setup
```bash
npm install dayjs
```

## Configuration and usage
```typescript
import dayjs from "dayjs";

const due = dayjs("2026-12-11").add(7, "day");
const label = due.format("YYYY-MM-DD");
const valid = dayjs("2026-12-11").isValid();
```

Enable plugins such as utc/timezone explicitly when timezone behaviour is required.

## Limitations and trade-offs
- Day.js trades Moment's breadth for a tiny core plus plugins, so advanced locales and timezone behaviour depend on the plugins you enable.
- Plugin version alignment must be checked per release.
- The Moment-compatible surface covers common cases, not every Moment edge initially.

## Security and trust
- Day.js runs in-process; validate parsed input and plugin-supplied format data from untrusted sources before use.
- Check `isValid()` after parsing untrusted strings before formatting or persisting results.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- Day.js 1.x is the current line; pin a version and check plugin release notes when upgrading.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Day.js is distributed under the MIT License in the iamkun/dayjs repository on GitHub. | https://github.com/iamkun/dayjs/blob/HEAD/LICENSE | 2026-12-11 |
| `ev-002` | Official Day.js documentation describes a fast, lightweight date library with a Moment-compatible API, plugins, and installation guides. | https://day.js.org/docs/en/installation | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official Day.js releases. Individual plugin maturity and version alignment were not pinned in this revision.
