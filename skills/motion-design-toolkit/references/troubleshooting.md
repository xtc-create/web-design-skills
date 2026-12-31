# Troubleshooting

## Lenis

| Symptom | Fix |
|---|---|
| Nothing smooth | Exactly one driver: `autoRaf: true` or a loop calling `lenis.raf(ms)`. Check page scrolls natively without Lenis (no `height: 100vh; overflow: hidden` on body). |
| Scroll jumpy / too fast | Two drivers (`autoRaf` + GSAP ticker, or `<ReactLenis>` default `autoRaf: true` + ticker). |
| Scroll crawls with GSAP | Passed seconds: use `lenis.raf(time * 1000)`. |
| Modal / dropdown / code block won't scroll | `data-lenis-prevent` on it, or `allowNestedScroll: true` (`'smooth'` ≥1.3.29), or `prevent: (node) => ...`. |
| Page scrolls behind modal | `lenis.stop()` on open / `lenis.start()` on close, or `autoToggle: true` + recommended CSS. |
| Anchor links jump or ignored | `anchors: true`. Fixed header 80px: `html { scroll-padding-top: 80px }` or `anchors: { offset: -80 }`. |
| Router navigation dragged back / inertia carries over | `stopInertiaOnNavigate: true` + `lenis.reset()` before router scroll (≥1.3.30), else `scrollTo(0, { immediate: true })`. |
| Sticky element doesn't pin | Ancestor `overflow: hidden/auto`; use `overflow: clip`. |
| Stops over iframe | Iframes don't forward wheel; recommended CSS disables iframe pointer events during smooth scroll. |
| CSS scroll-snap ignored | Unsupported; use `lenis/snap`. |
| Choppy on Safari | Safari caps rAF at 60fps (30 in Low Power). Browser limit. |
| `position: fixed` lags | Known on pre-M1 Mac Safari. |
| iOS touch weird | `syncTouch` unstable on iOS < 16; leave it off. |
| Conflicts with CSS smooth | Remove `scroll-behavior: smooth` / Tailwind `scroll-smooth`. |
| `Cannot find module 'lenis/react'` | Old package names; install `lenis`, import from `lenis/react`. Remove `@studio-freight/*`. |

## GSAP / ScrollTrigger

| Symptom | Fix |
|---|---|
| Triggers fire at wrong positions with Lenis | Missing `lenis.on('scroll', ScrollTrigger.update)`; or Lenis on a custom wrapper → set `scroller: wrapper`. |
| Scrub lags behind scroll | `gsap.ticker.lagSmoothing(0)`. |
| Start/end wrong after images/fonts load | `ScrollTrigger.refresh()` after load; `invalidateOnRefresh: true` on function-based values. |
| Animations run twice / stuck in React dev | Use `useGSAP` (reverts on Strict Mode remount), not bare `useEffect`. |
| Click-handler tweens leak | Wrap in `contextSafe`. |
| `X is not a plugin` / no effect | `gsap.registerPlugin(X)` before use. |
| Pin jumps on mobile | `anticipatePin: 1`; or `ScrollTrigger.normalizeScroll(true)` (only without Lenis smoothing touch). |
| Pinned section content jerks with Lenis + ScrollSmoother | Remove ScrollSmoother — only one smoother. |
| SplitText lines wrong after resize | `autoSplit: true` and create animation in `onSplit` (return it). |
| Flash of content before `from()` | Hide via CSS (`visibility: hidden`) and animate `autoAlpha`; or `gsap.set` early. |
| Next.js `window is not defined` | Animation code outside `'use client'` or run at module top level; move into `useGSAP`. |

## React Bits

| Symptom | Fix |
|---|---|
| `Module not found: 'motion' / 'ogl' / 'gsap'` | Install the component's deps (`react-bits-catalog.md`). |
| Unstyled component | Wrong flavor: `-TW` needs Tailwind; `-CSS` needs its `.css` file imported (CLI writes it next to the component). |
| Background invisible | Parent has no height. Give it `position: relative` + explicit height. |
| `window is not defined` / hydration error | Add `'use client'`; WebGL ones via `next/dynamic(..., { ssr: false })`. |
| Scroll-triggered component fires early/late with Lenis | Add Lenis → ScrollTrigger sync (it's GSAP-based) or check its `threshold`/`rootMargin` props. |
| Inner scroll of component hijacked | `data-lenis-prevent` on its scroll area. |
| Slow page | Too many WebGL backgrounds; one per view, lazy-load, pause off-screen. |
