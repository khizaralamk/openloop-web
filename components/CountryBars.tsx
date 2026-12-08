import type { CountryRating } from 'openloops-appstore'
import { countryName, formatCount, formatRating } from '@/lib/format'

const MAX_ROWS = 10

export function CountryBars({ countries }: { countries: CountryRating[] }) {
    const top = countries.slice(0, MAX_ROWS)
    const max = top[0]?.count ?? 1
    return (
        <div className="card">
            <div className="row"><h2>Where the ratings come from</h2><span className="sub" style={{ margin: '0 0 0 auto', fontSize: 12 }}>{countries.length} countries</span></div>
            {top.length === 0 ? <p className="sub">No country has ratings yet.</p> : null}
            {top.map((c, i) => (
                <div key={c.country} className="cbar">
                    <span className="cname">{countryName(c.country)}</span>
                    <div className={`bar${i === 0 ? ' top' : ''}`}><i style={{ width: `${(c.count / max) * 100}%` }} /></div>
                    <span className="num cval">{formatCount(c.count)} · {formatRating(c.rating)}</span>
                </div>
            ))}
            {countries.length > MAX_ROWS ? <p className="sub" style={{ fontSize: 12 }}>+ {countries.length - MAX_ROWS} more</p> : null}
        </div>
    )
}
