'use client'
import { useMemo, useState } from 'react'
import type { Competitor } from '@/types/intelligence'
import { formatAgo, formatCount, formatRating } from '@/lib/format'
import { AppIcon } from './AppIcon'

type Key = 'name' | 'rating' | 'ratingCount' | 'lastUpdated'
const COLS: Array<{ key: Key; label: string }> = [
    { key: 'name', label: 'App' },
    { key: 'rating', label: 'Rating' },
    { key: 'ratingCount', label: 'Ratings · 30 markets' },
    { key: 'lastUpdated', label: 'Last update' },
]

export function CompetitorTable({ competitors }: { competitors: Competitor[] }) {
    const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: 'ratingCount', dir: -1 })
    const rows = useMemo(() => {
        const v = (c: Competitor) => (sort.key === 'lastUpdated' ? Date.parse(c.lastUpdated) || 0 : sort.key === 'name' ? c.name.toLowerCase() : (c[sort.key] ?? -1))
        return [...competitors].sort((a, b) => (v(a) > v(b) ? 1 : v(a) < v(b) ? -1 : 0) * sort.dir)
    }, [competitors, sort])
    const click = (key: Key) => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : key === 'name' ? 1 : -1 }))
    return (
        <div className="card" style={{ padding: '4px 8px', overflow: 'auto' }}>
            <table>
                <thead>
                    <tr>
                        {COLS.map((c) => (
                            <th key={c.key} onClick={() => click(c.key)} aria-sort={sort.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
                                {c.label}{sort.key === c.key ? (sort.dir === 1 ? ' ↑' : ' ↓') : ''}
                            </th>
                        ))}
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((c) => (
                        <tr key={c.id}>
                            <td><span className="row" style={{ gap: 10 }}><AppIcon small src={c.icon} name={c.name} /><span className="tname">{c.name}</span></span></td>
                            <td className="num">{formatRating(c.rating)}</td>
                            <td className="num">{formatCount(c.ratingCount)}</td>
                            <td>{c.lastUpdated ? formatAgo(c.lastUpdated) : '–'} {c.abandoned ? <span className="flag">abandoned?</span> : null}</td>
                            <td>{c.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
