import Image from "next/image"
import { ArrowRight, GraduationCap, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ApplyButton } from "@/components/apply-dialog"

const STATS = [
  { value: "3 Years", label: "Full-time degree" },
  { value: "92%", label: "Graduate employability" },
  { value: "20+", label: "Industry partners" },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-primary text-primary-foreground"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-business.png"
          alt="BBA students collaborating on campus"
          fill
          priority
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-28 lg:pt-40">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            <GraduationCap className="h-4 w-4" />
            Bachelor of Business Administration
          </span>

          <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Discover Your Future in Business
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80">
            Join the Bachelor of Business Administration (BBA) programme and
            develop leadership, management, and entrepreneurial skills for
            tomorrow&apos;s business world.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#about" />}
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Explore Programme
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              render={<a href="#contact" />}
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              Apply Now
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-primary-foreground/15 pt-8">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-heading text-2xl font-bold text-accent sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-primary-foreground/70 sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-primary-foreground/15 shadow-2xl">
            <Image
              src="/images/hero-business.png"
              alt="Business students working together at KLUST"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent p-6">
              <div className="flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm font-medium text-primary-foreground">
                Ranked among the top student-recommended business programmes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
