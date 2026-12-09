import type { CSSProperties } from 'react'
import { easeOut, type Phase } from '@/lib/flow-timeline'

export type P = (phase: Phase) => number

/** Inline vars for a stage: its opacity and the connector after it. */
export function stageStyle(o: number, seg = 0): CSSProperties {
    return { ['--o' as string]: easeOut(o), ['--seg' as string]: seg } as CSSProperties
}

/** Inline var for a single item fading in. */
export function itemStyle(o: number): CSSProperties {
    return { ['--o' as string]: easeOut(o) } as CSSProperties
}
