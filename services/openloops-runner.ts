import 'server-only'
import { AGENT_PROFILE, DEMO_USER_ID } from '@/config/constants'
import type { AgentRunner } from './agent'
import { toolCallsFromChat } from './agent'

/**
 * Builds the real Openloops agent once per server process, the same way examples/agent.ts does:
 * in-memory MongoDB when OPENLOOPS_DB_URI is unset (local dev only; the service refuses earlier in production), a demo actor with an inline profile,
 * the App Store tools and the secret guard. Everything is imported lazily because openloops
 * reads its configuration from the environment on first use.
 */
export async function createOpenloopsRunner(): Promise<AgentRunner> {
    if (!process.env.OPENLOOPS_DB_URI) {
        const { MongoMemoryServer } = await import('mongodb-memory-server-core')
        const memory = await MongoMemoryServer.create()
        process.env.OPENLOOPS_DB_URI = memory.getUri()
    }

    const { Actor, configure } = await import('nanosaas/common')
    const { Agent } = await import('openloops/core')
    const { AgiLoop } = await import('openloops/loops')
    const { getLLMUsageByChat } = await import('openloops/llmcalls')
    const { appStoreTools, blockSecretsGuard, formatUsage } = await import('openloops-appstore')

    configure({ appName: 'openloops' })
    const claims = Actor.fromClaims({ userId: DEMO_USER_ID })
    if (!claims) throw new Error('Could not create the demo actor')
    const actor = claims.withProfile({ _id: DEMO_USER_ID, firstName: 'Demo', preferences: { timezone: 'UTC', language: 'en' } })

    const agent = new Agent({ loop: new AgiLoop(), guards: [blockSecretsGuard], identity: AGENT_PROFILE.identity, productInfo: AGENT_PROFILE.productInfo })
    for (const tool of appStoreTools) agent.addTool(tool)

    return async (message: string) => {
        const result = await agent.run({ input: { message }, actor })
        const chat = result.data
        const last = chat?.messages?.at(-1)
        const answer = chat?.lastAnswer
        const usage = answer ? formatUsage(await getLLMUsageByChat({ chatId: String(chat!._id), actor })) : null
        const failure = (result as { error?: unknown; errorCode?: unknown })
        return {
            answer,
            error: failure.error ? String(failure.error) : undefined,
            blockedReply: last?.role === 'assistant' && last.source === 'harness' ? last.content : undefined,
            toolCalls: toolCallsFromChat(chat as never),
            usage,
        }
    }
}
