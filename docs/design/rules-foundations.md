# Design Rules: Foundations

Project-specific rules for ToolChain UI. These rules complement [`../../DESIGN.md`](../../DESIGN.md) and [`../../packages/catalog-ui/tokens.css`](../../packages/catalog-ui/tokens.css).

## Tokens (must)

- **Use semantic tokens**, not raw hex in components, unless defining the token source.
- **Source of truth:** `packages/catalog-ui/tokens.css`. Any token change must update `DESIGN.md` and be reviewed for contrast.
- **Themes:** dark default (`:root[data-theme="dark"]`), light via `prefers-color-scheme: light` and `[data-theme="light"]`. Every component must work in both.

| Token                                  | Role             | Use                                               | Don’t                                                    |
| -------------------------------------- | ---------------- | ------------------------------------------------- | -------------------------------------------------------- |
| `--color-bg`                           | Canvas           | Page background                                   | Card/panel background unless intentionally recessed      |
| `--color-surface`                      | Primary surface  | Panels, tables, cards                             | Full-page canvas replacement                             |
| `--color-surface-subtle`               | Recessed surface | Hover fills, code blocks, table headers           | Primary text container background without contrast check |
| `--color-surface-elevated`             | Elevated surface | Modals, command palette, popovers                 | General card background                                  |
| `--color-text`                         | Primary text     | Headings, body, primary labels                    | Muted metadata                                           |
| `--color-text-muted`                   | Secondary text   | Metadata, captions, supporting text               | Long-form body, critical labels                          |
| `--color-border`                       | Hairline border  | Dividers, panel borders                           | Interactive control border when 3:1 is required          |
| `--color-border-control`               | Control border   | Inputs, secondary buttons, interactive boundaries | Decorative divider                                       |
| `--color-action` / `--color-on-action` | Primary action   | Primary button fill/ink, focus outline base       | Decorative background                                    |
| `--color-success/warning/danger/info`  | Status           | Verification/lifecycle state only                 | Decorative accent, chart-only color without label        |

## Typography (must)

- **UI font:** Geist Variable (`"Geist Variable", Geist, ...`), `font-feature-settings: "cv01", "ss03"`.
- **Mono:** Geist Mono for IDs, versions, commands, package names, transports, paths, JSON/MCP schemas, code.
- **No arbitrary font families.** Do not introduce new fonts without a design decision.
- **Scale:** use existing classes/tokens (`hero-display`, Tailwind text utilities) consistently. Headings use tight tracking; hero uses `-0.042em`.
- **Readability:** body line-height ~1.55; long-form copy should remain readable at 320px width.
- **Numeric alignment:** use `tabular-nums` for tables, comparisons, metrics, versions where alignment helps.

## Spacing & layout (should)

- **Base rhythm:** 4px-derived spacing. Prefer existing spacing scale/utilities; avoid one-off px values unless needed.
- **Layout:** use consistent page gutters, max widths, and section spacing. Keep content scannable.
- **Density:** developer-tool dense, but never cramped. Minimum 44px touch targets for interactive controls.
- **Borders over shadows:** separate surfaces with 1px borders; use shadows sparingly and only for elevation (modals/popovers).

## Surfaces & radius (must)

- **Radius:** controls/buttons `6px` (`rounded-md`); panels/dialogs `8–10px`; pills only when semantically appropriate (badges/chips).
- **No heavy drop shadows.** Prefer flat surfaces and hairlines.
- **Backdrop blur:** only for the sticky navigation header (performance/accessibility rule).

## Icons (should)

- **Library:** use the existing icon system (`lucide-react` as used in web; `ResourceIcon`/brand assets where appropriate). Don’t mix arbitrary icon packs.
- **Size:** 16px dense UI, 20/24px standard; keep stroke/optical weight consistent.
- **Color:** `currentColor` / semantic tokens. No hardcoded icon colors except brand assets.
- **Meaning:** icons paired with text where ambiguous; decorative icons get `aria-hidden="true"`.

## Theme & brand (must)

- **Monochrome-first.** Black/white/neutral grays carry layout and primary actions.
- **Functional color only for real state.** Success/warning/danger/info must be paired with text/icon, never color-only.
- **Brand assets:** use files from `assets/brand/` / synced public assets. Don’t recreate logos ad hoc.
- **No antislop violations:** no em dashes in UI copy, no decorative emoji, no fabricated metrics, no hover-only evidence.
