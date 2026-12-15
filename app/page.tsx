import { Banner } from "@/components/banner"
import { CategorySection } from "@/components/category-section"
import { FeaturedServicesSection } from "@/components/featured-services-section"
import { HowItWorksSection } from "@/components/how-it-works-section"

export default function Page() {
  return (
    <>
      <Banner />
      <FeaturedServicesSection />
      <CategorySection />
      <HowItWorksSection />
    </>
  )
}
