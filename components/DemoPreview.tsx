import snapshot from '@/config/dragonfly-snapshot.json'
import { formatCount, formatRating } from '@/lib/format'
import { CountryBars } from './CountryBars'
import { OpeningList } from './OpeningList'

const captured = new Date(snapshot.capturedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** A screenshot-like preview of /demo: real Dragonfly data from a saved snapshot of the demo's output. */
export function DemoPreview() {
    return (
        <div className="preview" aria-label="Preview of the demo results">
            <div className="pcol">
                <div className="card">
                <div className="row" style={{ alignItems: 'flex-end', gap: 14 }}>
                    <span className="big num" style={{ fontSize: 36 }}>{formatRating(snapshot.world.average)}</span>
                    <span className="sub" style={{ margin: '0 0 3px', fontSize: 13 }}>worldwide · {formatCount(snapshot.world.total)} ratings · {snapshot.appName}</span>
                </div>
                </div>
                <OpeningList items={snapshot.openings} />
            </div>
            <CountryBars countries={snapshot.world.byCountry} />
            <p className="snap">snapshot · {captured}</p>
        </div>
    )
}
