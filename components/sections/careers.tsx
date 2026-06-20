import { SectionHeading } from "@/components/section-heading"

const CAREERS = [
  {
    role: "Business Analyst",
    description: "Evaluate processes and data to recommend smarter business decisions.",
    skills: ["Data analysis", "Problem solving", "Reporting"],
  },
  {
    role: "Marketing Executive",
    description: "Plan and run campaigns that build brands and drive customer growth.",
    skills: ["Branding", "Digital marketing", "Creativity"],
  },
  {
    role: "Human Resource Officer",
    description: "Manage recruitment, talent, and workplace culture across the organisation.",
    skills: ["Communication", "Empathy", "Organisation"],
  },
  {
    role: "Operations Manager",
    description: "Oversee day-to-day operations to maximise efficiency and quality.",
    skills: ["Logistics", "Leadership", "Process design"],
  },
  {
    role: "Entrepreneur",
    description: "Launch and scale your own venture from idea to sustainable business.",
    skills: ["Innovation", "Risk-taking", "Resilience"],
  },
  {
    role: "Project Coordinator",
    description: "Keep projects on track by aligning teams, timelines, and budgets.",
    skills: ["Planning", "Coordination", "Time management"],
  },
  {
    role: "Sales Manager",
    description: "Lead sales teams and strategies to hit revenue and growth targets.",
    skills: ["Negotiation", "Persuasion", "Relationship building"],
  },
  {
    role: "Business Development Executive",
    description: "Identify new markets and partnerships to expand the business.",
    skills: ["Networking", "Strategy", "Market research"],
  },
]

const SALARY_GROWTH = [
  { stage: "Entry Level", years: "0–2 yrs", value: 38, label: "RM 3,000+" },
  { stage: "Mid Level", years: "3–5 yrs", value: 60, label: "RM 5,500+" },
  { stage: "Senior Level", years: "6–9 yrs", value: 82, label: "RM 9,000+" },
  { stage: "Management", years: "10+ yrs", value: 100, label: "RM 15,000+" },
]

export function Careers() {
  return (
    <section id="careers" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Opportunities"
          title="Career Pathways After Graduation"
          description="A BBA opens doors across every industry. Here are some of the most popular roles our graduates step into."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAREERS.map((career) => (
            <div
              key={career.role}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg"
            >
              <h3 className="font-heading text-lg font-semibold text-primary">
                {career.role}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {career.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {career.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Salary Growth Over Time
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Indicative monthly earning potential for BBA graduates as they
              progress through their careers in Malaysia.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 items-end gap-6 sm:grid-cols-4">
            {SALARY_GROWTH.map((tier) => (
              <div key={tier.stage} className="flex flex-col items-center">
                <span className="mb-2 font-heading text-lg font-bold text-primary">
                  {tier.label}
                </span>
                <div className="flex h-48 w-full items-end justify-center">
                  <div
                    className="w-14 rounded-t-xl bg-gradient-to-t from-primary to-accent transition-all duration-500 sm:w-20"
                    style={{ height: `${tier.value}%` }}
                  />
                </div>
                <span className="mt-3 text-center text-sm font-semibold text-foreground">
                  {tier.stage}
                </span>
                <span className="text-xs text-muted-foreground">
                  {tier.years}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Figures are illustrative estimates and may vary by industry, role,
            and location.
          </p>
        </div>
      </div>
    </section>
  )
}
