import { describe, expect, it } from 'vitest'
import { countryName, daysSince, formatAgo, formatCompact, formatCount, formatRating, percent } from '@/lib/format'

const now = new Date('2026-12-09T00:00:00Z')

describe('format', () => {
    it('formats numbers', () => {
        expect(formatCount(12345)).toBe('12,345')
        expect(formatCompact(999)).toBe('999')
        expect(formatCompact(1234)).toBe('1.2K')
        expect(formatCompact(2_000_000)).toBe('2M')
        expect(formatRating(null)).toBe('–')
        expect(formatRating(4.66)).toBe('4.7')
        expect(percent(1, 3)).toBe(33.3)
        expect(percent(1, 0)).toBe(0)
    })
    it('formats dates', () => {
        expect(daysSince('nope', now)).toBeNull()
        expect(formatAgo('2026-12-09T00:00:00Z', now)).toBe('today')
        expect(formatAgo('2026-12-08T00:00:00Z', now)).toBe('1 day ago')
        expect(formatAgo('2026-09-01T00:00:00Z', now)).toBe('3 months ago')
        expect(formatAgo('2019-01-01T00:00:00Z', now)).toBe('7 years ago')
    })
    it('names countries', () => {
        expect(countryName('gb')).toBe('United Kingdom')
    })
})
