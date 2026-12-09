import { LINKS } from '@/config/constants'

const COLS = [
    { h: 'Package', links: [{ label: 'GitHub', href: LINKS.github }, { label: 'npm', href: LINKS.npm }, { label: 'Demo', href: '/demo' }, { label: 'Agent', href: '/agent' }] },
    { h: 'Khizar', links: [{ label: 'Dragonfly', href: LINKS.dragonfly }, { label: 'khizaralamk.com', href: LINKS.author }, { label: 'LinkedIn', href: LINKS.linkedin }] },
]

export function SiteFooter() {
    return (
        <footer className="ft">
            <div className="wrap">
                <div className="ft-top">
                    <div className="ft-me">
                        <p className="ft-name">Khizar Alam</p>
                        <p className="ft-bio">Built by Khizar Alam, maker of Dragonfly.</p>
                    </div>
                    {COLS.map((c) => (
                        <nav key={c.h} className="ft-col" aria-label={c.h}>
                            <p className="ft-h">{c.h}</p>
                            {c.links.map((l) => <a key={l.label} href={l.href}>{l.label}{l.href.startsWith('http') ? ' ↗' : ''}</a>)}
                        </nav>
                    ))}
                </div>
                <div className="ft-bar">
                    <span>© 2026 Khizar Alam</span>
                    <a href="#top">back to top ↑</a>
                </div>
            </div>
        </footer>
    )
}
