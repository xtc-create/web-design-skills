// Lenis + GSAP ScrollTrigger + SplitText, no framework.
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

const lenis = new Lenis({ autoRaf: false, anchors: true }) // GSAP ticker drives Lenis
lenis.on('scroll', ScrollTrigger.update)
const tick = (time) => lenis.raf(time * 1000) // seconds to ms
gsap.ticker.add(tick)
gsap.ticker.lagSmoothing(0)

const ctx = gsap.context(() => {
  const mm = gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    SplitText.create('.headline', {
      type: 'words',
      mask: 'words',
      autoSplit: true,
      onSplit: (self) => gsap.from(self.words, { yPercent: 100, stagger: 0.05, duration: 0.8, ease: 'power3.out' }),
    })

    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.7, scrollTrigger: { trigger: el, start: 'top 85%' } })
    })

    gsap.to('.parallax', {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: { trigger: '.parallax', start: 'top bottom', end: 'bottom top', scrub: true },
    })
  })
})

// Call on page teardown (SPA / view transitions)
export function destroyMotion() {
  ctx.revert() // kills only the tweens and ScrollTriggers created above
  gsap.ticker.remove(tick)
  lenis.destroy()
}
