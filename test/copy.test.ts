import { describe, expect, it, vi } from 'vitest'
import { copyText } from '@/lib/copy'

describe('copyText', () => {
    it('writes the exact text to the clipboard', async () => {
        const writeText = vi.fn(async () => {})
        expect(await copyText('npm install openloops-appstore openloops nanosaas', { writeText })).toBe(true)
        expect(writeText).toHaveBeenCalledWith('npm install openloops-appstore openloops nanosaas')
    })

    it('returns false when there is no clipboard and no document', async () => {
        expect(await copyText('x', undefined, undefined)).toBe(false)
    })

    it('falls back to a hidden textarea when the Clipboard API fails', async () => {
        const area = { value: '', style: {} as Record<string, string>, setAttribute: vi.fn(), select: vi.fn() }
        const doc = { createElement: vi.fn(() => area), body: { appendChild: vi.fn(), removeChild: vi.fn() }, execCommand: vi.fn(() => true) }
        const ok = await copyText('hello', { writeText: async () => { throw new Error('denied') } }, doc as unknown as Document)
        expect(ok).toBe(true)
        expect(area.value).toBe('hello')
        expect(doc.execCommand).toHaveBeenCalledWith('copy')
    })
})
