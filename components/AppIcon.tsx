/* eslint-disable @next/next/no-img-element -- Apple artwork URLs, shown as is */
export function AppIcon({ src, name, small }: { src: string | null; name: string; small?: boolean }) {
    const cls = small ? 'appicon sm' : 'appicon'
    const size = small ? 28 : 56
    if (!src) return <span className={cls} aria-hidden />
    return <img className={cls} src={src} alt={`${name} app icon`} width={size} height={size} loading="lazy" />
}
