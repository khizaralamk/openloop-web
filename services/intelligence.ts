import 'server-only'
import type { AppDetails, AppSummary, PageData, WorldRatings } from 'openloops-appstore'
import {
    ABANDONED_AFTER_DAYS,
    BIG_MARKETS,
    CACHE_TTL_MS,
    COMPLAINT_REVIEW_APPS,
    COMPLAINT_RULES,
    DEFAULT_COUNTRY,
    MAX_COMPETITORS,
    RIVAL_CONCURRENCY,
    SEARCH_RESULTS_PER_QUERY,
} from '@/config/constants'
import { complaintThemes } from '@/lib/complaints'
import { mapLimit, TtlCache } from '@/lib/concurrency'
import { daysSince } from '@/lib/format'
import { buildOpenings } from '@/lib/openings'
import type { Competitor, CompetitorComplaints, IntelligenceReport, ProgressEvent } from '@/types/intelligence'

/** The parts of openloops-appstore this service uses. Injected so tests can pass fakes. */
export interface AppStoreClient {
    searchApps(term: string, opts?: { country?: string; limit?: number }): Promise<AppSummary[]>
    getAppDetails(appId: string | number, opts?: { country?: string }): Promise<AppDetails>
    getPageData(appId: string | number, opts?: { country?: string }): Promise<PageData>
    getWorldRatings(appId: string | number, opts?: { countries?: string[] }): Promise<WorldRatings>
    noRatingsMessage(appName: string, country: string): string
    /** App icons by id (Apple artwork URLs). Not part of the package: a single iTunes lookup. */
    getIcons(ids: number[]): Promise<Record<number, string>>
}

export interface IntelligenceDeps {
    client: AppStoreClient
    cache?: TtlCache<WorldRatings>
    now?: () => Date
}

type Emit = (event: ProgressEvent) => void

