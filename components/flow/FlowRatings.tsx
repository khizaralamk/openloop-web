import { FLOW_DATA } from '@/config/constants'
import { easeOut, itemProgress } from '@/lib/flow-timeline'
import { itemStyle, stageStyle, type P } from './stage'

export function FlowRatings({ p, seg }: { p: P; seg: number }) {
    const n = Math.round(FLOW_DATA.usRatings + (FLOW_DATA.worldRatings - FLOW_DATA.usRatings) * easeOut(p('count')))
    const chips = p('chips')
    return (
        <div className="fstage" style={stageStyle(p('stage2'), seg)}>
            <span className="fnum">2</span>
            <p className="ftitle">Every country</p>
            <p className="fcount num">{n} <span>ratings</span></p>
            <div className="fchips">
                {FLOW_DATA.countries.map((c, i) => (
                    <span key={c.code} className="chip fin fpop" style={itemStyle(itemProgress(chips, i, FLOW_DATA.countries.length))}>{c.code}{c.code.startsWith('+') ? '' : ` ${c.count}`}</span>
                ))}
            </div>
        </div>
    )
}
