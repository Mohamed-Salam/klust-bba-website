import { ApplyDialogProvider } from "@/components/apply-dialog"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { EntryRequirements } from "@/components/sections/entry-requirements"
import { CourseStructure } from "@/components/sections/course-structure"
import { StudentExperience } from "@/components/sections/student-experience"
import { Careers } from "@/components/sections/careers"
import { WhyChoose } from "@/components/sections/why-choose"
import { Gallery } from "@/components/sections/gallery"
import { Contact } from "@/components/sections/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <ApplyDialogProvider>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <EntryRequirements />
        <CourseStructure />
        <StudentExperience />
        <Careers />
        <WhyChoose />
        <Gallery />
        <Contact />
      </main>
      <SiteFooter />
    </ApplyDialogProvider>
  )
}
