# Design Rules: Accessibility

ToolChain UI must meet **WCAG 2.2 AA** baseline. Accessibility is a default requirement, not polish.

## Core rules (must)

- **Contrast:** normal text >= 4.5:1; large text/UI icons/controls/borders >= 3:1 where required.
- **Keyboard:** every interactive flow works with keyboard only. No traps. Visible focus always present.
- **Focus visible:** use `:focus-visible` with strong contrast in dark and light themes.
- **Semantics:** use native HTML elements before ARIA. ARIA only when needed and correct.
- **Labels:** every form control has a visible label/name. Icon-only buttons have `aria-label`.
- **Errors:** identify errors in text, associate with field (`aria-describedby` or equivalent), and suggest fix.
- **Target size:** minimum 44px touch target for interactive controls.
- **Motion:** respect `prefers-reduced-motion`; avoid essential motion and flashing.

## Checklist for PRs

### Structure & semantics

- [ ] Headings are hierarchical and meaningful.
- [ ] Landmarks/regions used appropriately (`main`, `nav`, `header`, `footer`).
- [ ] Links are `<a href>`, actions are `<button>`.
- [ ] Tables have headers/scope where needed.

### Keyboard & focus

- [ ] Tab order follows visual/logical order.
- [ ] Focus is visible on all interactive elements.
- [ ] Modals/drawers trap focus and restore focus on close.
- [ ] `Escape` closes overlays/menus where appropriate.
- [ ] No hover-only interaction.

### Forms & feedback

- [ ] Inputs have visible labels.
- [ ] Required/optional state is clear.
- [ ] Errors are text-based and programmatically associated.
- [ ] Loading/empty/error states have clear next action.

### Color & media

- [ ] No color-only meaning; status includes text/icon.
- [ ] Text and control contrast pass AA.
- [ ] Icons/images have appropriate alt/aria-hidden.
- [ ] Theme toggle works across all components.

### Content & behavior

- [ ] Copy is clear and specific.
- [ ] External links and destructive actions are understandable.
- [ ] Dynamic updates announce appropriately when needed (`aria-live` sparingly).

## Common pitfalls to avoid

- Placeholder-as-label.
- Removing outline without replacement.
- `div`/`span` clickable without keyboard semantics.
- Low-contrast muted text for critical information.
- Disabled-looking but still focusable/confusing controls.
- Status communicated only by green/red dot.
