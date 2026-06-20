import { ArrowRight, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

const DETAILS = [
  {
    icon: Mail,
    label: "Email",
    value: "admissions@klust.edu.my",
    href: "mailto:admissions@klust.edu.my",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+60 3-1234 5678",
    href: "tel:+60312345678",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "KLUST Campus, Kuala Lumpur, Malaysia",
    href: undefined,
  },
]

export function Contact() {
  return (
    <section id="contact" className="bg-primary py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-balance font-heading text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
          Ready to Start Your Business Journey?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
          Take the first step toward a rewarding career in business. Our
          admissions team is here to guide you through every stage of your
          application.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            render={<a href="mailto:admissions@klust.edu.my" />}
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Apply Now
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <Button
            render={<a href="mailto:admissions@klust.edu.my" />}
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            Contact Us
          </Button>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {DETAILS.map((detail) => {
            const content = (
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-6 transition-colors hover:bg-primary-foreground/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <detail.icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {detail.label}
                </span>
                <span className="text-sm text-primary-foreground/85">
                  {detail.value}
                </span>
              </div>
            )
            return detail.href ? (
              <a key={detail.label} href={detail.href}>
                {content}
              </a>
            ) : (
              <div key={detail.label}>{content}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
