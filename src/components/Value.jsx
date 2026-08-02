import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../lib/gsap'
import { hoverLift } from '../lib/hoverLift'
import { valueCards } from '../content'
import { Icon } from '../lib/icons'

/* A word with its chip welded on. The nowrap wrapper is what stops a chip
   from wrapping to the start of a line, where it reads as a stray bullet. */
function Tok({ word, icon }) {
  return (
    <span className="whitespace-nowrap">
      {word}
      <Chip icon={icon} />
    </span>
  )
}

/* Inline chip that sits inside the big statement, like a token in a sentence. */
function Chip({ icon }) {
  return (
    <span className="mx-[0.18em] inline-flex translate-y-[0.08em] items-center gap-1 rounded-xl border border-ink/12 bg-bone-2/80 px-[0.42em] py-[0.16em] align-middle">
      <span className="grid place-items-center rounded-lg bg-accent p-[0.28em] text-on-accent">
        <Icon name={icon} className="h-[0.5em] w-[0.5em]" strokeWidth={2.6} />
      </span>
      <span className="text-[0.42em] font-bold text-ink/35">•</span>
    </span>
  )
}

export default function Value() {
  const root = useRef(null)

  useGSAP(
    () => {
      /* word-by-word colour wipe on the big statement */
      const split = new SplitText('.val-statement', { type: 'words' })
      gsap.set(split.words, { opacity: 0.16 })
      gsap.to(split.words, {
        opacity: 1,
        ease: 'none',
        stagger: 0.6,
        scrollTrigger: {
          trigger: '.val-statement',
          start: 'top 78%',
          end: 'bottom 58%',
          scrub: 0.5,
        },
      })

      gsap.from('.val-card', {
        y: 46,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '.val-grid', start: 'top 84%' },
      })

      return hoverLift(root.current, '.val-card', -7)
    },
    { scope: root },
  )

  return (
    <section id="value" ref={root} className="relative overflow-hidden py-24 shell sm:py-32">
      <div className="mx-auto max-w-[1500px] xl:pl-[15rem]">
        <span className="pill eyebrow text-ink/55">How I work</span>

        <p
          className="val-statement display mt-8 max-w-[19ch]"
          style={{ fontSize: 'clamp(2rem, 5.2vw, 4.4rem)' }}
        >
          I handle the whole <Tok word="build" icon="gauge" /> — turning your idea into a
          product that is <Tok word="fast," icon="boxes" /> scalable, and feels{' '}
          <Tok word="effortless" icon="sparkles" /> to use.
        </p>

        <div className="val-grid mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2 xl:grid-cols-4">
          {valueCards.map((c) => (
            <article
              key={c.title}
              className="val-card card-soft group rounded-3xl p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent text-on-accent transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-6">
                <Icon name={c.icon} className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-ink/62">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
