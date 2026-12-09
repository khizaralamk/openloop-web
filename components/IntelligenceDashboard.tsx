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
    const [tookMs, setTookMs] = useState<number | null>(null)
    const abort = useRef<AbortController | null>(null)

    const run = useCallback(async (q: string) => {
        abort.current?.abort()
        const ctrl = (abort.current = new AbortController())
        setSteps({}); setReport(null); setError(null); setBusy(true); setLabel('Starting…'); setTookMs(null)
        const t0 = performance.now()
        const handle = (e: ProgressEvent) => {
            if (e.type === 'step') setSteps((s) => ({ ...s, [e.step]: e.status }))
            else if (e.type === 'progress') setLabel(e.label)
            else if (e.type === 'result') { setReport(e.report); setLabel('Done'); setTookMs(performance.now() - t0) }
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

    const summary = report && tookMs !== null ? `Done · ${report.world.countriesChecked}/155 countries · ${Math.round(tookMs / 1000)} s` : null

    return (
        <>
            <div className="phead">
                <div>
                    <h1 className="ptitle">Check any app.</h1>
                    <p className="psub">Worldwide ratings, competitors and what their users complain about. Dragonfly is loaded first.</p>
                </div>
                <SearchBox initial={DEFAULT_APP_ID} busy={busy} onSearch={run} />
            </div>
            <ProgressSteps steps={steps} label={label} error={error} summary={summary} />
            {report ? (
                <>
                    <div className="grid2 rsec">
                        <RatingCard app={report.app} world={report.world} noRatingsMessage={report.noRatingsMessage} />
                        <CountryBars countries={report.world.byCountry} />
                    </div>
                    <div className="rsec">
                        <div className="rhead"><h2>{report.competitors.length} competitors, rated in 30 big markets</h2><span>click a column to sort</span></div>
                        <CompetitorTable competitors={report.competitors} />
                        {report.partial ? <p className="psub small">Some storefronts did not answer (Apple rate limit), so counts are a lower bound.</p> : null}
                    </div>
                    <div className="rsec"><div className="rhead"><h2>What their users dislike</h2></div><ComplaintList items={report.complaints} /></div>
                    <div className="rsec"><div className="rhead"><h2>Your opening</h2></div><OpeningList items={report.openings} /></div>
                </>
            ) : null}
        </>
    )
}
