import type { ToolCall } from '@/types/agent'
import { Icon } from './Icon'

export function ToolCallRow({ call }: { call: ToolCall }) {
    const args = Object.entries(call.args).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(', ')
    return (
        <div className={`toolrow ${call.status}`}>
            <Icon name="tool" size={14} />
            <code>{call.name}</code>
            <span className="targs mono">{args}</span>
            <span className="tstat">{call.status}{call.durationMs !== null ? ` · ${(call.durationMs / 1000).toFixed(1)}s` : ''}</span>
        </div>
    )
}
