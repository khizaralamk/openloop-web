/** Scroll progress 0..1 of an element entering the viewport: 0 when its top hits the bottom edge, 1 after `span` of the viewport. */
export function growProgress(top: number, viewportHeight: number, span: number): number {
    const p = (viewportHeight - top) / (viewportHeight * span)
    return Math.min(1, Math.max(0, p))
}

/** Smoothstep easing so the growth starts and lands softly. */
export function ease(p: number): number {
    return p * p * (3 - 2 * p)
}
