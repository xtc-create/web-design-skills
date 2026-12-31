---
name: website-kit
description: Take a website, landing page or web app screen from idea to finished with the other skills in this repo, in the right order - pick the look, build it, add motion, add a 3D object, check it. Use when someone wants a whole page made or redone, not one single effect or one review.
license: MIT
---

# Website kit

Five skills, one job each. This one says who goes when, and who wins when two disagree.

## Before you start

Read the project: framework, installed libraries, existing colours, fonts and components. Keep what is there unless the person asked for a redesign. Open a skill only when its step comes, never all of them at once. If a skill is not installed, say so and go on without it.

## The order

1. **Look: `impeccable`.** New page: its new-work playbook. Page that exists: `critique`, then the one command that fits (`layout`, `typeset`, `colorize`, `bolder`, `quieter`). A style the person named is not up for discussion.
2. **Existing site to rebuild: `clone-website`.** Only for a site the person owns or may copy. Rebuild it first, then go back to step 1 for changes.
3. **Build it still.** Everything readable and clickable with no animation at all. This version is what people with reduced motion or a slow phone get.
4. **Motion: `motion-design-toolkit`.** Choose one moment that deserves it, usually the first screen. Then small feedback on buttons, menus and forms. Then stop.
5. **3D: `img2threejs`.** Only when the page is about an object and there is a photo of it. The procedural mode is free. Ask before the textured mode, because it uses a paid service.
6. **Check: `web-design-guidelines`** on every file you changed. Fix what it finds, then `impeccable polish` once.

## Who wins

| Question | Decided by |
|---|---|
| What the page looks like | The person, then the project, then `impeccable` |
| Should this move, and for how long | `impeccable`, file `reference/animate.md` |
| How to build the movement, which library, clean-up | `motion-design-toolkit` |
| Reduced motion | `motion-design-toolkit`, always on |
| Contrast, keyboard, labels, focus, touch size | `web-design-guidelines`, also when it costs some of the look |

Smallest tool first: CSS, then GSAP or Lenis, then a React Bits component, then WebGL. A new library needs an effect the page cannot do without.

## Not allowed

- Made-up reviews, customer names, numbers or logos. Leave a marked gap and tell the person what goes there.
- Hiding text until an animation runs. If the script fails, the text must still be there.
- More than one smooth-scroll library, or two things moving the same element.

## Done when

1. The project's build, lint and type check pass.
2. You looked at the page at 360 px and 1440 px wide. Nothing overflows or overlaps.
3. Every control works with the keyboard, and you can see where the focus is.
4. With reduced motion on, all content is visible.
5. The browser console shows no errors.

Tell the person what changed, which libraries were added, and anything in this list you could not check.
