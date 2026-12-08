import 'server-only'
import { getAppDetails, getPageData, getWorldRatings, noRatingsMessage, searchApps } from 'openloops-appstore'
import type { AppStoreClient } from './intelligence'

const LOOKUP_URL = 'https://itunes.apple.com/lookup'

/** One lookup call for many ids; returns the 512px artwork URL of each app. */
async function getIcons(ids: number[]): Promise<Record<number, string>> {
    if (!ids.length) return {}
    const res = await fetch(`${LOOKUP_URL}?${new URLSearchParams({ id: ids.join(','), country: 'us' })}`, { signal: AbortSignal.timeout(10_000) })
    if (!res.ok) return {}
    const json = (await res.json()) as { results?: Array<{ trackId: number; artworkUrl512?: string; artworkUrl100?: string }> }
    const out: Record<number, string> = {}
    for (const r of json.results ?? []) {
        const url = r.artworkUrl512 ?? r.artworkUrl100
        if (url) out[r.trackId] = url
    }
    return out
}

/** The real client: the package's functions plus the icon lookup. */
export const appStoreClient: AppStoreClient = { searchApps, getAppDetails, getPageData, getWorldRatings, noRatingsMessage, getIcons }
