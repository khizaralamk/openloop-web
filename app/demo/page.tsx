import { IntelligenceDashboard } from '@/components/IntelligenceDashboard'
import { Sidebar } from '@/components/Sidebar'

export const metadata = { title: 'App Store intelligence · openloops-appstore' }

export default function DemoPage() {
    return (
        <div className="shell">
            <Sidebar />
            <main className="main"><IntelligenceDashboard /></main>
        </div>
    )
}
