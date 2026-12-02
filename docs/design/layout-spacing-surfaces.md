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

## Best-practice checklist

- [ ] Use a **4px spacing base** (or project equivalent) and expose spacing tokens.
- [ ] Define **layout primitives**: container widths, grid/gaps, section padding, page/header patterns.
- [ ] Keep **hit targets** >= 24px where possible; 44px for primary touch targets on mobile.
- [ ] Use **radius/elevation tokens** consistently; don’t invent one-off corner/shadow values.
- [ ] Prefer **semantic surfaces** (default, muted, raised, overlay) over arbitrary backgrounds.
- [ ] Design **empty/loading/error/success states** as part of the layout system.
- [ ] Test responsive behavior at narrow widths; avoid horizontal overflow and clipped focus rings.
- [ ] Keep visual hierarchy clear: spacing and typography should do most of the work before adding borders/shadows.
