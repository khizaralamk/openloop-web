import type { Competitor, CompetitorComplaints, Opening, WorldSummary } from '@/types/intelligence'
import { formatAgo, formatCount } from './format'

const MAX_OPENINGS = 4

/** Turns the findings into short "your opening" bullets. Pure, so it is easy to test. */
export function buildOpenings(appName: string, world: WorldSummary, competitors: Competitor[], complaints: CompetitorComplaints[], now = new Date()): Opening[] {
    const out: Opening[] = []

    for (const c of competitors.filter((c) => c.abandoned).slice(0, 2)) {
        out.push({ title: `${c.name} looks abandoned`, detail: `Last update ${formatAgo(c.lastUpdated, now)}, yet it has ${formatCount(c.ratingCount)} ratings. Its users are waiting for something that still ships.` })
    }

    const themeTotals = new Map<string, { count: number; apps: string[] }>()
    for (const c of complaints) {
        for (const t of c.themes) {
            const entry = themeTotals.get(t.theme) ?? { count: 0, apps: [] }
            entry.count += t.count
            entry.apps.push(c.appName)
            themeTotals.set(t.theme, entry)
        }
    }
    const top = [...themeTotals.entries()].sort((a, b) => b[1].count - a[1].count)[0]
    if (top) out.push({ title: `Win on "${top[0].toLowerCase()}"`, detail: `It is the most common complaint (${top[1].count} reviews) in ${top[1].apps.join(', ')}. Say in your first screenshot that ${appName} does not have this problem.` })

    const rated = competitors.filter((c) => c.rating !== null && c.ratingCount > 0)
    const weak = rated.filter((c) => (c.rating ?? 5) < 4).sort((a, b) => b.ratingCount - a.ratingCount)[0]
    if (weak) out.push({ title: `${weak.name} has unhappy users`, detail: `${weak.rating?.toFixed(1)} stars from ${formatCount(weak.ratingCount)} ratings. Those people already pay for the category and want better.` })

    if (!world.total) out.push({ title: 'Get the first ratings', detail: `${appName} has no ratings yet. Ask your first happy users with SKStoreReviewController after a success moment.` })
    else if (world.average !== null && world.average >= 4.5) out.push({ title: 'Lead with your rating', detail: `${world.average.toFixed(1)} stars from ${formatCount(world.total)} ratings in ${world.byCountry.length} countries. Few rivals can say that.` })

    return out.slice(0, MAX_OPENINGS)
}
