import { AgentChat } from '@/components/AgentChat'
import { TopBar } from '@/components/TopBar'
import { hasModelKey } from '@/services/agent'

export const metadata = { title: 'Ask the agent · openloops-appstore' }
export const dynamic = 'force-dynamic'

export default function AgentPage() {
    // Only a boolean crosses to the client; the key itself never leaves the server.
    const hasKey = hasModelKey(process.env)
    return (
        <>
            <TopBar />
            <main className="wrap page chatpage">
                <h1 className="ptitle">Ask the agent.</h1>
                <p className="psub">An Openloops agent with the App Store tools and the secret guard. You see each tool it calls, the answer and what it cost.</p>
                <AgentChat hasKey={hasKey} />
            </main>
        </>
    )
}
