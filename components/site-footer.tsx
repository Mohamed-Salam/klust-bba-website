import Image from "next/image"
import { AtSign, Globe, MessageCircle, Send } from "lucide-react"

const COLUMNS = [
  {
    heading: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "About the Programme", href: "#about" },
      { label: "Entry Requirements", href: "#entry" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Programme Information",
    links: [
      { label: "Course Structure", href: "#courses" },
      { label: "Career Opportunities", href: "#careers" },
      { label: "Why Choose BBA", href: "#experience" },
      { label: "Campus Gallery", href: "#" },
    ],
  },
  {
    heading: "Student Resources",
    links: [
      { label: "Student Experience", href: "#experience" },
      { label: "Student Tips", href: "#experience" },
      { label: "Scholarships", href: "#" },
      { label: "Student Support", href: "#" },
    ],
  },
]

const SOCIALS = [
  { icon: Globe, label: "Website", href: "#" },
  { icon: AtSign, label: "Social", href: "#" },
  { icon: MessageCircle, label: "Community", href: "#" },
  { icon: Send, label: "Newsletter", href: "#" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/klust-logo.png"
                alt="KLUST university seal"
                width={52}
                height={52}
                className="h-12 w-12"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-heading text-lg font-bold text-primary">
                  KLUST
                </span>
                <span className="text-xs text-muted-foreground">
                  Kuala Lumpur University of Science and Technology
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Empowering the next generation of business leaders through the
              Bachelor of Business Administration programme.
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground/70 transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-foreground">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Kuala Lumpur University of Science
            and Technology (KLUST). All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            BBA Programme · Student Ambassador Initiative
          </p>
        </div>
      </div>
    </footer>
  )
}
