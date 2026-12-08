import Link from 'next/link'
import { LINKS } from '@/config/constants'
import { GradientLine } from './GradientLine'
import { Icon } from './Icon'

export function Hero() {
    return (
        <section className="hero">
            <GradientLine />
            <div className="land">
                <header className="topbar">
                    <Link className="brand" href="/" style={{ padding: 0 }}><i />openloops-appstore</Link>
                    <nav><Link href="/demo">Demo</Link><Link href="/agent">Agent</Link><a href={LINKS.github}>GitHub</a></nav>
                </header>
                <div className="hero-in">
                    <div className="eyebrow">Tools for Openloops agents</div>
                    <h1 style={{ marginTop: 14 }}>Know any app on the App Store.</h1>
                    <p>App Store tools for Openloops agents: worldwide ratings, reviews and competitors for any iOS app. No API key.</p>
                    <div className="ctas">
                        <Link className="btn p" href="/demo">Try the demo <Icon name="arrow" size={16} /></Link>
                        <a className="btn" href={LINKS.github}>View on GitHub</a>
                        <a className="btn" href={LINKS.npm}>npm</a>
                    </div>
                </div>
            </div>
        </section>
    )
}
