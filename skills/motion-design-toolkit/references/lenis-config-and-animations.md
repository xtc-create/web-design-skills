# Configuration, API and scroll animations

## Options (v1.3.30)

| Option | Type | Default | Notes |
|---|---|---|---|
| `allowNestedScroll` | `boolean \| 'smooth'` | `false` | Auto-detect nested scrollers, let them scroll natively. `'smooth'` (≥1.3.29) smooths them with their own adopted instance. Walks DOM each event — cost. |
| `anchors` | `boolean \| ScrollToOptions` | `false` | Smooth anchor links. |
| `autoRaf` | `boolean` | `false` | Run rAF loop internally. (`<ReactLenis>`/`<VueLenis>` default `true`.) |
| `autoResize` | `boolean` | `true` | ResizeObserver. If `false`, call `resize()`. |
| `autoToggle` | `boolean` | `false` | Start/stop from wrapper `overflow`. Needs recommended CSS; Safari >17.3, Chrome >116, Firefox >128. |
| `content` | `HTMLElement` | `document.documentElement` | Scrolled content, usually wrapper's child. |
| `duration` | `number` | `1.2` | Seconds. Setting it switches to time-based; `lerp` ignored. |
| `easing` | `(t) => number` | `(t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))` | Time-based; `lerp` ignored. |
| `eventsTarget` | `HTMLElement \| Window` | `wrapper` | Receives wheel/touch. |
| `gestureOrientation` | `'vertical' \| 'horizontal' \| 'both'` | `'vertical'` | Input axes. |
| `infinite` | `boolean` | `false` | Loop scroll. Needs `syncTouch: true` on touch. |
| `lerp` | `number` | `0.1` | 0–1. Lower = smoother/slower. |
| `naiveDimensions` | `boolean` | `false` | Simpler size calc, perf cost. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Scroll axis. |
| `overscroll` | `boolean` | `true` | Like CSS `overscroll-behavior`. |
| `prevent` | `(node) => boolean` | — | Return `true` to skip smoothing for that node. |
| `respectReducedMotion` | `boolean` | `true` | Reduced motion → lerp 1, instant `scrollTo`. Leave on. |
| `smoothWheel` | `boolean` | `true` | Smooth wheel input. |
| `stopInertiaOnNavigate` | `boolean` | `false` | Stop glide on internal link click. |
| `syncTouch` | `boolean` | `false` | Smooth touch too. Unstable iOS < 16. |
| `syncTouchLerp` | `number` | `0.075` | Lerp during syncTouch inertia. |
| `touchInertiaExponent` | `number` | `1.7` | syncTouch inertia strength. |
| `touchMultiplier` | `number` | `1` | Touch speed. |
| `virtualScroll` | `(data) => boolean \| void` | — | Mutate/cancel events. Return `false` to not smooth. |
| `wheelMultiplier` | `number` | `1` | Wheel speed. |
| `wrapper` | `HTMLElement \| Window` | `window` | Scroll container. |

### Feel presets

```js
new Lenis({ lerp: 0.1 })                     // default, balanced
new Lenis({ lerp: 0.05 })                    // heavy, cinematic
new Lenis({ lerp: 0.15, wheelMultiplier: 1.2 }) // snappy
new Lenis({ duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) }) // time-based, easeOutQuart
```

### `virtualScroll` examples

```js
new Lenis({ virtualScroll: (e) => { e.deltaY /= 2 } })        // halve vertical speed
new Lenis({ virtualScroll: ({ event }) => !event.shiftKey })  // native when Shift held
```

## Properties

`actualScroll` (browser value), `animatedScroll` (current), `className`, `dimensions`, `direction` (`1` down / `-1` up), `isHorizontal`, `isLocked`, `isScrolling` (`'smooth' | 'native' | false`), `isStopped`, `lastVelocity`, `limit` (max scroll), `options`, `prefersReducedMotion`, `progress` (0–1), `rootElement`, `scroll` (handles infinite), `targetScroll`, `time`, `velocity`.

## Methods

| Method | Use |
|---|---|
| `raf(timeMs)` | Advance one frame. |
| `scrollTo(target, opts)` | Animate to target. |
| `start()` / `stop()` | Resume / pause all scrolling (stopped page cannot scroll). |
| `lock()` / `unlock()` | ≥1.3.30. Block wheel/touch gestures only; `scrollTo`, keyboard, scrollbar still work. |
| `reset()` | ≥1.3.30. Stop glide where it is, sync to page, move nothing. Call before a router scrolls. |
| `resize()` | Recompute sizes (only if `autoResize: false`). |
| `on(event, fn)` | Subscribe; returns an unsubscribe function. |
| `destroy()` | Remove listeners, classes. |

