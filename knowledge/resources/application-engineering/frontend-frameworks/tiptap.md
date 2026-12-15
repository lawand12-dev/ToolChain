---
schema_version: "2.0.0"
id: "tech:tiptap"
record_revision: 2
kind: "library"
name: "Tiptap"
aliases:
  - "Tiptap Editor"
summary: "MIT-licensed headless rich-text editor framework built on ProseMirror providing a composable node/mark/function extension system for React, Vue, and vanilla JavaScript."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "frontend", "typescript", "react", "extensible"]
maintainer: {name: "Tiptap (Hocuspocus/ueberdosis)", type: "company", url: "https://tiptap.dev"}
external_ids: {github_repo: "ueberdosis/tiptap", npm_package: "@tiptap/core"}
links: {official_site: "https://tiptap.dev", documentation: "https://tiptap.dev/docs", repository: "https://github.com/ueberdosis/tiptap", changelog: null, pricing: "https://tiptap.dev/pricing", security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Core MIT-licensed open-source editor; Tiptap Cloud/collaboration and pro extensions are paid. Verify current cloud pricing on tiptap.dev."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Start
      price_usd_month: 49
      summary: $49/month billed monthly ($588 annually); includes up to 500 cloud documents and 2 developer licenses.
    - name: Team
      price_usd_month: 149
      summary: $149/month billed monthly ($1,788 annually); includes up to 5,000 cloud documents and 5 developer licenses.
    - name: Business
      price_usd_month: 999
      summary: $999/month billed monthly ($11,988 annually); includes up to 50,000 cloud documents and 10 developer licenses.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; includes higher limits and cloud or on-premises deployment.
platforms: ["browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "Headless ProseMirror-based editor: core MIT, some collaboration/cloud extensions paid — licence split matters."}
verification: {status: "partially_verified", last_verified_at: "2026-12-11", review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.35.2", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2023-03-29"}, {major: "3", status: "current", released_at: "2024-07-14"}]}
fit:
  use_when:
    - {statement: "Products embedding a customizable rich-text editor (docs, comments, CMS fields) with React/Vue/vanilla bindings.", evidence_ids: ["ev-002"]}
    - {statement: "Teams needing ProseMirror document models with extension-driven nodes, marks, and commands.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Plain-text or markdown-only editing where a textarea/markdown editor is simpler.", evidence_ids: ["ev-002"]}
    - {statement: "Projects that cannot separate MIT core features from paid collaboration/cloud extensions in their licence review.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Headless means you build toolbars/menus/state UI yourself; there is no batteries-included editor chrome.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Tiptap provides React bindings (@tiptap/react) with hooks for editor state and toolbar rendering.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:vue", relation: "works_with", status: "conditional", conditions: "Tiptap ships Vue 3 bindings for building Vue rich-text editors with the same extension system.", evidence_ids: ["ev-002"]}
  - target_id: "tech:quill"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript rich-text editors; Tiptap is headless and extension-based while Quill provides an integrated WYSIWYG editor."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Sanitize rich HTML on save/render (for example with an allow-list sanitizer) — editor output is user-authored HTML."
evidence:
  - {id: "ev-001", claim: "The ueberdosis/tiptap repository is the MIT-licensed headless rich-text editor framework built on ProseMirror.", source_url: "https://github.com/ueberdosis/tiptap", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Tiptap official docs describe extensions, nodes/marks/commands, framework integrations, and collaboration options.", source_url: "https://tiptap.dev/docs", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official ueberdosis/tiptap release v3.35.2 confirms latest stable version 3.35.2 released 2026-12-07.", source_url: https://github.com/ueberdosis/tiptap/releases/tag/v3.35.2, source_tier: "tier1_official_primary", version_scope: "3.35.2", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official ueberdosis/tiptap releases list v3.35.2 as the latest stable release and publish the 3.x release history."
    source_url: https://github.com/ueberdosis/tiptap/releases
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Quill documentation describes Quill as a rich-text editor with an integrated WYSIWYG experience."
    source_url: https://quilljs.com/docs/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:tiptap: pricing.tiers (source: https://tiptap.dev/pricing).'
    source_url: https://tiptap.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Which extensions are core-MIT vs paid Cloud/pro features changes over time; verify on tiptap.dev before adopting collaboration features."
spec:
  package_ecosystem: npm
  package_name: "@tiptap/core"
  install_command: npm install @tiptap/core @tiptap/starter-kit
  module_formats: ["esm"]
  typescript_types: bundled
---

# Tiptap

## Overview
Tiptap is a headless rich-text editor framework on ProseMirror. You compose nodes, marks, and extensions into a document schema, bind the editor to React/Vue/vanilla, and render your own toolbar UI. Core is MIT; collaboration/cloud pieces are commercial.

## When to use
- Products embedding a customizable rich-text editor (docs, comments, CMS fields) with React/Vue/vanilla bindings.
- Teams needing ProseMirror document models with extension-driven nodes, marks, and commands.

## When to avoid
- Plain-text or markdown-only editing where a textarea/markdown editor is simpler.
- Projects that cannot separate MIT core features from paid collaboration/cloud extensions in their licence review.

## Installation and setup
```bash
npm install @tiptap/core @tiptap/starter-kit
```

## Configuration and usage
Minimal usage:

```typescript
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";

const editor = new Editor({
  element: document.getElementById("editor")!,
  extensions: [StarterKit],
  content: "<p>Hello Tiptap</p>",
});
```

## Limitations and trade-offs
- Headless means you build toolbars/menus/state UI yourself; there is no batteries-included editor chrome.
- Collaboration (Hocuspocus/cloud) and some pro extensions are paid — scope them explicitly.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Sanitize rich HTML on save/render (for example with an allow-list sanitizer) — editor output is user-authored HTML.
- Validate documents server-side too; client-side schema checks are not a trust boundary.
- Official documentation: https://tiptap.dev/docs

## Version notes
- Tiptap ships frequent minors; pin extension versions together and review migration notes for command/schema changes.
- `latest_stable` is intentionally null in this revision (partially_verified, 2026-12-11); confirm the current release on the official repository/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The ueberdosis/tiptap repository is the MIT-licensed headless rich-text editor framework built on ProseMirror. | https://github.com/ueberdosis/tiptap | 2026-12-11 |
| `ev-002` | Tiptap official docs describe extensions, nodes/marks/commands, framework integrations, and collaboration options. | https://tiptap.dev/docs | 2026-12-11 |
