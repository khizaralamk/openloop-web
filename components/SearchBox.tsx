'use client'
import { useState } from 'react'
import { Icon } from './Icon'

export function SearchBox({ initial, busy, onSearch }: { initial: string; busy: boolean; onSearch: (q: string) => void }) {
    const [q, setQ] = useState(initial)
    return (
        <form className="searchrow" onSubmit={(e) => { e.preventDefault(); if (q.trim()) onSearch(q.trim()) }}>
            <label className="search">
                <Icon name="search" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="App name or id, e.g. 6810873298" aria-label="App name or id" />
            </label>
            <button className="btn p" disabled={busy}>{busy ? 'Checking…' : 'Analyse'}</button>
        </form>
    )
}
