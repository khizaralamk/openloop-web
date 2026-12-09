import type { ComplaintTheme } from '@/types/intelligence'

export interface ReviewLike {
    title: string
    text: string
    rating: number
}

export type ComplaintRules = ReadonlyArray<{ theme: string; words: string[] }>

const MAX_QUOTE = 140

/**
 * Groups 1 to 3 star reviews into themes by keyword. Each review counts once per theme. Each theme
 * gets a sample quote from a review not already quoted under another theme (most common theme picks
 * first); if none is left, the quote is null.
 */
export function complaintThemes(reviews: ReviewLike[], rules: ComplaintRules): ComplaintTheme[] {
    const found = new Map<string, number[]>()
    reviews.forEach((review, i) => {
        if (review.rating > 3) return
        const body = ` ${review.title} ${review.text} `.toLowerCase()
        for (const rule of rules) {
            if (!rule.words.some((w) => body.includes(w))) continue
            found.set(rule.theme, [...(found.get(rule.theme) ?? []), i])
        }
    })
    const used = new Set<number>()
    return [...found.entries()]
        .sort((a, b) => b[1].length - a[1].length)
        .map(([theme, idx]) => {
            const pick = idx.find((i) => !used.has(i))
            if (pick !== undefined) used.add(pick)
            return { theme, count: idx.length, quote: pick === undefined ? null : quote(reviews[pick].text || reviews[pick].title) }
        })
}

export function quote(text: string): string {
    const clean = text.replace(/\s+/g, ' ').trim()
    return clean.length > MAX_QUOTE ? `${clean.slice(0, MAX_QUOTE - 1).trimEnd()}…` : clean
}
