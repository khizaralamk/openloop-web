'use client'
import { useState } from 'react'
import { AGENT_EXAMPLES } from '@/config/constants'
import type { AgentReply, ChatTurn } from '@/types/agent'
import { ChatThread } from './ChatThread'

export function AgentChat({ hasKey }: { hasKey: boolean }) {
    const [turns, setTurns] = useState<ChatTurn[]>([])
    const [text, setText] = useState('')
    const busy = turns.some((t) => t.reply === null)

    async function send(message: string) {
        const q = message.trim()
        if (!q || busy) return
        const id = String(Date.now())
        setTurns((ts) => [...ts, { id, question: q, reply: null }])
        setText('')
        let reply: AgentReply
        try {
            const res = await fetch('/api/agent', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: q }) })
            reply = (await res.json()) as AgentReply
        } catch (e) {
            reply = { kind: 'error', message: e instanceof Error ? e.message : String(e) }
        }
        setTurns((ts) => ts.map((t) => (t.id === id ? { ...t, reply } : t)))
    }

    return (
        <>
            {!hasKey ? (
                <div className="notice" style={{ marginTop: 24 }}>
                    <b>No model key yet.</b> Create <code>examples/web/.env.local</code> with <code>GEMINI_API_KEY=…</code> (free tier) or <code>ANTHROPIC_API_KEY=…</code>, then restart <code>npm run dev</code>. The key stays on the server.
                </div>
            ) : null}
            <ChatThread turns={turns} />
            <form className="composer" onSubmit={(e) => { e.preventDefault(); void send(text) }}>
                <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about any App Store app…" rows={2} aria-label="Question"
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send(text) } }} />
                <button className="btn p" disabled={busy || !text.trim()}>{busy ? 'Working…' : 'Ask'}</button>
            </form>
            <div className="examples">
                {AGENT_EXAMPLES.map((ex) => <button key={ex} className="chip" type="button" disabled={busy} onClick={() => void send(ex)}>{ex}</button>)}
            </div>
        </>
    )
}
