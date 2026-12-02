# Design Best Practices Reference

Reference notes distilled from Vercel Geist, Linear, and Supabase design systems. This folder captures reusable **font, icon, color, spacing, layout, and surface** practices for ToolChain UI/docs work.

> **Scope:** Reference/best-practice notes. The project-specific visual contract remains [`../../DESIGN.md`](../../DESIGN.md).

## Sources

| System       | Primary sources                                                                                                                       | Notes                                                                                                               |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Vercel Geist | https://vercel.com/geist/introduction, https://vercel.com/geist/colors, https://vercel.com/geist/typography                           | Official Geist docs fetched via `webfetch`; token summaries cross-checked via Context.dev search.                   |
| Linear       | https://linear.app/brand                                                                                                              | Brand guidelines + Context.dev search highlights; Linear’s full internal product design system is not fully public. |
| Supabase     | https://supabase.com/design-system, https://supabase.com/design-system/docs/icons, https://supabase.com/design-system/docs/typography | Official Supabase design system docs fetched via `webfetch`.                                                        |

Research method: Context.dev `web-search` (request IDs: `d6d7cfe2-8020-45f2-ae3c-30e37f3b8c50`, `fc6b6491-1d8b-4cab-a2e5-d2681c6472ec`, `f0fbf7fa-1a8f-46d5-b4b5-a4710e747eb3`) plus direct page fetches. Craft Anything MCP browser capture (`web_site_open` + `web_site_capture`, `--allow-run`) captured live design tokens from `vercel.com`, `linear.app`, `supabase.com`, `primer.style`, `ui.shadcn.com`, and `docs.stripe.com` (desktop/mobile widths).

## Live capture highlights (Craft Anything)

| Site                            | Fonts observed                                   | Key text/foreground                        | Key radii                | Spacing/rhythm signals             |
| ------------------------------- | ------------------------------------------------ | ------------------------------------------ | ------------------------ | ---------------------------------- |
| Vercel (`vercel.com`)           | GeistSans, Geist Mono                            | `#171717`, `#4d4d4d`, `#666666`            | `6,8,20,9999px`          | `2,4,6,8,12,16,24,32,40px`         |
| Linear (`linear.app`)           | Inter Variable, Berkeley Mono                    | `#f7f8f8`, `#d0d6e0`, `#8a8f98`            | `4,6,8,12,16,9999px`     | `2,4,6,8,10,12,14,16,24,32px`      |
| Supabase (`supabase.com`)       | Inter, Source Code Pro, Manrope                  | `#030303`, `#696969`, `#525252`            | `5.33,8,10.67,16,9999px` | `4,8,12,16,20,24,32,40,64,96px`    |
| Primer (`primer.style`)         | Mona Sans, Mona Sans VF                          | `#000000`, `#58635b`, `#0055d5`            | `6,8,12,24px`            | `4,8,12,16,24,32,48,56,96px`       |
| shadcn/ui (`ui.shadcn.com`)     | Geist                                            | `#0a0a0a`, `#737373`, `#fafafa`            | `6,8,10,18,24,9999px`    | `4,6,8,10,12,14,16,20,24,48px`     |
| Stripe Docs (`docs.stripe.com`) | System UI stack, Menlo/Consolas, Source Code Pro | `#1a2c44`, `#414552`, `#50617a`, `#5469d4` | `4,6,7,8,14px`           | `1,2,4,6,8,10,12,16,20,24,32,48px` |

_Captures are point-in-time public-page observations; use as evidence, not immutable spec. Cross-origin CSS vars/breakpoints may be missing._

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
