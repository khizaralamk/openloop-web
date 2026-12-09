'use client'
import { useEffect, useState } from 'react'

/** Returns a value that moves from `from` to `to` over `ms` once `on` is true (rAF, eased). */
export function useTween(on: boolean, from: number, to: number, ms: number, delay = 0): number {
    const [v, setV] = useState(from)
    useEffect(() => {
        if (!on) return
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
        let raf = 0
        const t0 = performance.now() + delay
        const tick = (now: number) => {
            const p = Math.min(1, Math.max(0, (now - t0) / ms))
            setV(from + (to - from) * (1 - Math.pow(1 - p, 3)))
            if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [on, from, to, ms, delay])
    return v
}
