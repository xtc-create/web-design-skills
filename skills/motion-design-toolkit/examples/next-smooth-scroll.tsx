'use client'
// Lenis driven by GSAP's ticker, synced with ScrollTrigger. Render once in app/layout.tsx.
// layout.tsx must also: import 'lenis/dist/lenis.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type LenisRef, ReactLenis, useLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000) // ticker gives seconds, Lenis wants ms
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, anchors: true, stopInertiaOnNavigate: true }} // autoRaf false: GSAP ticker is the only driver
    >
      <ScrollTriggerSync />
    </ReactLenis>
  )
}
