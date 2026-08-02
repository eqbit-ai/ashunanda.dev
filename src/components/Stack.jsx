import { useRef } from 'react'
import { gsap, useGSAP, SplitText } from '../lib/gsap'
import { stackGroups, marquee } from '../content'

function Row({ items, reverse, speed }) {
  const list = [...items, ...items]
  return (
    <div className="mask-fade-r overflow-hidden py-1.5">
      <div
        className="flex w-max gap-3"
        style={{
          animation: `stackmq ${speed}s linear infinite`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {list.map((t, i) => (
          <span
            key={i}
            className="display whitespace-nowrap text-ink/22 transition-colors"
            style={{ fontSize: 'clamp(1.6rem, 3.6vw, 3.2rem)' }}
          >
            {t}
            <span className="mx-3 align-middle text-accent">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Stack() {
  const root = useRef(null)

  useGSAP(
    () => {
      const split = new SplitText('.st-head', {
        type: 'lines',
        linesClass: 'overflow-hidden pb-[0.1em] -mb-[0.1em]',
      })
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '.st-head', start: 'top 86%' },
      })

      gsap.from('.st-group', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.st-groups', start: 'top 85%' },
      })

      gsap.utils.toArray('.st-tag').forEach((tag) => {
        tag.addEventListener('pointerenter', () =>
          gsap.to(tag, { y: -3, duration: 0.4, ease: 'power3.out' }),
        )
        tag.addEventListener('pointerleave', () =>
          gsap.to(tag, { y: 0, duration: 0.5, ease: 'power3.out' }),
        )
      })
    },
    { scope: root },
  )

  return (
    <section id="stack" ref={root} className="relative overflow-hidden py-24 sm:py-32">
      <div className="shell">
        <div className="mx-auto max-w-[1500px] xl:pl-[15rem]">
          <span className="pill eyebrow text-ink/55">Tooling</span>
          <h2
            className="st-head display mt-6 max-w-[14ch]"
            style={{ fontSize: 'clamp(2.4rem, 5.6vw, 4.6rem)' }}
          >
            What I Build With
          </h2>
        </div>
      </div>

      <div className="my-14 select-none">
        <Row items={marquee} speed={44} />
        <Row items={[...marquee].reverse()} reverse speed={52} />
      </div>

      <div className="shell">
        <div className="st-groups mx-auto grid max-w-[1500px] gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:pl-[15rem]">
          {stackGroups.map((g) => (
            <div key={g.title} className="st-group card-soft rounded-3xl p-6">
              <h3 className="eyebrow text-ink/45">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="st-tag cursor-default rounded-full border border-ink/12 bg-bone-2/60 px-3 py-1.5 text-[0.82rem] font-semibold text-ink/78 transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes stackmq{to{transform:translateX(-50%)}}`}</style>
    </section>
  )
}
