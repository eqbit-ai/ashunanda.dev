import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../lib/gsap'
import { profile, stats, heroChips, heroHeadline } from '../content'
import { Icon, ArrowUpRight } from '../lib/icons'
import { scrollToId } from '../lib/useLenis'
import TopNav from './TopNav'

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      /* ---------- intro ---------- */
      const split = new SplitText('.hero-head', {
        type: 'lines,words',
        linesClass: 'overflow-hidden pb-[0.12em] -mb-[0.12em]',
      })

      const tl = gsap.timeline({ delay: reduced ? 0 : 0.15 })

      tl.from('.mark-letter', {
        yPercent: 118,
        duration: 1.35,
        ease: 'expo.out',
        stagger: 0.075,
      })
        .from(
          '.hero-portrait',
          { yPercent: 8, opacity: 0, scale: 1.04, duration: 1.6, ease: 'expo.out' },
          0.25,
        )
        .from(
          split.words,
          { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.045 },
          0.55,
        )
        .from(
          '.hero-fade',
          { y: 18, opacity: 0, duration: 0.9, stagger: 0.07, ease: 'power3.out' },
          0.7,
        )
        .from('.hero-nav-item', { y: -14, opacity: 0, duration: 0.7, stagger: 0.05 }, 0.5)

      /* ---------- scroll: portrait parallax + wordmark drift ---------- */
      if (!reduced) {
        gsap.to('.hero-portrait', {
          yPercent: 12,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.to('.hero-mark', {
          yPercent: -22,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        gsap.to('.hero-lower', {
          y: -60,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'center top',
            end: 'bottom top',
            scrub: true,
          },
        })

        /* subtle pointer parallax */
        const qx = gsap.quickTo('.hero-portrait', 'x', { duration: 0.9, ease: 'power3' })
        const qy = gsap.quickTo('.hero-portrait', 'y', { duration: 0.9, ease: 'power3' })
        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          qx(nx * 22)
          qy(ny * 14)
        }
        window.addEventListener('pointermove', onMove)
        return () => window.removeEventListener('pointermove', onMove)
      }
    },
    { scope: root },
  )

  return (
    <section
      id="home"
      ref={root}
      className="relative min-h-[100svh] w-full overflow-hidden grain"
    >
      {/* soft light bloom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(125% 85% at 68% 8%, #fbf8f5 0%, #efeae4 52%, #ded5cc 100%)',
        }}
      />

      {/* ---------- giant wordmark ---------- */}
      {/* sits below the header bar, not tucked under the viewport top */}
      <div className="hero-mark pointer-events-none absolute inset-x-0 top-[11svh] z-10 flex justify-center lg:top-[15svh]">
        <h1 className="sr-only">
          {profile.name} — {profile.role}
        </h1>
        <div
          aria-hidden
          className="display-tight flex select-none text-accent"
          style={{
            fontSize: 'clamp(7rem, 27vw, 26rem)',
            fontStretch: '112%',
            letterSpacing: '-0.045em',
          }}
        >
          {profile.mark.split('').map((c, i) => (
            <span key={i} className="overflow-hidden inline-block">
              <span className="mark-letter inline-block">{c}</span>
            </span>
          ))}
        </div>
      </div>

      {/* ---------- portrait ---------- */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <img
          src="/img/ashu-hero.png"
          alt={profile.name}
          className="hero-portrait h-[62svh] w-auto object-contain object-bottom sm:h-[68svh] lg:h-[78svh]"
          style={{ filter: 'drop-shadow(0 30px 60px rgba(30,28,18,0.28))' }}
          fetchPriority="high"
        />
      </div>

      {/* ---------- nav ---------- */}
      <TopNav />

      {/* ---------- lower content ---------- */}
      <div className="hero-lower relative z-30 flex min-h-[100svh] flex-col justify-end pb-8 shell sm:pb-10">
        <div className="grid grid-cols-12 items-end gap-6">
          {/* left: stat cards */}
          <div className="order-2 col-span-12 flex gap-2.5 sm:gap-3 lg:order-1 lg:col-span-3 lg:flex-col lg:items-start">
            {stats.map((s) => (
              <div
                key={s.label}
                className="hero-fade card-soft flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 lg:w-44 lg:flex-none"
              >
                <span
                  className="display text-accent drop-shadow-[0_1px_0_rgba(0,0,0,0.15)]"
                  style={{ fontSize: '2.1rem' }}
                >
                  {s.value}
                </span>
                <span className="whitespace-pre-line text-[0.7rem] font-semibold leading-tight text-ink/70">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* center: headline */}
          <div className="order-1 col-span-12 text-center lg:order-2 lg:col-span-6">
            <h2
              className="hero-head display mx-auto max-w-[13ch] text-[#f7f6f1]"
              style={{
                fontSize: 'clamp(2.4rem, 5.4vw, 4.5rem)',
                textShadow: '0 4px 40px rgba(20,18,10,0.35)',
              }}
            >
              {heroHeadline}
            </h2>

            <div className="hero-fade mt-7 flex flex-wrap items-center justify-center gap-3">
              <a href={profile.callHref} className="btn btn-accent">
                Book a Call
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </a>
              <button
                type="button"
                onClick={() => scrollToId('about')}
                className="btn border border-white/35 bg-white/12 text-white backdrop-blur-md hover:bg-accent hover:text-on-accent hover:border-accent"
              >
                About Me
              </button>
            </div>
          </div>

          {/* right: chips + blurb — desktop only; on a phone this crowds the
              hero, and both are repeated in the menu sheet and Value section */}
          <div className="order-3 col-span-12 hidden flex-col items-start gap-4 lg:col-span-3 lg:flex lg:items-end">
            <div className="hero-fade card-soft w-full rounded-2xl p-3 lg:w-56">
              <p className="eyebrow mb-2 px-1 text-ink/45">Strengths</p>
              <ul className="space-y-1.5">
                {heroChips.map((c) => (
                  <li
                    key={c.label}
                    className="flex items-center gap-2 rounded-lg px-1 py-0.5 text-sm font-semibold text-ink/85"
                  >
                    <span className="grid h-5 w-5 place-items-center rounded-md bg-accent/90 text-on-accent">
                      <Icon name={c.icon} className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>
            <p className="hero-fade max-w-[26ch] text-sm leading-relaxed text-ink/65 lg:text-right">
              {profile.blurb}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
