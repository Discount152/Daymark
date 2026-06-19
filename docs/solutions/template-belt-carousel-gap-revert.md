# Template belt: inter-set card spacing without breaking the loop

## Problem

1. Gap between duplicate track sets did not match internal card spacing.
2. With only two copies and five cards, wide viewports showed empty belt before duplicates entered.
3. Homepage belt showed five templates; product expects six archetypes.

## Fix

**Spacing:** `padding-inline-end` on each `.template-track-set` (same value as internal `gap`) — not `gap` on `.template-track`.

**Continuous flow:** Three identical track sets; animate one copy width:

```css
--template-belt-copies: 3;
@keyframes template-drift {
  to { transform: translateX(calc(-100% / var(--template-belt-copies))); }
}
```

**Six cards:** Add `product-showcase` (links to wizard `product-brand`).

## Files

- `Daymark/Open_Design/.../daymark-visual-design.html`
- `Daymark/src/content/pages/product-home.content.ts`
- `AtlasFront/.../template-showcase-section.tsx`
- `AtlasFront/src/styles/product-marketing-visual-system.css`
- `AtlasFront/src/styles/globals.css`

## Verify

- First `.af-template-track-set` has six cards; track has three sets.
- No empty right edge while scrolling at 1920px and 2560px.
- Loop reset is invisible over ~30s observation.
