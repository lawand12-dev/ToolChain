---
schema_version: "2.0.0"
id: "tech:tailwindcss"
record_revision: 2
kind: "library"
name: "Tailwind CSS"
aliases:
  - "Tailwind"
summary: "Utility-first CSS framework and Rust-accelerated Oxide compiler generating minimal static stylesheets directly from template class usage with CSS-first @theme tokens."
primary_category: "application-engineering"
subcategory: "ui-styling"
tags:
  - "open-source"
  - "css"
  - "javascript"
  - "typescript"
  - "vite"
maintainer:
  name: "Tailwind Labs"
  type: "company"
  url: "https://tailwindcss.com"
external_ids:
  npm_package: "tailwindcss"
  purl: "pkg:npm/tailwindcss"
  github_repo: "tailwindlabs/tailwindcss"
  wikidata_qid: "Q102348288"
  context7_id: "/tailwindlabs/tailwindcss.com"
links:
  official_site: "https://tailwindcss.com"
  documentation: "https://tailwindcss.com/docs"
  repository: "https://github.com/tailwindlabs/tailwindcss"
  changelog: "https://github.com/tailwindlabs/tailwindcss/releases"
  security_advisories: "https://github.com/tailwindlabs/tailwindcss/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CSS framework and compiler; optional commercial UI templates (Tailwind Plus) are sold separately."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "browser"
  - "linux"
  - "macos"
  - "windows"
  - "cross-platform"
languages:
  - "CSS"
  - "Rust"
  - "TypeScript"
software_status:
  state: "active"
  replaced_by: null
  note: "Tailwind CSS v4 uses the Rust Oxide scanner, CSS-native @theme configuration, and first-party Vite and PostCSS plugins."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "4.3.5"
  recommended_version: "4.x"
  minimum_supported: "3.4"
  lts: null
  tracked_majors:
    - major: "4"
      status: "current"
      released_at: "2025-01-22"
      eol_at: null
      docs_url: "https://tailwindcss.com/docs"
      snapshot_path: null
      migration_url: "https://tailwindcss.com/docs/upgrade-guide"
    - major: "3"
      status: "maintenance"
      released_at: "2021-12-09"
      eol_at: null
      docs_url: "https://v3.tailwindcss.com/docs"
      snapshot_path: "knowledge/versions/tech-tailwindcss/3.md"
      migration_url: "https://tailwindcss.com/docs/upgrade-guide"
fit:
  use_when:
    - statement: "You want consistent spacing, color, and typography design tokens compiled into a small static CSS bundle without runtime CSS-in-JS overhead."
      evidence_ids:
        - "ev-002"
    - statement: "You are building component-driven React, Next.js, or Astro interfaces where co-locating responsive and dark-mode styling with markup speeds iteration."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You must support legacy browsers that lack modern CSS Cascade Layers (@layer), @property, or color-mix() support."
      evidence_ids:
        - "ev-002"
    - statement: "Your project ships third-party embeddable widgets without Shadow DOM isolation where Preflight base resets could affect host pages."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Long utility class strings in markup reduce stylesheet sprawl at the cost of noisier HTML unless extracted into reusable UI components."
      evidence_ids:
        - "ev-002"
    - statement: "Dynamic class names built via string concatenation are invisible to static source scanning and must use complete static class literals."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=5.0"
    conditions: "Integrates directly via the first-party @tailwindcss/vite plugin without requiring PostCSS config."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:react"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=18.0"
    conditions: "Utility classes compose inside JSX className props with zero runtime JS overhead."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=4.0"
    target_version_range: ">=14.0"
    conditions: "Integrates in Next.js App Router and Server Components via @tailwindcss/postcss."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: 7.3
  permissions_required:
    - "filesystem_read_write"
  trust_notes: "Compiles to static CSS at build time with zero client-side JavaScript execution; avoid interpolating untrusted user input into inline style attributes or arbitrary CSS values."
