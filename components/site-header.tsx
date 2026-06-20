"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApplyDialog } from "@/components/apply-dialog"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Entry Requirements", href: "#entry" },
  { label: "Course Structure", href: "#courses" },
  { label: "Student Experience", href: "#experience" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { open: openApply } = useApplyDialog()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/90 backdrop-blur-md shadow-sm"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <Image
            src="/images/klust-logo.png"
            alt="KLUST university seal"
            width={48}
            height={48}
            className="h-11 w-11 shrink-0"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span
              className={cn(
                "font-heading text-base font-bold tracking-tight transition-colors",
                scrolled ? "text-primary" : "text-primary",
              )}
            >
              KLUST
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              BBA Programme
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button
            onClick={openApply}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Apply Now
          </Button>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-primary lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border/60 bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button
                onClick={() => {
                  setOpen(false)
                  openApply()
                }}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Apply Now
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
