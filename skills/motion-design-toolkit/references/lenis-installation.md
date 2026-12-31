# Installation (official)

## Package manager

One package ships every entry point: `lenis`, `lenis/react`, `lenis/vue`, `lenis/nuxt`, `lenis/snap`. Use the project's own package manager.

```bash
npm i lenis
# or
yarn add lenis
# or
pnpm add lenis
# or
bun add lenis
```

```js
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
```

Do **not** install the old packages `@studio-freight/lenis`, `@studio-freight/react-lenis` or `@darkroom.engineering/lenis` — they are deprecated names. Migrate imports:

| Old | New |
|---|---|
| `@studio-freight/lenis` | `lenis` |
| `@studio-freight/react-lenis` | `lenis/react` |
| `ReactLenis` / `useLenis` from old pkg | same names from `lenis/react` |

## CDN / script tag

Pin the version you tested.

```html
<link rel="stylesheet" href="https://unpkg.com/lenis@1.3.30/dist/lenis.css">
<script src="https://unpkg.com/lenis@1.3.30/dist/lenis.min.js"></script>
<script>
  const lenis = new Lenis({ autoRaf: true })
</script>
```

The UMD build exposes a global `Lenis`.

## No-code (one snippet, handles most common issues)

Official recommendation for Webflow / static sites with no build step:

```html
<link rel="stylesheet" href="https://unpkg.com/lenis@1.3.30/dist/lenis.css">
<script src="https://unpkg.com/lenis@1.3.30/dist/lenis.min.js"></script>
<script>new Lenis({ autoRaf: true, autoToggle: true, anchors: true, allowNestedScroll: true, naiveDimensions: true, stopInertiaOnNavigate: true })</script>
```

Covers: compatibility with other packages, modals (`autoToggle`), smooth anchors, nested scrollers, scroll reset on page change. Trade-off: `allowNestedScroll` and `naiveDimensions` cost some performance.

## Recommended CSS — what it does

Import from the package (`lenis/dist/lenis.css`), link from CDN, or paste `assets/lenis.css`:

```css
html.lenis,
html.lenis body {
  height: auto;
}

.lenis:not(.lenis-autoToggle).lenis-stopped {
  overflow: clip;
}

.lenis [data-lenis-prevent],
.lenis [data-lenis-prevent-wheel],
.lenis [data-lenis-prevent-touch],
.lenis [data-lenis-prevent-vertical],
.lenis [data-lenis-prevent-horizontal] {
  overscroll-behavior: contain;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}

.lenis.lenis-autoToggle {
  transition-property: overflow;
  transition-duration: 1ms;
  transition-behavior: allow-discrete;
}
```

- `height: auto` — stops `height: 100%` on html/body breaking scroll height.
- `overflow: clip` while stopped — `lenis.stop()` actually blocks scroll.
- `overscroll-behavior: contain` — prevented elements do not chain scroll to the page.
- iframe `pointer-events: none` while smoothing — iframes do not swallow wheel mid-scroll.
- `autoToggle` transition — Lenis detects `overflow: hidden` changes on the wrapper (Safari > 17.3, Chrome > 116, Firefox > 128).

## Remove conflicting CSS

Delete `scroll-behavior: smooth` on `html` when using Lenis (it fights programmatic scrolls). Tailwind: remove `scroll-smooth` class.

## Version check

```bash
npm ls lenis
```

Upgrade first when debugging: many fixes land in patch releases.
