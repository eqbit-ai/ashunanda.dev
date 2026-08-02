import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../lib/gsap'
import { hoverLift } from '../lib/hoverLift'
import { profile, nav } from '../content'
import { ArrowUpRight, Mail, Github, MessageCircle, MapPin } from '../lib/icons'
import { scrollToId } from '../lib/useLenis'

export default function Footer() {
  const root = useRef(null)

  useGSAP(
    () => {
      const split = new SplitText('.ft-head', {
        type: 'lines',
        linesClass: 'overflow-hidden pb-[0.1em] -mb-[0.1em]',
      })
      gsap.from(split.lines, {
        yPercent: 112,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.ft-head', start: 'top 88%' },
      })

      /* giant wordmark scales up as it enters */
      gsap.from('.ft-mark', {
        yPercent: 26,
        scale: 0.92,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ft-mark',
          start: 'top 100%',
          end: 'bottom 88%',
          scrub: 0.6,
        },
      })

      gsap.from('.ft-fade', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.06,
        scrollTrigger: { trigger: '.ft-contact', start: 'top 90%' },
      })

      return hoverLift(root.current, '.ft-lift', -5)
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="relative overflow-hidden pt-20 sm:pt-28">
      {/* CTA */}
      <div className="shell">
        <div className="ft-contact mx-auto max-w-[1500px] xl:pl-[15rem]">
          <span className="pill eyebrow text-ink/55">Next step</span>
          <h2
            className="ft-head display mt-6 max-w-[15ch]"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)' }}
          >
            Got Something You Want Built?
          </h2>

          {/* .ft-fade sits on the wrapper, not the buttons: .btn carries a CSS
              transform transition, which would fight the GSAP reveal. */}
          <div className="ft-fade mt-9 flex flex-wrap items-center gap-3">
            <a href={profile.callHref} className="btn btn-accent">
              Book a Call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <a
              href={profile.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="ft-fade ft-lift card-soft group flex items-center gap-3 rounded-2xl px-5 py-4"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-on-accent">
                <MessageCircle className="h-4 w-4" strokeWidth={2.3} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.68rem] uppercase tracking-[0.12em] text-ink/45">
                  WhatsApp
                </span>
                <span className="block truncate text-sm font-semibold">
                  {profile.whatsapp}
                </span>
              </span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="ft-fade ft-lift card-soft group flex items-center gap-3 rounded-2xl px-5 py-4"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-on-accent">
                <Github className="h-4 w-4" strokeWidth={2.3} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.68rem] uppercase tracking-[0.12em] text-ink/45">
                  GitHub
                </span>
                <span className="block truncate text-sm font-semibold">
                  {profile.githubLabel}
                </span>
              </span>
            </a>

            <div className="ft-fade card-soft flex items-center gap-3 rounded-2xl px-5 py-4">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-on-accent">
                <MapPin className="h-4 w-4" strokeWidth={2.3} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.68rem] uppercase tracking-[0.12em] text-ink/45">
                  Based in
                </span>
                <span className="block truncate text-sm font-semibold">
                  {profile.location}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* giant wordmark */}
      <div className="mt-20 select-none overflow-hidden px-2 sm:mt-28">
        <div
          aria-hidden
          className="ft-mark display-tight flex items-baseline justify-center leading-[0.78] text-accent"
          style={{ fontSize: 'clamp(5.5rem, 24vw, 24rem)', fontStretch: '112%' }}
        >
          {profile.mark}
        </div>
      </div>

      {/* bottom bar */}
      <div className="shell border-t border-ink/10 py-6">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 text-[0.78rem] text-ink/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. {profile.role}.
          </p>
          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {nav.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => scrollToId(n.id)}
                className="transition-colors hover:text-ink"
              >
                {n.label}
              </button>
            ))}
          </nav>
          <p className="text-ink/35">Built with React, GSAP &amp; Lenis.</p>
        </div>
      </div>
    </footer>
  )
}
