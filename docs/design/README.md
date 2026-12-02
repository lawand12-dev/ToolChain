# Design Best Practices Reference

Reference notes distilled from Vercel Geist, Linear, and Supabase design systems. This folder captures reusable **font, icon, color, spacing, layout, and surface** practices for ToolChain UI/docs work.

> **Scope:** Reference/best-practice notes. The project-specific visual contract remains [`../../DESIGN.md`](../../DESIGN.md).

## Sources

| System       | Primary sources                                                                                                                       | Notes                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Vercel Geist | https://vercel.com/geist/introduction, https://vercel.com/geist/colors, https://vercel.com/geist/typography                           | Official Geist docs fetched via `webfetch`; token summaries cross-checked via Context.dev search.                   |
| Linear       | https://linear.app/brand                                                                                                              | Brand guidelines + Context.dev search highlights; Linear’s full internal product design system is not fully public. |
| Supabase     | https://supabase.com/design-system, https://supabase.com/design-system/docs/icons, https://supabase.com/design-system/docs/typography | Official Supabase design system docs fetched via `webfetch`.                                                        |

Research method: Context.dev `web-search` (request IDs: `d6d7cfe2-8020-45f2-ae3c-30e37f3b8c50`, `fc6b6491-1d8b-4cab-a2e5-d2681c6472ec`, `f0fbf7fa-1a8f-46d5-b4b5-a4710e747eb3`) plus direct page fetches. Craft Anything MCP browser inspection was attempted for `vercel.com` but returned `consent_required` in this session; no browser capture was produced.

## Files

- [`typography.md`](typography.md) - typefaces, scale, hierarchy, line-height, letter-spacing, code typography.
- [`icons.md`](icons.md) - icon grids, sizing, stroke/fill rules, tinting, accessibility, custom icon workflow.
- [`color-and-theming.md`](color-and-theming.md) - semantic color scales, contrast, backgrounds, borders, theming.
- [`layout-spacing-surfaces.md`](layout-spacing-surfaces.md) - spacing, layout rhythm, radius/shadows/surfaces, component consistency.

## Cross-system takeaways

1. **Semantic tokens over raw values.** Use named roles (`background`, `foreground`, `border`, `primary`) instead of hardcoded hex in components.
2. **Typography is a system.** Size, line-height, weight, and letter-spacing are designed together; don’t tweak one in isolation.
3. **Icons are functional, not decorative.** Pair with labels where meaning is ambiguous; keep optical consistency and accessible names.
4. **Spacing needs a base unit.** 4px-based scales create predictable rhythm and easier composition.
5. **Accessibility is part of the default.** Contrast, focus states, hit targets, and non-color cues are not polish.
6. **Constrain the palette.** Strong systems use few neutrals/surfaces aggressively and reserve accent colors for meaning/action.
