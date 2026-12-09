'use client'
import { FLOW, FLOW_DATA } from '@/config/constants'
import { Icon } from '../Icon'
import { useTween } from './useStage'

export function FlowSearch({ on }: { on: boolean }) {
    const chars = Math.round(useTween(on, 0, FLOW_DATA.query.length, FLOW_DATA.query.length * FLOW.typeMsPerChar, 0))
    return (
        <div className="fstage" style={{ ['--d' as string]: '0ms' }}>
            <span className="fnum">1</span>
            <p className="ftitle">Search an app</p>
            <div className="fpill"><Icon name="search" size={14} /><span>{FLOW_DATA.query.slice(0, chars)}</span><i className="caret" /></div>
        </div>
    )
}
