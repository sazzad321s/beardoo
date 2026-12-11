import { Banner } from "@/components/banner"
import { CategorySection } from "@/components/category-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <Banner />
      <CategorySection />
      <HowItWorksSection />
      <SiteFooter />
    </>
  )
}
