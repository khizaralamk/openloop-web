import { describe, expect, it } from 'vitest'
import { createIntelligenceHandler } from '@/services/stream'
import type { IntelligenceReport, ProgressEvent } from '@/types/intelligence'

async function readLines(res: Response): Promise<ProgressEvent[]> {
    const text = await res.text()
    return text.trim().split('\n').map((l) => JSON.parse(l) as ProgressEvent)
}

describe('GET /api/intelligence', () => {
    it('streams progress events as NDJSON, then the result', async () => {
        const report = { app: { name: 'Fake' } } as IntelligenceReport
        let asked = ''
        const GET = createIntelligenceHandler({
            run: async (q, emit) => {
                asked = q
                emit({ type: 'step', step: 'find', status: 'run' })
                emit({ type: 'step', step: 'find', status: 'done' })
                return report
            },
        })
        const res = await GET(new Request('http://x/api/intelligence?q=duolingo'))
        expect(res.headers.get('content-type')).toContain('application/x-ndjson')
        const lines = await readLines(res)
        expect(asked).toBe('duolingo')
        expect(lines.map((l) => l.type)).toEqual(['step', 'step', 'result'])
        expect(lines[2]).toEqual({ type: 'result', report })
    })

    it('defaults to Dragonfly and streams errors as an event', async () => {
        let asked = ''
        const GET = createIntelligenceHandler({ run: async (q) => { asked = q; throw new Error('Apple is down') } })
        const lines = await readLines(await GET(new Request('http://x/api/intelligence')))
        expect(asked).toBe('6810873298')
        expect(lines).toEqual([{ type: 'error', message: 'Apple is down' }])
    })
})
