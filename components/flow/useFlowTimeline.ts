'use client'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FLOW, FLOW_DATA } from '@/config/constants'
import { buildTimeline, phaseProgress, runTimeline, type Phase } from '@/lib/flow-timeline'

/**
 * One timeline for the whole flow. Starts when `start()` is called (the section came into view),
 * plays once, and jumps to the end with reduced motion. `p(phase)` gives that phase's progress.
 */
export function useFlowTimeline() {
    const timeline = useMemo(() => buildTimeline(FLOW, { chars: FLOW_DATA.query.length, chips: FLOW_DATA.countries.length, rows: FLOW_DATA.rivals.length }), [])
    const [elapsed, setElapsed] = useState(0)
    const stop = useRef<(() => void) | null>(null)

    const start = useCallback(() => {
        stop.current?.()
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setElapsed(timeline.total); return }
        stop.current = runTimeline(timeline.total, setElapsed, { tickMs: FLOW.tickMs, now: () => performance.now() })
    }, [timeline])

    useEffect(() => () => stop.current?.(), [])

    const p = useCallback((phase: Phase) => phaseProgress(timeline, phase, elapsed), [timeline, elapsed])
    return { p, elapsed, done: elapsed >= timeline.total, start }
}
