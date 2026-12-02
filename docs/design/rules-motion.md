# Design Rules: Motion

Motion in ToolChain should be **tactile, minimal, and purposeful**.

## Rules (must)

- **Default motion:** 120–150ms color/opacity/border transitions for hover/focus/active. No decorative loops.
- **No gratuitous animation.** Motion must communicate state change, hierarchy, or feedback.
- **Respect reduced motion:** under `prefers-reduced-motion: reduce`, disable non-essential animation/transition and remove smooth scrolling.
- **No flashing.** Nothing flashes more than 3 times per second.
- **Performance:** avoid animating layout-heavy properties on large surfaces; prefer opacity/color/transform carefully.

## Allowed

- Button/link hover and active color transitions.
- Focus outline appearance (instant or subtle).
- Modal/drawer enter/exit with subtle opacity/translate (short, optional).
- Skeleton/loading indicators only when they clarify progress and respect reduced motion.

## Avoid

- Infinite decorative background motion.
- Parallax/scroll-jacking.
- Large bouncy easing for core productivity UI.
- Motion as the only indicator of state.

## Implementation notes

- Base reduced-motion handling exists in `apps/catalog-web/src/index.css`.
- When adding motion, test keyboard focus, reduced motion, and low-end performance.
- Duration/easing should be consistent; don’t invent new timing curves per component.
