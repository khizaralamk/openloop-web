import type { CompetitorComplaints } from '@/types/intelligence'

export function ComplaintList({ items }: { items: CompetitorComplaints[] }) {
    if (!items.length) return <p className="sub">No competitor reviews could be read.</p>
    return (
        <div className="complaints">
            {items.map((c) => (
                <div key={c.appId} className="complaint">
                    <div className="row"><b style={{ fontWeight: 500 }}>{c.appName}</b><span className="sub" style={{ margin: '0 0 0 auto', fontSize: 12 }}>{c.reviewsRead} reviews read</span></div>
                    {c.themes.length === 0 ? <p className="sub" style={{ fontSize: 13 }}>No clear complaint in the reviews Apple shows.</p> : null}
                    {c.themes.slice(0, 3).map((t) => (
                        <div key={t.theme} style={{ marginTop: 12 }}>
                            <div className="row" style={{ gap: 8 }}><span className="chip">{t.theme}</span><span className="sub num" style={{ margin: 0, fontSize: 12 }}>{t.count}×</span></div>
                            {t.quote ? <p className="q">“{t.quote}”</p> : null}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )
}
