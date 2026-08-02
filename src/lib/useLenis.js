import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenisInstance = null

export function getLenis() {
  return lenisInstance
}

export function scrollToId(id, opts = {}) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: 0, duration: 1.4, ...opts })
  } else {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

/**
 * Lenis smooth scroll, driven by GSAP's ticker so Lenis and ScrollTrigger
 * stay on the exact same frame (no jitter on pinned sections).
 */
export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // native momentum on touch feels better than emulated
      syncTouch: false,
      touchMultiplier: 1.6,
      wheelMultiplier: 1,
    })
    lenisInstance = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])
}
