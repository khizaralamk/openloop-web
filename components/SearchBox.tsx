'use client'
import { useState } from 'react'

export function SearchBox({ initial, busy, onSearch }: { initial: string; busy: boolean; onSearch: (q: string) => void }) {
    const [q, setQ] = useState(initial)
    return (
        <form className="searchrow" onSubmit={(e) => { e.preventDefault(); if (q.trim()) onSearch(q.trim()) }}>
            <input className="uline" value={q} onChange={(e) => setQ(e.target.value)} placeholder="App name or App Store id" aria-label="App name or App Store id" />
            <button className="btn p" disabled={busy}>{busy ? 'Checking…' : 'Check'}</button>
        </form>
    )
}
