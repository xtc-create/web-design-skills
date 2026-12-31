# Vanilla JavaScript integration

## Basic (autoRaf)

```js
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const lenis = new Lenis({ autoRaf: true })

lenis.on('scroll', (e) => {
  // e is the Lenis instance: e.scroll, e.velocity, e.direction, e.progress
})
```

## Custom requestAnimationFrame loop

Use when you already own a loop (canvas, three.js). Do not also set `autoRaf: true`.

```js
const lenis = new Lenis() // autoRaf defaults to false

function raf(time) {
  lenis.raf(time) // ms, straight from rAF
  // render your scene here, AFTER lenis.raf, reading lenis.scroll
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)
```

Order matters: advance Lenis first, then read `lenis.scroll` to draw. Reading before `raf` paints last frame's position (WebGL lags DOM by one frame).

## Scroll a custom container instead of the window

```html
<div id="wrapper" style="height: 100vh; overflow: auto">
  <div id="content">…</div>
</div>
```

```js
const lenis = new Lenis({
  wrapper: document.getElementById('wrapper'),
  content: document.getElementById('content'),
  autoRaf: true,
})
```

`content` is usually `wrapper`'s direct child. `eventsTarget` defaults to `wrapper`.

## Programmatic scroll

```js
lenis.scrollTo(0)                          // top
lenis.scrollTo('#pricing', { offset: -80 }) // above an 80px fixed header
lenis.scrollTo(document.querySelector('.cta'), { duration: 2 })
lenis.scrollTo('bottom', { immediate: true })
lenis.scrollTo(1200, { lock: true, onComplete: () => console.log('done') })
```

Buttons:
```js
document.querySelectorAll('[data-scroll-to]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault()
    lenis.scrollTo(el.dataset.scrollTo)
  })
})
```

## Anchor links

```js
new Lenis({ autoRaf: true, anchors: true })
// or with scrollTo options
new Lenis({ autoRaf: true, anchors: { offset: -80, duration: 1.4 } })
```

Lenis also honors CSS `scroll-padding-top` on `html` and `scroll-margin-top` on targets.

## Modals

```js
openBtn.onclick = () => { modal.showModal(); lenis.stop() }
closeBtn.onclick = () => { modal.close(); lenis.start() }
```

Or `autoToggle: true` + recommended CSS: setting `overflow: hidden` on `<html>` stops Lenis automatically.

Scrollable modal content: add `data-lenis-prevent` to it.

## Toggle class on scroll direction (header hide/show)

```js
lenis.on('scroll', ({ direction, scroll }) => {
  document.body.classList.toggle('scrolling-down', direction === 1 && scroll > 100)
})
```

## Progress bar

```js
const bar = document.querySelector('.progress')
lenis.on('scroll', ({ progress }) => {
  bar.style.transform = `scaleX(${progress})`
})
```

## Teardown (SPA, Astro view transitions, Barba)

```js
lenis.destroy()
```

## Astro

```astro
<script>
  import Lenis from 'lenis'
  import 'lenis/dist/lenis.css'
  new Lenis({ autoRaf: true })
</script>
```

With `<ClientRouter />` / view transitions, create once and call `lenis.reset()` in `astro:before-swap` (≥ 1.3.30) or `lenis.scrollTo(0, { immediate: true })` in `astro:after-swap`.
