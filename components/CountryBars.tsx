import type { CountryRating } from 'openloops-appstore'
import { countryName, formatCompact, formatCount, formatRating } from '@/lib/format'
import { BAR_FILL } from '@/config/constants'

const MAX_ROWS = 10

export function CountryBars({ countries }: { countries: CountryRating[] }) {
    const top = countries.slice(0, MAX_ROWS)
    const max = top[0]?.count ?? 1
    return (
        <div className="card">
            <div className="rhead"><h2>Where the ratings come from</h2><span>{countries.length} countries</span></div>
            {top.length === 0 ? <p className="sub">No country has ratings yet.</p> : null}
            {top.map((c, i) => (
                <div key={c.country} className="cbar">
                    <span className="cname">{countryName(c.country)}</span>
                    <div className={`bar fill${i === 0 ? ' top' : ''}`}><i style={{ width: `${(c.count / max) * 100}%`, ['--fill-delay' as string]: `${i * BAR_FILL.staggerMs}ms`, ['--fill-ms' as string]: `${BAR_FILL.durationMs}ms` }} /></div>
                    <span className="num cval" title={`${formatCount(c.count)} ratings`}>{formatCompact(c.count)} · {formatRating(c.rating)}</span>
                </div>
            ))}
            {countries.length > MAX_ROWS ? <p className="sub" style={{ fontSize: 12 }}>+ {countries.length - MAX_ROWS} more</p> : null}
        </div>
    )
}
