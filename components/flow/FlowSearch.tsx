import { FLOW_DATA } from '@/config/constants'
import { Icon } from '../Icon'
import { stageStyle, type P } from './stage'

export function FlowSearch({ p, seg }: { p: P; seg: number }) {
    const chars = Math.round(p('type') * FLOW_DATA.query.length)
    const enter = p('enter')
    const pressing = enter > 0 && enter < 1
    return (
        <div className="fstage" style={stageStyle(1, seg)}>
            <span className="fnum">1</span>
            <p className="ftitle">Search an app</p>
            <div className={`fpill${pressing ? ' enter' : ''}`}>
                <Icon name="search" size={14} />
                <span>{FLOW_DATA.query.slice(0, chars)}</span>
                {pressing ? <i className="spin" /> : enter < 1 ? <i className="caret" /> : null}
            </div>
        </div>
    )
}
