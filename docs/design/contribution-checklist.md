# Design Contribution Checklist

Use this checklist when adding or changing UI/design in ToolChain.

## Before implementing

- [ ] Read [`../../DESIGN.md`](../../DESIGN.md) and relevant rules in `docs/design/`.
- [ ] Confirm the change fits the monochrome, developer-tool visual direction.
- [ ] Identify whether this is a **token**, **component**, **pattern**, or **one-off screen** change.
- [ ] Reuse existing tokens/components before adding new ones.

## Design & implementation

- [ ] Uses semantic tokens from `packages/catalog-ui/tokens.css` (no ad hoc hex in components).
- [ ] Works in **dark and light** themes.
- [ ] Has clear hierarchy, spacing, and readable typography.
- [ ] Interactive states covered: default/hover/active/focus-visible/disabled/(loading/error if needed).
- [ ] Icons are consistent, semantic, and accessible.
- [ ] Motion is minimal and respects reduced motion.

## Accessibility

- [ ] Keyboard accessible; visible focus.
- [ ] Semantic HTML/ARIA correct.
- [ ] Labels/errors/help text present for forms.
- [ ] Contrast meets WCAG 2.2 AA.
- [ ] No color-only meaning.
- [ ] 44px minimum touch targets.

## Content

- [ ] Copy is clear, factual, and specific.
- [ ] Empty/loading/error states have next actions.
- [ ] No antislop copy (em dashes, decorative emoji, hype, fabricated metrics).

## Verification

- [ ] Tested at narrow/mobile width and desktop.
- [ ] Tested keyboard-only flow.
- [ ] Tested dark/light theme.
- [ ] Tested reduced-motion if motion was added.
- [ ] Screenshots/evidence captured for UI changes (before/after when useful).

## Docs

- [ ] Update `DESIGN.md` if visual contract/tokens changed.
- [ ] Update `docs/design/` rules/reference if pattern changed.
- [ ] Add ADR if the change is a significant design/system decision.
