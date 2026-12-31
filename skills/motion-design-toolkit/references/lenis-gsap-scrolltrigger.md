# GSAP ScrollTrigger integration

ScrollTrigger must update from Lenis's scroll event, and Lenis must advance on GSAP's ticker, so both use the same frame.

## Vanilla (official)

```js
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

const lenis = new Lenis({ autoRaf: false }) // GSAP ticker drives it

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time) => {
  lenis.raf(time * 1000) // ticker gives seconds, Lenis wants ms
})

gsap.ticker.lagSmoothing(0)
```

Why each line:
- `autoRaf: false` — otherwise two drivers, jumpy scroll.
- `ScrollTrigger.update` on scroll — triggers recompute from Lenis's position each frame.
- `time * 1000` — unit conversion. Forgetting it makes Lenis crawl.
- `lagSmoothing(0)` — stops GSAP slowing its clock after a long frame; without it scrubbed tweens drift behind scroll.

No `scrollerProxy` needed when Lenis scrolls the window/html (it uses native scroll). Only if Lenis scrolls a custom `wrapper`, pass `scroller: wrapperEl` to each ScrollTrigger (or `ScrollTrigger.defaults({ scroller: wrapperEl })`).

## React / Next.js (official pattern)

```tsx
'use client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type LenisRef, ReactLenis, useLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
      <ScrollTriggerSync />
    </ReactLenis>
  )
}
```

Render `<SmoothScroll />` once in `app/layout.tsx`. `ScrollTriggerSync` sits inside the provider so `useLenis` finds the instance.

### Animations with `useGSAP` (@gsap/react)

```tsx
'use client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function FadeSections() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>('.fade').forEach((el) => {
      gsap.from(el, {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      })
    })
  }, { scope: root })

  return <div ref={root}>{/* .fade elements */}</div>
}
```

`useGSAP` reverts tweens and ScrollTriggers on unmount.

## Recipes

### Scrubbed parallax
```js
gsap.to('.hero-img', {
  yPercent: 30,
  ease: 'none',
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
})
```

### Pinned section with timeline
```js
const tl = gsap.timeline({
  scrollTrigger: { trigger: '.story', start: 'top top', end: '+=2000', pin: true, scrub: 1 },
})
tl.from('.story h2', { x: -200, autoAlpha: 0 })
  .from('.story p', { y: 50, autoAlpha: 0 }, '<0.2')
```

Prefer CSS `position: sticky` for simple pins — Lenis keeps native scroll, so sticky moves in the same frame. Use `overflow: clip` (not `hidden`) on ancestors.

### Horizontal scroll section (vertical Lenis)
```js
const track = document.querySelector('.track')
gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth),
  ease: 'none',
  scrollTrigger: {
    trigger: '.h-section',
    pin: true,
    scrub: 1,
    end: () => '+=' + (track.scrollWidth - window.innerWidth),
    invalidateOnRefresh: true,
  },
})
```

### Velocity skew
```js
const skew = gsap.quickTo('.skew', 'skewY', { duration: 0.3, ease: 'power3' })
lenis.on('scroll', ({ velocity }) => skew(gsap.utils.clamp(-10, 10, velocity * 0.2)))
```

### Scroll to a ScrollTrigger position
```js
const st = ScrollTrigger.create({ trigger: '#chapter-3', start: 'top top' })
lenis.scrollTo(st.start)
```

Use `lenis.scrollTo`, not GSAP's ScrollToPlugin, so the glide stays consistent.

## Refresh after layout changes

Lenis resizes via `ResizeObserver` (`autoResize: true`). After images/fonts load or DOM injection, call `ScrollTrigger.refresh()`. If `autoResize: false`, also call `lenis.resize()`.

## Using ScrollSmoother?

Do not combine GSAP ScrollSmoother with Lenis — both smooth the scroll. Pick one.

## Tempus owning the loop

Run Lenis first (`order: -1`), GSAP after:

```tsx
useEffect(() => {
  gsap.ticker.lagSmoothing(0)
  gsap.ticker.remove(gsap.updateRoot) // Tempus advances GSAP instead
  return () => gsap.ticker.add(gsap.updateRoot)
}, [])

useTempus(({ time }) => lenisRef.current?.lenis?.raf(time), { order: -1 })
useTempus(({ time }) => gsap.updateRoot(time / 1000), { order: 10 })
// Tempus order: Lenis -1, WebGL 1, scroll followers 2, GSAP 10
```
