import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../lib/gsap'
import { hoverLift } from '../lib/hoverLift'
import { services, profile } from '../content'
import { ArrowUpRight } from '../lib/icons'

export default function Services() {
  const root = useRef(null)

  useGSAP(
    () => {
      const split = new SplitText('.sv-head', {
        type: 'lines',
        linesClass: 'overflow-hidden pb-[0.1em] -mb-[0.1em]',
      })
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '.sv-head', start: 'top 86%' },
      })

      gsap.from('.sv-card', {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.11,
        scrollTrigger: { trigger: '.sv-grid', start: 'top 82%' },
      })

      return hoverLift(root.current, '.sv-card', -7)
    },
    { scope: root },
  )

  return (
    <section id="services" ref={root} className="relative overflow-hidden py-24 shell sm:py-32">
      <div className="mx-auto max-w-[1500px] xl:pl-[15rem]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill eyebrow text-ink/55">Engagements</span>
            <h2
              className="sv-head display mt-6 max-w-[12ch]"
              style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.6rem)' }}
            >
              Ways We Can Work Together
            </h2>
          </div>
          <p className="max-w-[38ch] text-[0.95rem] leading-relaxed text-ink/62">
            Same care, same attention to detail. The only thing that changes is how much of
            it you need, and for how long.
          </p>
        </div>

        <div className="sv-grid mt-14 grid gap-4 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className={[
                'sv-card relative flex flex-col rounded-3xl p-7 sm:p-8',
                s.featured
                  ? 'bg-ink text-bone shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]'
                  : 'card-soft',
              ].join(' ')}
            >
              {s.featured && (
                <span className="absolute right-6 top-7 rounded-full bg-accent px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-on-accent">
                  Most picked
                </span>
              )}

              <div className="flex items-baseline gap-2">
                <span
                  className="display"
                  style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)' }}
                >
                  {s.price}
                </span>
                {s.unit && (
                  <span
                    className={`text-sm ${s.featured ? 'text-bone/50' : 'text-ink/45'}`}
                  >
                    {s.unit}
                  </span>
                )}
              </div>

              <h3
                className={`mt-1 text-lg font-bold tracking-tight ${
                  s.featured ? 'text-accent-soft' : 'text-ink'
                }`}
              >
                {s.title}
              </h3>

              <p
                className={`mt-3 text-[0.9rem] leading-relaxed ${
                  s.featured ? 'text-bone/65' : 'text-ink/62'
                }`}
              >
                {s.body}
              </p>

              <ul className="mt-6 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <span className="mt-[0.45rem] h-[6px] w-[6px] shrink-0 rounded-full bg-accent" />
                    <span
                      className={`text-[0.88rem] leading-snug ${
                        s.featured ? 'text-bone/85' : 'text-ink/78'
                      }`}
                    >
                      {p}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <a
                  href={profile.callHref}
                  className={`btn w-full ${s.featured ? 'btn-accent' : 'btn-ghost'}`}
                >
                  {s.cta}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
                </a>
                <p
                  className={`mt-5 border-t pt-4 text-[0.78rem] leading-snug ${
                    s.featured ? 'border-bone/15 text-bone/45' : 'border-ink/12 text-ink/48'
                  }`}
                >
                  {s.footnote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
