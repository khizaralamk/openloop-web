/* eslint-disable @next/next/no-img-element -- a static screenshot from public/ */
import { DEMO_FACTS, SITE } from '@/config/constants'
import { GrowOnScroll } from './GrowOnScroll'

/** A real screenshot of /demo on Dragonfly, in a plain browser frame, . */
export function ProductShot() {
    return (
        <section className="panel" id="demo">
            <div className="wrap">
                <h2 className="kicker">The demo, run on Dragonfly on {DEMO_FACTS.date}.</h2>
                <div className="growwrap">
                    <GrowOnScroll>
                        <div className="frame">
                            <div className="frame-bar"><i /><i /><i /><span>{SITE.demoLabel}</span></div>
                            <img src="/demo-dragonfly.png" alt="The demo page for Dragonfly: 5.0 from 16 ratings in 10 countries, and a table of 8 competitors" width={2320} height={2000} />
                        </div>
                    </GrowOnScroll>
                </div>
            </div>
        </section>
    )
}
