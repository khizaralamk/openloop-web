import type { Opening } from '@/types/intelligence'

export function OpeningList({ items }: { items: Opening[] }) {
    if (!items.length) return <p className="sub">Nothing stands out yet. Try a bigger category.</p>
    return (
        <div className="card" style={{ padding: '6px 22px', borderColor: 'var(--ink)' }}>
            <ul className="ops">
                {items.map((o, i) => (
                    <li key={o.title}><span className="oi num">{i + 1}</span><p><b>{o.title}</b>. {o.detail}</p></li>
                ))}
            </ul>
        </div>
    )
}
