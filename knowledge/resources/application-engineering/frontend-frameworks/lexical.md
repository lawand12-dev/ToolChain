---
schema_version: "2.0.0"
id: "tech:lexical"
record_revision: 2
kind: "library"
name: "Lexical"
aliases:
  - "Lexical Editor"
  - "@lexical/react"
summary: "MIT-licensed extensible text editor framework from Meta providing a reliable editor core with a node/transformer model and listeners for React and vanilla applications."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags: ["open-source", "frontend", "typescript", "react", "extensible"]
maintainer: {name: "Meta (Lexical contributors)", type: "company", url: "https://lexical.dev"}
external_ids: {github_repo: "facebook/lexical", npm_package: "lexical", purl: "pkg:npm/lexical"}
links: {official_site: "https://lexical.dev", documentation: "https://lexical.dev/docs/intro", repository: "https://github.com/facebook/lexical", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source editor framework maintained by Meta."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["browser", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status: {state: "active", replaced_by: null, note: "Meta's editor framework behind Facebook rich text; headless core with React bindings."}
verification: {status: "partially_verified", last_verified_at: "2026-12-15", review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.54.0", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2014-06-16"}]}
fit:
  use_when:
    - {statement: "Rich-text editors (comments, posts, messages) needing a performant, extensible core with React plugins.", evidence_ids: ["ev-002"]}
    - {statement: "Teams wanting Meta-maintained editor infrastructure with a node/transformer document model.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Simple WYSIWYG needs where Quill's packaged editor is enough and custom Lexical nodes are overkill.", evidence_ids: ["ev-002"]}
    - {statement: "Markdown-first editors where a markdown pipeline (not a rich-text node tree) is the document model.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Headless architecture means assembling plugins/toolbars yourself (collaboration, tables, mentions).", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:react", relation: "works_with", status: "verified", conditions: "Lexical provides @lexical/react composer/plugins used to build React rich-text editors.", evidence_ids: ["ev-002"]}
  - target_id: "tech:quill"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are JavaScript rich-text editors; Quill packages a WYSIWYG editor while Lexical exposes a headless node/transformer core."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-005"]

  - target_id: "tech:tiptap"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are headless extensible editor frameworks; Lexical comes from Meta with React bindings while Tiptap builds on ProseMirror."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: local_code
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["browser_dom_access"]
  trust_notes: "Serialise editor state as Lexical JSON and validate node types server-side before rendering to other users."
evidence:
  - {id: "ev-001", claim: "The facebook/lexical repository is Meta's MIT-licensed extensible text editor framework.", source_url: "https://github.com/facebook/lexical", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Lexical official docs/intro describe the editor core, rich-text/plain-text presets, nodes, and React integration.", source_url: "https://lexical.dev/docs/intro", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official facebook/lexical release v0.54.0 confirms latest stable version 0.54.0 published 2026-12-02.", source_url: https://github.com/facebook/lexical/releases/tag/v0.54.0, source_tier: "tier1_official_primary", version_scope: "0.54.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official facebook/lexical releases publish the 0.x release history used for tracked majors."
    source_url: https://github.com/facebook/lexical/releases
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Quill documentation describes Quill as a rich-text editor with an integrated WYSIWYG experience."
    source_url: https://quilljs.com/docs/
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Tiptap documentation describes Tiptap as a headless rich-text editor framework built on ProseMirror."
    source_url: https://tiptap.dev/docs
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable patch version was not pinned in this revision; check facebook/lexical releases."
  - "Headless Lexical (non-DOM) maturity for server rendering flows was not pinned in this revision."
spec:
  package_ecosystem: npm
  package_name: lexical
  install_command: npm install lexical @lexical/react
  module_formats: ["esm", "cjs"]
  typescript_types: bundled
---

# Lexical

## Overview
Lexical is Meta's extensible text editor framework. A headless core manages a tree of LexicalNodes with transforms and listeners; rich-text/plain-text presets and @lexical/react plugins add formatting, history, and UI building blocks.

## When to use
- Rich-text editors (comments, posts, messages) needing a performant, extensible core with React plugins.
- Teams wanting Meta-maintained editor infrastructure with a node/transformer document model.

## When to avoid
- Simple WYSIWYG needs where Quill's packaged editor is enough and custom Lexical nodes are overkill.
- Markdown-first editors where a markdown pipeline (not a rich-text node tree) is the document model.

## Installation and setup
```bash
npm install lexical @lexical/react
```

## Configuration and usage
Minimal usage:

```typescript
import { createEditor } from "lexical";
import { $createParagraphNode, $createTextNode, $getRoot } from "lexical";

const editor = createEditor({ namespace: "demo", onError: (e) => { throw e; } });
editor.update(() => {
  $getRoot().append($createParagraphNode().append($createTextNode("Hello Lexical")));
});
editor.setRootElement(document.getElementById("editor"));
```

## Limitations and trade-offs
- Headless architecture means assembling plugins/toolbars yourself (collaboration, tables, mentions).
- The API is lower-level than packaged editors: accessibility/keyboard behaviour needs deliberate testing.
- Licence, pricing, and feature claims in this record are limited to ev-001/ev-002 (official sources, observed 2026-12-11); exact current versions/prices are listed under Unknowns.

## Security and trust
- Serialise editor state as Lexical JSON and validate node types server-side before rendering to other users.
- Sanitize any HTML conversion output; pasted content must never become trusted markup.
- Official documentation: https://lexical.dev/docs/intro

## Version notes
- Lexical ships frequent minors; pin lexical and @lexical/* packages to matching versions and review changelogs.
- `latest_stable` is pinned to 0.54.0 from the official facebook/lexical release tag (2026-12-02).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The facebook/lexical repository is Meta's MIT-licensed extensible text editor framework. | https://github.com/facebook/lexical | 2026-12-11 |
| `ev-002` | Lexical official docs/intro describe the editor core, rich-text/plain-text presets, nodes, and React integration. | https://lexical.dev/docs/intro | 2026-12-11 |

**Unknowns:** Exact latest stable patch version was not pinned in this revision; check facebook/lexical releases. Headless Lexical (non-DOM) maturity for server rendering flows was not pinned in this revision.
