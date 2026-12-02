# Icon Best Practices

## Vercel Geist

**Source:** https://vercel.com/geist/introduction

- **Purpose-built icon set:** Geist icons are tailored for developer tools; icons, logos, and pixel icons ship as `@vercel/geistcn-assets`.
- **Import pattern:** Icons are first-class components (`IconPencilEdit`), making size/color/stroke control explicit in code.
- **Use with labels:** Developer-tool actions are often ambiguous; pair icons with text in dense/productivity UIs unless the meaning is universally clear.

## Linear

**Source:** https://linear.app/brand, Context.dev research

- **Clarity and restraint:** Brand/icon usage should have room to breathe; avoid clutter.
- **Consistency over novelty:** Use the same icon metaphor for the same action across the product.

## Supabase

**Source:** https://supabase.com/design-system/docs/icons

- **Principles:** Paired (accompany text), Clear (legible at small sizes, unembellished), Consistent (same icon for same action).
- **Tinting:** Tint icons like text with semantic classes (e.g. `text-foreground-muted`), not ad hoc colors.
- **Destructive actions:** Don’t make the icon itself `text-destructive` as the only signal; confirm destructive actions with a dialog/pattern.
- **Two-tier system:**
  - **UI icons:** Use Lucide for standard UI needs.
  - **Custom icons:** Create custom icons only when Lucide lacks the metaphor; keep them in a managed icon package.
- **Custom SVG rules:**
  - 24x24 viewBox; content optically centered (~18x18).
  - Use `stroke="currentColor"` / `fill="none"` for stroke icons; `stroke="none"` + `fill="currentColor"` for fill-only logos/icons.
  - Default stroke width 1.5 (overridable at call site).
  - No hardcoded colors, no unnecessary wrappers/clipPaths/defs.
  - Put shared styling on root `<svg>`; keep structure simple.
- **Build/validation:** Validate and build icon components; naming follows kebab-case source -> PascalCase component.

## Live capture evidence (Craft Anything, 2026-12-02)

- Captures confirmed icon-heavy product UIs but did not extract icon sprite internals; use official docs for system rules.
- **Vercel/Geist:** icon package `@vercel/geistcn-assets`; icons as components.
- **Supabase:** Lucide for standard UI icons; custom icons in managed package with strict 24x24/currentColor/stroke rules.
- **Linear:** public brand guidance emphasizes clarity/consistency; product icon details are less publicly documented.

## Best-practice checklist

- [ ] Use a **single primary icon library** (e.g. Lucide) before adding custom icons.
- [ ] Keep icons on a **24x24 grid** with consistent optical weight.
- [ ] Default sizes: 16px dense UI, 20/24px standard UI; avoid arbitrary sizes.
- [ ] Use **currentColor/semantic tokens** so icons work in light/dark themes.
- [ ] Provide accessible names (`aria-label`, `aria-hidden` when decorative, visible label when possible).
- [ ] Don’t rely on icon color alone for meaning (error/success/warning).
- [ ] For custom icons, document source SVG, naming, and build/validation steps.
