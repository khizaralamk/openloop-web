const TOOLS = [
    { name: 'app_store_search', line: 'Find apps by name or keyword, with ids, ratings and price.' },
    { name: 'app_store_app_details', line: 'The listing: version, release notes, size, last update.' },
    { name: 'app_store_reviews', line: 'Star histogram and the reviews Apple shows on the page.' },
    { name: 'app_store_compare', line: '2 to 5 apps side by side, with the 1 and 2 star share.' },
    { name: 'app_store_world_ratings', line: 'Ratings added up across every App Store country.' },
]

export function ToolGrid({ children }: { children?: React.ReactNode }) {
    return (
        <section className="lsec" id="tools">
            <div className="land">
                <div className="eyebrow">Five tools</div>
                <h2 style={{ marginTop: 10 }}>Add them to any Openloops agent.</h2>
                <div className="tools-grid">
                    {TOOLS.map((t) => <div key={t.name}><code>{t.name}</code><p>{t.line}</p></div>)}
                    <div><code>blockSecretsGuard</code><p>Input guard: keys and passwords never reach the model.</p></div>
                </div>
                <pre className="snippet"><span className="c">{"// npm install openloops-appstore\n"}</span>{"import { appStoreTools } from 'openloops-appstore'\n\nfor (const tool of appStoreTools) agent.addTool(tool)"}</pre>
            </div>
            {children}
        </section>
    )
}
