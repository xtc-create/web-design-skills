# React Bits

223 free animated React components (Dec 2026 registry) in five categories: Text Animations (33), Animations (39), Components (48), Micro (35), Backgrounds (68). Full list with npm deps: `react-bits-catalog.md`.

Every component comes in four flavors: `JS-CSS`, `JS-TW`, `TS-CSS`, `TS-TW`. Code is **source you own**: the CLI copies files into your project, not a runtime package.

## License (matters)

MIT + Commons Clause. Use freely in apps, sites and products, including commercial. **Do not sell, sublicense or redistribute the components themselves** (alone, bundled, or ported). So: install into the user's project — fine. Copying component source into a reusable kit, template pack or another library — not allowed.

## Install

Pick the flavor matching the project: TS if `tsconfig.json`, TW only if Tailwind is configured.

```bash
# shadcn CLI (needs components.json with the registry, see below; or use the full URL)
npx shadcn@latest add @react-bits/SplitText-TS-TW

# jsrepo
npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW

# shadcn without registry config
npx shadcn@latest add https://reactbits.dev/r/SplitText-TS-TW.json
```

Registry in `components.json`:
```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

Manual: open the component on reactbits.dev, Code tab, pick flavor, paste files.

Each registry item lists its npm `dependencies`; the CLI installs them. When copying manually, install them yourself (catalog shows them).

## Agent / MCP

React Bits works through the shadcn MCP server. With the registry above in `components.json`:
```bash
npx shadcn@latest mcp init --client claude
```
Then Claude Code can search and add components. This is Claude Code MCP config — separate from uploading this skill.

## Dependency families (from the registry)

| Dep | Typical components | Notes |
|---|---|---|
| none | ~60% of components (CSS/canvas only) | lightest |
| `motion` | BlurText, CountUp, DecryptedText, many Micro | Motion (ex-Framer Motion) |
| `gsap` (+ `@gsap/react`) | SplitText, ScrollReveal, FoldText, … | uses ScrollTrigger — sync with Lenis |
| `ogl` | Aurora, Iridescence, many Backgrounds | WebGL |
| `three`, `@react-three/fiber`, `@react-three/drei` | 3D backgrounds/galleries | heavy; lazy-load |
| `matter-js` | FallingText, physics | |
| `@hugeicons/react`, `@hugeicons/core-free-icons` | Micro UI | icons |

## Usage pattern

```tsx
'use client'
import SplitText from '@/components/SplitText'   // path the CLI wrote

export function Hero() {
  return (
    <SplitText
      text="Hello, you!"
      className="text-6xl font-semibold"
      delay={50}
      duration={1.25}
      ease="power3.out"
      splitType="chars"
      from={{ opacity: 0, y: 40 }}
      to={{ opacity: 1, y: 0 }}
      threshold={0.1}
      rootMargin="-100px"
      textAlign="center"
      onLetterAnimationComplete={() => {}}
    />
  )
}
```

Props differ per component. **Read the installed file's props/defaults before using it** — never guess prop names.

## Rules

1. Confirm React/Next.js. (Vue → Vue Bits, a separate project.)
2. Check the catalog before building a text effect, background or micro-interaction by hand.
3. Next.js App Router: the importing file needs `'use client'` (components use hooks/browser APIs). WebGL backgrounds (`ogl`, `three`): load with `next/dynamic(() => import(...), { ssr: false })` if they touch `window` at import.
4. GSAP-based components register ScrollTrigger themselves. With Lenis on the page, the standard Lenis→ScrollTrigger sync makes them scroll-accurate; no per-component change.
5. Give backgrounds a sized parent (`position: relative; height: …`) — most fill their container.
6. Heavy backgrounds: one per viewport, pause/unmount off-screen, static fallback for `prefers-reduced-motion: reduce`.
7. Enhancing with GSAP: animate a wrapper element, not the properties the component already animates.
8. Exhaustive catalog requests: answer from `react-bits-catalog.md`, or the live site for anything newer.
