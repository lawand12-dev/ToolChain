---
schema_version: "1.0.0"
slug: "frontend-bundle-budget"
title: "Frontend Bundle Budgets That Hold"
domain: "web-performance"
summary: "Keep client JavaScript small enough to stay fast on mid-range phones: measure the real bundle, split by route, keep server-only work on the server, and fail CI when the budget is exceeded."
symptoms:
  - "Lighthouse is green on a laptop but the app takes seconds to become interactive on a mid-range Android phone."
  - "One shared chunk grows every sprint because every feature imports from a central barrel file."
  - "A charting or editor library is loaded on pages that never render it."
  - "A Tailwind or CSS-in-JS change ships kilobytes of unused styles."
pitfalls:
  - title: "Measuring the dev server instead of the production build"
    detail: "Development bundles include HMR, unminified modules, and source maps. Only the production build with the real compression settings reflects what users download."
  - title: "Barrel imports"
    detail: "Importing one symbol from an index that re-exports everything can pull the whole module graph into the bundle when tree-shaking cannot prove the rest is unused."
  - title: "No route-level split"
    detail: "A single entry chunk makes every visitor download code for every route, including admin screens they will never open."
  - title: "Shipping heavy widgets eagerly"
    detail: "Editors, charts, maps, and syntax highlighters are often needed only after interaction. Static imports put them in the first load."
  - title: "Client components for static content"
    detail: "Marking a whole subtree client-side ships its dependencies and hydration work for content that never needed interactivity."
recommended_patterns:
  - "Set a per-route JavaScript budget in CI and fail the build when the compressed size exceeds it."
  - "Split at route boundaries first, then lazy-load heavy widgets behind interaction or visibility."
  - "Keep data access and large formatting logic on the server; send rendered content or small props."
  - "Prefer direct module imports over central barrels for large libraries."
  - "Audit every dependency for browser-side need, and check the bundle analyzer before and after adding one."
  - "Budget CSS too: utility frameworks only stay small when content paths are configured correctly."
related_resource_ids:
  - "tech:vite"
  - "tech:nextjs"
  - "tech:react"
  - "tech:tailwindcss"
verification_checklist:
  - "Build for production and record entry and per-route compressed sizes."
  - "Load the heaviest route on a throttled mid-range profile and confirm time-to-interactive."
  - "Confirm no route downloads another route's feature chunk."
  - "Search the client bundle for server-only modules, secrets, and large unused libraries."
  - "Confirm the CI budget fails on a deliberate size increase and passes after reverting it."
sources:
  - label: "Vite documentation"
    url: "https://vite.dev/guide/"
  - label: "Next.js documentation"
    url: "https://nextjs.org/docs"
  - label: "React documentation"
    url: "https://react.dev/reference/react"
  - label: "Tailwind CSS documentation"
    url: "https://tailwindcss.com/docs"
last_reviewed_at: "2026-12-10"
---

# Frontend Bundle Budgets That Hold

## Measure the artifact users download

A budget only works if it is measured on the production build, compressed the way the CDN compresses, on a throttled device profile. Laptop dev-server numbers are not a budget; they are a mood.

Record three numbers per route: first-load JavaScript (compressed), CSS, and time-to-interactive on a mid-range profile. The first two are enforceable in CI; the third is the reason for the first two.

## Split in the order that pays

1. **Route.** One chunk per route removes the largest category of waste: code for pages the user never opens.
2. **Interaction.** Load editors, charts, maps, and modals when the user acts or scrolls them into view.
3. **Vendor.** Let heavy dependencies stay in the chunk that actually uses them rather than a shared vendor blob everyone pays for.
4. **Component.** Micro-splitting adds requests and complexity; do it only after measuring.

## Keep server work on the server

Rendering, parsing, formatting, and data access do not belong in the client bundle. Server components and server routes exist to keep that code and its dependencies off the wire. A client boundary should be justified by interactivity, not by habit.

## Make it a gate

- Store the budget in the repo, next to the build config.
- Emit a size report as a CI artifact.
- Fail on regression, not on absolute size alone, so legitimate features can be reviewed as a budget change.
- Print the largest contributors when the gate fails, so the fix is obvious.

## Review questions

- Is this dependency needed in the browser at all?
- Which route chunk grew, and by how much compressed?
- Is the heavy widget statically imported anywhere?
- Did a barrel import sneak in?
- Does the budget fail when it should?
