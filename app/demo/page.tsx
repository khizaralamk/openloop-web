import { IntelligenceDashboard } from '@/components/IntelligenceDashboard'
import { TopBar } from '@/components/TopBar'

export const metadata = { title: 'Check any app · openloops-appstore' }

export default function DemoPage() {
    return (
        <>
            <TopBar />
            <main className="wrap page"><IntelligenceDashboard /></main>
        </>
    )
}
