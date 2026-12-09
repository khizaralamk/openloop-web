import type { AppDetails, AppSummary, WorldRatings } from 'openloops-appstore'
import type { AppStoreClient } from '@/services/intelligence'

export function summary(id: number, name: string, ratingCount = 100, rating: number | null = 4): AppSummary {
    return { id, name, developer: `${name} Inc`, price: 'Free', rating, ratingCount, genre: 'Utilities', url: `https://apps.apple.com/us/app/id${id}` }
}

export function details(s: AppSummary, lastUpdated = '2026-11-01T00:00:00Z'): AppDetails {
    return { ...s, bundleId: 'x', version: '1.0', lastUpdated, releaseNotes: '', releasedAt: '', minimumOsVersion: '17', sizeMb: 1, contentRating: '4+', sellerUrl: null, description: '' }
}

export const MAIN = summary(6810873298, 'Dragonfly: Remote Mac Companion', 16, 5)
export const RIVALS = [summary(1, 'Remote Mouse', 5000, 3.2), summary(2, 'iTunes Remote', 900, 3.9), summary(3, 'Mac Control', 50, 4.5)]
const UPDATED: Record<number, string> = { 1: '2026-10-01T00:00:00Z', 2: '2019-01-01T00:00:00Z', 3: '2026-11-20T00:00:00Z' }

export function fakeClient(overrides: Partial<AppStoreClient> = {}): AppStoreClient & { calls: string[] } {
    const calls: string[] = []
    const all = [MAIN, ...RIVALS]
    return {
        calls,
        searchApps: async (term) => { calls.push(`search:${term}`); return term.toLowerCase().includes('dragonfly') ? [MAIN, RIVALS[0]] : [...RIVALS, MAIN] },
        getAppDetails: async (id) => { calls.push(`details:${id}`); const s = all.find((a) => String(a.id) === String(id)); if (!s) throw new Error('none'); return details(s, UPDATED[s.id]) },
        getPageData: async (id) => {
            calls.push(`page:${id}`)
            return { ratings: null, reviews: [{ id: 'r', title: 'Keeps dropping', text: 'It disconnects every minute and the subscription is too expensive', rating: 1, author: 'a', date: '' }] }
        },
        getWorldRatings: async (id, opts): Promise<WorldRatings> => {
            calls.push(`world:${id}:${opts?.countries?.length ?? 'all'}`)
            if (String(id) === String(MAIN.id)) return { average: 5, total: 16, countriesChecked: 155, countriesFailed: [], byCountry: [{ country: 'us', rating: 5, count: 10 }, { country: 'gb', rating: 5, count: 6 }] }
            const s = RIVALS.find((r) => String(r.id) === String(id))!
            return { average: s.rating, total: s.ratingCount * 3, countriesChecked: opts?.countries?.length ?? 155, countriesFailed: [], byCountry: [] }
        },
        noRatingsMessage: (n, c) => `No one has rated ${n} in ${c}`,
        getIcons: async (ids) => Object.fromEntries(ids.map((i) => [i, `https://icons/${i}.jpg`])),
        ...overrides,
    }
}
