# React, Next.js, Vue and Nuxt

## `lenis/react` API

- `<ReactLenis>` creates an instance and provides it via context.
- Props:
  - `root` — `true`: scrolls `<html>`, instance reachable by `useLenis` anywhere (even outside the tree). `'asChild'`: renders wrapper elements for a custom container but still global. `false` (default): renders wrapper + content `div`s and scrolls them.
  - `options` — any Lenis option. Changing option values recreates the instance (deps compare `JSON.stringify(options)`, so a new inline object with the same values is fine; function options like `easing`/`prevent` are not compared).
  - `autoRaf` — defaults to `true` on the provider.
  - `className`, `children`, other div props (non-root mode).
  - `ref` — `LenisRef`: `{ wrapper, content, lenis }`.
- `useLenis(callback?, deps?, priority?)` — returns the instance (may be `undefined` on first render), calls `callback(lenis)` on every scroll. `priority` orders callbacks.
- Types: `import type { LenisRef, LenisProps } from 'lenis/react'`.

## Plain React (Vite / CRA)

```tsx
// main.tsx
import 'lenis/dist/lenis.css'
import { ReactLenis } from 'lenis/react'

export default function App() {
  return (
    <>
      <ReactLenis root />
      <Page />
    </>
  )
}
```

Read scroll anywhere:
```tsx
import { useLenis } from 'lenis/react'

function ScrollLogger() {
  useLenis(({ scroll, progress }) => {
    // every scroll
  })
  return null
}
```

## Next.js App Router

`lenis/react` already carries `'use client'`, so a Server Component layout can render it directly.

```tsx
// app/layout.tsx
import 'lenis/dist/lenis.css'
import { ReactLenis } from 'lenis/react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReactLenis root options={{ lerp: 0.1, anchors: true, stopInertiaOnNavigate: true }} />
        {children}
      </body>
    </html>
  )
}
```

Passing an inline `options` object is fine: the provider compares options by serialized value, not identity.

Any component calling `useLenis` needs `'use client'`:

```tsx
'use client'
import { useLenis } from 'lenis/react'

export function BackToTop() {
  const lenis = useLenis()
  return <button type="button" onClick={() => lenis?.scrollTo(0)}>Back to top</button>
}
```

### Route changes in App Router

Next scrolls to top on navigation; a running glide can drag the page back. Use `stopInertiaOnNavigate: true` (link clicks). For everything else (back/forward, `router.push`), reset on pathname change:

```tsx
'use client'
import { usePathname } from 'next/navigation'
import { useLenis } from 'lenis/react'
import { useEffect } from 'react'

export function LenisRouteReset() {
  const lenis = useLenis()
  const pathname = usePathname()
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true })
  }, [pathname, lenis])
  return null
}
```

For back/forward with restored position on ≥ 1.3.30, prefer `lenis.reset()` in a `popstate` listener (writes nothing to the page, keeps the restored position).

## Next.js Pages Router

```tsx
// pages/_app.tsx
import 'lenis/dist/lenis.css'
import type { AppProps } from 'next/app'
import { ReactLenis } from 'lenis/react'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <ReactLenis root />
      <Component {...pageProps} />
    </>
  )
}
```

Route reset: `router.events.on('routeChangeStart', () => lenis?.reset())`.

## Custom rAF loop in React

```tsx
'use client'
import { ReactLenis, type LenisRef } from 'lenis/react'
import { useEffect, useRef } from 'react'

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    let id: number
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time)
      id = requestAnimationFrame(update)
    }
    id = requestAnimationFrame(update)
    return () => cancelAnimationFrame(id)
  }, [])

  return <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
}
```

## Framer Motion / Motion frame loop (official)

```tsx
'use client'
import { ReactLenis, type LenisRef } from 'lenis/react'
import { cancelFrame, frame } from 'framer-motion' // or 'motion/react'
import { useEffect, useRef } from 'react'

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null)
  useEffect(() => {
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp)
    }
    frame.update(update, true)
    return () => cancelFrame(update)
  }, [])
  return <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
}
```

## GSAP in React / Next

See `lenis-gsap-scrolltrigger.md` → "React / Next.js".

## Non-root (scroll a panel)

```tsx
<ReactLenis className="h-screen overflow-auto" options={{ lerp: 0.08 }}>
  <LongContent />
</ReactLenis>
```

`useLenis` inside reads this instance; outside it reads the root one.

## Vue 3

```js
// main.js
import { createApp } from 'vue'
import LenisVue from 'lenis/vue'
import 'lenis/dist/lenis.css'
createApp(App).use(LenisVue).mount('#app')
```

```vue
<script setup>
import { VueLenis, useLenis } from 'lenis/vue'
import { watch } from 'vue'

const lenis = useLenis((l) => {
  // every scroll
})
watch(lenis, (l) => { /* instance ready */ }, { immediate: true })
</script>

<template>
  <VueLenis root :options="{ lerp: 0.1 }" />
</template>
```

## Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['lenis/nuxt'],
  css: ['lenis/dist/lenis.css'],
})
```

`VueLenis` and `useLenis` are then auto-imported.

GSAP in Vue: `:options="{ autoRaf: false }"` + template ref, run the ticker code in `watchEffect`, call `gsap.ticker.remove` in `onInvalidate` / `onUnmounted`.
