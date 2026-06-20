import {
  Briefcase,
  Calculator,
  ClipboardList,
  Landmark,
  LineChart,
  Megaphone,
  MessagesSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UsersRound,
} from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const YEARS = [
  {
    year: "Year 1",
    subtitle: "Foundations of Business",
    subjects: [
      { icon: ClipboardList, name: "Principles of Management" },
      { icon: MessagesSquare, name: "Business Communication" },
      { icon: LineChart, name: "Microeconomics" },
      { icon: Calculator, name: "Accounting Fundamentals" },
    ],
  },
  {
    year: "Year 2",
    subtitle: "Core Disciplines",
    subjects: [
      { icon: Megaphone, name: "Marketing Management" },
      { icon: UsersRound, name: "Human Resource Management" },
      { icon: TrendingUp, name: "Business Statistics" },
      { icon: Landmark, name: "Financial Management" },
    ],
  },
  {
    year: "Year 3",
    subtitle: "Specialisation & Practice",
    subjects: [
      { icon: Scale, name: "Strategic Management" },
      { icon: Sparkles, name: "Entrepreneurship" },
      { icon: ShieldCheck, name: "Business Ethics" },
      { icon: Briefcase, name: "Internship" },
    ],
  },
]

export function CourseStructure() {
  return (
    <section id="courses" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Course Structure"
          title="Your 3-Year Roadmap"
          description="A progressive curriculum that takes you from business fundamentals to strategic leadership and real-world experience."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {YEARS.map((year, index) => (
            <div key={year.year} className="relative">
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent font-heading text-lg font-bold text-accent-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-primary">
                      {year.year}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {year.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {year.subjects.map((subject) => (
                    <li
                      key={subject.name}
                      className="flex items-center gap-3 rounded-lg bg-secondary/60 px-4 py-3 text-sm font-medium text-foreground"
                    >
                      <subject.icon className="h-5 w-5 shrink-0 text-primary" />
                      {subject.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
