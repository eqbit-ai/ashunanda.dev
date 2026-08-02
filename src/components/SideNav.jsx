import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { nav, profile, stats, marquee } from '../content'
import { ArrowUpRight, Copy, Check, Github, MessageCircle } from '../lib/icons'
import { scrollToId } from '../lib/useLenis'

function useActiveSection() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const triggers = nav
      .map((n) => {
        const el = document.getElementById(n.id)
        if (!el) return null
        return ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => self.isActive && setActive(n.id),
        })
      })
      .filter(Boolean)
    return () => triggers.forEach((t) => t.kill())
  }, [])

  return active
}

function CopyEmail() {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email)
        } catch {
          /* clipboard blocked — fall through, link still works */
        }
        setDone(true)
        setTimeout(() => setDone(false), 1800)
      }}
      className="group flex w-full items-center justify-between gap-2 rounded-xl border border-ink/12 bg-ink/[0.045] px-3 py-2.5 text-left transition-colors hover:bg-ink/[0.08]"
      title="Copy email address"
    >
      <span className="truncate text-[0.78rem] font-medium text-ink/75">
        {profile.email}
      </span>
      {done ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-ink" strokeWidth={2.6} />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 text-ink/45 transition-colors group-hover:text-ink" />
      )}
    </button>
  )
}

