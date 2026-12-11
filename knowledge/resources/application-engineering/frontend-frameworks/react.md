---
schema_version: "2.0.0"
id: "tech:react"
record_revision: 1
kind: "library"
name: "React"
aliases:
  - "React.js"
  - "ReactJS"
summary: "Declarative component library for building user interfaces with hooks, concurrent rendering, Actions, and React Server Components across web and native targets."
primary_category: "application-engineering"
subcategory: "frontend-frameworks"
tags:
  - "open-source"
  - "react"
  - "javascript"
  - "typescript"
  - "rsc"
  - "ssr"
maintainer:
  name: "Meta"
  type: "company"
  url: "https://react.dev"
external_ids:
  npm_package: "react"
  purl: "pkg:npm/react"
  github_repo: "facebook/react"
  wikidata_qid: "Q19399674"
  context7_id: "/facebook/react"
links:
  official_site: "https://react.dev"
  documentation: "https://react.dev/reference/react"
  repository: "https://github.com/facebook/react"
  changelog: "https://github.com/facebook/react/releases"
  security_advisories: "https://github.com/facebook/react/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source UI library."
  status: "verified"
  evidence_ids:
    - "ev-001"
platforms:
  - "browser"
  - "linux"
  - "macos"
  - "windows"
  - "ios"
  - "android"
  - "cross-platform"
languages:
  - "JavaScript"
  - "TypeScript"
software_status:
  state: "active"
  replaced_by: null
  note: "React 19 series is the active stable line featuring Actions, use(), ref-as-prop, and Server Components."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "19.2.6"
  lts: null
  tracked_majors:
    - major: "19"
      status: "current"
      released_at: "2024-12-05"
      eol_at: null
      snapshot_path: null
      migration_url: "https://react.dev/blog/2024/04/25/react-19-upgrade-guide"
    - major: "18"
      status: "maintenance"
      released_at: "2022-03-29"
      eol_at: null
      snapshot_path: "knowledge/versions/tech-react/18.md"
      migration_url: "https://react.dev/blog/2024/04/25/react-19-upgrade-guide"
fit:
  use_when:
    - statement: "You are building interactive web applications, design systems, or cross-platform UIs that benefit from the largest frontend component, testing, and hiring ecosystem."
      evidence_ids:
        - "ev-002"
    - statement: "You want composable UI primitives that scale cleanly from Vite SPAs to full-stack SSR and Server Component frameworks such as Next.js."
      evidence_ids:
        - "ev-002"
  avoid_when:
    - statement: "You are shipping content-only marketing or documentation pages where sending a client UI runtime adds avoidable JavaScript weight."
      evidence_ids:
        - "ev-002"
    - statement: "Your team wants an all-in-one framework with built-in routing, DI, forms, and HTTP clients rather than assembling focused libraries."
      evidence_ids:
        - "ev-002"
  tradeoffs:
    - statement: "Core React intentionally omits routing, server-state caching, and styling, shifting architectural choices to meta-frameworks or companion libraries."
      evidence_ids:
        - "ev-002"
    - statement: "Effect cleanup rules, stale closures, and render purity require disciplined hook usage or adoption of the React Compiler."
      evidence_ids:
        - "ev-002"
relationships:
  - target_id: "tech:vite"
    relation: "works_with"
    source_version_range: ">=18.0"
    target_version_range: ">=5.0"
    conditions: "Vite serves React SPAs with fast HMR via @vitejs/plugin-react or @vitejs/plugin-react-swc."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:nextjs"
    relation: "works_with"
    source_version_range: ">=19.0"
    target_version_range: ">=15.0"
    conditions: "Next.js App Router implements React Server Components, streaming SSR, and Server Actions."
    status: "verified"
    evidence_ids:
      - "ev-002"
  - target_id: "tech:tanstack-query"
    relation: "works_with"
    source_version_range: ">=18.0"
    target_version_range: ">=5.0"
    conditions: "@tanstack/react-query manages client-side async server state, caching, and optimistic mutations."
    status: "verified"
    evidence_ids:
      - "ev-003"
  - target_id: "tech:tailwindcss"
    relation: "works_with"
    source_version_range: ">=18.0"
    target_version_range: ">=3.0"
    conditions: "Tailwind CSS utility classes compose directly inside JSX className attributes."
    status: "verified"
    evidence_ids:
      - "ev-003"
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required:
    - "browser_dom_access"
  trust_notes: "JSX text interpolation escapes HTML by default, but dangerouslySetInnerHTML and unsanitized href/javascript: URLs remain XSS vectors; validate all Server Function arguments."
