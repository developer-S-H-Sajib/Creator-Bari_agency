

## Plan: Enable Mobile Scroll Animations

The scroll animation CSS classes (`scroll-reveal`, `scroll-reveal-left`, `scroll-reveal-right`, `scroll-reveal-scale`, `stagger-children`) have no media query restrictions, so they should theoretically work on mobile. The likely issues are:

1. **Horizontal overflow**: `scroll-reveal-left` (`translateX(-60px)`) and `scroll-reveal-right` (`translateX(60px)`) can cause horizontal scrollbar on narrow screens, interfering with the IntersectionObserver
2. **Root margin too aggressive**: The `-60px` bottom rootMargin in `useScrollAnimation.ts` may prevent elements from triggering on shorter mobile viewports

### Changes

**1. `src/index.css`** -- Add `overflow-x: hidden` to the body to prevent horizontal scroll caused by translateX animations. Reduce translateX values on mobile via media query:

```css
body {
  overflow-x: hidden;
}

@media (max-width: 768px) {
  .scroll-reveal-left {
    transform: translateX(-30px);  /* reduced from -60px */
  }
  .scroll-reveal-right {
    transform: translateX(30px);   /* reduced from 60px */
  }
  .scroll-reveal {
    transform: translateY(25px);   /* reduced from 40px */
  }
}
```

**2. `src/components/useScrollAnimation.ts`** -- Lower the rootMargin bottom offset on mobile so elements trigger sooner on smaller screens:

```ts
const isMobile = window.innerWidth < 768;
{ threshold: 0.08, rootMargin: isMobile ? "0px 0px -20px 0px" : "0px 0px -60px 0px" }
```

**3. `src/pages/Index.tsx`** -- Add `overflow-x-hidden` to the root wrapper div to catch any stray horizontal overflow.

