import type { ProgressEvent } from '@/types/intelligence'
import type { IntelligenceService } from './intelligence'
import { DEFAULT_APP_ID } from '@/config/constants'

/** Builds the GET handler for /api/intelligence: an NDJSON stream of ProgressEvents. */
export function createIntelligenceHandler(service: Pick<IntelligenceService, 'run'>) {
    return async function GET(request: Request): Promise<Response> {
        const q = (new URL(request.url).searchParams.get('q') ?? DEFAULT_APP_ID).trim().slice(0, 100) || DEFAULT_APP_ID
        const encoder = new TextEncoder()
        const body = new ReadableStream<Uint8Array>({
            async start(controller) {
                const emit = (e: ProgressEvent) => controller.enqueue(encoder.encode(JSON.stringify(e) + '\n'))
                try {
                    const report = await service.run(q, emit)
                    emit({ type: 'result', report })
                } catch (error) {
                    emit({ type: 'error', message: error instanceof Error ? error.message : String(error) })
                } finally {
                    controller.close()
                }
            },
        })
        return new Response(body, { headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store' } })
    }
}
