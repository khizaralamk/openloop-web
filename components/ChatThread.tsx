import type { ChatTurn } from '@/types/agent'
import { Icon } from './Icon'
import { ToolCallRow } from './ToolCallRow'
import { UsageBadge } from './UsageBadge'

export function ChatThread({ turns }: { turns: ChatTurn[] }) {
    return (
        <div className="thread">
            {turns.map((t) => (
                <div key={t.id} className="turn">
                    <div className="bubble me">{t.question}</div>
                    {t.reply === null ? <div className="bubble bot thinking">Thinking and calling tools…</div> : null}
                    {t.reply?.kind === 'answer' ? (
                        <div className="bubble bot">
                            {t.reply.toolCalls.length ? <div className="tools">{t.reply.toolCalls.map((c, i) => <ToolCallRow key={i} call={c} />)}</div> : null}
                            <div className="answer">{t.reply.answer}</div>
                            <UsageBadge usage={t.reply.usage} />
                        </div>
                    ) : null}
                    {t.reply?.kind === 'blocked' ? (
                        <div className="bubble bot blocked"><span className="row" style={{ gap: 8 }}><Icon name="shield" size={16} /><b>Blocked by the secret guard</b></span><p>{t.reply.message}</p></div>
                    ) : null}
                    {t.reply?.kind === 'no-key' || t.reply?.kind === 'error' ? <div className="bubble bot notice err">{t.reply.message}</div> : null}
                </div>
            ))}
        </div>
    )
}
