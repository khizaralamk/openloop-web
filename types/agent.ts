export interface ToolCall {
    name: string
    args: Record<string, unknown>
    status: 'completed' | 'failed' | 'pending'
    durationMs: number | null
}

export type AgentReply =
    | { kind: 'answer'; answer: string; toolCalls: ToolCall[]; usage: string | null }
    | { kind: 'blocked'; message: string }
    | { kind: 'no-key'; message: string }
    | { kind: 'error'; message: string }

export interface ChatTurn {
    id: string
    question: string
    reply: AgentReply | null
}
