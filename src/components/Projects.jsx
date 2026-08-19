import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, SplitText } from '../lib/gsap'
import { projects } from '../content'
import { ArrowUpRight } from '../lib/icons'
import ProjectArt from './ProjectArt'

function Card({ p }) {
  /* Cards without a public URL (client work behind a password, internal
     mobile apps) render as a plain block instead of a dead link. */
  const live = Boolean(p.href)
  const Tag = live ? 'a' : 'div'
  const linkProps = live ? { href: p.href, target: '_blank', rel: 'noreferrer' } : {}

  return (
    <Tag
      {...linkProps}
      className="pj-card group relative block h-[62svh] w-[78vw] shrink-0 snap-center overflow-hidden rounded-[1.6rem] bg-night-2 sm:h-[64svh] sm:w-[46vw] lg:h-[58svh] lg:w-[30vw] xl:w-[25rem]"
    >
      <ProjectArt theme={p.theme} device={p.device} image={p.image} />

      {/* top row */}
      <div className="relative z-10 flex items-start justify-between gap-2 p-4 sm:p-5">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/25 bg-black/35 text-[0.72rem] font-bold text-white backdrop-blur-sm">
          {p.n}
        </span>
        <div className="flex flex-wrap justify-end gap-1.5">
          {p.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/22 bg-black/35 px-2.5 py-1 text-[0.66rem] font-semibold text-white/90 backdrop-blur-sm"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* bottom content */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
        <h3
          className="display text-white"
          style={{ fontSize: 'clamp(1.6rem, 2.4vw, 2.15rem)' }}
        >
          {p.name}
        </h3>
        <p className="mt-2 max-w-[34ch] pr-12 text-[0.85rem] leading-relaxed text-white/72">
          {p.desc}
        </p>
        {p.note && (
          <p className="mt-2 max-w-[34ch] text-[0.68rem] leading-snug text-white/45">{p.note}</p>
        )}

        {live && (
          <span className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-accent text-on-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:rotate-45 sm:bottom-6 sm:right-6">
            <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={2.6} />
          </span>
        )}
      </div>

      <span className="pointer-events-none absolute inset-0 rounded-[1.6rem] ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-accent/60" />
    </Tag>
  )
}

export default function Projects() {
  const root = useRef(null)
  const track = useRef(null)
  const pin = useRef(null)

  useGSAP(
    () => {
      /* heading */
      const split = new SplitText('.pj-head', {
        type: 'lines',
        linesClass: 'overflow-hidden pb-[0.1em] -mb-[0.1em]',
      })
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.pj-head', start: 'top 86%' },
      })
      gsap.from('.pj-intro-fade', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        scrollTrigger: { trigger: '.pj-head', start: 'top 86%' },
      })

      /* horizontal scroll — desktop only, native swipe below that */
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth * 0.92)

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: () => `+=${distance() + window.innerHeight * 0.4}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        /* cards ease up as they enter the viewport horizontally */
        gsap.utils.toArray('.pj-card').forEach((card, i) => {
          gsap.from(card, {
            y: 70,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left 96%',
            },
          })
          gsap.to(card.querySelector('.pj-device'), {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          })
        })

        return () => tween.kill()
      })

      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray('.pj-card').forEach((card) => {
          gsap.from(card, {
            y: 50,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 92%' },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      id="projects"
      ref={root}
      className="relative z-10 -mt-8 rounded-t-[2rem] bg-night text-white sm:rounded-t-[3rem]"
    >
      <div ref={pin} className="overflow-hidden bg-night">
        <div className="flex min-h-[100svh] flex-col justify-center py-20 lg:py-[6vh]">
          {/* header */}
          <div className="shell">
            <div className="mx-auto grid max-w-[1500px] grid-cols-12 items-end gap-8 xl:pl-[15rem]">
              <div className="col-span-12 lg:col-span-8">
                <span className="pj-intro-fade pill eyebrow border-white/25 text-white/60">
                  Selected work
                </span>
                <h2
                  className="pj-head display mt-5 max-w-[22ch]"
                  style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
                >
                  Things I&rsquo;ve Designed, Built and Shipped
                </h2>
              </div>
              <p className="pj-intro-fade col-span-12 max-w-[42ch] text-[0.95rem] leading-relaxed text-white/55 lg:col-span-4">
                Over seven years I&rsquo;ve helped businesses turn ideas into products that
                look sharp and hold up under real users. Here is some of that work — most
                cards open the live build.
              </p>
            </div>
          </div>

          {/* track */}
          <div className="mt-12 lg:mt-[4vh]">
            <div
              ref={track}
              className="flex gap-4 overflow-x-auto px-[1.15rem] pb-4 sm:gap-5 sm:px-[4vw] lg:overflow-visible lg:pb-0 lg:pl-[6vw] lg:pr-0 xl:pl-[16rem]"
              style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'thin' }}
            >
              {projects.map((p) => (
                <Card key={p.n} p={p} />
              ))}
              <div className="hidden w-[6vw] shrink-0 lg:block" aria-hidden />
            </div>
          </div>

          <p className="mt-6 shell text-center text-[0.72rem] uppercase tracking-[0.16em] text-white/30 lg:hidden">
            Swipe to explore →
          </p>
        </div>
      </div>
    </section>
  )
}
