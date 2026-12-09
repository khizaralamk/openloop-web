import { afterEach, describe, expect, it, vi } from 'vitest'
import { FLOW } from '@/config/constants'
import { buildTimeline, itemProgress, phaseProgress, runTimeline } from '@/lib/flow-timeline'

const tl = buildTimeline(FLOW, { chars: 9, chips: 5, rows: 3 })

describe('flow timeline', () => {
    it('runs the phases in strict order, typing first', () => {
        expect(tl.phases.type).toEqual({ start: 0, end: 9 * FLOW.typeMsPerChar })
        expect(tl.phases.enter.start).toBe(tl.phases.type.end)
        expect(tl.phases.seg1.start).toBe(tl.phases.enter.end)
        expect(tl.phases.stage2.start).toBe(tl.phases.seg1.end)
        expect(tl.phases.opening.end).toBe(tl.total)
    })

    it('keeps later stages hidden until their turn', () => {
        const midTyping = tl.phases.type.end / 2
        expect(phaseProgress(tl, 'type', midTyping)).toBeCloseTo(0.5)
        for (const ph of ['seg1', 'stage2', 'stage3', 'stage4'] as const) expect(phaseProgress(tl, ph, midTyping)).toBe(0)
        expect(phaseProgress(tl, 'stage4', tl.total)).toBe(1)
    })

    it('splits a phase between items', () => {
        expect(itemProgress(0.5, 0, 4)).toBe(1)
        expect(itemProgress(0.5, 1, 4)).toBe(1)
        expect(itemProgress(0.5, 2, 4)).toBe(0)
    })
})

describe('runTimeline (fake timers)', () => {
    afterEach(() => vi.useRealTimers())

    it('ticks until the total, then stops', () => {
        vi.useFakeTimers()
        const ticks: number[] = []
        runTimeline(100, (e) => ticks.push(e), { tickMs: 16, now: () => Date.now() })
        vi.advanceTimersByTime(500)
        expect(ticks[0]).toBe(0)
        expect(ticks.at(-1)).toBe(100)
        const n = ticks.length
        vi.advanceTimersByTime(500)
        expect(ticks.length).toBe(n)
    })

    it('can be stopped early (replay restarts cleanly)', () => {
        vi.useFakeTimers()
        const ticks: number[] = []
        const stop = runTimeline(1000, (e) => ticks.push(e), { tickMs: 16, now: () => Date.now() })
        vi.advanceTimersByTime(48)
        stop()
        const n = ticks.length
        vi.advanceTimersByTime(1000)
        expect(ticks.length).toBe(n)
    })
})
