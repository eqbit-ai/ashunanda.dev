import { gsap } from './gsap'

/**
 * GSAP-driven hover lift.
 *
 * Why not just `transition-transform hover:-translate-y-1` in CSS?
 * Because these cards are ALSO revealed by a GSAP tween. A CSS transition on
 * transform smooths every frame GSAP writes, so the reveal lags by the
 * transition duration — and any sibling without the transition class snaps
 * ahead of it. The cards then visibly settle at different times and look
 * misaligned. Keep transform under GSAP's sole control.
 *
 * @param {HTMLElement} root   scope to query within
 * @param {string} selector    cards to attach to
 * @param {number} distance    px to lift on hover (negative = up)
 * @returns {() => void}       cleanup, safe to return from a gsap.context
 */
export function hoverLift(root, selector, distance = -6) {
  if (!root) return () => {}

  const cleanups = []

  root.querySelectorAll(selector).forEach((el) => {
    const to = (y) => () =>
      gsap.to(el, { y, duration: y ? 0.45 : 0.55, ease: 'power3.out', overwrite: 'auto' })

    const enter = to(distance)
    const leave = to(0)

    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    cleanups.push(() => {
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
    })
  })

  return () => cleanups.forEach((fn) => fn())
}
