'use client'
import { useEffect, useRef, useState } from 'react'
import { FlowOpening } from './FlowOpening'
import { FlowRatings } from './FlowRatings'
import { FlowRivals } from './FlowRivals'
import { FlowSearch } from './FlowSearch'
import { useFlowTimeline } from './useFlowTimeline'

/**
 * A strict sequence driven by one timeline: the search types "Dragonfly", Enter, then each
 * connector draws and the next stage plays. Only opacity and transform change, so nothing shifts.
 */
export function Flow() {
    const ref = useRef<HTMLDivElement>(null)
    const { p, done, start } = useFlowTimeline()
    const [started, setStarted] = useState(false)
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStarted(true); start(); io.disconnect() } }, { threshold: 0.35 })
        io.observe(ref.current!)
        return () => io.disconnect()
    }, [start])
    return (
        <>
            <div ref={ref} className="flow">
                <FlowSearch p={p} seg={p('seg1')} />
                <FlowRatings p={p} seg={p('seg2')} />
                <FlowRivals p={p} seg={p('seg3')} />
                <FlowOpening p={p} />
            </div>
            <button type="button" className="replay" onClick={start} disabled={!started || !done}>Replay</button>
        </>
    )
}
