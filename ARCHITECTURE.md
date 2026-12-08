# Architecture

A Next.js (App Router) sample site for `openloops-appstore`. The package is a local dependency (`file:../..`, installed as a copy via `.npmrc` `install-links=true`, so `openloops` resolves to one copy).

```
app/          routes and route handlers only
  page.tsx            landing (hero with the gradient line, how it works, tools, footer)
  demo/page.tsx       App Store intelligence
  agent/page.tsx      Ask the agent (passes only "has a key: yes/no" to the client)
  api/intelligence    GET, NDJSON stream of progress events, then the report
  api/agent           POST { message } -> AgentReply
components/   one component per file, no UI kit; styles in app/globals.css + app/components.css
lib/          pure helpers: formatting, complaint themes, openings, mapLimit + TtlCache
config/       constants: default app, big markets, limits, complaint keyword rules, links
services/     server-only logic (import 'server-only')
  intelligence.ts     createIntelligenceService({ client, cache, now }): find app, world ratings
                      (all storefronts), competitors (searches on the name), rival ratings in 30
                      markets (3 at a time, cached 30 min), complaint themes, openings
  appstore-client.ts  the real client: the package's functions + one iTunes lookup for icons
  agent.ts            createAgentService({ env, runner }): key check, Gemini fallback, reply shaping,
                      tool calls read from chat.tasks[].actions
  openloops-runner.ts the real Openloops Agent (AgiLoop, appStoreTools, blockSecretsGuard,
                      in-memory MongoDB when OPENLOOPS_DB_URI is unset, usage via openloops/llmcalls)
  stream.ts           createIntelligenceHandler(service): the route handler, testable with fakes
  container.ts        wires the real dependencies
types/        shared types (report, progress events, agent replies)
test/         vitest: lib, services with a fake package client, the streaming handler
```

Secrets: model keys are read from `process.env` in server code only. The build is checked with
`grep -r` over `.next/static` for the key value and the `AIza` prefix.
