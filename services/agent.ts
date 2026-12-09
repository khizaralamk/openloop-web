import 'server-only'
import { GEMINI_FALLBACK_MODEL } from '@/config/constants'
import type { AgentReply, ToolCall } from '@/types/agent'

/** What the service needs from the environment. Injected so tests never touch real keys. */
export interface ModelEnv {
    ANTHROPIC_API_KEY?: string
    GEMINI_API_KEY?: string
    LLM_FALLBACK_PROVIDER?: string
    LLM_FALLBACK_MODEL?: string
    [name: string]: string | undefined
}

/** Result of one agent run, reduced to the plain data the page shows. */
export interface RunOutput {
    answer?: string
    blockedReply?: string
    toolCalls: ToolCall[]
    usage: string | null
    /** The reason Openloops gives when a run fails (provider/model errors). Never contains keys. */
    error?: string
}

export type AgentRunner = (message: string) => Promise<RunOutput>

export const NO_KEY_MESSAGE =
    'No model key is set. Put ANTHROPIC_API_KEY or GEMINI_API_KEY (free tier) in .env.local and restart `npm run dev`.'

export const NO_DB_MESSAGE =
    'The agent needs a database on the live site. Set OPENLOOPS_DB_URI (a free MongoDB Atlas cluster works).'

/** The in-memory MongoDB fallback downloads a binary into the home folder, which serverless hosts do not allow. */
export function needsDatabase(env: ModelEnv): boolean {
    return !env.OPENLOOPS_DB_URI && Boolean(env.VERCEL || env.NODE_ENV === 'production')
}

export function hasModelKey(env: ModelEnv): boolean {
    return Boolean(env.ANTHROPIC_API_KEY || env.GEMINI_API_KEY)
}

/** Same rule as examples/agent.ts: with only a Gemini key, use Gemini as the provider. */
export function applyModelFallback(env: ModelEnv): string | null {
    if (env.ANTHROPIC_API_KEY || !env.GEMINI_API_KEY) return null
    env.LLM_FALLBACK_PROVIDER ??= 'google'
    env.LLM_FALLBACK_MODEL ??= GEMINI_FALLBACK_MODEL
    return env.LLM_FALLBACK_MODEL
}

export function createAgentService({ env, runner }: { env: ModelEnv; runner: () => Promise<AgentRunner> }) {
    let ready: Promise<AgentRunner> | null = null

    async function ask(message: string): Promise<AgentReply> {
        const text = message.trim()
        if (!text) return { kind: 'error', message: 'Ask a question first.' }
        if (!hasModelKey(env)) return { kind: 'no-key', message: NO_KEY_MESSAGE }
        if (needsDatabase(env)) return { kind: 'no-key', message: NO_DB_MESSAGE }
        applyModelFallback(env)
        try {
            ready ??= runner()
            const run = await ready
            const out = await run(text)
            if (out.answer) return { kind: 'answer', answer: out.answer, toolCalls: out.toolCalls, usage: out.usage }
            if (out.blockedReply) return { kind: 'blocked', message: out.blockedReply }
            if (out.error) console.error('[agent] run failed:', out.error)
            return { kind: 'error', message: out.error ? `The agent did not answer: ${out.error}` : 'The agent did not answer. Check the server log (401/403 = wrong key, 404 = model not available to your key).' }
        } catch (error) {
            ready = null
            return { kind: 'error', message: error instanceof Error ? error.message : String(error) }
        }
    }

    return { ask }
}

export type AgentService = ReturnType<typeof createAgentService>

const HIDDEN_TOOLS = new Set(['respond', 'ask_user', 'search_tools'])

/** Reads the tool calls from a chat's tasks (each task keeps its actions). */
export function toolCallsFromChat(chat: { tasks?: Array<{ actions?: Array<{ name?: string; args?: Record<string, unknown>; status?: string; startedAt?: Date; completedAt?: Date }> }> } | null | undefined): ToolCall[] {
    const calls: ToolCall[] = []
    for (const task of chat?.tasks ?? []) {
        for (const a of task.actions ?? []) {
            if (!a.name || HIDDEN_TOOLS.has(a.name)) continue
            const ms = a.startedAt && a.completedAt ? new Date(a.completedAt).getTime() - new Date(a.startedAt).getTime() : null
            calls.push({
                name: a.name,
                args: a.args ?? {},
                status: a.status === 'completed' ? 'completed' : a.status === 'failed' ? 'failed' : 'pending',
                durationMs: ms,
            })
        }
    }
    return calls
}
