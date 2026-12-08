import { AgentChat } from '@/components/AgentChat'
import { Sidebar } from '@/components/Sidebar'
import { hasModelKey } from '@/services/agent'

export const metadata = { title: 'Ask the agent · openloops-appstore' }
export const dynamic = 'force-dynamic'

export default function AgentPage() {
    // Only a boolean crosses to the client; the key itself never leaves the server.
    const hasKey = hasModelKey(process.env)
    return (
        <div className="shell">
            <Sidebar />
            <main className="main">
                <div className="eyebrow">02 · Ask the agent</div>
                <h1 style={{ marginTop: 8 }}>An Openloops agent with App Store tools</h1>
                <p className="sub">The server runs <code>openloops</code> with <code>appStoreTools</code> and <code>blockSecretsGuard</code>. You see each tool it called, the answer, and what it cost.</p>
                <AgentChat hasKey={hasKey} />
            </main>
        </div>
    )
}
