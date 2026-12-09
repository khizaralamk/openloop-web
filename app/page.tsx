import { GridBackground } from '@/components/GridBackground'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { SiteFooter } from '@/components/SiteFooter'
import { ToolGrid } from '@/components/ToolGrid'

export default function HomePage() {
    return (
        <div className="landing">
            <GridBackground />
            <Hero />
            <HowItWorks />
            <ToolGrid>
                <SiteFooter />
            </ToolGrid>
        </div>
    )
}
