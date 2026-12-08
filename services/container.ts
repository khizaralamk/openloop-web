import 'server-only'
import { createAgentService } from './agent'
import { appStoreClient } from './appstore-client'
import { createIntelligenceService } from './intelligence'
import { createOpenloopsRunner } from './openloops-runner'

/** Wires the real dependencies once per server process. Route handlers import from here. */
export const intelligenceService = createIntelligenceService({ client: appStoreClient })
export const agentService = createAgentService({ env: process.env, runner: createOpenloopsRunner })
