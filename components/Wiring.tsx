'use client'
import { useEffect, useRef, useState } from 'react'
import { HARNESS_TAGS, TOOL_NAMES, WIRING_SEGMENT_MS } from '@/config/constants'

const CODE = `// src/tools.ts (trimmed)
export const appStoreWorldRatingsTool = new Tool({
    name: 'app_store_world_ratings',
    description: 'Total ratings of an app across every App Store country. ...',
    destructive: false,
    parameters: { type: 'object', properties: { appId }, required: ['appId'], additionalProperties: false },
    handler: async ({ appId }: WorldParams) => {
        const world = await getWorldRatings(appId)
        return { data: world }
    },
})

// examples/agent.ts
const agent = new Agent({ loop: new AgiLoop(), guards: [blockSecretsGuard] })
for (const tool of appStoreTools) agent.addTool(tool)`

/** How Openloops is used here: a small diagram that draws once on scroll, harness tags, real code. */
export function Wiring() {
    const ref = useRef<HTMLDivElement>(null)
    const [on, setOn] = useState(false)
    const [tag, setTag] = useState<string>(HARNESS_TAGS[0].id)
    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.3 })
        io.observe(ref.current!)
        return () => io.disconnect()
    }, [])
    const seg = (i: number) => ({ ['--d' as string]: `${i * WIRING_SEGMENT_MS}ms`, ['--ms' as string]: `${WIRING_SEGMENT_MS}ms` })
    const current = HARNESS_TAGS.find((t) => t.id === tag)!
    return (
        <section className="panel" id="openloops">
            <div className="wrap">
                <h2 className="kicker">How Openloops is used here.</h2>
                <p className="lede">Openloops runs the loop, keeps the chat and checks every tool call. This package gives it eyes on the App Store.</p>
                <div ref={ref} className={`wire${on ? ' on' : ''}`}>
                    <div className="wnode" style={seg(0)}><b>Your question</b></div>
                    <span className="wseg" style={seg(0)} />
                    <div className="wnode agent" style={seg(1)}><b>Openloops Agent</b><span className="mono">AgiLoop</span></div>
                    <span className="wseg" style={seg(1)} />
                    <div className="wnode" style={seg(2)}><b>5 tools</b>{TOOL_NAMES.map((t) => <span key={t} className="mono">{t}</span>)}</div>
                    <span className="wseg" style={seg(2)} />
                    <div className="wnode" style={seg(3)}><b>Apple</b><span>iTunes Search and Lookup API</span><span>App Store page JSON</span></div>
                    <span className="wseg" style={seg(3)} />
                    <div className="wnode" style={seg(4)}><b>Answer</b><span>with tokens · cost</span></div>
                </div>
                <div className="wtags" role="list">
                    {HARNESS_TAGS.map((t) => (
                        <button key={t.id} type="button" role="listitem" className={`wtag mono${t.id === tag ? ' sel' : ''}`} onMouseEnter={() => setTag(t.id)} onFocus={() => setTag(t.id)} onClick={() => setTag(t.id)}>{t.label}</button>
                    ))}
                </div>
                <p className="wline" aria-live="polite">{current.line}</p>
                <pre className="code wcode">{CODE}</pre>
            </div>
        </section>
    )
}
