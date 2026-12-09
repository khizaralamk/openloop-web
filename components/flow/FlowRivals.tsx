import { FLOW, FLOW_DATA } from '@/config/constants'
import { formatCompact } from '@/lib/format'

export function FlowRivals() {
    const start = FLOW.stageMs * 2
    return (
        <div className="fstage" style={{ ['--d' as string]: `${start}ms` }}>
            <span className="fnum">3</span>
            <p className="ftitle">Competitors</p>
            <ul className="frows">
                {FLOW_DATA.rivals.map((r, i) => (
                    <li key={r.name} className="fin fslide" style={{ ['--d' as string]: `${start + 150 + i * FLOW.staggerMs}ms` }}>
                        <span>{r.name}</span><span className="num">{r.rating.toFixed(1)} · {formatCompact(r.ratings)}</span>
                    </li>
                ))}
            </ul>
            <span className="chip fin" style={{ ['--d' as string]: `${start + 500}ms` }}>{FLOW_DATA.complaint}</span>
        </div>
    )
}
