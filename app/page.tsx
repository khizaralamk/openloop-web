import { GridBackground } from '@/components/GridBackground'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { ProductShot } from '@/components/ProductShot'
import { SiteFooter } from '@/components/SiteFooter'
import { UseIt } from '@/components/UseIt'

export default function HomePage() {
    return (
        <div className="landing" id="top">
            <GridBackground />
            <Hero />
            <HowItWorks />
            <ProductShot />
            <UseIt />
            <SiteFooter />
        </div>
    )
}
