---
schema_version: "2.0.0"
id: "tech:date-fns"
record_revision: 2
kind: "library"
name: "date-fns"
aliases: ["date-fns"]
summary: "Modern JavaScript date utility library built from small pure functions for adding, formatting, comparing, and manipulating dates."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "javascript", "typescript", "frontend"]
maintainer: {name: "Sasha Koss and date-fns contributors", type: "community", url: "https://date-fns.org"}
external_ids: {context7_id: "/date-fns/date-fns", npm_package: "date-fns", purl: "pkg:npm/date-fns", github_repo: "date-fns/date-fns"}
links: {official_site: "https://date-fns.org", documentation: "https://date-fns.org/docs/Getting-Started", repository: "https://github.com/date-fns/date-fns", changelog: null, pricing: null, security_advisories: null}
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
  latest_stable: "4.4.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2014-10-06'
    - major: '1'
      status: eol
      released_at: '2016-05-18'
      snapshot_path: "knowledge/versions/tech-date-fns/1.md"
      migration_url: "https://registry.npmjs.org/date-fns"
    - major: '2'
      status: eol
      released_at: '2019-08-20'
      snapshot_path: "knowledge/versions/tech-date-fns/2.md"
      migration_url: "https://registry.npmjs.org/date-fns"
    - major: '3'
      status: unknown
      released_at: '2023-12-18'
    - major: '4'
      status: current
      released_at: '2024-09-16'
    - major: '5'
      status: unknown
      released_at: '2026-05-29'
fit:
  use_when:
    - {statement: "You need immutable date arithmetic and formatting from small, named pure functions such as addDays, formatISO, and compareAsc.", evidence_ids: ["ev-002"]}
    - {statement: "You want a tree-shakeable, TypeScript-friendly date library instead of a mutable Moment-style object.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You need full timezone database handling in core; budget the separate @date-fns/tz package and its API.", evidence_ids: ["ev-002"]}
    - {statement: "Your code already standardised on Day.js or Temporal polyfills and migration would churn call sites.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "date-fns functions are pure and tree-shakeable, at the cost of importing many small helpers rather than one chainable object.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:typescript", relation: "works_with", status: "verified", conditions: "date-fns ships with TypeScript types used by TypeScript date-handling code.", evidence_ids: ["ev-002"]}
  - target_id: "tech:lodash"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "date-fns README calls it like Lodash for dates; both are utility libraries, but date-fns is scoped to immutable date functions while Lodash is general-purpose."
    status: "conditional"
    evidence_ids: ["ev-006"]
  - target_id: "tech:dayjs"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "date-fns (pure functions) and Day.js (chainable Moment-compatible object) are alternative JavaScript date libraries; Day.js README positions it as a Moment.js alternative."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "date-fns runs in-process; validate parsed dates and timezones from untrusted input before formatting or persisting them."
evidence:
  - {id: "ev-001", claim: "date-fns is distributed under the MIT License in the date-fns/date-fns repository on GitHub.", source_url: "https://github.com/date-fns/date-fns/blob/main/pkgs/core/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "all", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official date-fns documentation describes a modern date utility library of small functions for formatting, adding, and comparing dates.", source_url: "https://date-fns.org/docs/Getting-Started", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official date-fns/date-fns release v4.4.0 confirms latest stable version 4.4.0.", source_url: "https://github.com/date-fns/date-fns/releases/tag/v4.4.0", source_tier: "tier1_official_primary", version_scope: "4.4.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official date-fns/date-fns releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/date-fns/date-fns/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official date-fns/date-fns releases page lists versioned date-fns releases used for tracked majors."
    source_url: "https://github.com/date-fns/date-fns/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official date-fns README describes date-fns as like Lodash for dates, 100% TypeScript, with modular tree-shakeable functions."
    source_url: "https://github.com/date-fns/date-fns/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Day.js README describes Day.js as a fast 2kB alternative to Moment.js with a largely Moment.js-compatible API."
    source_url: "https://github.com/iamkun/dayjs/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not verified in this revision; check the official date-fns releases."
  - "Timezone-adjacent packages such as @date-fns/tz were not pinned in this revision."
spec:
  package_ecosystem: "npm"
  package_name: "date-fns"
  install_command: "npm install date-fns"
  module_formats: ["esm", "cjs"]
  typescript_types: "bundled"
---

# date-fns

## Overview
date-fns is a modern JavaScript date utility library built of small, composable, pure functions. Instead of a mutable date object, each helper (addDays, format, differenceInMinutes, parseISO) takes a Date and returns a new value, which keeps arithmetic explicit and tree-shakeable.

## When to use
- Immutable date arithmetic, ISO parsing, formatting, and comparisons in TypeScript or JavaScript.
- Bundles where importing only the helpers you use keeps date code small.

## When to avoid
- Workflows needing a single chainable date object; consider Day.js or staying with legacy Moment.
- Full timezone conversion without adding the separate timezone packages.

## Installation and setup
```bash
npm install date-fns
```

## Configuration and usage
```typescript
import { addDays, format, formatISO, parseISO } from "date-fns";

const due = addDays(parseISO("2026-12-11"), 7);
const label = format(due, "yyyy-MM-dd");
const iso = formatISO(due);
```

## Limitations and trade-offs
- date-fns functions are pure and tree-shakeable, at the cost of importing many small helpers rather than one chainable object.
- Timezone handling lives in companion packages, not every core helper.
- Verbose named imports suit explicit code but not fluent chaining styles.

## Security and trust
- date-fns runs in-process; validate parsed dates and timezones from untrusted input before formatting or persisting them.
- Treat locale data as formatting only; it does not sanitise user-supplied date strings.
- License and pricing claims are evidenced by ev-001; product claims are evidenced by ev-002 (official documentation).

## Version notes
- date-fns 4.x is the current major line; check release notes for format-token and timezone-package changes.
- Exact latest-stable patch versions are not pinned where they were not confidently verified; see Unknowns.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | date-fns is distributed under the MIT License in the date-fns/date-fns repository on GitHub. | https://github.com/date-fns/date-fns/blob/main/pkgs/core/LICENSE.md | 2026-12-11 |
| `ev-002` | Official date-fns documentation describes a modern date utility library of small functions for formatting, adding, and comparing dates. | https://date-fns.org/docs/Getting-Started | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not verified in this revision; check the official date-fns releases. Timezone-adjacent packages such as @date-fns/tz were not pinned in this revision.
