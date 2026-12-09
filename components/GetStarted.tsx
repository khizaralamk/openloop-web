import Link from 'next/link'
import { LINKS } from '@/config/constants'
import { CodeBlock } from './CodeBlock'

const STEPS = [
    { title: 'Install', line: 'The package, Openloops, and nanosaas (Openloops uses it for users and the database).', code: 'npm install openloops-appstore openloops nanosaas' },
    {
        title: 'Add the tools to your agent',
        line: 'Five App Store tools, and an optional guard that keeps keys and passwords away from the model.',
        code: `import { Agent } from 'openloops/core'
import { AgiLoop } from 'openloops/loops'
import { appStoreTools, blockSecretsGuard } from 'openloops-appstore'

const agent = new Agent({ loop: new AgiLoop(), guards: [blockSecretsGuard] })
for (const tool of appStoreTools) agent.addTool(tool)`,
    },
    {
        title: 'Try it without any key',
        line: 'Offline tests, then every tool against the real App Store.',
        code: `git clone ${LINKS.github}
cd openloop-appstore
npm install
npm test
npm run live -- 6810873298`,
    },
    {
        title: 'Run a real agent',
        line: 'Node 22 and one model key: ANTHROPIC_API_KEY or GEMINI_API_KEY in .env. MongoDB starts in memory by itself.',
        code: `cp .env.example .env
npm run example -- "How many ratings does Dragonfly have worldwide?"`,
    },
    { title: 'Run this website locally', line: 'The Next.js site you are looking at.', code: `git clone https://github.com/khizaralamk/openloop-web.git
cd openloop-web && npm install && npm run dev` },
]

export function GetStarted() {
    return (
        <section className="panel" id="start">
            <div className="wrap">
                <h2 className="kicker">Get started.</h2>
                <ol className="gs">
                    {STEPS.map((s, i) => (
                        <li key={s.title}>
                            <span className="gs-n num">{i + 1}</span>
                            <div className="gs-body">
                                <h3>{s.title}</h3>
                                <p>{s.line}</p>
                                <CodeBlock code={s.code} />
                            </div>
                        </li>
                    ))}
                </ol>
                <p className="gs-web">
                    Don&apos;t want to install anything? Try it on the web: <Link href="/demo">the demo</Link> or <Link href="/agent">the agent</Link>, or <a href="#demo">see a sample run</a>.
                </p>
            </div>
        </section>
    )
}
