import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Minimal stand-in for @gsap/react's useGSAP.
 * Runs `fn(context)` inside a gsap.context scoped to `scope`, and reverts
 * every tween / ScrollTrigger it created on unmount.
 */
export function useGSAP(fn, { scope, dependencies = [] } = {}) {
  const ctxRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(fn, scope?.current ?? scope ?? undefined)
    ctxRef.current = ctx
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return ctxRef
}
