'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV = [
    { href: '/', label: 'Overview' },
    { href: '/demo', label: 'Demo' },
    { href: '/agent', label: 'Agent' },
]

/** One top bar for every page: logo left, pages right, the current one in ink. */
export function TopBar({ overlay = false }: { overlay?: boolean }) {
    const path = usePathname()
    return (
        <header className={`topbar${overlay ? ' overlay' : ''}`}>
            <div className="wrap">
                <Link className="brand" href="/"><i />openloops-appstore</Link>
                <nav>
                    {NAV.map((n) => <Link key={n.href} href={n.href} className={path === n.href ? 'cur' : undefined} aria-current={path === n.href ? 'page' : undefined}>{n.label}</Link>)}
                </nav>
            </div>
        </header>
    )
}
