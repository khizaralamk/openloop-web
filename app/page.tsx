import { GridBackground } from '@/components/GridBackground'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { ProductShot } from '@/components/ProductShot'
import { SiteFooter } from '@/components/SiteFooter'
import { UseIt } from '@/components/UseIt'
import { Wiring } from '@/components/Wiring'

export default function HomePage() {
    return (
        <div className="landing" id="top">
            <GridBackground />
            <Hero />
            <HowItWorks />
            <Wiring />
            <ProductShot />
            <UseIt />
            <SiteFooter />
        </div>
    )
}
