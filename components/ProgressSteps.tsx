import { STEPS } from '@/config/constants'
import type { StepId } from '@/types/intelligence'

export type StepState = Partial<Record<StepId, 'run' | 'done'>>

/** A thin gradient line and a compact step list; one summary line once it is done. */
export function ProgressSteps({ steps, label, error, summary }: { steps: StepState; label: string; error?: string | null; summary?: string | null }) {
    const done = STEPS.filter((s) => steps[s.id] === 'done').length
    return (
        <div className="prog">
            <div className="pline"><i style={{ transform: `scaleX(${done / STEPS.length})` }} /></div>
            {summary ? (
                <p className="psum num">{summary}</p>
            ) : (
                <>
                    <ul className="steps">
                        {STEPS.map((s) => <li key={s.id} className={steps[s.id] ?? ''}><span className="si" />{s.label}</li>)}
                    </ul>
                    <p className="plabel num">{label}</p>
                </>
            )}
            {error ? <p className="notice err">{error}</p> : null}
        </div>
    )
}
