const intFormat = new Intl.NumberFormat('en-US')
const DAY_MS = 24 * 60 * 60 * 1000

export function formatCount(n: number): string {
    return intFormat.format(n)
}

/** 1234 -> "1.2K", 2_500_000 -> "2.5M". */
export function formatCompact(n: number): string {
    if (n < 1000) return String(n)
    if (n < 1_000_000) return `${trim(n / 1000)}K`
    return `${trim(n / 1_000_000)}M`
}

function trim(x: number): string {
    return x >= 100 ? String(Math.round(x)) : x.toFixed(1).replace(/\.0$/, '')
}

export function formatRating(r: number | null): string {
    return r === null ? '–' : r.toFixed(1)
}

export function daysSince(iso: string, now: Date = new Date()): number | null {
    const t = Date.parse(iso)
    if (Number.isNaN(t)) return null
    return Math.max(0, Math.floor((now.getTime() - t) / DAY_MS))
}

/** "today", "3 days ago", "5 months ago", "2 years ago". */
export function formatAgo(iso: string, now: Date = new Date()): string {
    const d = daysSince(iso, now)
    if (d === null) return 'unknown'
    if (d === 0) return 'today'
    if (d < 31) return `${d} day${d === 1 ? '' : 's'} ago`
    if (d < 365) {
        const m = Math.floor(d / 30)
        return `${m} month${m === 1 ? '' : 's'} ago`
    }
    const y = Math.floor(d / 365)
    return `${y} year${y === 1 ? '' : 's'} ago`
}

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })

export function countryName(code: string): string {
    try {
        return regionNames.of(code.toUpperCase()) ?? code.toUpperCase()
    } catch {
        return code.toUpperCase()
    }
}

export function percent(part: number, whole: number): number {
    return whole ? Math.round((part / whole) * 1000) / 10 : 0
}
