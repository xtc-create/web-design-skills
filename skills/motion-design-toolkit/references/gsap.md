# GSAP reference (v3.15.1)

GSAP is framework-agnostic, zero-dependency, and **100% free including every former bonus plugin** (SplitText, MorphSVG, DrawSVG, ScrollSmoother, Inertia, etc.) under GreenSock's standard no-charge license. All plugins ship in the public `gsap` npm package — no private registry, no Club token.

If the official `gsap-*` skills are installed, they go deeper per area; this file is the working summary.

## Install and import

```bash
npm install gsap
npm install @gsap/react   # React only: useGSAP()
```

```js
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(ScrollTrigger, SplitText)

// or everything from one entry (bigger bundle)
import { gsap, ScrollTrigger, Flip } from 'gsap/all'
```

CDN: `https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js`, plugins at `.../dist/ScrollTrigger.min.js` etc. npm files are ES modules; `/dist/` holds UMD.

## Plugin import paths (every plugin in the package)

| Plugin | Import | Use |
|---|---|---|
| ScrollTrigger | `gsap/ScrollTrigger` | scroll-linked animation, pin, scrub, snap |
| ScrollToPlugin | `gsap/ScrollToPlugin` | tween window/element scroll (with Lenis use `lenis.scrollTo` instead) |
| ScrollSmoother | `gsap/ScrollSmoother` | smooth scroll — **do not combine with Lenis** |
| Observer | `gsap/Observer` | unified wheel/touch/pointer gestures |
| SplitText | `gsap/SplitText` | split chars/words/lines |
| ScrambleTextPlugin | `gsap/ScrambleTextPlugin` | scramble text |
| TextPlugin | `gsap/TextPlugin` | replace text over time |
| DrawSVGPlugin | `gsap/DrawSVGPlugin` | stroke draw |
| MorphSVGPlugin | `gsap/MorphSVGPlugin` | shape morph |
| MotionPathPlugin | `gsap/MotionPathPlugin` | move along path |
| MotionPathHelper | `gsap/MotionPathHelper` | edit paths in browser (dev) |
| Flip | `gsap/Flip` | FLIP layout transitions |
| Draggable | `gsap/Draggable` | drag, spin, throw |
| InertiaPlugin | `gsap/InertiaPlugin` | momentum after drag |
| Physics2DPlugin | `gsap/Physics2DPlugin` | velocity/gravity |
| PhysicsPropsPlugin | `gsap/PhysicsPropsPlugin` | physics per property |
| CustomEase / CustomWiggle / CustomBounce | `gsap/CustomEase` etc. | custom eases |
| EasePack | `gsap/EasePack` | RoughEase, SlowMo, ExpoScaleEase |
| GSDevTools | `gsap/GSDevTools` | timeline scrubber UI (dev) |
| PixiPlugin / EaselPlugin | `gsap/PixiPlugin` / `gsap/EaselPlugin` | canvas libs |
| CSSRulePlugin | `gsap/CSSRulePlugin` | animate stylesheet rules (legacy) |

## Core API (`gsap.*`)

Tweens: `to`, `from`, `fromTo`, `set`. Sequencing: `timeline`, `delayedCall`. Query/kill: `getTweensOf`, `isTweening`, `killTweensOf`, `getById`, `getProperty`. Fast setters: `quickTo` (animated, for pointer followers), `quickSetter` (instant). Setup: `registerPlugin`, `registerEase`, `registerEffect`, `parseEase`, `config`, `defaults`. Scoping: `context`, `matchMedia`, `matchMediaRefresh`. Clock: `ticker`, `updateRoot`, `exportRoot`.

`gsap.utils`: `checkPrefix`, `clamp`, `distribute`, `getUnit`, `interpolate`, `mapRange`, `normalize`, `pipe`, `random`, `selector`, `shuffle`, `snap`, `splitColor`, `toArray`, `unitize`, `wrap`, `wrapYoyo`.

### Common vars

`duration` (default 0.5), `delay`, `ease` (`'power2.out'` default; `none`, `power1-4`, `back`, `bounce`, `circ`, `elastic`, `expo`, `sine`, `steps(n)`), `stagger` (number or `{ each, from: 'center', grid: 'auto' }`), `repeat` (-1 infinite), `yoyo`, `repeatDelay`, `keyframes`, `overwrite: 'auto'`, `immediateRender`, `paused`, `id`, `onStart/onUpdate/onComplete/onRepeat/onReverseComplete/onInterrupt`.

Transforms: `x, y, xPercent, yPercent, rotation, scale, scaleX, skewX, transformOrigin`. Use `autoAlpha` (opacity + visibility) for reveals.

### Tween/Timeline control

`play, pause, resume, reverse, restart, seek, progress, totalProgress, time, duration, timeScale, kill, invalidate, then`.

