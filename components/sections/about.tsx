import {
  Award,
  BarChart3,
  Lightbulb,
  MessageSquare,
  Target,
  Users,
} from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const FEATURES = [
  {
    icon: Users,
    title: "Leadership Development",
    description:
      "Build the confidence and people-skills to lead teams, manage projects, and inspire others.",
  },
  {
    icon: Lightbulb,
    title: "Entrepreneurship Skills",
    description:
      "Turn ideas into ventures with practical training in innovation, startups, and business modelling.",
  },
  {
    icon: Award,
    title: "Industry-Relevant Curriculum",
    description:
      "Learn from a syllabus shaped by real employers and current market demands.",
  },
  {
    icon: MessageSquare,
    title: "Professional Communication",
    description:
      "Master presentations, negotiation, and business writing for the modern workplace.",
  },
  {
    icon: Target,
    title: "Strategic Thinking",
    description:
      "Analyse complex problems and make sound, data-informed decisions under pressure.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    description:
      "Interpret data, spot trends, and translate numbers into actionable business strategy.",
  },
]

export function About() {
  return (
    <section id="about" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About the Programme"
          title="Bachelor of Business Administration (BBA)"
          description="The BBA programme equips students with knowledge in management, marketing, entrepreneurship, finance, and organizational leadership. It develops the critical thinking, communication, and decision-making skills needed in today's competitive business environment."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
