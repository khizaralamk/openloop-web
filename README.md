# openloop-web

**Know any app on the App Store.** A Next.js site that shows what [`openloops-appstore`](https://www.npmjs.com/package/openloops-appstore) can do: worldwide ratings, reviews and competitors for any iOS app, and an [Openloops](https://www.npmjs.com/package/openloops) agent that uses the same tools.

![Landing page](docs/home.png)

> Live demo: coming soon (Vercel)
> Package: [npm](https://www.npmjs.com/package/openloops-appstore) · [source](https://github.com/khizaralamk/openloop-appstore)

---

## Contents

- [Why](#why)
- [Pages](#pages)
- [How Openloops is used](#how-openloops-is-used)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Scripts](#scripts)
- [Testing](#testing)
- [Deploying](#deploying)
- [Author](#author)

---

## Why

Ratings on the App Store are stored per country. My app, Dragonfly, has **16 ratings worldwide**, but the US store shows **1**. `openloops-appstore` finds the other 15, reads the reviews, finds the competitors, and gives all of it to an AI agent as tools. This site is the visual way to see that.

## Pages

| Route | What it does | Needs a key? |
| --- | --- | --- |
| `/` | What the package does, an animated walk-through, how Openloops is wired, and copy-paste setup steps | No |
| `/demo` | App Store intelligence for any app: worldwide rating across 155 storefronts, country breakdown, 6–8 competitors, their top complaints, and where you can win | No |
| `/agent` | Chat with an Openloops agent that calls the App Store tools; shows every tool call and the tokens/cost of each answer | One model key |

![App Store intelligence for Dragonfly](public/demo-dragonfly.png)

## How Openloops is used

```
Your question
     │
     ▼
Openloops Agent (AgiLoop)  ──  guard: blockSecretsGuard
     │  chooses a tool, Openloops validates the arguments
     ▼
openloops-appstore tools   app_store_search · app_store_app_details · app_store_reviews
     │                     app_store_compare · app_store_world_ratings
     ▼
Apple                      iTunes Search / Lookup API + App Store page data
     │
     ▼
Answer  +  usage (tokens · cost · model), chat saved in MongoDB
```

The server code that wires it (`services/openloops-runner.ts`):

```ts
const agent = new Agent({ loop: new AgiLoop(), guards: [blockSecretsGuard] })
for (const tool of appStoreTools) agent.addTool(tool)
const result = await agent.run({ input: { message }, actor })
```

- **Tools** come from `openloops-appstore`, each with a strict JSON schema and a `notice` so review text stays data, not instructions.
- **Guard** stops API keys and passwords before they reach the model.
- **Usage** is read with `getLLMUsageByChat` and shown under each answer.
- **MongoDB**: if `OPENLOOPS_DB_URI` is not set, a temporary in-memory MongoDB starts by itself, so local runs need no database.
- **Model**: Anthropic by default; with only `GEMINI_API_KEY` set it uses `gemini-3.5-flash-lite`.

The `/demo` page does not use a model. It calls the package functions (`getWorldRatings`, `searchApps`, `getPageData`) directly from a server route and streams progress to the browser.

## Tech stack

<p>
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,nodejs,mongodb,vercel,vitest,css" alt="Next.js, React, TypeScript, Node.js, MongoDB, Vercel, Vitest, CSS" />
</p>

![Openloops](https://img.shields.io/badge/agent-Openloops-111?style=flat-square)
![openloops-appstore](https://img.shields.io/npm/v/openloops-appstore?label=openloops-appstore&style=flat-square&color=111)
![Node 22](https://img.shields.io/badge/node-22%2B-111?style=flat-square&logo=nodedotjs)
![License MIT](https://img.shields.io/badge/license-MIT-111?style=flat-square)

| Area | Choice |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| Agent | `openloops` + `nanosaas` |
| App Store data | `openloops-appstore` (npm) |
| Streaming | Route handlers streaming NDJSON for live progress |
| Styling | Plain CSS with design tokens, Geist and Geist Mono |
| Tests | Vitest |

## Getting started

Needs **Node 22** or later.

```bash
git clone https://github.com/khizaralamk/openloop-web.git
cd openloop-web
npm install
cp .env.example .env.local   # optional: add a model key for /agent
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page and `/demo` work without any key.

## Environment variables

| Variable | Needed for | Notes |
| --- | --- | --- |
| `GEMINI_API_KEY` or `ANTHROPIC_API_KEY` | `/agent` | One is enough. Gemini has a free tier. |
| `OPENLOOPS_DB_URI` | `/agent` (optional locally, **required in production**) | MongoDB connection string. Locally, without it a temporary in-memory MongoDB is used. On Vercel / in production the agent replies with a setup message until it is set. |

Keys are read only on the server and never reach the browser.

## Project structure

```
app/                 routes and route handlers only
  page.tsx           landing
  demo/              App Store intelligence page
  agent/             agent chat page
  api/intelligence/  streams the /demo run
  api/agent/         runs the Openloops agent
components/          one UI component per file (Hero, CountryBars, CompetitorTable, CopyButton, …)
  flow/              the animated "how it works" stages
services/            server-side logic with dependency injection
  container.ts       composition root: wires real dependencies
  intelligence.ts    competitors, world ratings, complaints, openings
  openloops-runner.ts  the Openloops agent
lib/                 pure helpers (formatting, concurrency, timelines)
config/              constants and the static Dragonfly snapshot
types/               shared types
test/                Vitest tests
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for the data flow and how to add a page.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm test` | Run the tests |

## Testing

```bash
npm test
```

Services are tested with fake App Store clients and a fake agent runner, so tests run offline and need no key.

## Deploying

On Vercel:

1. Import this repository.
2. Set the Node version to 22.
3. Add `GEMINI_API_KEY` (or `ANTHROPIC_API_KEY`) and `OPENLOOPS_DB_URI` (for example a free MongoDB Atlas cluster) in Project Settings → Environment Variables.

Without a model key the site still works; `/agent` explains how to add one.

## Author

**Khizar Alam**, maker of [Dragonfly](https://getthedragonfly.com)

[khizaralamk.com](https://www.khizaralamk.com) · [LinkedIn](https://www.linkedin.com/in/khizar-alam-5718532a5) · [openloops-appstore on npm](https://www.npmjs.com/package/openloops-appstore)

## License

[MIT](LICENSE)