evidence:
  - id: "ev-001"
    claim: "React is distributed under the MIT License in facebook/react on GitHub."
    source_url: "https://github.com/facebook/react/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "Official React reference documents hooks, Actions, useActionState, use(), Suspense, SSR streaming, and Server Components."
    source_url: "https://react.dev/reference/react"
    source_tier: "tier1_official_primary"
    version_scope: "19.x"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "React docs cover setup with Vite, full-stack frameworks, and third-party data/styling libraries."
    source_url: "https://react.dev/learn/creating-a-react-app"
    source_tier: "tier1_official_primary"
    version_scope: "19.x"
    observed_at: "2026-12-01"
  - id: "ev-004"
    claim: "React Learn section teaches thinking in React, describing UI, and adding interactivity with components, state, and effects."
    source_url: "https://react.dev/learn"
    source_tier: "tier1_official_primary"
    version_scope: "19.x"
    observed_at: "2026-12-11"
unknowns:
  - "Adoption of the optional React Compiler varies by bundler and plugin setup across third-party frameworks."
spec:
  package_ecosystem: "npm"
  package_name: "react"
  install_command: "npm install react react-dom"
  module_formats:
    - "cjs"
    - "esm"
  runtime_requirements: "Modern browsers (DOM) or Node.js >= 18 for SSR/RSC"
  tree_shakeable: true
  typescript_types: "definitely_typed"
  zero_dependencies: true
---

# React

## Overview
React is a declarative, component-based UI library that maps application state to DOM or native views through a virtual tree reconciliation engine. React 19 centers on composable hooks, concurrent transitions, form Actions (`useActionState`, `useOptimistic`), built-in metadata tags, and React Server Components supported by full-stack frameworks.

## When to use
- Complex interactive single-page or full-stack web apps (dashboards, SaaS consoles, collaborative editors) needing predictable state updates and accessible component primitives.
- Organizations sharing component libraries and UI engineers across web (React DOM) and mobile (React Native).
- Projects wanting access to mature ecosystems for routing, tables, forms, virtualization, and testing.

## When to avoid
- Purely static content sites, blogs, or technical docs where Astro or plain HTML delivers faster page loads with zero client hydration cost.
- Teams wanting an opinionated, batteries-included frontend framework where routing, state, and DI are standardized by one core vendor.

## Installation and setup
Scaffold a Vite + React + TypeScript application:

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

Or add React directly to an existing project with TypeScript definitions:

```bash
npm install react react-dom
npm install --save-dev @types/react @types/react-dom
```

## Configuration and usage
Example React 19 component using `useActionState` and direct `ref` props without `forwardRef`:

```tsx
import { useActionState, type Ref } from "react";

type SaveState = { status: "idle" | "saved" | "error"; message?: string };

async function saveTitle(_prev: SaveState, formData: FormData): Promise<SaveState> {
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 3) {
    return { status: "error", message: "Title must be at least 3 characters." };
  }
  await fetch("/api/settings", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title }),
  });
  return { status: "saved", message: `Saved "${title}"` };
}

export function SettingsForm({ inputRef }: { inputRef?: Ref<HTMLInputElement> }) {
  const [state, submitAction, isPending] = useActionState(saveTitle, { status: "idle" });

  return (
    <form action={submitAction}>
      <input ref={inputRef} name="title" placeholder="Workspace title" required />
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </button>
      {state.message ? <p role="status">{state.message}</p> : null}
    </form>
  );
}
```

## Limitations and trade-offs
- **Library, not full framework:** Routing, data fetching, form validation, and styling must be chosen separately unless using a meta-framework like Next.js.
- **Hydration overhead:** Client-heavy React apps ship runtime JS and hydration work that degrades mobile interactivity if bundles are not code-split.
- **Effect misuse:** Overusing `useEffect` for derived state or event logic causes cascading renders and race conditions; prefer event handlers, Actions, or TanStack Query.

## Security and trust
- React automatically escapes string children in JSX, but `dangerouslySetInnerHTML` bypasses escaping and must only receive DOMPurify-sanitized HTML.
- Validate URL protocols (`https:`, `http:`, `mailto:`) before binding user-supplied strings to `href` or `src` attributes to prevent `javascript:` XSS.
- Keep `react`, `react-dom`, and framework Server Component adapters patched promptly via `https://github.com/facebook/react/security/advisories`.

## Version notes
- Latest verified stable release is `19.2.6` (observed 2026-12-01).
- React 19 removed deprecated legacy APIs (`propTypes`, `defaultProps` on function components, string refs, and `ReactDOM.render`) and allows passing `ref` as a standard prop.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT license | facebook/react LICENSE | 2026-12-01 |
| `ev-002` | Hooks, Actions, Suspense, RSC reference | react.dev/reference/react | 2026-12-01 |
| `ev-003` | Integration with Vite, styling, data libs | React create-app docs | 2026-12-01 |
| `ev-004` | Learn React tutorial pathway | react.dev Learn | 2026-12-11 |

**Unknowns:** Adoption of the optional React Compiler varies by bundler and plugin setup across third-party frameworks.
