# openloop-web

A Next.js sample site for [`openloops-appstore`](https://www.npmjs.com/package/openloops-appstore), built on [`openloops`](https://www.npmjs.com/package/openloops).

![Home page](docs/home.webp)

## Pages

- `/` shows what the package does and how to start.
- `/demo` runs the App Store intelligence on a sample app. It needs no API key.
- `/agent` is a chat agent that uses the same tools. It needs one model key.

![Demo results](public/demo-dragonfly.png)

## Run it

Needs Node 22 or later.

```bash
git clone https://github.com/khizaralamk/openloop-web.git
cd openloop-web
npm install
cp .env.example .env.local   # add a key for /agent
npm run dev
```

Then open http://localhost:3000.

## Environment

| Variable | Needed for |
| --- | --- |
| `GEMINI_API_KEY` or `ANTHROPIC_API_KEY` | `/agent` (one is enough) |
| `OPENLOOPS_DB_URI` | Optional. Without it an in-memory MongoDB starts by itself. |

Keys are read on the server only.

## Scripts

- `npm run dev` starts the dev server.
- `npm run build` and `npm start` run the production build.
- `npm run typecheck` runs TypeScript.
- `npm test` runs the Vitest tests.

See [ARCHITECTURE.md](ARCHITECTURE.md) for how the code is laid out.

## License

MIT
