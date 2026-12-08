import { intelligenceService } from '@/services/container'
import { createIntelligenceHandler } from '@/services/stream'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export const GET = createIntelligenceHandler(intelligenceService)
