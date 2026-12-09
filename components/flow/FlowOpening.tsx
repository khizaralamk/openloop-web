import { FLOW, FLOW_DATA } from '@/config/constants'

export function FlowOpening() {
    const start = FLOW.stageMs * 3
    return (
        <div className="fstage" style={{ ['--d' as string]: `${start}ms` }}>
            <span className="fnum">4</span>
            <p className="ftitle">Your opening</p>
            <p className="fopen fin" style={{ ['--d' as string]: `${start + 150}ms` }}>{FLOW_DATA.opening}</p>
        </div>
    )
}
