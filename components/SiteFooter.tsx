import { LINKS } from '@/config/constants'

export function SiteFooter() {
    return (
        <footer className="land lfoot" style={{ width: '100%' }}>
            <span>Built by <a href={LINKS.author}>Khizar Alam</a>, maker of <a href={LINKS.dragonfly}>Dragonfly</a>.</span>
            <nav><a href={LINKS.github}>GitHub</a><a href={LINKS.npm}>npm</a><a href="/demo">Demo</a><a href="/agent">Agent</a></nav>
        </footer>
    )
}
