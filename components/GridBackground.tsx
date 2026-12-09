import { LANDING } from '@/config/constants'

/** Thin, dim grid lines behind the top of the page, faded out with a mask. Decorative only. */
export function GridBackground() {
    return <div className="gridbg" style={{ backgroundSize: `${LANDING.gridCellPx}px ${LANDING.gridCellPx}px` }} aria-hidden />
}
