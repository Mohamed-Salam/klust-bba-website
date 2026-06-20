import {
  BriefcaseBusiness,
  GraduationCap,
  Handshake,
  Network,
  Rocket,
  UserCheck,
} from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const REASONS = [
  {
    icon: BriefcaseBusiness,
    title: "Industry-Relevant Curriculum",
    description: "Content co-designed with employers to keep you job-ready.",
  },
  {
    icon: UserCheck,
    title: "Experienced Lecturers",
    description: "Learn from academics and practitioners with real industry insight.",
  },
  {
    icon: Rocket,
    title: "Internship Opportunities",
    description: "Gain hands-on experience with our network of partner companies.",
  },
  {
    icon: GraduationCap,
    title: "Career Development Support",
    description: "Dedicated career services, CV clinics, and interview coaching.",
  },
  {
    icon: Handshake,
    title: "Leadership Training",
    description: "Structured programmes to grow your confidence and influence.",
  },
  {
    icon: Network,
    title: "Networking Opportunities",
    description: "Connect with alumni, mentors, and industry leaders at every stage.",
  },
]

export function WhyChoose() {
  return (
    <section className="bg-secondary/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose This Programme"
          title="Built to Set You Apart"
          description="Everything about the BBA is designed to give you a competitive edge — academically, professionally, and personally."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-accent/50 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <reason.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
