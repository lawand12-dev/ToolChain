# Layout, Spacing, and Surfaces Best Practices

## Vercel Geist

**Source:** https://vercel.com/geist/introduction, https://vercel.com/geist/colors, Context.dev research

- **Foundations include materials and grid:** Layout is treated as a first-class system alongside color/type.
- **Surface layering:** Use Background 1/2 and gray 100–300 deliberately for depth; avoid unnecessary background differentiation.
- **Borders/shadows:** Prefer subtle, consistent border steps; use translucent shadows and avoid alpha-border overlap artifacts.
- **Developer-tool aesthetic:** Dense but clear; strong alignment and predictable component sizing.

## Linear

**Source:** https://linear.app/brand

- **Space to breathe:** Give brand and UI elements enough surrounding space; avoid cramped/cluttered layouts.
- **Focused hierarchy:** Restraint in visual noise helps primary actions/content stand out.

## Supabase

**Source:** https://supabase.com/design-system, Context.dev research

- **Patterns before pixels:** UI patterns (forms, layout, navigation, tables, empty states, modality) provide repeatable structure.
- **Fragment/atom layering:** Compose complex UI from atoms -> fragments -> patterns to keep consistency.
- **Spacing discipline:** Use a consistent spacing scale (4px base is common) for padding/gaps/margins.

## Live capture evidence (Craft Anything, 2026-12-02)

| Site        | Spacing signals                             | Radius signals                     | Surface/shadow signals                                                  |
| ----------- | ------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------- |
| Vercel      | frequent `2,4,6,8,12,16,24,32,40px`         | `4,6,8,20px`, pill `9999px`        | subtle 1px border-like shadows, translucent dark overlays               |
| Linear      | frequent `2,4,6,8,10,12,14,16,24,32px`      | `4,6,8,12,16px`, pill/circle       | dark layered surfaces, inset/overlay shadows, low-contrast borders      |
| Supabase    | frequent `4,8,12,16,20,24,32,40,64,96px`    | `5.33,8,10.67,16px`, pill `9999px` | light layered surfaces, soft elevation, subtle 1px inset/border shadows |
| Primer      | frequent `4,8,12,16,24,32,48,56,96px`       | `6,8,12,24px`                      | clean light surfaces, minimal shadows, strong layout spacing            |
| shadcn/ui   | frequent `4,6,8,10,12,14,16,20,24,48px`     | `6,8,10,18,24,9999px`              | tokenized semantic surfaces, subtle border/shadow separation            |
| Stripe Docs | frequent `1,2,4,6,8,10,12,16,20,24,32,48px` | `4,6,7,8,14px`                     | docs-optimized surfaces, clear borders, restrained elevation            |

**Observed patterns:** 4px-derived spacing rhythm is common; pill radii appear for controls/chips; borders/shadows are subtle and separate layers, not decorate.

## Best-practice checklist

- [ ] Use a **4px spacing base** (or project equivalent) and expose spacing tokens.
- [ ] Define **layout primitives**: container widths, grid/gaps, section padding, page/header patterns.
- [ ] Keep **hit targets** >= 24px where possible; 44px for primary touch targets on mobile.
- [ ] Use **radius/elevation tokens** consistently; don’t invent one-off corner/shadow values.
- [ ] Prefer **semantic surfaces** (default, muted, raised, overlay) over arbitrary backgrounds.
- [ ] Design **empty/loading/error/success states** as part of the layout system.
- [ ] Test responsive behavior at narrow widths; avoid horizontal overflow and clipped focus rings.
- [ ] Keep visual hierarchy clear: spacing and typography should do most of the work before adding borders/shadows.
