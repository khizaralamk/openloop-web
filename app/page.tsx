import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { SiteFooter } from '@/components/SiteFooter'
import { ToolGrid } from '@/components/ToolGrid'

export default function HomePage() {
    return (
        <>
            <Hero />
            <HowItWorks />
            <ToolGrid />
            <SiteFooter />
        </>
    )
}
