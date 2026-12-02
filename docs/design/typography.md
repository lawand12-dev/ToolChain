# Typography Best Practices

## Vercel Geist

**Source:** https://vercel.com/geist/typography, https://vercel.com/geist/introduction

- **Type families:** Geist Sans, Geist Mono (also Geist Serif/Pixel in typeface system). Geist Sans is the default UI/body voice; Geist Mono for code, tabular/technical values.
- **Semantic type classes:** Geist exposes purpose-based classes (e.g. `text-heading-*`, `text-button-*`, `text-label-*`, `text-copy-*`) that bundle size, line-height, letter-spacing, and weight.
- **Hierarchy by role:**
  - **Headings:** page/section introduction (`text-heading-72` down to `text-heading-14`, with subtle variants where specified).
  - **Buttons:** button-only text (`text-button-16/14/12`).
  - **Labels:** single-line UI text with ample line-height for icons/highlights (`text-label-*`, including mono variants).
  - **Copy:** multi-line reading text with higher line-height (`text-copy-*`, strong variants).
- **Modifiers:** Use semantic modifiers (e.g. `<strong>` inside copy) rather than ad hoc weight changes.
- **Compact/technical pairing:** Pair mono labels with surrounding text intentionally (`text-label-14-mono` with Label 14; smaller mono with Label 13).

## Linear

**Source:** https://linear.app/brand, Context.dev research

- **Brand clarity:** Wordmark/brand assets need breathing room; avoid cramped/ cluttered lockups.
- **Practical UI typography rules (general, supported by research):** treat font size, line-height, and line length as coupled decisions; adjust all three together.
- **Role naming:** Name styles by job (body, heading, caption, label), not appearance ("Big Blue Text").

## Supabase

**Source:** https://supabase.com/design-system/docs/typography

- **Shared typography utilities:** Use shared heading/text/link utilities (`typography.css`) for cross-app consistency.
- **Primary text token:** `text-primary` is tuned for readability/contrast (WCAG AA intent) and aligned with brand hue behavior across light/dark modes.
- **Inline code:** Inline `<code>` has shared border/background/foreground defaults; it inherits surrounding weight/line-height and scales relative to surrounding text (e.g. 16px text -> 14px code, minimum `0.75rem`).
- **Do not break code blocks:** Custom code displays can opt out with `data-code-style="plain"`; syntax-highlighting/code blocks keep their own styles.

## Live capture evidence (Craft Anything, 2026-12-02)

| Site        | Primary fonts           | Mono/code fonts                 | Common sizes (px)                  | Common weights          |
| ----------- | ----------------------- | ------------------------------- | ---------------------------------- | ----------------------- |
| Vercel      | GeistSans (+ fallback)  | Geist Mono                      | 14, 16, 24, 56, 13, 11, 64, 12     | 400, 500, 450, 600      |
| Linear      | Inter Variable          | Berkeley Mono                   | 12, 14, 13, 15, 10, 18, 48, 16, 24 | 400, 510, 500, 590, 300 |
| Supabase    | Inter, Manrope          | Source Code Pro                 | 14, 13, 12, 15, 16, 34, 22, 46     | 450, 500, 600           |
| Primer      | Mona Sans, Mona Sans VF | Mona Sans Mono (system)         | 16, 22, 34, 28, 14, 56             | 400, 480, 500, 440, 600 |
| shadcn/ui   | Geist                   | Geist Mono (tokens)             | 14, 12, 16, 18, 30, 48, 36, 24     | 400, 500, 600           |
| Stripe Docs | System UI stack         | Menlo/Consolas, Source Code Pro | 13, 14, 16, 21, 32, 24, 12         | 400, 500, 600, 700      |

**Observed patterns:** sans+mono pairing is consistent; body/UI clusters around 13–16px; display sizes vary by brand voice; docs interfaces (Stripe/Primer) keep tight, readable type ramps.

## Best-practice checklist

- [ ] Define a **type scale** with named roles (display, heading, body, label, caption, mono).
- [ ] Set **body line-height** around 1.4–1.7; headings tighter (~1.1–1.3).
- [ ] Keep **line length** readable (roughly 45–75 chars for long-form copy).
- [ ] Use **tabular/mono** for numbers, IDs, code, and dense data where alignment matters.
- [ ] Ensure text contrast meets **WCAG AA** (4.5:1 normal text, 3:1 large text).
- [ ] Avoid styling by raw px everywhere; expose semantic tokens/classes.
- [ ] Test typography in dark/light themes and at small viewport sizes.
