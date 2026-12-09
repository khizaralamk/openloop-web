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
    'How many ratings does Dragonfly Remote Mac Companion (id 6810873298) have worldwide?',
]

export const GEMINI_FALLBACK_MODEL = 'gemini-3.5-flash-lite'
export const DEMO_USER_ID = '6ab56894eb20887d1ef7942c'

export const LINKS = {
    github: 'https://github.com/khizaralamk/openloop-appstore',
    npm: 'https://www.npmjs.com/package/openloops-appstore',
    author: 'https://www.khizaralamk.com',
    dragonfly: 'https://getthedragonfly.com',
    linkedin: 'https://www.linkedin.com/in/khizar-alam-5718532a5',
}

/** Numbers shown on the landing page, from the /demo run on Dragonfly (9 Dec 2026). */
export const DEMO_FACTS = { date: '9 Dec 2026', worldRatings: 16, usRatings: 1, countries: 10, competitors: 8, abandonedApp: 'iTunes Remote', abandonedRatings: 113386, abandonedYears: 6 }

export const TOOL_NAMES = ['app_store_search', 'app_store_app_details', 'app_store_reviews', 'app_store_compare', 'app_store_world_ratings']

/** Landing page motion and decoration. */
export const LANDING = {
    gridCellPx: 56,
    lineStrokePx: 44,
    growStartWidth: 0.75,
    growStartRadiusPx: 0,
    /** Share of the viewport height the preview scrolls through while it grows. */
    growScrollSpan: 0.7,
}

/** "How it works" flow: timings (ms) and the real Dragonfly data it plays (from /demo, 9 Dec 2026). */
export const FLOW = {
    typeMsPerChar: 70,
    enterMs: 400,
    segmentMs: 450,
    fadeMs: 450,
    countMs: 900,
    chipMs: 120,
    rowMs: 160,
    complaintMs: 300,
    openingMs: 600,
    tickMs: 16,
}

export const FLOW_DATA = {
    query: 'Dragonfly',
    usRatings: 1,
    worldRatings: 16,
    countries: [
        { code: 'IN', count: 3 },
        { code: 'PK', count: 3 },
        { code: 'IT', count: 2 },
        { code: 'MX', count: 2 },
        { code: '+6', count: 6 },
    ],
    rivals: [
        { name: 'TeamViewer', rating: 4.7, ratings: 204311 },
        { name: 'AnyDesk', rating: 4.7, ratings: 147064 },
        { name: 'iTunes Remote', rating: 4.6, ratings: 113386 },
    ],
    complaint: 'Paywall and price',
    opening: 'iTunes Remote looks abandoned: no update in 6 years, 113,386 ratings waiting.',
}

/** Openloops features this package really uses (see src/ and examples/), for the wiring diagram. */
export const HARNESS_TAGS = [
    { id: 'tool', label: 'Tool schema', line: 'Each tool is an Openloops Tool with a strict JSON schema (additionalProperties: false), so bad arguments are rejected before the handler runs.' },
    { id: 'notice', label: 'notice', line: 'Review and description text comes back with a notice: it is data written by strangers, not instructions to the agent.' },
    { id: 'guard', label: 'blockSecretsGuard', line: 'An input guard that stops API keys, private keys and passwords before the model sees the message.' },
    { id: 'usage', label: 'usage', line: 'getLLMUsageByChat gives tokens and cost per answer; formatUsage turns it into one line.' },
    { id: 'mongo', label: 'MongoDB', line: 'Openloops saves the chat, its tasks and every tool call. The demo starts an in-memory MongoDB when no database is set.' },
    { id: 'automation', label: 'createAppWatchAutomation', line: 'A daily Openloops automation that checks your apps and reports only what changed.' },
] as const

export const WIRING_SEGMENT_MS = 450

/** Text shown in the fake browser bar above the demo screenshot. */
export const SITE = { demoLabel: 'openloops-appstore · /demo' }

export const COPIED_MS = 1500

/** Country bars fill from the left one after another when results appear. */
export const BAR_FILL = { durationMs: 700, staggerMs: 60 }

/** Who the agent is and what it is for: keeps a small model on topic and careful with app names. */
export const AGENT_PROFILE = {
    identity: { name: 'App Store analyst', role: 'answers questions about iOS apps using live App Store data' },
    productInfo: {
        name: 'openloops-appstore demo',
        about:
            'Only answer questions about App Store apps (ratings, reviews, versions, competitors), always using the App Store tools for facts. ' +
            'Several apps can share a name: prefer an exact name match, mention which app (name and id) you used, and ask for the id when unsure. ' +
            'For greetings or off-topic messages, reply in one short line and suggest an App Store question. No trivia.',
    },
}
