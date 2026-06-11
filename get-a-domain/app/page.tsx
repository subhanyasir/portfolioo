import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Work } from "@/components/work"
import { Videos } from "@/components/videos"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <Videos />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
