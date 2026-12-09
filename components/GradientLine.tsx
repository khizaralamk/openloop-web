import { LANDING } from '@/config/constants'

/**
 * The red to pink line from khizaralamk.com's hero (Plain.tsx HelloLine): same colours
 * (#e11d48 -> #f472b6), loop and thickness (about 10px at 1440px, scales with the hero). It enters
 * above the hero's top edge and leaves below its bottom edge, so no end caps show; the hero clips it.
 * It sits in the right part of the hero, away from the text. Drawn once on load.
 */
export function GradientLine() {
    return (
        <svg className="gline" viewBox="900 0 800 1070" preserveAspectRatio="xMaxYMid meet" aria-hidden>
            <defs>
                <linearGradient id="gl-g" gradientUnits="userSpaceOnUse" x1="1652" y1="0" x2="585" y2="1140">
                    <stop offset="0" stopColor="#e11d48" />
                    <stop offset="1" stopColor="#f472b6" />
                </linearGradient>
            </defs>
            <path
                pathLength={1}
                fill="none"
                stroke="url(#gl-g)"
                strokeWidth={LANDING.lineStrokePx}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M1652,-200 C1652,120 1650,300 1630,420 C1600,600 1530,733 1420,740 C1330,745 1250,680 1240,560 C1230,470 1270,392 1340,405 C1420,420 1420,565 1340,630 C1250,700 1100,760 1040,900 C1000,1000 1000,1100 1000,1300"
            />
        </svg>
    )
}
