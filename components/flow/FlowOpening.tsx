import { FLOW_DATA } from '@/config/constants'
import { itemStyle, stageStyle, type P } from './stage'

export function FlowOpening({ p }: { p: P }) {
    return (
        <div className="fstage" style={stageStyle(p('stage4'))}>
            <span className="fnum">4</span>
            <p className="ftitle">Your opening</p>
            <p className="fopen fin" style={itemStyle(p('opening'))}>{FLOW_DATA.opening}</p>
        </div>
    )
}
