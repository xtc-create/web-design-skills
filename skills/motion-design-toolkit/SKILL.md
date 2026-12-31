---
name: motion-design-toolkit
description: Build and debug web motion with Lenis smooth scroll, GSAP (ScrollTrigger, SplitText, Flip, timelines, all plugins) and React Bits animated components, alone or combined, in vanilla JS, React or Next.js. Use for smooth scroll, scroll-driven animation, text effects, animated backgrounds, page transitions, or ScrollTrigger lag/jitter with Lenis.
license: Skill text MIT. See LICENSES.md for the three libraries.
---

# Motion Design Toolkit — Lenis + GSAP + React Bits

Verified against: **Lenis 1.3.30**, **GSAP 3.15.1** (+ `@gsap/react`), **React Bits registry (223 components, Dec 2026)**.

## Who owns what

| Concern | Owner |
|---|---|
| Smooth wheel/trackpad scroll, scroll state (`scroll`, `velocity`, `progress`) | Lenis |
| Timelines, sequencing, scroll-linked animation (ScrollTrigger), text/SVG/FLIP/drag plugins | GSAP |
| Ready-made React visuals: text effects, backgrounds, cards, galleries, buttons | React Bits |
| Reduced motion | all three: Lenis `respectReducedMotion`, `gsap.matchMedia()`, component props/CSS |

Pick the smallest tool that does the job. Never add a library the effect does not need. One property gets one owner: do not let GSAP, CSS transitions and a React Bits component's internal animation fight over the same `transform`.

## Reference map — read only what the task needs

| Task | File |
|---|---|
| Install Lenis (npm, CDN, no-code), recommended CSS | `references/lenis-installation.md` |
| Lenis in plain JS / HTML / Astro | `references/lenis-vanilla-js.md` |
| Lenis in React, Next.js (App/Pages), Vue, Nuxt | `references/lenis-react-nextjs.md` |
| Lenis + GSAP ScrollTrigger sync, pinning, horizontal sections | `references/lenis-gsap-scrolltrigger.md` |
| All Lenis options, methods, events, snap, infinite, parallax | `references/lenis-config-and-animations.md` |
| GSAP core, timeline, utils, every plugin + import path, React, matchMedia | `references/gsap.md` |
| React Bits install (shadcn / jsrepo / MCP), flavors, rules | `references/react-bits.md` |
| Full React Bits list with descriptions and npm deps | `references/react-bits-catalog.md` |
| All three together, Next.js stack, transitions, teardown | `references/integration-recipes.md` |
| Something is broken | `references/troubleshooting.md` |
| Starter code | `examples/` |

`assets/lenis.css` is the official Lenis stylesheet for projects that cannot import `lenis/dist/lenis.css`.

## Hard rules (break these and it breaks)

1. **Lenis CSS always.** `import 'lenis/dist/lenis.css'` once, at the app root.
2. **One Lenis frame driver.** `autoRaf: true` **or** your own rAF **or** `gsap.ticker` — never two. `<ReactLenis>` defaults to `autoRaf: true`; with GSAP pass `options={{ autoRaf: false }}`.
3. **GSAP sync is three lines:** `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`.
4. **One smoother.** Never Lenis + GSAP ScrollSmoother. Lenis uses native scroll, so ScrollTrigger needs no `scrollerProxy` when Lenis scrolls the window.
5. **Register GSAP plugins** before use: `gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)`.
6. **React: animate in `useGSAP`**, scoped to a ref. It reverts on unmount and survives Strict Mode double-mount.
7. **React Bits: match the project's flavor** (`JS|TS` × `CSS|TW`) and install the component's npm deps (catalog lists them). Do not use `-TW` variants without Tailwind configured.
8. **Next.js App Router:** GSAP and React Bits code goes in `'use client'` files. `lenis/react` already ships `'use client'`, so `<ReactLenis root />` can sit in a server `layout.tsx`.
9. **No per-frame React state.** Read scroll in callbacks/refs; write `transform`/`opacity` only; no layout reads inside scroll callbacks.
10. **Clean up:** `lenis.destroy()`, `gsap.ticker.remove(fn)`, kill only the ScrollTriggers you created (`ctx.revert()` / `useGSAP` does this).

## Workflow

1. Inspect the project: framework, router, TS or JS, CSS or Tailwind, package manager, already-installed animation libs (`package.json`).
2. Assign each effect an owner (table above). Check the React Bits catalog before hand-building a text effect or background.
3. Install only what is needed, with the project's package manager.
4. Write complete code: imports, CSS, registration, cleanup, reduced motion, mobile.
5. Run the project's lint / typecheck / build. Fix what you broke.
6. Report files changed, deps added, how to test.

## Fast paths

**Smooth scroll + scroll animations, Next.js:** copy `examples/next-smooth-scroll.tsx` into `app/`, render it once in `layout.tsx`, then animate sections with `useGSAP` + ScrollTrigger (`examples/react-gsap-reveal.jsx`).

**Vanilla site:** `examples/vanilla-lenis-gsap.js`.

**Animated headline in React:** `npx shadcn@latest add @react-bits/SplitText-TS-TW` (or `BlurText`, `ShinyText`, `DecryptedText` — see catalog). SplitText's component already uses GSAP + ScrollTrigger internally; it works with the Lenis sync above with no extra code.

## Reduced motion (required)

```js
// Lenis: on by default — leave respectReducedMotion: true
const mm = gsap.matchMedia()
mm.add({ ok: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
  const { reduce } = ctx.conditions
  gsap.from('.reveal', { y: reduce ? 0 : 40, autoAlpha: 0, duration: reduce ? 0.01 : 0.8, stagger: reduce ? 0 : 0.1 })
})
```

Show final content in the reduced path — never leave it hidden. Heavy WebGL React Bits backgrounds: render a static fallback when reduced motion is set.

## Before you finish

1. Lenis CSS imported once; `scroll-behavior: smooth` / Tailwind `scroll-smooth` removed.
2. One Lenis driver; GSAP sync lines present when ScrollTrigger is used.
3. Plugins registered; `useGSAP` scoped; cleanup present.
4. React Bits deps installed; flavor matches project.
5. Nested scroll areas and modals still scroll (`data-lenis-prevent`).
6. Reduced motion path shows content.
7. Build passes.