/* A numbered index with a sliding rule, rather than a stack of filled pills. */
function NavList({ active, onPick }) {
  return (
    <ul className="space-y-px">
      {nav.map((item, i) => {
        const on = active === item.id
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onPick(item.id)}
              aria-current={on ? 'true' : undefined}
              className="group relative flex w-full items-center gap-2.5 py-[0.4rem] pl-3 pr-2 text-left"
            >
              {/* active rule */}
              <span
                aria-hidden
                className={[
                  'absolute left-0 top-1/2 h-[1.05rem] w-[2px] -translate-y-1/2 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  on ? 'scale-y-100' : 'scale-y-0',
                ].join(' ')}
              />
              <span
                className={[
                  'font-display text-[0.6rem] tabular-nums transition-colors duration-400',
                  on ? 'text-accent' : 'text-ink/30 group-hover:text-ink/55',
                ].join(' ')}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={[
                  'text-[0.74rem] font-bold uppercase tracking-[0.08em] transition-all duration-400',
                  on ? 'translate-x-0.5 text-ink' : 'text-ink/55 group-hover:text-ink/85',
                ].join(' ')}
              >
                {item.label}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default function SideNav() {
  const root = useRef(null)
  const active = useActiveSection()
  const [open, setOpen] = useState(false)

  useGSAP(
    () => {
      const el = root.current
      const home = document.getElementById('home')
      if (!el || !home) return
      gsap.set(el, { xPercent: -108, opacity: 0 })

      let shown = false
      const show = (next) => {
        if (next === shown) return
        shown = next
        gsap.to(el, {
          xPercent: next ? 0 : -108,
          opacity: next ? 1 : 0,
          duration: next ? 1.1 : 0.7,
          ease: next ? 'expo.out' : 'power3.in',
        })
      }

      /* Toggle-driven, plus an explicit sync after layout settles so a
         reload part-way down the page still shows the rail. Deliberately
         NOT onRefresh — that fires mid-measurement, when the reported
         state is stale, and would hide the rail at random. */
      const st = ScrollTrigger.create({
        trigger: home,
        start: 'bottom 82%',
        end: 'max',
        onToggle: (self) => show(self.isActive),
      })

      const sync = () => show(st.scroll() >= st.start)
      requestAnimationFrame(sync)
      const t = setTimeout(sync, 1400)

      return () => clearTimeout(t)
    },
    { scope: root },
  )

  const pick = (id) => {
    setOpen(false)
    scrollToId(id)
  }

  return (
    <>
      {/* ---------------- desktop rail ---------------- */}
      <aside
        ref={root}
        aria-label="Section navigation"
        className="fixed left-3 top-1/2 z-50 hidden w-[13.5rem] -translate-y-1/2 flex-col gap-2.5 xl:flex"
      >
        {/* brand */}
        <div className="card-soft rounded-2xl p-3.5">
          <div className="flex items-start justify-between">
            <button
              type="button"
              onClick={() => pick('home')}
              className="display-tight rounded-md bg-accent px-2 py-0.5 text-[1.05rem] text-on-accent"
            >
              {profile.mark}
            </button>
            <div className="flex gap-1">
              <a
                href={profile.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-6 w-6 place-items-center rounded-md bg-ink text-bone transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-3 w-3" />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid h-6 w-6 place-items-center rounded-md bg-ink text-bone transition-transform hover:-translate-y-0.5"
              >
                <Github className="h-3 w-3" />
              </a>
            </div>
          </div>
          <p className="mt-2.5 text-[0.68rem] leading-[1.45] text-ink/60">
            {profile.blurb}
          </p>
        </div>

        {/* stats */}
        <div className="card-soft grid grid-cols-2 gap-1 rounded-2xl p-2.5">
          {stats.map((s) => (
            <div key={s.label} className="px-1 text-center">
              <div className="display text-[1.5rem] leading-none text-accent drop-shadow-[0_1px_0_rgba(0,0,0,0.18)]">
                {s.value}
              </div>
              <div className="mt-1 whitespace-pre-line text-[0.6rem] font-bold leading-tight text-ink/60">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* nav */}
        <div className="card-soft rounded-2xl p-2.5">
          <NavList active={active} onPick={pick} />
        </div>

        {/* tech marquee */}
        <div className="mask-fade-r overflow-hidden">
          <div className="flex w-max animate-[railmq_26s_linear_infinite] gap-4">
            {[...marquee, ...marquee].map((t, i) => (
              <span
                key={i}
                className="whitespace-nowrap text-[0.68rem] font-bold uppercase tracking-wide text-ink/35"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <CopyEmail />

        <a href={profile.callHref} className="btn btn-accent w-full !py-3 text-[0.9rem]">
          Book a Call
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
        </a>

        <style>{`@keyframes railmq{to{transform:translateX(-50%)}}`}</style>
      </aside>

      {/* ---------------- mobile trigger ---------------- */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="fixed bottom-4 right-4 z-[60] grid h-13 w-13 place-items-center rounded-full bg-ink text-bone shadow-[0_14px_34px_-12px_rgba(0,0,0,0.7)] xl:hidden"
        style={{ width: '3.25rem', height: '3.25rem' }}
      >
        <span className="relative block h-3.5 w-4.5" style={{ width: '1.1rem' }}>
          <span
            className="absolute left-0 h-[2px] w-full rounded bg-accent transition-all duration-400"
            style={{ top: open ? '50%' : '2px', transform: open ? 'rotate(45deg)' : 'none' }}
          />
          <span
            className="absolute left-0 h-[2px] w-full rounded bg-accent transition-all duration-400"
            style={{
              bottom: open ? '50%' : '2px',
              transform: open ? 'rotate(-45deg) translateY(-1px)' : 'none',
            }}
          />
        </span>
      </button>

      {/* ---------------- mobile sheet ---------------- */}
      <div
        className="fixed inset-0 z-[55] xl:hidden"
        style={{ pointerEvents: open ? 'auto' : 'none' }}
      >
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-ink/35 backdrop-blur-[3px] transition-opacity duration-500"
          style={{ opacity: open ? 1 : 0 }}
        />
        <div
          className="absolute inset-x-3 bottom-3 rounded-3xl bg-bone-2 p-4 shadow-[0_-10px_60px_-20px_rgba(0,0,0,0.5)] transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: open ? 'translateY(0)' : 'translateY(112%)',
            opacity: open ? 1 : 0,
            paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))',
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="display-tight rounded-md bg-accent px-2 py-0.5 text-[1.1rem] text-on-accent">
              {profile.mark}
            </span>
            <div className="flex gap-2 text-[0.7rem] font-bold uppercase tracking-wider text-ink/50">
              {stats.map((s) => (
                <span key={s.label} className="rounded-full border border-ink/15 px-2 py-1">
                  {s.value} {s.label.split('\n')[0]}
                </span>
              ))}
            </div>
          </div>
          <NavList active={active} onPick={pick} />
          <div className="mt-3 grid grid-cols-1 gap-2">
            <CopyEmail />
            <a href={profile.callHref} className="btn btn-accent w-full">
              Book a Call
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
