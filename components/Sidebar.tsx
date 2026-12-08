'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon, type IconName } from './Icon'

const NAV: Array<{ href: string; title: string; line: string; icon: IconName }> = [
    { href: '/', title: 'Overview', line: 'What the package does', icon: 'home' },
    { href: '/demo', title: 'App Store intelligence', line: 'Ratings, rivals, complaints', icon: 'chart' },
    { href: '/agent', title: 'Ask the agent', line: 'Openloops agent + tools', icon: 'chat' },
]

export function Sidebar() {
    const path = usePathname()
    return (
        <aside className="side">
            <Link className="brand" href="/"><i />openloops-appstore</Link>
            <div className="sl">Demos</div>
            {NAV.map((n) => (
                <Link key={n.href} href={n.href} className={`nav${path === n.href ? ' on' : ''}`}>
                    <Icon name={n.icon} />
                    <span><b>{n.title}</b><span>{n.line}</span></span>
                </Link>
            ))}
        </aside>
    )
}
