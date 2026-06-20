import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"

const IMAGES = [
  { src: "/images/gallery-classroom.png", label: "Classrooms", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/images/gallery-library.png", label: "Library", span: "" },
  { src: "/images/gallery-activities.png", label: "Student Activities", span: "" },
  { src: "/images/gallery-facilities.png", label: "Campus Facilities", span: "" },
  { src: "/images/gallery-events.png", label: "Events", span: "" },
  { src: "/images/gallery-study.png", label: "Study Spaces", span: "lg:col-span-2" },
]

export function Gallery() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Campus Gallery"
          title="Explore Our Campus"
          description="Get a feel for where you'll learn, connect, and grow over the next three years."
        />

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {IMAGES.map((image) => (
            <div
              key={image.label}
              className={`group relative overflow-hidden rounded-2xl shadow-sm ${image.span}`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={`KLUST campus — ${image.label}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-4 left-4 font-heading text-lg font-semibold text-primary-foreground">
                {image.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
