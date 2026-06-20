import { CheckCircle2, Info } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const REQUIREMENTS = [
  {
    qualification: "STPM",
    detail: "Minimum 2 Principal passes (Grade C / CGPA 2.00) including one relevant subject.",
  },
  {
    qualification: "Foundation",
    detail: "Pass in a recognised Foundation programme with a minimum CGPA of 2.00.",
  },
  {
    qualification: "Diploma",
    detail: "Relevant Diploma with a minimum CGPA of 2.50, subject to faculty review.",
  },
  {
    qualification: "A-Level",
    detail: "Minimum 2 passes (Grade D and above) in relevant subjects.",
  },
  {
    qualification: "International Qualifications",
    detail: "Equivalent qualifications assessed on a case-by-case basis by admissions.",
  },
]

export function EntryRequirements() {
  return (
    <section id="entry" className="bg-secondary/50 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Entry Requirements"
          title="Multiple Pathways to Join"
          description="We welcome students from a wide range of academic backgrounds. Find the entry route that matches your qualification."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {REQUIREMENTS.map((req, index) => (
            <div
              key={req.qualification}
              className={`flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-accent/50 hover:shadow-md ${
                index === REQUIREMENTS.length - 1 ? "sm:col-span-2" : ""
              }`}
            >
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {req.qualification}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {req.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-accent/10 px-5 py-4 text-center text-sm text-foreground/80">
          <Info className="h-4 w-4 shrink-0 text-accent" />
          Requirements may vary. Please refer to official KLUST admission
          guidelines.
        </p>
      </div>
    </section>
  )
}
