export function UsageBadge({ usage }: { usage: string | null }) {
    if (!usage) return null
    return <span className="chip mono usage" title="Tokens · cost · model, from openloops/llmcalls">{usage}</span>
}
