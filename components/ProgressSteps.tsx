import { STEPS } from '@/config/constants'
import type { StepId } from '@/types/intelligence'

export type StepState = Partial<Record<StepId, 'run' | 'done'>>

export function ProgressSteps({ steps, label, error }: { steps: StepState; label: string; error?: string | null }) {
    const done = STEPS.filter((s) => steps[s.id] === 'done').length
    return (
        <div className="card">
            <div className="row"><h2>Progress</h2><span className="sub num" style={{ margin: '0 0 0 auto', fontSize: 13 }}>{label}</span></div>
            <div className="bar a" style={{ marginTop: 12 }}><i style={{ width: `${(done / STEPS.length) * 100}%` }} /></div>
            <ul className="steps">
                {STEPS.map((s) => (
                    <li key={s.id} className={steps[s.id] ?? ''}><span className="si" />{s.label}</li>
                ))}
            </ul>
            {error ? <p className="notice err" style={{ marginTop: 14 }}>{error}</p> : null}
        </div>
    )
}