### Timeline position parameter

```js
const tl = gsap.timeline({ defaults: { duration: 0.6, ease: 'power3.out' } })
tl.from('.a', { y: 40 })          // after previous
  .from('.b', { y: 40 }, '<')       // same start as previous
  .from('.c', { y: 40 }, '<0.15')   // 0.15s after previous start
  .from('.d', { y: 40 }, '-=0.2')   // overlap 0.2s
  .addLabel('end')
  .to('.e', { autoAlpha: 1 }, 'end+=0.3')
```

## ScrollTrigger

Vars: `trigger`, `start` ('top 80%'), `end` ('bottom top' or `'+=1000'` or function), `scrub` (true or seconds of smoothing), `pin`, `pinSpacing`, `markers`, `toggleActions` ('play none none reverse'), `toggleClass`, `snap`, `scroller`, `horizontal`, `containerAnimation` (triggers inside a horizontal tween), `invalidateOnRefresh`, `once`, `anticipatePin`, `onEnter/onLeave/onEnterBack/onLeaveBack/onUpdate/onToggle/onRefresh`.

Static: `create`, `batch`, `refresh`, `update`, `getAll`, `getById`, `killAll`, `defaults`, `config`, `matchMedia`, `clearMatchMedia`, `scrollerProxy`, `normalizeScroll`, `isInViewport`, `positionInViewport`, `maxScroll`, `saveStyles`, `sort`, `observe`, `addEventListener`/`removeEventListener`, `enable`/`disable`.

```js
ScrollTrigger.batch('.card', {
  start: 'top 85%',
  onEnter: (els) => gsap.from(els, { y: 40, autoAlpha: 0, stagger: 0.1 }),
})
```

Lenis users: see `lenis-gsap-scrolltrigger.md` for the sync code. Call `ScrollTrigger.refresh()` after fonts/images change layout.

## SplitText (rewritten in 3.13+)

```js
gsap.registerPlugin(SplitText)
SplitText.create('.headline', {
  type: 'words,chars',   // 'chars' | 'words' | 'lines' combos
  mask: 'words',         // wraps each in overflow-clip mask for slide-up reveals
  autoSplit: true,       // re-split on resize/font load; animate inside onSplit
  aria: 'auto',          // keeps screen-reader text intact (default)
  onSplit(self) {
    return gsap.from(self.chars, { yPercent: 100, stagger: 0.02, duration: 0.6, ease: 'power3.out' })
  },
})
```

Returning the animation from `onSplit` lets SplitText revert and replay it on re-split. Other vars: `linesClass`, `wordsClass`, `charsClass` (`'char++'` adds index), `tag`, `ignore`, `smartWrap`, `deepSlice`, `wordDelimiter`, `prepareText`, `onRevert`. Wait for fonts: `document.fonts.ready.then(...)` when not using `autoSplit`.

## Flip

```js
gsap.registerPlugin(Flip)
const state = Flip.getState('.item')
container.classList.toggle('grid')          // change layout
Flip.from(state, { duration: 0.6, ease: 'power2.inOut', absolute: true, stagger: 0.03 })
```

## Draggable + Inertia

```js
gsap.registerPlugin(Draggable, InertiaPlugin)
Draggable.create('.knob', { type: 'rotation', inertia: true })
Draggable.create('.slider', { type: 'x', bounds: '.track', inertia: true })
```

## React — `@gsap/react`

```jsx
'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
gsap.registerPlugin(useGSAP)

export function Box() {
  const root = useRef(null)
  const { contextSafe } = useGSAP(() => {
    gsap.from('.box', { y: 40, autoAlpha: 0 })           // selector scoped to root
  }, { scope: root, dependencies: [], revertOnUpdate: false })

  const onClick = contextSafe(() => gsap.to('.box', { rotation: '+=180' })) // event handlers
  return <div ref={root}><div className="box" onClick={onClick} /></div>
}
```

- Never create tweens during render or in plain `useEffect` without `gsap.context` + `revert()`.
- Wrap animations created later (clicks, timeouts) in `contextSafe` so they are reverted too.
- Next.js: put these components behind `'use client'`.

## matchMedia (responsive + reduced motion)

```js
const mm = gsap.matchMedia()
mm.add('(min-width: 800px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.to('.panel', { xPercent: -100, scrollTrigger: { trigger: '.wrap', pin: true, scrub: 1 } })
  return () => {} // optional extra cleanup; animations auto-revert when query stops matching
})
```

## Performance

Animate `transform`/`opacity`. Use `quickTo` for pointer followers. Avoid animating `width/height/top/left`. `will-change: transform` only on elements actually animating. `gsap.ticker.lagSmoothing(0)` when synced with Lenis.
