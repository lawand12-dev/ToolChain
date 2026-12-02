# Color & Theming Best Practices

## Vercel Geist

**Source:** https://vercel.com/geist/colors

- **Scales with intent:** 10 color scales (backgrounds, gray, gray-alpha, blue, red, amber, green, teal, purple, pink). Non-background scales use steps 100–1000 with defined roles.
- **Semantic step mapping:**
  - 100–300: component backgrounds (default/hover/active)
  - 400–600: borders (default/hover/active)
  - 700–800: high-contrast backgrounds
  - 900–1000: secondary/primary text and icons
- **Two background levels:** Background 1 default; Background 2 sparingly for subtle differentiation.
- **Gray vs gray-alpha:** Use solid gray for normal UI; gray-alpha only when background should show through (shadows/overlays).
- **Border discipline:** Draw each border once; avoid overlapping alpha borders (they darken intersections).
- **Shadows:** Keep material shadows translucent to avoid gray halos.
- **Accessibility:** High-contrast, accessible color system; pair color with contrast-checked text/icon steps.

## Linear

**Source:** https://linear.app/brand

- **Monochrome discipline:** Brand usage prefers restrained monochrome (light/dark neutrals) with plenty of space.
- **Calm interface signal:** Limited palette and strong contrast support a focused, product-first UI.

## Supabase

**Source:** https://supabase.com/design-system, https://supabase.com/design-system/docs/typography

- **Theming system:** Simple, extensible theming; semantic color usage documented separately.
- **Brand/primary balance:** `text-primary` is readable on app surfaces; brighter brand fills are used for focus rings/selected controls where appropriate.
- **Tokenized usage:** Prefer semantic Tailwind/token classes over raw color values.

## Live capture evidence (Craft Anything, 2026-12-02)

| Site        | Background signals                                     | Text/foreground signals                    | Accent/status signals                                                     |
| ----------- | ------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------- |
| Vercel      | `#ffffff`, `#fafafa`, `#171717`                        | `#171717`, `#4d4d4d`, `#666666`, `#8f8f8f` | blue/amber/green/teal/purple/pink/red scale tokens present                |
| Linear      | `#08090a`, `#0f1011`, `#161718`, subtle white overlays | `#f7f8f8`, `#e2e4e7`, `#8a8f98`, `#62666d` | blue/green/red/yellow/orange/indigo/teal tokens present                   |
| Supabase    | `#fdfdfd`, `#ffffff`, subtle black overlays            | `#030303`, `#696969`, `#525252`, `#a0a0a0` | green brand (`#0e7e4e/#3fcf8e`), amber/crimson/indigo/violet scale tokens |
| Primer      | `#ffffff`, `#f6f8fa`, `#f2f5f3`                        | `#000000`, `#58635b`, `#0055d5`            | blue/green/red/yellow/orange/purple/coral/pink scale tokens               |
| shadcn/ui   | `#ffffff`, `#fafafa`, `#f5f5f5`, `#171717`             | `#0a0a0a`, `#737373`, `#fafafa`            | neutral-first semantic tokens + chart/status accents                      |
| Stripe Docs | `#f7fafc`, `#ffffff`, `#d4dee9`                        | `#1a2c44`, `#414552`, `#50617a`, `#5469d4` | blue/purple accents, docs-friendly muted neutrals                         |

**Observed patterns:** neutral foundation dominates; accents are semantic/restrained; dev-tool systems favor layered surfaces, muted text tiers, and clear focus/action colors.

## Best-practice checklist

- [ ] Define **semantic color roles** (bg, fg, muted, border, accent, danger, success, warning).
- [ ] Use **scale steps by purpose**, not by visual guess.
- [ ] Maintain **contrast**: text 4.5:1, large text 3:1, UI boundaries/states clearly perceivable.
- [ ] Provide **light and dark** themes with equivalent semantic meaning.
- [ ] Limit accent colors; reserve strong chroma for action/status.
- [ ] Avoid alpha-border stacking and opaque shadows on layered surfaces.
- [ ] Document when to use brand color vs readable primary text color.
