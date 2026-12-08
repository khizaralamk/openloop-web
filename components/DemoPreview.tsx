import type { CountryRating } from 'openloops-appstore'
import { CountryBars } from './CountryBars'
import { OpeningList } from './OpeningList'

/** A static, screenshot-like preview of /demo, built from the real result components. */
const SAMPLE: CountryRating[] = [
    { country: 'us', rating: 5, count: 6 },
    { country: 'gb', rating: 5, count: 3 },
    { country: 'de', rating: 5, count: 2 },
    { country: 'pk', rating: 5, count: 2 },
    { country: 'ca', rating: 5, count: 1 },
]

export function DemoPreview() {
    return (
        <div className="preview" aria-label="Preview of the demo results">
            <div className="card">
                <div className="row" style={{ alignItems: 'flex-end', gap: 14 }}>
                    <span className="big num" style={{ fontSize: 36 }}>5.0</span>
                    <span className="sub" style={{ margin: '0 0 3px', fontSize: 13 }}>worldwide · 16 ratings · Dragonfly</span>
                </div>
            </div>
            <CountryBars countries={SAMPLE} />
            <OpeningList items={[{ title: 'Win on "connection drops"', detail: 'The most common complaint in the top rivals. Say in your first screenshot that you do not have it.' }]} />
        </div>
    )
}
