import type { StepId } from '@/types/intelligence'

export const DEFAULT_APP_ID = '6810873298' // Dragonfly
export const DEFAULT_COUNTRY = 'us'

/** Rivals are checked in these big storefronts only (the main app gets all of them). */
export const BIG_MARKETS = 'us gb ca au de fr it es nl se no dk fi ch at be ie pl pt br mx jp kr in id tr sa ae sg nz za'.split(' ')

export const MAX_COMPETITORS = 8
export const SEARCH_RESULTS_PER_QUERY = 10
export const RIVAL_CONCURRENCY = 3
export const COMPLAINT_REVIEW_APPS = 4
export const ABANDONED_AFTER_DAYS = 365
export const CACHE_TTL_MS = 30 * 60 * 1000

export const STEPS: ReadonlyArray<{ id: StepId; label: string }> = [
    { id: 'find', label: 'Finding the app' },
    { id: 'world', label: 'Ratings in every storefront' },
    { id: 'rivals', label: 'Finding competitors' },
    { id: 'rivalRatings', label: 'Competitor ratings in 30 markets' },
    { id: 'reviews', label: 'Reading competitor reviews' },
    { id: 'opening', label: 'Writing your opening' },
]

/** Keyword rules for complaint themes. First match per theme counts once per review. */
export const COMPLAINT_RULES: ReadonlyArray<{ theme: string; words: string[] }> = [
    { theme: 'Connection drops', words: ['disconnect', 'connection', 'connect', 'drops', 'lag', 'latency', 'wifi', 'wi-fi', 'bluetooth'] },
    { theme: 'Paywall and price', words: ['subscription', 'paywall', 'price', 'expensive', ' pay ', 'money', 'refund', 'premium', 'charge'] },
    { theme: 'Ads', words: [' ads', 'advert', 'commercial'] },
    { theme: 'Crashes and bugs', words: ['crash', 'bug', 'freeze', 'broken', "doesn't work", 'does not work', 'not working', 'stopped working'] },
    { theme: 'Setup is hard', words: ['setup', 'set up', 'install', 'helper', 'confusing', 'complicated', 'permission'] },
    { theme: 'Outdated', words: ['outdated', 'abandoned', 'no longer', 'not updated', 'never updated'] },
]

export const AGENT_EXAMPLES = [
    'What do users complain about in Dragonfly (id 6810873298)?',
    'Compare Duolingo and Babbel on the US App Store. Which has more unhappy users?',
    'How many ratings does Dragonfly have worldwide?',
]

export const GEMINI_FALLBACK_MODEL = 'gemini-3.5-flash-lite'
export const DEMO_USER_ID = '6ab56894eb20887d1ef7942c'

export const LINKS = {
    github: 'https://github.com/khizaralamk/openloops-appstore',
    npm: 'https://www.npmjs.com/package/openloops-appstore',
    author: 'https://www.khizaralamk.com',
    dragonfly: 'https://apps.apple.com/app/id6810873298',
}

/** Landing page motion and decoration. */
export const LANDING = {
    gridCellPx: 56,
    lineStrokePx: 44,
    growStartWidth: 0.75,
    growStartRadiusPx: 24,
    /** Share of the viewport height the preview scrolls through while it grows. */
    growScrollSpan: 0.7,
}
