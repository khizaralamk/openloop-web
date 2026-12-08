/**
 * The red to pink line from khizaralamk.com's hero (Plain.tsx HelloLine): same path, colours
 * (#e11d48 -> #f472b6) and thickness (44 in a 1714 x 1070 frame). Drawn once from its top end
 * with a calm CSS stroke animation; reduced motion shows it finished.
 */
export function GradientLine() {
    return (
        <svg className="gline" viewBox="0 0 1714 1070" preserveAspectRatio="xMidYMid slice" aria-hidden>
            <defs>
                <linearGradient id="gl-g" gradientUnits="userSpaceOnUse" x1="1652" y1="-200" x2="585" y2="1260">
                    <stop offset="0" stopColor="#e11d48" />
                    <stop offset="1" stopColor="#f472b6" />
                </linearGradient>
            </defs>
            <path
                pathLength={1}
                fill="none"
                stroke="url(#gl-g)"
                strokeWidth="44"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M1652,-200 C1652,120 1650,300 1630,420 C1600,600 1530,733 1420,740 C1330,745 1250,680 1240,560 C1230,470 1270,392 1340,405 C1420,420 1420,565 1340,630 C1250,700 1100,730 900,760 C600,800 585,980 585,1260"
            />
        </svg>
    )
}
