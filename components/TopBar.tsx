import Link from 'next/link'
import { LINKS } from '@/config/constants'

export function TopBar() {
    return (
        <header className="topbar">
            <div className="wrap">
                <Link className="brand" href="/"><i />openloops-appstore</Link>
                <nav>
                    <Link href="/demo">Demo</Link>
                    <Link href="/agent">Agent</Link>
                    <a className="opt" href={LINKS.github}>GitHub</a>
                </nav>
            </div>
        </header>
    )
}
