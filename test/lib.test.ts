import { describe, expect, it } from 'vitest'
import { COMPLAINT_RULES } from '@/config/constants'
import { complaintThemes, quote } from '@/lib/complaints'
import { mapLimit, TtlCache } from '@/lib/concurrency'
import { buildOpenings } from '@/lib/openings'

describe('complaintThemes', () => {
    it('groups low-star reviews by keyword and ignores happy ones', () => {
        const themes = complaintThemes(
            [
                { title: 'Bad', text: 'Keeps disconnecting from wifi', rating: 1 },
                { title: 'Meh', text: 'Connection lag and it crashes', rating: 2 },
                { title: 'Love it', text: 'connection is perfect', rating: 5 },
            ],
            COMPLAINT_RULES,
        )
        expect(themes[0]).toMatchObject({ theme: 'Connection drops', count: 2 })
        expect(themes.map((t) => t.theme)).toContain('Crashes and bugs')
    })
    it('shortens long quotes', () => {
        expect(quote('a '.repeat(200)).length).toBeLessThanOrEqual(140)
    })
})

describe('mapLimit', () => {
    it('keeps order and never runs more than the limit', async () => {
        let running = 0, peak = 0
        const out = await mapLimit([1, 2, 3, 4, 5], 2, async (n) => {
            running++; peak = Math.max(peak, running)
            await new Promise((r) => setTimeout(r, 5))
            running--
            return n * 2
        })
        expect(out).toEqual([2, 4, 6, 8, 10])
        expect(peak).toBe(2)
    })
})

describe('TtlCache', () => {
    it('expires entries', () => {
        let t = 0
        const c = new TtlCache<number>(100, () => t)
        c.set('a', 1)
        expect(c.get('a')).toBe(1)
        t = 101
        expect(c.get('a')).toBeUndefined()
    })
})

describe('buildOpenings', () => {
    it('mentions abandoned rivals, top complaint and the first ratings', () => {
        const ops = buildOpenings(
            'Dragonfly',
            { average: null, total: 0, countriesChecked: 155, byCountry: [] },
            [{ id: 1, name: 'Old Remote', developer: '', icon: null, price: 'Free', rating: 3, ratingCount: 900, lastUpdated: '2019-01-01', abandoned: true }],
            [{ appId: 1, appName: 'Old Remote', reviewsRead: 3, themes: [{ theme: 'Ads', count: 2, quote: 'ads' }] }],
            new Date('2026-12-09'),
        )
        expect(ops.map((o) => o.title)).toEqual(['Old Remote looks abandoned', 'Win on "ads"', 'Old Remote has unhappy users', 'Get the first ratings'])
    })
})

describe('complaintThemes quotes', () => {
    it('never quotes the same review under two themes of one app', () => {
        const themes = complaintThemes(
            [
                { title: '', text: 'Disconnects all the time and the subscription is too expensive', rating: 1 },
                { title: '', text: 'Keeps losing connection', rating: 2 },
            ],
            COMPLAINT_RULES,
        )
        const conn = themes.find((t) => t.theme === 'Connection drops')!
        const pay = themes.find((t) => t.theme === 'Paywall and price')!
        expect(conn.count).toBe(2)
        expect(conn.quote).toContain('Disconnects')
        expect(pay.quote).toBeNull() // its only review is already quoted above
        const quotes = themes.map((t) => t.quote).filter(Boolean)
        expect(new Set(quotes).size).toBe(quotes.length)
    })
})
