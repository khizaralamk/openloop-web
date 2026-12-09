'use client'
import { useEffect, useRef, useState } from 'react'
import { FLOW } from '@/config/constants'
import { FlowOpening } from './FlowOpening'
import { FlowRatings } from './FlowRatings'
import { FlowRivals } from './FlowRivals'
import { FlowSearch } from './FlowSearch'

/**
 * Plays once when it scrolls into view: a connector line draws across, and each stage fades in
 * on its own delay (transform and opacity only). Reduced motion shows the end state at once.
 */
export function Flow() {
    const ref = useRef<HTMLDivElement>(null)
    const [on, setOn] = useState(false)
    useEffect(() => {
        const el = ref.current!
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.35 })
        io.observe(el)
        return () => io.disconnect()
    }, [])
    return (
        <div ref={ref} className={`flow${on ? ' on' : ''}`} style={{ ['--fade' as string]: `${FLOW.fadeMs}ms`, ['--total' as string]: `${FLOW.stageMs * 3 + FLOW.fadeMs}ms` }}>
            <div className="fline" aria-hidden />
            <FlowSearch on={on} />
            <FlowRatings on={on} />
            <FlowRivals />
            <FlowOpening />
        </div>
    )
}
