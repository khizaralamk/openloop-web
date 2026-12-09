import { FLOW_DATA } from '@/config/constants'
import { itemProgress } from '@/lib/flow-timeline'
import { formatCompact } from '@/lib/format'
import { itemStyle, stageStyle, type P } from './stage'

export function FlowRivals({ p, seg }: { p: P; seg: number }) {
    const rows = p('rows')
    return (
        <div className="fstage" style={stageStyle(p('stage3'), seg)}>
            <span className="fnum">3</span>
            <p className="ftitle">Competitors</p>
            <ul className="frows">
                {FLOW_DATA.rivals.map((r, i) => (
                    <li key={r.name} className="fin fslide" style={itemStyle(itemProgress(rows, i, FLOW_DATA.rivals.length))}>
                        <span>{r.name}</span><span className="num">{r.rating.toFixed(1)} · {formatCompact(r.ratings)}</span>
                    </li>
                ))}
            </ul>
            <span className="chip fin fpop" style={itemStyle(p('complaint'))}>{FLOW_DATA.complaint}</span>
        </div>
    )
}
