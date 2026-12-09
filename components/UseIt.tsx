import { TOOL_NAMES } from '@/config/constants'

const SNIPPET = `import { Agent } from 'openloops/core'
import { AgiLoop } from 'openloops/loops'
import { appStoreTools } from 'openloops-appstore'

const agent = new Agent({ loop: new AgiLoop() })
for (const tool of appStoreTools) agent.addTool(tool)

await agent.run({
    input: { message: 'Compare Duolingo and Babbel. Which one has more unhappy users, and why?' },
    actor,
})`

export function UseIt() {
    return (
        <section className="panel" id="use">
            <div className="wrap use">
                <div>
                    <h2 className="kicker">Use it in your agent.</h2>
                    <p>Five tools: {TOOL_NAMES.map((t, i) => <span key={t}><code>{t}</code>{i < TOOL_NAMES.length - 1 ? ', ' : '.'}</span>)}</p>
                    <p>One input guard, <code>blockSecretsGuard</code>, stops keys and passwords before they reach the model.</p>
                </div>
                <pre className="code"><span className="c">{'$ npm install openloops-appstore openloops\n\n'}</span>{SNIPPET}</pre>
            </div>
        </section>
    )
}
