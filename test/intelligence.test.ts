import { describe, expect, it } from 'vitest'
import { competitorQueries, createIntelligenceService } from '@/services/intelligence'
import type { ProgressEvent } from '@/types/intelligence'
import { BIG_MARKETS } from '@/config/constants'
import { fakeClient, MAIN } from './fakes'

const now = () => new Date('2026-12-09T00:00:00Z')

describe('intelligence service', () => {
    it('builds a full report from the package client', async () => {
        const client = fakeClient()
        const events: ProgressEvent[] = []
        const report = await createIntelligenceService({ client, now }).run('6810873298', (e) => events.push(e))

        expect(report.app).toMatchObject({ id: MAIN.id, icon: `https://icons/${MAIN.id}.jpg` })
        expect(report.world.total).toBe(16)
        expect(report.noRatingsMessage).toBeNull()
        expect(report.competitors.map((c) => c.id)).toEqual([1, 2, 3])
        expect(report.competitors.find((c) => c.id === 2)?.abandoned).toBe(true)
        expect(report.competitors[0].ratingCount).toBe(15000) // world total in big markets, not the US count
        expect(report.complaints[0].themes.map((t) => t.theme)).toEqual(expect.arrayContaining(['Connection drops', 'Paywall and price']))
        expect(report.openings.length).toBeGreaterThan(0)
        expect(client.calls).toContain(`world:1:${BIG_MARKETS.length}`)
        expect(client.calls).toContain(`world:${MAIN.id}:all`)
        expect(events.filter((e) => e.type === 'step' && e.status === 'done')).toHaveLength(6)
    })

    it('resolves a name with search and shows the no-ratings message', async () => {
        const client = fakeClient({ getWorldRatings: async () => ({ average: null, total: 0, countriesChecked: 155, countriesFailed: [], byCountry: [] }) })
        const report = await createIntelligenceService({ client, now }).run('dragonfly', () => {})
        expect(report.noRatingsMessage).toBe("No one has rated Dragonfly: Remote Mac Companion yet :( Why don't you become the first one?")
    })

    it('caches world ratings between runs', async () => {
        const client = fakeClient()
        const service = createIntelligenceService({ client, now })
        await service.run('6810873298', () => {})
        await service.run('6810873298', () => {})
        expect(client.calls.filter((c) => c === `world:${MAIN.id}:all`)).toHaveLength(1)
    })

    it('derives search queries from the app name', () => {
        expect(competitorQueries({ name: 'Dragonfly: Remote Mac Companion' })).toEqual(['Dragonfly: Remote Mac Companion', 'remote mac companion', 'remote mac'])
    })
})