export function createIntelligenceService({ client, cache = new TtlCache<WorldRatings>(CACHE_TTL_MS), now = () => new Date() }: IntelligenceDeps) {
    const world = async (id: string | number, countries?: string[]) => {
        const key = `${id}:${countries ? countries.join(',') : 'all'}`
        const hit = cache.get(key)
        if (hit) return hit
        const value = await client.getWorldRatings(id, countries ? { countries } : {})
        cache.set(key, value)
        return value
    }

    /** Resolves a name or an id to one app. */
    async function findApp(query: string): Promise<AppDetails> {
        const q = query.trim().replace(/^id/i, '')
        if (/^\d{5,12}$/.test(q)) return client.getAppDetails(q, { country: DEFAULT_COUNTRY })
        const [first] = await client.searchApps(q, { country: DEFAULT_COUNTRY, limit: 1 })
        if (!first) throw new Error(`No app called "${query}" in the US App Store`)
        return client.getAppDetails(first.id, { country: DEFAULT_COUNTRY })
    }

    /** Competitors: apps that show up for the app's own name and for what it describes itself as. */
    async function findCompetitors(app: AppDetails): Promise<AppSummary[]> {
        const queries = competitorQueries(app)
        const lists = await Promise.all(queries.map((q) => client.searchApps(q, { country: DEFAULT_COUNTRY, limit: SEARCH_RESULTS_PER_QUERY }).catch(() => [])))
        const seen = new Map<number, AppSummary>()
        for (const list of lists) for (const a of list) if (a.id !== app.id && !seen.has(a.id)) seen.set(a.id, a)
        return [...seen.values()].sort((a, b) => b.ratingCount - a.ratingCount).slice(0, MAX_COMPETITORS)
    }

    async function run(query: string, emit: Emit): Promise<IntelligenceReport> {
        emit({ type: 'step', step: 'find', status: 'run' })
        const app = await findApp(query)
        emit({ type: 'step', step: 'find', status: 'done' })

        emit({ type: 'step', step: 'world', status: 'run' })
        const mine = await world(app.id)
        emit({ type: 'progress', label: `Checked ${mine.countriesChecked} storefronts`, done: 1, total: 4 })
        emit({ type: 'step', step: 'world', status: 'done' })

        emit({ type: 'step', step: 'rivals', status: 'run' })
        const rivals = await findCompetitors(app)
        emit({ type: 'step', step: 'rivals', status: 'done' })

        emit({ type: 'step', step: 'rivalRatings', status: 'run' })
        const ids = [app.id, ...rivals.map((r) => r.id)]
        const [icons, details] = await Promise.all([
            client.getIcons(ids).catch(() => ({}) as Record<number, string>),
            mapLimit(rivals, RIVAL_CONCURRENCY, async (r, i) => {
                const [d, w] = await Promise.all([client.getAppDetails(r.id, { country: DEFAULT_COUNTRY }).catch(() => null), world(r.id, BIG_MARKETS).catch(() => null)])
                emit({ type: 'progress', label: `Competitor ${i + 1} of ${rivals.length}: ${r.name}`, done: i + 1, total: rivals.length })
                return { r, d, w }
            }),
        ])
        let partial = false
        const competitors: Competitor[] = details.map(({ r, d, w }) => {
            if (!w || w.countriesChecked < BIG_MARKETS.length) partial = true
            const lastUpdated = d?.lastUpdated ?? ''
            const age = daysSince(lastUpdated, now())
            return {
                id: r.id,
                name: r.name,
                developer: r.developer,
                icon: icons[r.id] ?? null,
                price: r.price,
                rating: w?.average ?? r.rating,
                ratingCount: w?.total ?? r.ratingCount,
                lastUpdated,
                abandoned: age !== null && age > ABANDONED_AFTER_DAYS,
            }
        })
        emit({ type: 'step', step: 'rivalRatings', status: 'done' })

        emit({ type: 'step', step: 'reviews', status: 'run' })
        const complaints: CompetitorComplaints[] = (
            await mapLimit(competitors.slice(0, COMPLAINT_REVIEW_APPS), RIVAL_CONCURRENCY, async (c) => {
                const page = await client.getPageData(c.id, { country: DEFAULT_COUNTRY }).catch(() => null)
                if (!page) return null
                return { appId: c.id, appName: c.name, reviewsRead: page.reviews.length, themes: complaintThemes(page.reviews, COMPLAINT_RULES) }
            })
        ).filter((c): c is CompetitorComplaints => c !== null)
        emit({ type: 'step', step: 'reviews', status: 'done' })

        emit({ type: 'step', step: 'opening', status: 'run' })
        const openings = buildOpenings(app.name, mine, competitors, complaints, now())
        emit({ type: 'step', step: 'opening', status: 'done' })

        return {
            app: {
                id: app.id,
                name: app.name,
                developer: app.developer,
                genre: app.genre,
                price: app.price,
                icon: icons[app.id] ?? null,
                url: app.url,
                version: app.version,
                lastUpdated: app.lastUpdated,
            },
            world: mine,
            noRatingsMessage: mine.total ? null : `No one has rated ${app.name} yet :( Why don't you become the first one?`,
            competitors,
            complaints,
            openings,
            partial,
        }
    }

    return { run, findApp, findCompetitors }
}

export type IntelligenceService = ReturnType<typeof createIntelligenceService>

const STOP = new Set(['app', 'the', 'for', 'and', 'with', 'your', 'pro', 'free', 'lite', 'plus', '&', '-', ':', '|'])

/** "Dragonfly: Remote Mac Companion" -> ["Dragonfly: Remote Mac Companion", "remote mac companion", "remote mac"]. */
export function competitorQueries(app: Pick<AppSummary, 'name'>): string[] {
    const words = app.name
        .toLowerCase()
        .split(/[\s:–—|\-,]+/)
        .filter((w) => w && !STOP.has(w))
    const rest = words.slice(1)
    const out = [app.name]
    if (rest.length) out.push(rest.join(' '))
    if (rest.length > 2) out.push(rest.slice(0, 2).join(' '))
    return [...new Set(out)]
}