### `scrollTo(target, options)`

`target`: number (px), CSS selector, keyword (`'top' | 'left' | 'start' | 'bottom' | 'right' | 'end'`), or Element (HTML/SVG).

Options: `offset` (px, added to target — negative stops above), `lerp`, `duration` (s), `easing`, `immediate` (jump), `lock` (block user until done), `force` (run even if stopped), `onComplete`, `userData` (passed through to scroll event).

## Events

| Event | Callback arg |
|---|---|
| `scroll` | Lenis instance |
| `virtual-scroll` | `{ deltaX, deltaY, event }` |

## Data attributes

| Attribute | Effect |
|---|---|
| `data-lenis-prevent` | Native scroll for all events inside |
| `data-lenis-prevent-wheel` | Wheel only |
| `data-lenis-prevent-touch` | Touch only |
| `data-lenis-prevent-vertical` | Vertical only |
| `data-lenis-prevent-horizontal` | Horizontal only |

## Horizontal page scroll

```js
new Lenis({
  orientation: 'horizontal',
  gestureOrientation: 'both', // vertical wheel drives horizontal scroll
  autoRaf: true,
})
```
Content must overflow horizontally (e.g. `body { display: flex; width: max-content }`).

## Infinite scroll

```js
new Lenis({ infinite: true, syncTouch: true, autoRaf: true })
```
Duplicate content so the loop seam is invisible. Read `lenis.scroll` (wraps) not `actualScroll`.

## Snap (`lenis/snap`) — CSS scroll-snap is not supported

```js
import Lenis from 'lenis'
import Snap from 'lenis/snap'

const lenis = new Lenis({ autoRaf: true })
const snap = new Snap(lenis, {
  type: 'proximity',        // 'proximity' (default) | 'mandatory' | 'lock'
  distanceThreshold: '50%', // ignored when mandatory
  debounce: 500,
  // lerp / duration / easing default to Lenis's; onSnapStart, onSnapComplete
})

snap.add(500)                                             // px point
snap.addElement(document.querySelector('.a'), { align: 'center' })
snap.addElements(document.querySelectorAll('section'), { align: ['start', 'end'] })
```

Slideshow (one section per gesture):
```js
new Snap(lenis, { type: 'lock', distanceThreshold: '100%', debounce: 0 })
```

Methods: `add`, `addElement`, `addElements` (each returns an unsubscribe), `next()`, `previous()`, `goTo(i)`, `start()`, `stop()`, `resize()`.

## Scroll animation recipes without GSAP

Measure on resize, compute per frame from cached values. No layout reads in the callback.

### Parallax
```js
const items = [...document.querySelectorAll('[data-speed]')].map((el) => ({ el, speed: +el.dataset.speed, top: 0 }))
const measure = () => items.forEach((i) => { i.top = i.el.getBoundingClientRect().top + lenis.scroll })
measure()
new ResizeObserver(measure).observe(document.body)

lenis.on('scroll', ({ scroll }) => {
  for (const i of items) i.el.style.transform = `translate3d(0, ${(scroll - i.top) * i.speed}px, 0)`
})
```

### Reveal on enter (IntersectionObserver + CSS)
```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => e.isIntersecting && e.target.classList.add('in'))
}, { threshold: 0.2 })
document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
```
```css
.reveal { opacity: 0; transform: translateY(40px); transition: opacity .8s, transform .8s cubic-bezier(.16,1,.3,1) }
.reveal.in { opacity: 1; transform: none }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; transition: none } }
```

### Velocity-based effect
```js
lenis.on('scroll', ({ velocity }) => {
  marquee.style.transform = `skewX(${Math.max(-10, Math.min(10, velocity * 0.3))}deg)`
})
```

## Performance rules for scroll callbacks

- No `getBoundingClientRect`, `offsetHeight`, `clientWidth`, `scrollTop` inside — measure on resize and cache.
- Write only `transform` and `opacity`. Never `top`, `height`, `padding`, `font-size` per frame.
- CSS custom property per frame: round it, skip unchanged writes, set on the smallest element.
- Skip hidden/off-screen elements.
- Pin with `position: sticky`, not JS translate.
- WebGL: derive values from `Math.round(lenis.scroll)` consistently to avoid 1px shake.

## Reduced motion

Default `respectReducedMotion: true`: smoothing off, `scrollTo` instant, Lenis still emits scroll so sync works. Check `lenis.prefersReducedMotion` to tone down your own animations (or use `gsap.matchMedia()`).
