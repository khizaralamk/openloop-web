import { describe, expect, it } from 'vitest'
import { ease, growProgress } from '@/lib/grow'

describe('growProgress', () => {
    it('goes from 0 below the fold to 1 after the span', () => {
        expect(growProgress(1000, 1000, 0.7)).toBe(0)
        expect(growProgress(650, 1000, 0.7)).toBe(0.5)
        expect(growProgress(0, 1000, 0.7)).toBe(1)
        expect(ease(0.5)).toBe(0.5)
    })
})
