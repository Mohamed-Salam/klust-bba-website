import { BookOpen, CalendarHeart, Lightbulb, Quote, Sparkles } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const EXPERIENCE_CARDS = [
  {
    icon: BookOpen,
    title: "Academic Experience",
    items: ["Interactive lectures", "Group projects", "Presentations"],
  },
  {
    icon: CalendarHeart,
    title: "Campus Life",
    items: ["Student clubs", "Events", "Sports and activities"],
  },
  {
    icon: Lightbulb,
    title: "What I Wish I Knew Before Joining",
    items: [
      "Time management matters",
      "Participate in activities",
      "Build professional networks early",
    ],
  },
  {
    icon: Sparkles,
    title: "Student Tips",
    items: [
      "Attend all classes",
      "Join business competitions",
      "Build your LinkedIn profile",
    ],
  },
]

const TESTIMONIALS = [
  {
    name: "Aisyah Rahman",
    role: "Final Year, BBA",
    initials: "AR",
    quote:
      "The group projects pushed me out of my comfort zone. I walked into my internship already knowing how to lead a team and pitch ideas confidently.",
  },
  {
    name: "Daniel Tan",
    role: "Year 2, BBA",
    initials: "DT",
    quote:
      "Joining the business club was the best decision I made. The networking events connected me with mentors who genuinely shaped my career goals.",
  },
  {
    name: "Priya Kumar",
    role: "BBA Graduate, 2024",
    initials: "PK",
    quote:
      "The curriculum is so practical. The analytics and strategy modules are exactly what my employer expected from day one.",
  },
]

export function StudentExperience() {
  return (
    <section id="experience" className="bg-primary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          invert
          eyebrow="Student Experience"
          title="Life as a BBA Student"
          description="Hear what life is really like — from the classroom to campus events — and the lessons our students wish they knew sooner."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur-sm transition-colors hover:bg-primary-foreground/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <card.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-primary-foreground">
                {card.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-primary-foreground/75"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((person) => (
            <figure
              key={person.name}
              className="flex flex-col rounded-2xl bg-card p-7 shadow-lg"
            >
              <Quote className="h-8 w-8 text-accent" />
              <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-foreground/80">
                {person.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">
                  {person.initials}
                </span>
                <span>
                  <span className="block font-semibold text-foreground">
                    {person.name}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {person.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
