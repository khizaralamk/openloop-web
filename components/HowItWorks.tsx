import { DemoPreview } from './DemoPreview'
import { GrowOnScroll } from './GrowOnScroll'

const STEPS = [
    { title: 'Search an app', line: 'By name or App Store id. Dragonfly (6810873298) is the default.' },
    { title: 'World ratings in 155 countries', line: 'Ratings live per storefront; the tool adds them all up.' },
    { title: 'Competitors and complaints', line: 'Rivals from App Store search, rated in 30 big markets, reviews grouped into themes.' },
    { title: 'Your opening, or ask the agent', line: 'Short bullets on where to win, or an Openloops agent answers in chat.' },
]

export function HowItWorks() {
    return (
        <section className="lsec" id="how">
            <div className="land">
                <div className="eyebrow">How it works</div>
                <h2 style={{ marginTop: 10 }}>From one app id to a competitor brief.</h2>
                <ol className="howsteps">
                    {STEPS.map((s, i) => (
                        <li key={s.title}><span className="oi num">{i + 1}</span><span><b>{s.title}</b><span className="sub">{s.line}</span></span></li>
                    ))}
                </ol>
            </div>
            <div className="growwrap"><GrowOnScroll><DemoPreview /></GrowOnScroll></div>
        </section>
    )
}
