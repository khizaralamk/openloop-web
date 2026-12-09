import { LANDING } from '@/config/constants'

/**
 * The red to pink line from khizaralamk.com's hero (Plain.tsx HelloLine): same path and colours
 * (#e11d48 -> #f472b6). Here the viewBox holds the whole path ("meet", not "slice") and the SVG
 * sits above the section borders, so nothing is cut off. The stroke keeps a fixed pixel width
 * (non-scaling-stroke) so it stays medium at any window size. Drawn once on load.
 */
export function GradientLine() {
    return (
        <svg className="gline" viewBox="560 -40 1140 1200" preserveAspectRatio="xMaxYMin meet" aria-hidden>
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
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M1652,0 C1652,160 1650,300 1630,420 C1600,600 1530,733 1420,740 C1330,745 1250,680 1240,560 C1230,470 1270,392 1340,405 C1420,420 1420,565 1340,630 C1250,700 1100,730 900,760 C700,790 600,900 600,1120"
            />
        </svg>
    )
}
