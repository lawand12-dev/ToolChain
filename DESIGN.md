# Design system

## Product brief

This is an evidence-first field guide to engineering tools. People use it to find candidates, compare concrete facts, and inspect sources before deciding what fits their project. The interface should feel calm, precise, and independent, with evidence and unknowns easy to see.

The product has a local browser UI, a local MCP server, and a CLI. They use the same downloaded catalog. A public static browse site can use that catalog too. No surface should imply that the product has checked, tested, or certified a tool when it has not.

## Visual direction

Use an editorial research-library layout: compact navigation, a clear search area, structured result rows, readable detail pages, and comparison tables. Give content room to breathe while keeping tool facts easy to scan. The interface should look like a reliable engineering reference, not an analytics dashboard or a generic AI chat product.

Use a warm near-white canvas, dark ink text, restrained pine-green actions, and neutral dividers. Use monospace only for IDs, versions, package names, transports, and timestamps. Use small line icons from one icon set. Avoid decorative illustrations, gradients, glowing effects, and logos as the only way to identify an entry.

## Product structure

Top-level navigation:

- **Browse** — search, filter, and explore all records.
- **Compare** — compare selected records by factual dimensions.
- **Project choices** — inspect locally saved choices and update alerts.

Show the dataset version, last update, and local/offline state in the application chrome. Do not display account, team, or cloud-sync controls.

### Browse

- Keep the search field prominent and make it accept plain task descriptions, names, and capabilities.
- Place common filters beside or just above results: kind, language, platform, license, hosting model, transport, and capability.
- Render results as dense, readable rows rather than a decorative card grid. Each row shows the name, kind, short purpose, fit signal, license/price summary when known, and freshness state.
- Explain why a result matched. Do not show an unexplained percentage or universal quality score.
- Keep query and filter state in the URL so refresh, back/forward, and sharing preserve the search.

### Record details

Every record page uses the same order:

1. Name, kind, one-sentence description, canonical links, and lifecycle state.
2. What it does and when it fits.
3. When it is a poor fit, known limits, and unknowns.
4. Compatibility and related alternatives, with conditions and versions.
5. Permissions and data access for runnable tools.
6. Price and software license as separate facts.
7. Evidence: claim, source, scope, verification state, and checked date.
8. Setup links and version history.

Keep the source attached to the claim it supports. “Unknown,” “stale,” “disputed,” and “not inspected” are explicit values, never hidden as empty space or implied by color alone.

### Compare

- Compare two to four user-selected records in a side-by-side table.
- Pin dimension names on narrow screens and keep the selected record names visible while scrolling.
- Show evidence links at the fact level. Distinguish conditional facts and unknowns.
- Never crown a winner. The user supplies requirements and makes the choice.
- Encode selected records in the URL. Allow removal and clearing without losing the rest of the comparison.

### Project choices

- State plainly that choices are stored locally and are not uploaded.
- Show the chosen item, project, rationale, constraints, alternatives, and saved date.
- Show an alert only when a cited source change may affect a saved choice. Explain the changed fact and link to its evidence.
- Let the user dismiss an alert or mark it reviewed. Never silently replace a saved choice.

## Frontend stack

- **Vite + React + TypeScript** for one interactive UI that can be built as static assets.
- **React Router** for browse, detail, compare, and project-choice routes. Put search and filter state in URL search parameters.
- **Tailwind CSS v4** with semantic CSS-variable tokens as the only source of component color and spacing.
- **Base UI 1.9 primitives with shadcn-style composition** for accessible component building
  blocks. Components live in the repo and are adapted to this design; no shadcn components are
  vendored yet. Do not mix Base UI and Radix primitives within the same component system.
- **Zod** for user-entered forms and runtime validation at UI boundaries. Author each catalog profile in Markdown with schema-validated YAML frontmatter. Keep the public catalog contract in JSON Schema and validate frontmatter with Ajv; do not maintain a second, hand-copied Zod definition for every catalog record.
- Use React component state for local interaction and React Router URL state for searches and comparisons. Add **Zustand only if** multiple screens need shared transient state that cannot reasonably live in the URL or the local data layer. Do not introduce a global store by default.
- Use a single line-icon family. Do not add an animation library for basic hover, focus, or disclosure behavior.

