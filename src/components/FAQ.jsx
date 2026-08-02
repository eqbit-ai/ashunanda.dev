import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, SplitText } from '../lib/gsap'
import { faqs } from '../content'
import { Plus } from '../lib/icons'

function Item({ item, open, onToggle }) {
  const body = useRef(null)

  useGSAP(
    () => {
      const el = body.current
      if (!el) return
      gsap.to(el, {
        height: open ? 'auto' : 0,
        opacity: open ? 1 : 0,
        duration: 0.62,
        ease: open ? 'expo.out' : 'power3.inOut',
        onComplete: () => ScrollTrigger.refresh(),
      })
    },
    { dependencies: [open] },
  )

  return (
    <div className="faq-item card-soft overflow-hidden rounded-2xl">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
      >
        <span className="text-[1rem] font-bold leading-snug tracking-tight sm:text-[1.05rem]">
          {item.q}
        </span>
        <span
          className={[
            'grid h-7 w-7 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
            open ? 'rotate-[135deg] bg-accent text-on-accent' : 'rotate-0 bg-ink/8',
          ].join(' ')}
        >
          <Plus className="h-4 w-4" strokeWidth={2.4} />
        </span>
      </button>
      <div ref={body} style={{ height: 0, opacity: 0 }} className="overflow-hidden">
        <p className="px-5 pb-6 pr-12 text-[0.92rem] leading-relaxed text-ink/65 sm:px-6">
          {item.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const root = useRef(null)
  const [open, setOpen] = useState(0)

  useGSAP(
    () => {
      const split = new SplitText('.faq-head', {
        type: 'lines',
        linesClass: 'overflow-hidden pb-[0.1em] -mb-[0.1em]',
      })
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '.faq-head', start: 'top 88%' },
      })
      gsap.from('.faq-item', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: '.faq-list', start: 'top 88%' },
      })
    },
    { scope: root },
  )

  const half = Math.ceil(faqs.length / 2)

  return (
    <section id="faq" ref={root} className="relative overflow-hidden py-24 shell sm:py-32">
      <div className="mx-auto max-w-[1500px] xl:pl-[15rem]">
        <span className="pill eyebrow text-ink/55">Before You Ask</span>
        <h2
          className="faq-head display mt-6 max-w-[10ch]"
          style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.6rem)' }}
        >
          Questions, Answered
        </h2>

        <div className="faq-list mt-12 grid items-start gap-3 lg:grid-cols-2">
          <div className="grid gap-3">
            {faqs.slice(0, half).map((f, i) => (
              <Item
                key={f.q}
                item={f}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
          <div className="grid gap-3">
            {faqs.slice(half).map((f, i) => {
              const idx = i + half
              return (
                <Item
                  key={f.q}
                  item={f}
                  open={open === idx}
                  onToggle={() => setOpen(open === idx ? -1 : idx)}
                />
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
