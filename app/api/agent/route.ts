import { agentService } from '@/services/container'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 120

export async function POST(request: Request) {
    const body = (await request.json().catch(() => ({}))) as { message?: unknown }
    const message = typeof body.message === 'string' ? body.message.slice(0, 2000) : ''
    return Response.json(await agentService.ask(message))
}
