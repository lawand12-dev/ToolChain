# Design Rules: Components

Rules for ToolChain UI components. Grounded in `packages/catalog-ui` and `apps/catalog-web`.

## Global component rules (must)

- **Semantics first:** `<button>` for actions, `<a href>` for navigation, `<label>` for fields, `<table>` for tabular data.
- **Visible labels:** every input has a visible label; placeholder is not a label.
- **44px minimum target** for interactive controls (or equivalent comfortable hit area).
- **Focus visible:** use clear `:focus-visible` outline (`--color-action`, offset) on all interactive elements.
- **States:** every interactive component defines default, hover, active, focus-visible, disabled, loading (if applicable), and error (if applicable).
- **No color-only meaning.** Status must include text and/or icon.
- **Copyable IDs/commands** should use mono font and afford copy action where useful.

## Buttons

- **Primary:** `--color-action` fill, `--color-on-action` text, 6px radius, 150ms color transition. Use for the main action in a view.
- **Ghost/secondary:** transparent/subtle fill, `--color-border-control` border, text color `--color-text`. Use for secondary actions.
- **Disabled:** `disabled` attribute, `not-allowed` cursor, reduced opacity; no hover effect.
- **Do:** one primary action per local context. **Don’t:** use multiple competing primary buttons.

## Inputs, selects, search

- Visible label, optional help text, and error text below field.
- Border uses `--color-border-control`; focus uses action outline.
- Search inputs should support `/` or clear keyboard affordance where appropriate.
- Error state: text + icon/border signal; do not rely on red border alone.

## Tables & data views

- Use semantic tables for comparisons/catalog data.
- Sticky/clear headers where helpful; keep alignment consistent (numbers/versions tabular).
- Provide **loading, empty, error** states with next action.
- Empty state: explain what’s empty and what to do next (clear filters, search, create).

## Cards/panels

- Surface `--color-surface`, border `--color-border`, radius 8–10px.
- Keep padding consistent; avoid nesting too many bordered containers.
- Use subtle surface for internal sections, not extra heavy cards.

## Modals/drawers/command palette

- Use `--color-surface-elevated`.
- Trap focus, close on `Escape`, restore focus on close.
- Clicking overlay may close non-destructive modals; destructive flows require explicit action.
- Command palette/quick jump: keyboard-first, visible shortcut hints, clear empty/no-results state.

## Status badges

- Map to semantic status tokens: success/warning/danger/info.
- Always include label text; icon optional but helpful.
- Never use status color for non-status decoration.

## Code & technical content

- Mono for IDs, versions, commands, package names, paths, JSON, MCP schemas.
- Code blocks use subtle surface, border, readable contrast, horizontal scroll when needed.
- Copy buttons should confirm success accessibly.

## Navigation

- Current page/state visible (not color-only).
- Mobile nav must be keyboard accessible and closable via Escape.
- Links look like links when inline; nav items can be styled but need clear affordance.
