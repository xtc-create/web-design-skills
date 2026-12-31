# Integration recipes — Lenis + GSAP + React Bits

## Next.js App Router: full stack

```bash
npm i lenis gsap @gsap/react
npx shadcn@latest add @react-bits/SplitText-TS-TW   # example component
```

`app/smooth-scroll.tsx` — see `examples/next-smooth-scroll.tsx` (Lenis driven by GSAP ticker + ScrollTrigger sync).

`app/layout.tsx`:
```tsx
import 'lenis/dist/lenis.css'
import { SmoothScroll } from './smooth-scroll'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
```

Sections then use `useGSAP` + ScrollTrigger (`examples/react-gsap-reveal.jsx`) and React Bits components. All share the one Lenis instance; no extra wiring.

## Vanilla: full stack

`examples/vanilla-lenis-gsap.js`.

## Teardown — kill only what you own

```js
// good: scoped
const ctx = gsap.context(() => { /* tweens + ScrollTriggers */ }, rootEl)
// later
ctx.revert()
gsap.ticker.remove(tick)
lenis.destroy()
```

Never `ScrollTrigger.getAll().forEach(t => t.kill())` or `ScrollTrigger.killAll()` from a component — it kills other sections' and React Bits components' triggers.

## Route changes / page transitions

Keep **one** Lenis instance in the root layout across routes (do not recreate per page).

```js
// transition start
lenis.lock()                 // ≥1.3.30: block wheel/touch
await leaveTimeline.play()   // GSAP exit
// router commits new page
lenis.reset()                // ≥1.3.30: stop glide, sync, move nothing
window.scrollTo(0, 0)        // or router's scroll
ScrollTrigger.refresh()
lenis.unlock()
enterTimeline.play()
```

Pre-1.3.30 or no router scroll: `lenis.scrollTo(0, { immediate: true })` on route change. Also set `stopInertiaOnNavigate: true`. Move focus to the new `<main>` for keyboard users.

## React Bits + GSAP

1. Install the component, check it works alone.
2. Add GSAP only for choreography the component lacks (e.g. timeline across several components).
3. Animate a wrapper `div`, not the component's internal elements.
4. Scope with `useGSAP({ scope })`.

## React Bits + Lenis

- Scroll-triggered components (GSAP-based or IntersectionObserver-based) work with Lenis as-is once the ScrollTrigger sync exists.
- Components with their own inner scroll (lists, galleries with overflow): add `data-lenis-prevent` to the scroll area, or set `allowNestedScroll: true`.
- Velocity-reactive effects: feed `lenis.velocity` via `useLenis(({ velocity }) => ...)` into a ref, not state.

## Horizontal pinned gallery (all three)

```tsx
'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(ScrollTrigger, useGSAP)

export function HorizontalGallery({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: section.current, pin: true, scrub: 1, end: () => '+=' + distance(), invalidateOnRefresh: true },
      })
    })
  }, { scope: section })

  return (
    <section ref={section} style={{ overflow: 'clip' }}>
      <div ref={track} style={{ display: 'flex', width: 'max-content', gap: '2rem' }}>{children}</div>
    </section>
  )
}
```

Mobile / reduced motion: no pin, cards stack natively.

## Debug checklist

1. More than one Lenis instance? (nested `<ReactLenis root>`, or `new Lenis` per page)
2. More than one driver? (`autoRaf` + ticker)
3. `ScrollTrigger.update` on Lenis scroll? `t * 1000`? `lagSmoothing(0)`?
4. Plugins registered (`useGSAP` included)?
5. Lenis CSS imported once? `scroll-behavior: smooth` removed?
6. React Bits deps installed? Flavor matches (no TW classes without Tailwind)?
7. Strict Mode: animations in `useGSAP`, not bare `useEffect`?
8. Reduced motion path shows content?
