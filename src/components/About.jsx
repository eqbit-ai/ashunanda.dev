import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, SplitText } from '../lib/gsap'
import { timeline, profile } from '../content'
import { ArrowUpRight } from '../lib/icons'

/**
 * Routes the connector between card anchors as an orthogonal "circuit trace" —
 * drop, run across, drop again, with rounded corners. Reads like a PCB track,
 * which suits a developer's timeline better than a flowing curve.
 */
function buildPath(points, radius = 28) {
  if (points.length < 2) return ''
  let d = `M ${points[0].x} ${points[0].y}`

  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    const midY = (a.y + b.y) / 2
    const dirX = Math.sign(b.x - a.x) || 1
    const r = Math.max(
      0,
      Math.min(radius, Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 2),
    )

    d += ` L ${a.x} ${midY - r}`
    d += ` Q ${a.x} ${midY} ${a.x + dirX * r} ${midY}`
    d += ` L ${b.x - dirX * r} ${midY}`
    d += ` Q ${b.x} ${midY} ${b.x} ${midY + r}`
    d += ` L ${b.x} ${b.y}`
  }
  return d
}

export default function About() {
  const root = useRef(null)
  const wrap = useRef(null)
  const anchors = useRef([])
  const [geo, setGeo] = useState({ w: 0, h: 0, d: '', pts: [] })

  const measure = useCallback(() => {
    const el = wrap.current
    if (!el) return
    const box = el.getBoundingClientRect()
    const pts = anchors.current.filter(Boolean).map((a, i) => {
      const r = a.getBoundingClientRect()
      return {
        x: r.left - box.left + r.width / 2,
        y: r.top - box.top + r.height / 2,
        dir: i % 2 === 0 ? 1 : -1,
      }
    })
    if (pts.length < 2) return
    setGeo({ w: box.width, h: box.height, d: buildPath(pts), pts })
  }, [])

  useEffect(() => {
    measure()
    const ro = new ResizeObserver(() => measure())
    if (wrap.current) ro.observe(wrap.current)
    window.addEventListener('resize', measure)
    const t = setTimeout(measure, 400) // after webfonts settle
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      clearTimeout(t)
    }
  }, [measure])

  /* heading + card reveals */
  useGSAP(
    () => {
      const split = new SplitText('.about-head', {
        type: 'lines',
        linesClass: 'overflow-hidden pb-[0.1em] -mb-[0.1em]',
      })
      gsap.from(split.lines, {
        yPercent: 108,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '.about-head', start: 'top 85%' },
      })

      gsap.utils.toArray('.tl-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 56, opacity: 0, rotate: i % 2 === 0 ? 1.4 : -1.4 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 1.15,
            ease: 'expo.out',
            scrollTrigger: { trigger: card, start: 'top 88%' },
          },
        )
      })

      gsap.from('.about-intro > *', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        scrollTrigger: { trigger: '.about-intro', start: 'top 88%' },
      })
    },
    { scope: root },
  )

  /* draw the connecting line as you scroll */
  useGSAP(
    () => {
      const path = root.current?.querySelector('.tl-path')
      if (!path || !geo.d) return
      const len = path.getTotalLength()
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top 72%',
          end: 'bottom 78%',
          scrub: 0.8,
        },
      })

      gsap.utils.toArray('.tl-dot').forEach((dot, i) => {
        const p = geo.pts[i]
        if (!p) return
        gsap.fromTo(
          dot,
          { scale: 0, rotation: 0 },
          {
            scale: 1,
            rotation: 45, // the diamond spins into place as the trace reaches it
            /* svgOrigin takes SVG user units — a CSS transformOrigin in px
               resolves against the wrong box here and flings the node away. */
            svgOrigin: `${p.x} ${p.y}`,
            duration: 0.5,
            ease: 'back.out(2.6)',
            scrollTrigger: {
              trigger: anchors.current[i],
              start: 'top 72%',
            },
          },
        )
      })

      ScrollTrigger.refresh()
    },
    { scope: root, dependencies: [geo.d] },
  )

  return (
    <section id="about" ref={root} className="relative overflow-hidden py-24 shell sm:py-32">
      {/* blurred ambient portrait */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/img/ashu-portrait.png"
          alt=""
          className="absolute left-1/2 top-1/2 h-[110%] w-auto -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.16]"
          style={{ filter: 'blur(70px) saturate(0.5)' }}
        />
      </div>

      <div className="about-intro mx-auto max-w-[1500px] xl:pl-[15rem]">
        <span className="pill eyebrow text-ink/60">The short version</span>
        <h2
          className="about-head display mt-6 max-w-[16ch]"
          style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
        >
          From Support Desk to Shipping Products
        </h2>
        <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-ink/65 sm:text-lg">
          Seven years ago I was fixing other people&rsquo;s websites over a support line.
          What happened after that is easier to show than explain.
        </p>
      </div>

      {/* ---------------- timeline ---------------- */}
      <div
        ref={wrap}
        className="relative mx-auto mt-16 max-w-[1500px] sm:mt-24 xl:pl-[15rem]"
      >
        {/* connecting line */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          viewBox={`0 0 ${geo.w || 1} ${geo.h || 1}`}
          preserveAspectRatio="none"
          style={{ overflow: 'visible' }}
        >
          <path
            className="tl-path"
            d={geo.d}
            fill="none"
            stroke="#101010"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* diamond "vias" where the trace meets each card */}
          {geo.pts.map((p, i) => (
            <rect
              key={i}
              className="tl-dot"
              x={p.x - 5}
              y={p.y - 5}
              width="10"
              height="10"
              rx="1.5"
              fill="var(--color-accent)"
              stroke="#101010"
              strokeWidth="1.4"
            />
          ))}
        </svg>

        <ol className="relative space-y-8 sm:space-y-14 md:space-y-24">
          {timeline.map((t, i) => {
            const right = i % 2 === 0
            return (
              <li
                key={t.year}
                className={[
                  'flex md:w-[58%]',
                  right ? 'md:ml-auto md:justify-end' : 'md:mr-auto md:justify-start',
                ].join(' ')}
              >
                <article className="tl-card card-soft relative w-full max-w-[30rem] rounded-3xl p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="display-tight text-accent drop-shadow-[0_1px_0_rgba(0,0,0,0.2)]"
                      style={{ fontSize: 'clamp(2.5rem, 5vw, 3.6rem)' }}
                    >
                      {t.year}
                    </span>
                    <span className="pill mt-2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink/55">
                      {t.tag}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                    {t.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/65">{t.body}</p>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-[0.7rem] font-bold text-accent-soft">
                      {t.year.replace("'", '')}
                    </span>
                    <div className="min-w-0 flex-1 leading-tight">
                      <div className="truncate text-sm font-semibold">{t.handle}</div>
                      <div className="text-[0.72rem] text-ink/45">{t.ago}</div>
                    </div>
                    <a
                      href={profile.callHref}
                      className="hidden shrink-0 rounded-full border border-ink/15 bg-bone-2/70 px-3.5 py-2 text-[0.78rem] font-semibold transition-colors hover:bg-accent hover:text-on-accent sm:inline-block"
                    >
                      Read more
                    </a>
                  </div>

                  {/* line anchor */}
                  <span
                    ref={(el) => (anchors.current[i] = el)}
                    aria-hidden
                    className={[
                      'absolute top-1/2 h-1 w-1 -translate-y-1/2',
                      right ? '-left-2' : '-right-2',
                    ].join(' ')}
                  />
                </article>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="mx-auto mt-16 max-w-[1500px] xl:pl-[15rem]">
        <a href={profile.callHref} className="btn btn-accent">
          Let&rsquo;s build the next one
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
        </a>
      </div>
    </section>
  )
}
