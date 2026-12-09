'use client'
import { useEffect, useRef } from 'react'
import { LANDING } from '@/config/constants'
import { ease, growProgress } from '@/lib/grow'

/**
 * Starts at 75% of the page width with rounded corners and grows to full width (radius 0) as it
 * scrolls into view. One rAF per scroll frame; reduced motion shows it full width.
 */
export function GrowOnScroll({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null)
    useEffect(() => {
        const el = ref.current!
        const apply = (p: number) => {
            const e = ease(p)
            el.style.width = `${(LANDING.growStartWidth + (1 - LANDING.growStartWidth) * e) * 100}%`
            el.style.borderRadius = `${LANDING.growStartRadiusPx * (1 - e)}px`
        }
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(1); return }
        let raf = 0
        const update = () => { raf = 0; apply(growProgress(el.getBoundingClientRect().top, innerHeight, LANDING.growScrollSpan)) }
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
        update()
        addEventListener('scroll', onScroll, { passive: true })
        addEventListener('resize', onScroll)
        return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) }
    }, [])
    return <div ref={ref} className="grow" style={{ width: `${LANDING.growStartWidth * 100}%`, borderRadius: LANDING.growStartRadiusPx }}>{children}</div>
}
