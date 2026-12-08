import type { ComplaintTheme } from '@/types/intelligence'

export interface ReviewLike {
    title: string
    text: string
    rating: number
}

export type ComplaintRules = ReadonlyArray<{ theme: string; words: string[] }>

const MAX_QUOTE = 140

/** Groups 1 to 3 star reviews into themes by keyword. Each review counts once per theme. */
export function complaintThemes(reviews: ReviewLike[], rules: ComplaintRules): ComplaintTheme[] {
    const found = new Map<string, ComplaintTheme>()
    for (const review of reviews) {
        if (review.rating > 3) continue
        const body = ` ${review.title} ${review.text} `.toLowerCase()
        for (const rule of rules) {
            if (!rule.words.some((w) => body.includes(w))) continue
            const hit = found.get(rule.theme)
            if (hit) hit.count++
            else found.set(rule.theme, { theme: rule.theme, count: 1, quote: quote(review.text || review.title) })
        }
    }
    return [...found.values()].sort((a, b) => b.count - a.count)
}

export function quote(text: string): string {
    const clean = text.replace(/\s+/g, ' ').trim()
    return clean.length > MAX_QUOTE ? `${clean.slice(0, MAX_QUOTE - 1).trimEnd()}…` : clean
}
