import { describe, expect, it, vi } from 'vitest'
import { applyModelFallback, createAgentService, NO_DB_MESSAGE, NO_KEY_MESSAGE, needsDatabase, toolCallsFromChat } from '@/services/agent'

describe('agent service', () => {
    it('says how to add a key when none is set, without starting the agent', async () => {
        const runner = vi.fn()
        const reply = await createAgentService({ env: {}, runner }).ask('hi')
        expect(reply).toEqual({ kind: 'no-key', message: NO_KEY_MESSAGE })
        expect(runner).not.toHaveBeenCalled()
    })

    it('asks for a database on serverless hosts instead of starting in-memory MongoDB', async () => {
        const runner = vi.fn()
        const reply = await createAgentService({ env: { GEMINI_API_KEY: 'x', VERCEL: '1' }, runner }).ask('hi')
        expect(reply).toEqual({ kind: 'no-key', message: NO_DB_MESSAGE })
        expect(runner).not.toHaveBeenCalled()
        expect(needsDatabase({ NODE_ENV: 'production' })).toBe(true)
        expect(needsDatabase({ NODE_ENV: 'production', OPENLOOPS_DB_URI: 'mongodb://x' })).toBe(false)
        expect(needsDatabase({ NODE_ENV: 'development' })).toBe(false)
    })

    it('uses Gemini when only a Gemini key is set', () => {
        const env: Record<string, string | undefined> = { GEMINI_API_KEY: 'x' }
        expect(applyModelFallback(env)).toBe('gemini-3.5-flash-lite')
        expect(env.LLM_FALLBACK_PROVIDER).toBe('google')
        expect(applyModelFallback({ ANTHROPIC_API_KEY: 'x' })).toBeNull()
    })

    it('returns answers, tool calls and usage, and builds the agent once', async () => {
        const run = vi.fn(async () => ({ answer: 'ok', toolCalls: [{ name: 'app_store_search', args: { term: 'x' }, status: 'completed' as const, durationMs: 10 }], usage: '10 tokens · $0.0001 · m' }))
        const runner = vi.fn(async () => run)
        const service = createAgentService({ env: { GEMINI_API_KEY: 'x' }, runner })
        expect(await service.ask('q')).toMatchObject({ kind: 'answer', answer: 'ok', usage: '10 tokens · $0.0001 · m' })
        await service.ask('q2')
        expect(runner).toHaveBeenCalledTimes(1)
    })

    it('shows guard replies as blocked', async () => {
        const service = createAgentService({ env: { GEMINI_API_KEY: 'x' }, runner: async () => async () => ({ blockedReply: 'secret!', toolCalls: [], usage: null }) })
        expect(await service.ask('my key is sk-...')).toEqual({ kind: 'blocked', message: 'secret!' })
    })

    it('reads tool calls from chat tasks and hides native tools', () => {
        const t0 = new Date(0), t1 = new Date(1500)
        const calls = toolCallsFromChat({ tasks: [{ actions: [{ name: 'app_store_reviews', args: { appId: '1' }, status: 'completed', startedAt: t0, completedAt: t1 }, { name: 'respond', status: 'completed' }] }] })
        expect(calls).toEqual([{ name: 'app_store_reviews', args: { appId: '1' }, status: 'completed', durationMs: 1500 }])
    })
})
