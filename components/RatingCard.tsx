import type { AppHeader, WorldSummary } from '@/types/intelligence'
import { formatAgo, formatCount, formatRating } from '@/lib/format'
import { AppIcon } from './AppIcon'

export function RatingCard({ app, world, noRatingsMessage }: { app: AppHeader; world: WorldSummary; noRatingsMessage: string | null }) {
    return (
        <div className="card">
            <div className="row">
                <AppIcon src={app.icon} name={app.name} />
                <div>
                    <h2><a href={app.url} target="_blank" rel="noreferrer">{app.name}</a></h2>
                    <div className="sub" style={{ margin: '2px 0 0', fontSize: 13 }}>{app.developer} · {app.genre} · {app.price}</div>
                </div>
            </div>
            {noRatingsMessage ? (
                <p className="notice" style={{ marginTop: 28 }}>{noRatingsMessage}</p>
            ) : (
                <div className="row" style={{ marginTop: 28, alignItems: 'flex-end', gap: 16 }}>
                    <span className="big num">{formatRating(world.average)}</span>
                    <span className="sub" style={{ margin: '0 0 4px' }}>worldwide · {formatCount(world.total)} ratings · {world.byCountry.length} of {world.countriesChecked} countries</span>
                </div>
            )}
            <div className="facts">
                <div><div className="eyebrow">Version</div><p>{app.version}</p></div>
                <div><div className="eyebrow">Updated</div><p>{formatAgo(app.lastUpdated)}</p></div>
                <div><div className="eyebrow">App id</div><p className="mono">{app.id}</p></div>
            </div>
        </div>
    )
}
