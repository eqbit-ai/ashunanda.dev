import { useEffect, useState } from 'react'
import { useLenis, getLenis } from './lib/useLenis'
import { ScrollTrigger } from './lib/gsap'

import Preloader from './components/Preloader'
import Hero from './components/Hero'
import SideNav from './components/SideNav'
import About from './components/About'
import Projects from './components/Projects'
import Value from './components/Value'
import Services from './components/Services'
import Stack from './components/Stack'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  /* hold the page still while the preloader is up */
  useEffect(() => {
    const lenis = getLenis()
    if (loading) {
      document.body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      document.body.style.overflow = ''
      lenis?.start()
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
  }, [loading])

  /* recalc triggers once webfonts + images have settled */
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.fonts?.ready) document.fonts.ready.then(refresh)
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 1200)
    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t)
    }
  }, [])

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <SideNav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Value />
        <Services />
        <Stack />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