evidence:
  - id: "ev-001"
    claim: "Tailwind CSS is released under the MIT License in tailwindlabs/tailwindcss on GitHub."
    source_url: "https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official Tailwind CSS v4 documentation specifies CSS-first @theme configuration, Oxide content detection, modern CSS features, and static utility generation."
    source_url: "https://tailwindcss.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official Tailwind installation guides document first-party @tailwindcss/vite and @tailwindcss/postcss integrations for Vite and Next.js."
    source_url: "https://tailwindcss.com/docs/installation/using-vite"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "Official Tailwind CSS documentation explains styling with utility classes in markup templates."
    source_url: "https://tailwindcss.com/docs/styling-with-utility-classes"
    source_tier: "tier1_official_primary"
    version_scope: "4.x"
    observed_at: "2026-12-11"
unknowns:
  - "Migration effort from custom v3 JavaScript plugins to v4 CSS-first @utility/@plugin syntax depends on legacy plugin complexity."
spec:
  package_ecosystem: "npm"
  package_name: "tailwindcss"
  install_command: "npm install tailwindcss @tailwindcss/vite"
  module_formats:
    - "esm"
    - "cjs"
  runtime_requirements: "Node.js >= 20 at build time; modern browsers supporting CSS @layer and @property"
  tree_shakeable: true
  typescript_types: "bundled"
  zero_dependencies: false
---

# Tailwind CSS

## Overview
Tailwind CSS is a utility-first CSS framework backed by the Rust-accelerated Oxide engine. It scans source files statically and emits only the CSS rules actually referenced in your templates, exposing design tokens natively as CSS custom properties via `@theme` with zero client-side JavaScript runtime.

## When to use
- Web applications and design systems built with React, Next.js, Astro, or Vue that need strict spacing/color scales and minimal production CSS payloads.
- Server-rendered and React Server Component apps where runtime CSS-in-JS libraries add hydration and serialization overhead.
- Teams building accessible custom interfaces paired with headless primitive libraries (such as Radix UI or Base UI).

## When to avoid
- Legacy enterprise browser targets that do not support modern CSS Cascade Layers (`@layer`), `color-mix()`, or `@property`.
- Drop-in widget scripts injected into arbitrary third-party pages without Shadow DOM isolation unless Tailwind Preflight resets are disabled or scoped.

## Installation and setup
Install Tailwind CSS v4 with the first-party Vite plugin:

```bash
npm install tailwindcss @tailwindcss/vite
```

Register the plugin in `vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

## Configuration and usage
Import Tailwind and define custom design tokens directly in CSS (`src/index.css`) using `@theme`:

```css
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --color-brand: oklch(0.58 0.19 255);
  --color-surface: oklch(0.985 0.002 247);
}
```

Compose utilities cleanly inside a reusable component:

```tsx
export function StatusBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-md bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand ring-1 ring-inset ring-brand/20">
      {label}
    </span>
  );
}
```

## Limitations and trade-offs
- **Static class detection:** Constructing class names dynamically like ``bg-${color}-500`` fails static extraction; map variants to full literal strings instead.
- **Browser baseline:** Tailwind v4 targets modern evergreen browsers (Safari 16.4+, Chrome 111+, Firefox 128+) rather than legacy IE/older mobile WebViews.
- **Markup density:** Complex responsive states can make templates hard to scan unless repeated visual patterns are encapsulated into framework components.

## Security and trust
- Because Tailwind compiles to static CSS at build time, it introduces no client-side JavaScript attack surface.
- Never inject raw untrusted user strings into arbitrary bracket utilities or dynamic `<style>` blocks, and sanitize any user-configurable theme values.
- Track advisories at `https://github.com/tailwindlabs/tailwindcss/security/advisories`.

## Version notes
- Latest verified stable release is `4.3.0` (observed 2026-12-01).
- Tailwind CSS v4 replaced `tailwind.config.js` and `@tailwind` directives with CSS-first `@import "tailwindcss";` and `@theme` blocks, plus automatic source detection.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | tailwindlabs/tailwindcss LICENSE | 2026-12-01 |
| `ev-002` | CSS-first `@theme`, Oxide engine, browser baseline | tailwindcss.com/docs | 2026-12-01 |
| `ev-003` | Vite and Next.js plugin integration | Tailwind Vite install docs | 2026-12-01 |
| `ev-004` | Styling with utility classes | Tailwind utility docs | 2026-12-11 |

**Unknowns:** Migration effort from custom v3 JavaScript plugins to v4 CSS-first `@utility`/`@plugin` syntax depends on legacy plugin complexity.
