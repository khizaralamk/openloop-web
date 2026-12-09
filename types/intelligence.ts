import type { CountryRating } from 'openloops-appstore'

export interface AppHeader {
    id: number
    name: string
    developer: string
    genre: string
    price: string
    icon: string | null
    url: string
    version: string
    lastUpdated: string
}

export interface WorldSummary {
    average: number | null
    total: number
    countriesChecked: number
    byCountry: CountryRating[]
}

export interface Competitor {
    id: number
    name: string
    developer: string
    icon: string | null
    price: string
    rating: number | null
    ratingCount: number
    lastUpdated: string
    /** No update for more than ABANDONED_AFTER_DAYS. */
    abandoned: boolean
}

export interface ComplaintTheme {
    theme: string
    count: number
    quote: string | null
}

export interface CompetitorComplaints {
    appId: number
    appName: string
    reviewsRead: number
    themes: ComplaintTheme[]
}

export interface Opening {
    title: string
    detail: string
}

export interface IntelligenceReport {
    app: AppHeader
    world: WorldSummary
    /** Set when the app has no ratings anywhere. */
    noRatingsMessage: string | null
    competitors: Competitor[]
    complaints: CompetitorComplaints[]
    openings: Opening[]
    partial: boolean
}

export type StepId = 'find' | 'world' | 'rivals' | 'rivalRatings' | 'reviews' | 'opening'

/** One line of the NDJSON stream from /api/intelligence. */
export type ProgressEvent =
    | { type: 'step'; step: StepId; status: 'run' | 'done' }
    | { type: 'progress'; label: string; done: number; total: number }
    | { type: 'result'; report: IntelligenceReport }
    | { type: 'error'; message: string }
