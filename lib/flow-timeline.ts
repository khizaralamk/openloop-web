/** The "how it works" flow as one ordered timeline. Pure, so it is easy to test. */
export interface FlowTimings {
    typeMsPerChar: number
    enterMs: number
    segmentMs: number
    fadeMs: number
    countMs: number
    chipMs: number
    rowMs: number
    complaintMs: number
    openingMs: number
}

export type Phase = 'type' | 'enter' | 'seg1' | 'stage2' | 'count' | 'chips' | 'seg2' | 'stage3' | 'rows' | 'complaint' | 'seg3' | 'stage4' | 'opening'

export interface Timeline {
    phases: Record<Phase, { start: number; end: number }>
    total: number
}

export function buildTimeline(t: FlowTimings, counts: { chars: number; chips: number; rows: number }): Timeline {
    const order: Array<[Phase, number]> = [
        ['type', counts.chars * t.typeMsPerChar],
        ['enter', t.enterMs],
        ['seg1', t.segmentMs],
        ['stage2', t.fadeMs],
        ['count', t.countMs],
        ['chips', counts.chips * t.chipMs],
        ['seg2', t.segmentMs],
        ['stage3', t.fadeMs],
        ['rows', counts.rows * t.rowMs],
        ['complaint', t.complaintMs],
        ['seg3', t.segmentMs],
        ['stage4', t.fadeMs],
        ['opening', t.openingMs],
    ]
    const phases = {} as Timeline['phases']
    let at = 0
    for (const [name, ms] of order) {
        phases[name] = { start: at, end: at + ms }
        at += ms
    }
    return { phases, total: at }
}

/** 0 before the phase, 1 after it, linear in between. */
export function phaseProgress(timeline: Timeline, phase: Phase, elapsed: number): number {
    const { start, end } = timeline.phases[phase]
    if (end <= start) return elapsed >= start ? 1 : 0
    return Math.min(1, Math.max(0, (elapsed - start) / (end - start)))
}

/** Progress of item i of n inside a phase (each item gets an equal slice). */
export function itemProgress(phaseP: number, i: number, n: number): number {
    return Math.min(1, Math.max(0, phaseP * n - i))
}

export const easeOut = (p: number) => 1 - Math.pow(1 - p, 3)

/** Ticks `onTick(elapsed)` until `total`, with injectable timers. Returns a stop function. */
export function runTimeline(
    total: number,
    onTick: (elapsed: number) => void,
    { tickMs = 16, now = () => Date.now(), setTimer = setTimeout, clearTimer = clearTimeout }: { tickMs?: number; now?: () => number; setTimer?: typeof setTimeout; clearTimer?: typeof clearTimeout } = {},
): () => void {
    const t0 = now()
    let timer: ReturnType<typeof setTimeout> | undefined
    const step = () => {
        const elapsed = Math.min(total, now() - t0)
        onTick(elapsed)
        if (elapsed < total) timer = setTimer(step, tickMs)
    }
    step()
    return () => { if (timer !== undefined) clearTimer(timer) }
}
