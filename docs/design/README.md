# Design Documentation

Design docs for ToolChain, split into **project rules** (what to follow) and **reference research** (external evidence/best practices).

> **Canonical contract:** [`../../DESIGN.md`](../../DESIGN.md) defines the ToolChain visual system, semantic tokens, brand assets, and core interaction rules.  
> **Token source:** [`../../packages/catalog-ui/tokens.css`](../../packages/catalog-ui/tokens.css)

## Rules (project-specific)

Use these when designing or implementing ToolChain UI:

| File                                                     | Purpose                                                                                |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [`rules-foundations.md`](rules-foundations.md)           | Tokens, typography, spacing, surfaces, icons, theme/brand rules                        |
| [`rules-components.md`](rules-components.md)             | Component patterns and required states (buttons, inputs, tables, modals, status, code) |
| [`rules-accessibility.md`](rules-accessibility.md)       | WCAG 2.2 AA rules and PR checklist                                                     |
| [`rules-content.md`](rules-content.md)                   | UX writing, microcopy, technical formatting, evidence-first voice                      |
| [`rules-motion.md`](rules-motion.md)                     | Tactile motion rules and reduced-motion behavior                                       |
| [`contribution-checklist.md`](contribution-checklist.md) | Design/UI change checklist before PR                                                   |

## Reference (external research)

These files capture observed patterns from external design systems; they inform decisions but do **not** override ToolChain rules:

| File                                                       | Purpose                                               |
| ---------------------------------------------------------- | ----------------------------------------------------- |
| [`typography.md`](typography.md)                           | Type scale, font pairing, code typography reference   |
| [`icons.md`](icons.md)                                     | Icon grids, tinting, SVG/component workflow reference |
| [`color-and-theming.md`](color-and-theming.md)             | Semantic color scales, theming, contrast reference    |
| [`layout-spacing-surfaces.md`](layout-spacing-surfaces.md) | Spacing, radii, elevation/surface reference           |

## Live capture highlights (Craft Anything)

Research method: Context.dev `web-search` (request IDs: `d6d7cfe2-8020-45f2-ae3c-30e37f3b8c50`, `fc6b6491-1d8b-4cab-a2e5-d2681c6472ec`, `f0fbf7fa-1a8f-46d5-b4b5-a4710e747eb3`) plus direct page fetches. Craft Anything MCP browser capture (`web_site_open` + `web_site_capture`, `--allow-run`) captured live design tokens from `vercel.com`, `linear.app`, `supabase.com`, `primer.style`, `ui.shadcn.com`, and `docs.stripe.com` (desktop/mobile widths).

| Site                            | Fonts observed                                   | Key text/foreground                        | Key radii                | Spacing/rhythm signals             |
| ------------------------------- | ------------------------------------------------ | ------------------------------------------ | ------------------------ | ---------------------------------- |
| Vercel (`vercel.com`)           | GeistSans, Geist Mono                            | `#171717`, `#4d4d4d`, `#666666`            | `6,8,20,9999px`          | `2,4,6,8,12,16,24,32,40px`         |
| Linear (`linear.app`)           | Inter Variable, Berkeley Mono                    | `#f7f8f8`, `#d0d6e0`, `#8a8f98`            | `4,6,8,12,16,9999px`     | `2,4,6,8,10,12,14,16,24,32px`      |
| Supabase (`supabase.com`)       | Inter, Source Code Pro, Manrope                  | `#030303`, `#696969`, `#525252`            | `5.33,8,10.67,16,9999px` | `4,8,12,16,20,24,32,40,64,96px`    |
| Primer (`primer.style`)         | Mona Sans, Mona Sans VF                          | `#000000`, `#58635b`, `#0055d5`            | `6,8,12,24px`            | `4,8,12,16,24,32,48,56,96px`       |
| shadcn/ui (`ui.shadcn.com`)     | Geist                                            | `#0a0a0a`, `#737373`, `#fafafa`            | `6,8,10,18,24,9999px`    | `4,6,8,10,12,14,16,20,24,48px`     |
| Stripe Docs (`docs.stripe.com`) | System UI stack, Menlo/Consolas, Source Code Pro | `#1a2c44`, `#414552`, `#50617a`, `#5469d4` | `4,6,7,8,14px`           | `1,2,4,6,8,10,12,16,20,24,32,48px` |

_Captures are point-in-time public-page observations; use as evidence, not immutable spec. Cross-origin CSS vars/breakpoints may be missing._

## Sources

| System       | Primary sources                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel Geist | https://vercel.com/geist/introduction, https://vercel.com/geist/colors, https://vercel.com/geist/typography                           |
| Linear       | https://linear.app/brand                                                                                                              |
| Supabase     | https://supabase.com/design-system, https://supabase.com/design-system/docs/icons, https://supabase.com/design-system/docs/typography |
| Primer       | https://primer.style                                                                                                                  |
| shadcn/ui    | https://ui.shadcn.com                                                                                                                 |
| Stripe Docs  | https://docs.stripe.com                                                                                                               |

## How to use these docs

1. **Start with `DESIGN.md`** for the project contract and tokens.
2. **Use rules files** for implementation decisions and PR review.
3. **Use reference files** for inspiration and comparison; record any adopted pattern in rules/ADR if significant.
4. **Update docs when the UI changes** - especially tokens, component patterns, and accessibility behavior.