The frontend talks to a `CatalogRepository` interface. The local app implementation calls a small Node process bound to `127.0.0.1`; that process queries the generated SQLite/FTS5 file. The public static build loads published catalog data directly. Both paths return the same typed record and evidence shapes. No remote API is required.

## Tokens

Treat these values as the initial design contract. Define them as semantic CSS custom properties and map Tailwind utilities to them. Components must use semantic tokens rather than literal colors.

| Token                    | Light theme | Dark theme | Use                                                      |
| ------------------------ | ----------: | ---------: | -------------------------------------------------------- |
| `--color-bg`             |   `#F4F6F3` |  `#101713` | Page canvas                                              |
| `--color-surface`        |   `#FFFFFF` |  `#18221C` | Main panels and inputs                                   |
| `--color-surface-subtle` |   `#EDF1ED` |  `#222D26` | Quiet selected or grouped areas                          |
| `--color-text`           |   `#17231D` |  `#EFF5F0` | Primary text                                             |
| `--color-text-muted`     |   `#526158` |  `#B7C3BA` | Supporting copy                                          |
| `--color-border`         |   `#D6DED8` |  `#39483E` | Quiet section dividers                                   |
| `--color-border-control` |   `#838F86` |  `#7A8B80` | Inputs and boundaries that define an interactive control |
| `--color-action`         |   `#176B54` |  `#65CDA8` | Primary action and links                                 |
| `--color-success`        |   `#246B45` |  `#6FCC8A` | Verified or healthy state                                |
| `--color-warning`        |   `#805500` |  `#EBC36B` | Stale or needs review                                    |
| `--color-danger`         |   `#B42318` |  `#F18D88` | Disputed or failed state                                 |
| `--color-info`           |   `#2859A5` |  `#86B7FF` | Informational state                                      |

Follow the operating-system theme preference initially; a manual theme toggle can override it. The documented text colors meet WCAG 2.2 AA on their default surfaces; verify every actual text, control, focus-ring, and state pairing before release. Body text needs 4.5:1 contrast; large text and meaningful UI boundaries need 3:1.

Other tokens:

- Font: system UI sans stack for prose; system monospace for identifiers and technical values. Bundle no remote fonts, so the UI remains offline.
- Body: 16px minimum, 1.5 line-height. Keep long-form text near 70 characters per line.
- Spacing: 4px base scale; common gaps 8, 12, 16, 24, 32, and 48px.
- Radius: 4px small controls, 8px inputs/buttons, 12px panels. Avoid pill shapes except compact status labels.
- Content width: up to 1440px for browse/compare; around 760px for long-form record text.
- Motion: 120–200ms for small state changes; no motion when `prefers-reduced-motion` is enabled.

## Interaction and accessibility rules

- Use semantic HTML. Links navigate; buttons perform actions. Never make a clickable `div`.
- Every control works with a keyboard, has a visible focus ring, and has a programmatic label.
- Follow the native keyboard pattern for search suggestions, menus, dialogs, tabs, and comboboxes. Escape closes dismissible overlays and returns focus to the trigger.
- Do not use color alone to convey evidence or lifecycle state. Pair each state color with text and, where useful, an icon.
- Use inline explanations for unknown or stale facts. Tooltips may clarify a label but must not carry evidence or other essential information.
- Provide loading, empty, no-match, stale-data, corrupt-dataset, and update-failed states with a clear next action.
- At narrow widths, filters move to a labeled drawer; result rows become stacked; comparison remains horizontally scrollable with row labels kept visible.
- Respect reduced motion, browser zoom, and a 320px viewport. Do not hide essential facts behind hover.

## Copy rules

- Use direct labels: “Browse tools,” “Compare,” “Checked 3 days ago,” “Source unavailable.”
- Distinguish “license” from “price.” Say “Price not verified” when the official pricing source has not been checked.
- Use action labels that name the result: “Add to compare,” “Save project choice,” “Check for updates.”
- Errors say what failed and how to recover. Avoid celebratory copy, unsupported trust claims, and claims of completeness.

## Do not build

- No universal “best” badge, aggregate safety score, or unexplained match score.
- No dashboard charts unrelated to a user decision.
- No AI chat pane; the coding agent is the conversational interface.
- No marketing card wall, gradient hero, fake activity metrics, or decorative logo tiles.
- No server account or cloud sync in the local product.
- No UI fact that is not present in the record/evidence model.
