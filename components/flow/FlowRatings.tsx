'use client'
import { FLOW, FLOW_DATA } from '@/config/constants'
import { useTween } from './useStage'

export function FlowRatings({ on }: { on: boolean }) {
    const start = FLOW.stageMs
    const n = Math.round(useTween(on, FLOW_DATA.usRatings, FLOW_DATA.worldRatings, FLOW.countMs, start))
    return (
        <div className="fstage" style={{ ['--d' as string]: `${start}ms` }}>
            <span className="fnum">2</span>
            <p className="ftitle">Every country</p>
            <p className="fcount num">{n} <span>ratings</span></p>
            <div className="fchips">
                {FLOW_DATA.countries.map((c, i) => (
                    <span key={c.code} className="chip fin" style={{ ['--d' as string]: `${start + 200 + i * FLOW.staggerMs}ms` }}>{c.code}{c.code.startsWith('+') ? '' : ` ${c.count}`}</span>
                ))}
            </div>
        </div>
    )
}
