'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DEFAULT_APP_ID } from '@/config/constants'
import type { IntelligenceReport, ProgressEvent } from '@/types/intelligence'
import { ComplaintList } from './ComplaintList'
import { CompetitorTable } from './CompetitorTable'
import { CountryBars } from './CountryBars'
import { OpeningList } from './OpeningList'
import { ProgressSteps, type StepState } from './ProgressSteps'
import { RatingCard } from './RatingCard'
import { SearchBox } from './SearchBox'

/** Reads the NDJSON stream from /api/intelligence and renders progress, then the report. */
export function IntelligenceDashboard() {
    const [steps, setSteps] = useState<StepState>({})
    const [label, setLabel] = useState('Starting…')
    const [report, setReport] = useState<IntelligenceReport | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [busy, setBusy] = useState(false)
    const abort = useRef<AbortController | null>(null)

    const run = useCallback(async (q: string) => {
        abort.current?.abort()
        const ctrl = (abort.current = new AbortController())
        setSteps({}); setReport(null); setError(null); setBusy(true); setLabel('Starting…')
        const handle = (e: ProgressEvent) => {
            if (e.type === 'step') setSteps((s) => ({ ...s, [e.step]: e.status }))
            else if (e.type === 'progress') setLabel(e.label)
            else if (e.type === 'result') { setReport(e.report); setLabel('Done') }
            else setError(e.message)
        }
        try {
            const res = await fetch(`/api/intelligence?q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
            const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader()
            let buf = ''
            for (;;) {
                const { value, done } = await reader.read()
                if (done) break
                buf += value
                const lines = buf.split('\n')
                buf = lines.pop() ?? ''
                for (const line of lines) if (line.trim()) handle(JSON.parse(line) as ProgressEvent)
            }
        } catch (e) {
            if (!ctrl.signal.aborted) setError(e instanceof Error ? e.message : String(e))
        } finally {
            if (abort.current === ctrl) setBusy(false)
        }
    }, [])

    useEffect(() => { void run(DEFAULT_APP_ID); return () => abort.current?.abort() }, [run])

    return (
        <>
            <div className="row" style={{ flexWrap: 'wrap', alignItems: 'flex-end' }}>
                <div>
                    <div className="eyebrow">01 · App Store intelligence</div>
                    <h1 style={{ marginTop: 8 }}>{report ? `${report.app.name.split(/[:\-–]/)[0].trim()} vs the field` : 'Your app vs the field'}</h1>
                </div>
                <SearchBox initial={DEFAULT_APP_ID} busy={busy} onSearch={run} />
            </div>
            <div style={{ marginTop: 28 }}><ProgressSteps steps={steps} label={label} error={error} /></div>
            {report ? (
                <>
                    <div className="grid2 sec">
                        <RatingCard app={report.app} world={report.world} noRatingsMessage={report.noRatingsMessage} />
                        <CountryBars countries={report.world.byCountry} />
                    </div>
                    <div className="sec">
                        <div className="row" style={{ marginBottom: 14 }}><h2>{report.competitors.length} competitors · ratings in 30 big markets</h2><span className="sub" style={{ margin: '0 0 0 auto', fontSize: 12 }}>click a column to sort</span></div>
                        <CompetitorTable competitors={report.competitors} />
                        {report.partial ? <p className="sub" style={{ fontSize: 12 }}>Some storefronts did not answer (Apple rate limit), so counts are a lower bound.</p> : null}
                    </div>
                    <div className="sec"><h2>What users dislike about competitors</h2><ComplaintList items={report.complaints} /></div>
                    <div className="sec"><h2>Your opening</h2><OpeningList items={report.openings} /></div>
                </>
            ) : null}
        </>
    )
}
