---
schema_version: "2.0.0"
id: "tech:quill"
record_revision: 2
kind: "library"
name: "Quill"
aliases:
  - "Quill.js"
  - "Quill Editor"
summary: "BSD-3-Clause open-source WYSIWYG rich-text editor for the web providing a modern API, Delta document format, modules/themes, and framework wrappers."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "frontend", "javascript", "typescript"]
maintainer: {name: "Quill contributors (Jason Chen / Slab)", type: "community", url: "https://quilljs.com"}
external_ids: {github_repo: "quilljs/quill", npm_package: "quill", purl: "pkg:npm/quill"}
links: {official_site: "https://quilljs.com", documentation: "https://quilljs.com/docs/", repository: "https://github.com/quilljs/quill", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source editor library."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status: {state: "active", replaced_by: null, note: "Delta-based document model (operations) serialises editor content independently of raw HTML."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.0.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2012-03-25"}, {major: "1", status: "unknown", released_at: "2016-09-06"}, {major: "2", status: "current", released_at: "2024-04-17"}]}
fit:
  use_when:
    - {statement: "Classic WYSIWYG editing (comments, tickets, CMS bodies) where Delta operations are a convenient storage format.", evidence_ids: ["ev-002"]}
    - {statement: "Apps needing a packaged toolbar/theme editor without building ProseMirror schema tooling.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Collaborative real-time editing needing a CRDT document model (choose a ProseMirror/Tiptap collaborative stack).", evidence_ids: ["ev-002"]}
    - {statement: "Strict semantic HTML output requirements where Delta-to-HTML conversion must be tightly controlled.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Delta is Quill-specific: migrating content to another editor means converting operations.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "conditional", conditions: "Quill is used inside React via ref/effect wrappers that mount the editor and sync Delta content.", evidence_ids: ["ev-002"]}
  - target_id: tech:eventemitter3
    relation: requires
    conditions: "The official quill package declares eventemitter3 as a runtime dependency."
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: "tech:tiptap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript rich-text editors; Quill provides an integrated WYSIWYG editor while Tiptap is headless and extension-based."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Sanitize rendered HTML/Deltas from users on the server before display — pasted markup is untrusted."
evidence:
  - {id: "ev-001", claim: "The quilljs/quill repository distributes Quill under the BSD 3-clause licence as an open-source WYSIWYG editor.", source_url: "https://github.com/quilljs/quill/blob/develop/LICENSE", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Quill official docs cover the Editor API, Delta format, modules/themes/formats, and framework integration starting points.", source_url: "https://quilljs.com/docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official slab/quill release v2.0.3 confirms latest stable version 2.0.3 released 2024-11-30.", source_url: https://github.com/slab/quill/releases/tag/v2.0.3, source_tier: "tier1_official_primary", version_scope: "2.0.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official slab/quill releases list v2.0.3 as the latest stable release and publish the 2.x release history."
    source_url: https://github.com/slab/quill/releases
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "The official quill package manifest at v2.0.3 declares eventemitter3 ^5.0.1 as a runtime dependency."
    source_url: https://github.com/slab/quill/blob/v2.0.3/packages/quill/package.json
    source_tier: "tier1_official_primary"
    version_scope: "2.0.3"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Tiptap documentation describes Tiptap as a headless rich-text editor framework based on ProseMirror."
    source_url: https://tiptap.dev/docs
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Maintenance cadence of the upstream Quill 2.x line vs community forks was not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: quill
  install_command: npm install quill
  module_formats: ["esm", "umd"]
  typescript_types: bundled
---

# Quill

## Overview
Quill is a WYSIWYG rich-text editor whose document model is the Delta (a list of insert/retain/delete operations). It ships the snow/bubble themes, modules for clipboard/history/keyboard, and a small API used by wrappers in React/Vue/Angular.

## When to use
- Classic WYSIWYG editing (comments, tickets, CMS bodies) where Delta operations are a convenient storage format.
- Apps needing a packaged toolbar/theme editor without building ProseMirror schema tooling.

## When to avoid
- Collaborative real-time editing needing a CRDT document model (choose a ProseMirror/Tiptap collaborative stack).
- Strict semantic HTML output requirements where Delta-to-HTML conversion must be tightly controlled.

## Installation and setup
```bash
npm install quill
```

## Configuration and usage
Minimal usage:

```typescript
import Quill from "quill";
import "quill/dist/quill.snow.css";

const quill = new Quill("#editor", { theme: "snow" });
quill.setContents([{ insert: "Hello Quill\n" }]);
```

## Limitations and trade-offs
- Delta is Quill-specific: migrating content to another editor means converting operations.
- Upstream release cadence is slower than Tiptap/Lexical; evaluate forks/active maintenance before committing.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Sanitize rendered HTML/Deltas from users on the server before display — pasted markup is untrusted.
- Keep quill patched and configure allowed formats/modules to avoid embedding arbitrary HTML/script.
- Official documentation: https://quilljs.com/docs/

## Version notes
- Quill 2.x is the current npm line; pin the major and check release notes for format/module changes.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The quilljs/quill repository distributes Quill under the BSD 3-clause licence as an open-source WYSIWYG editor. | https://github.com/quilljs/quill/blob/develop/LICENSE | 2026-12-11 |
| `ev-002` | Quill official docs cover the Editor API, Delta format, modules/themes/formats, and framework integration starting points. | https://quilljs.com/docs/ | 2026-12-11 |
