'use client'
// Scroll reveal with useGSAP + ScrollTrigger. Works with SmoothScroll (Lenis) in the layout.
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export function RevealSection({ children }) {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
      ({ conditions }) => {
        gsap.from('.reveal', {
          y: conditions.reduce ? 0 : 48,
          autoAlpha: 0,
          duration: conditions.reduce ? 0.2 : 0.8,
          ease: 'power3.out',
          stagger: conditions.reduce ? 0 : 0.12,
          scrollTrigger: { trigger: root.current, start: 'top 80%' },
        })
      }
    )
  }, { scope: root })

  return (
    <section ref={root}>
      {children}
    </section>
  )
}

// usage: <RevealSection><h2 className="reveal">Title</h2><p className="reveal">Text</p></RevealSection>
