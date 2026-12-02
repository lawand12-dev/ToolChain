# Design System (Monochrome Linear + Vercel Craft)

## Product brief

ToolChain (`toolchain.run`) is an open-source, evidence-first engineering knowledge and project preparation infrastructure for developers and AI coding agents. Developers use it to discover tools, inspect verified release versions, compare factual trade-offs, and compile deterministic engineering blueprints before writing code.

The product spans a browser UI, Streamable HTTP MCP (`/api/mcp`), offline stdio MCP, and a CLI, all reading the same compiled catalog. No surface implies that ToolChain has certified a tool when it has not, and no surface crowns a universal winner.

## Visual direction (User-requested Linear & Vercel monochrome system)

ToolChain follows a disciplined black-and-white monochrome design language derived from live styleguide inspection of Linear (`#08090a` deep obsidian canvas, `#0f1011` charcoal surfaces, `#f7f8f8` crisp white ink, 1px architectural hairlines) and Vercel (`#fafafa` near-white light canvas, `#171717` ink, sharp 6px controls, tight negative display tracking).

This aligns directly with the monochrome black-and-white ToolChain gear-and-T logo (`assets/brand/`).

- **Antislop dials:** `ENERGY 2 (Balanced)` / `RHYTHM 2 (Consistent hairline grid with deliberate full-width and split breaks)` / `MOTION 1 (Tactile 120ms hover/focus/active transitions only, zero decorative loops)`.
- **Theme default:** Dark-first default (`#08090a`) for a developer engineering instrument, paired with a complete, high-contrast light mode (`#fafafa`) toggle that works across every component, logo lockup, and breakpoint.
- **No decorative color:** Monochrome black, white, and calibrated neutral grays carry all layout, typography, borders, and primary actions. Functional semantic colors (green/amber/red/blue) appear ONLY on real verification/lifecycle states paired with explicit text and icons.
- **Typography:** Self-hosted variable `Geist` (`@fontsource-variable/geist`) for crisp UI legibility, tight negative display tracking (`-0.042em` on hero H1), and OpenType `"cv01", "ss03"`. Self-hosted variable `Geist Mono` (`@fontsource-variable/geist-mono`) is reserved strictly for resource IDs, versions, commands, package names, transports, and JSON/MCP schemas.
- **Elevation & radii:** Flat architectural surfaces separated by `1px` hairline borders rather than heavy drop shadows. Controls and buttons use `6px` (`rounded-md`); panels and dialogs use `8px–10px`. Backdrop blur is capped strictly to the single sticky navigation header (R-10).

## Product structure

Top-level navigation:

- **Browse** (`/browse`): search, filter, and explore all canonical records.
- **Prepare** (`/prepare`): deterministic, zero-LLM Engineering Project Preparation Blueprint generator with Markdown and JSON export.
- **Compare** (`/compare`): compare 2 to 5 selected records side by side across factual dimensions.
- **Stacks** (`/collections`): curated reference stacks and workflow kits hydrated from canonical IDs.
- **Choices** (`/choices`): locally stored architecture choices and evidence-change alerts.
- **Docs & MCP** (`/docs`): live `/api/mcp` probe, 7-tool MCP reference, CLI examples, and static export links.

## Semantic tokens (WCAG 2.2 AA verified)

All pairings were verified against WCAG 2.2 AA (normal text >= 4.5:1, non-text UI controls >= 3.0:1):

| Token                      | Dark theme (default) | Light theme | Use                                                   |
| -------------------------- | -------------------: | ----------: | ----------------------------------------------------- |
| `--color-bg`               |            `#08090a` |   `#fafafa` | Primary page canvas                                   |
| `--color-surface`          |            `#0f1011` |   `#ffffff` | Panels, tables, and primary containers                |
| `--color-surface-subtle`   |            `#16181a` |   `#f2f2f3` | Recessed headers, code blocks, hover fills            |
| `--color-surface-elevated` |            `#1c1e21` |   `#ffffff` | Modals and command palette surfaces                   |
| `--color-text`             |            `#f7f8f8` |   `#171717` | Primary text (18.73:1 dark, 17.9:1 light)             |
| `--color-text-muted`       |            `#9ba1a6` |   `#52525b` | Supporting metadata (7.29:1 dark, 7.6:1 light)        |
| `--color-border`           |            `#232629` |   `#e4e4e7` | Hairline architectural dividers                       |
| `--color-border-control`   |            `#636970` |   `#71717a` | Interactive inputs & button borders (>= 3.4:1)        |
| `--color-action`           |            `#ededed` |   `#171717` | Primary monochrome button fill & high-contrast accent |
| `--color-on-action`        |            `#08090a` |   `#ffffff` | Label ink on primary monochrome buttons               |
| `--color-success`          |            `#4cc38a` |   `#166534` | Verified / active status (always paired with text)    |
| `--color-warning`          |            `#f0b429` |   `#854d0e` | Stale / maintenance / caution status                  |
| `--color-danger`           |            `#f87171` |   `#b91c1c` | Disputed / EOL / error status                         |
| `--color-info`             |            `#7dd3fc` |   `#1d4ed8` | Informational status                                  |

## Brand logo assets (`assets/brand/`)

Derived from `toolchain-logo.png` and synced to `apps/catalog-web/public/` on build:

- `logo-horizontal-dark.png` / `logo-horizontal-light.png`: header navbar lockups.
- `logo-mark-dark.png` / `logo-mark-light.png`: square gear+T emblem for footer, docs, and compact badges.
- `logo-full-dark.png` / `logo-full-light.png`: full vertical lockup with wordmark and tagline for README and brand references.
- `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`: browser & PWA icons.
- `og-image.png` (1200x630): monochrome social/Open Graph preview card.

## Interaction and accessibility rules

- Native HTML semantics: `<button>` for actions, `<a href>` for navigation, visible `<label>` on every field.
- Minimum `44px` touch targets, `cursor: pointer` on enabled controls, `cursor: not-allowed` on disabled controls.
- High-contrast `:focus-visible` outlines in both dark and light modes; `Escape` closes all modals and drawers.
- Every data view provides explicit loading, empty, and error states with next actions.
- Zero em dashes, zero fabricated metrics, zero decorative emoji, zero hover-only evidence.

## Related design docs

- [`docs/design/README.md`](docs/design/README.md): rules (foundations, components, accessibility, content, motion, checklist) and external reference research.
- [`packages/catalog-ui/tokens.css`](packages/catalog-ui/tokens.css): semantic token source of truth.
