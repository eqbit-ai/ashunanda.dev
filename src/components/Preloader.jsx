import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { profile } from '../content'

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const [count, setCount] = useState(0)

  /* count 0 → 100 */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setCount(100)
      return
    }
    const obj = { v: 0 }
    const tw = gsap.to(obj, {
      v: 100,
      duration: 1.35,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(obj.v)),
    })
    return () => tw.kill()
  }, [])

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const tl = gsap.timeline({
        delay: reduced ? 0 : 1.45,
        onComplete: () => onDone?.(),
      })
      tl.to('.pl-inner', { y: -30, opacity: 0, duration: 0.55, ease: 'power3.in' })
        .to(
          root.current,
          { yPercent: -101, duration: 1.05, ease: 'expo.inOut' },
          '-=0.2',
        )
        .set(root.current, { display: 'none' })
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-end justify-between bg-ink p-6 text-bone sm:p-10"
    >
      <div className="pl-inner flex w-full items-end justify-between">
        <div>
          <span
            className="display-tight block text-accent-soft"
            style={{ fontSize: 'clamp(3rem, 11vw, 8rem)', fontStretch: '112%' }}
          >
            {profile.mark}
          </span>
          <span className="mt-2 block text-[0.7rem] uppercase tracking-[0.22em] text-bone/45">
            {profile.role}
          </span>
        </div>
        <span
          className="display tabular-nums text-bone/80"
          style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
        >
          {count}
        </span>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
        style={{ width: `${count}%`, transition: 'width .12s linear' }}
      />
    </div>
  )
}
