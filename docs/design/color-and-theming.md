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

## Best-practice checklist

- [ ] Define **semantic color roles** (bg, fg, muted, border, accent, danger, success, warning).
- [ ] Use **scale steps by purpose**, not by visual guess.
- [ ] Maintain **contrast**: text 4.5:1, large text 3:1, UI boundaries/states clearly perceivable.
- [ ] Provide **light and dark** themes with equivalent semantic meaning.
- [ ] Limit accent colors; reserve strong chroma for action/status.
- [ ] Avoid alpha-border stacking and opaque shadows on layered surfaces.
- [ ] Document when to use brand color vs readable primary text color.
