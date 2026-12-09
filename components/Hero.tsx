import Link from 'next/link'
import { DEMO_FACTS, LINKS } from '@/config/constants'
import { GradientLine } from './GradientLine'
import { TopBar } from './TopBar'

export function Hero() {
    return (
        <section className="panel hero">
            <GradientLine />
            <TopBar overlay />
            <div className="wrap">
                <h1 className="display">Know any app on the App Store.</h1>
                <p className="lede">Dragonfly has {DEMO_FACTS.worldRatings} ratings worldwide. The US store shows {DEMO_FACTS.usRatings}. This finds the other {DEMO_FACTS.worldRatings - DEMO_FACTS.usRatings}, plus the reviews and the competitors, as tools for an Openloops agent.</p>
                <div className="act">
                    <Link className="btn p" href="/demo">Try the demo</Link>
                    <a className="tlink" href={LINKS.github}>GitHub ↗</a>
                    <a className="tlink" href={LINKS.npm}>npm ↗</a>
                </div>
            </div>
        </section>
    )
}
