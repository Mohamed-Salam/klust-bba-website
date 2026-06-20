"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react"
import { CheckCircle2, GraduationCap, X } from "lucide-react"
import { Button } from "@/components/ui/button"

type ApplyDialogContextValue = {
  open: () => void
  close: () => void
}

const ApplyDialogContext = createContext<ApplyDialogContextValue | null>(null)

export function useApplyDialog() {
  const ctx = useContext(ApplyDialogContext)
  if (!ctx) {
    throw new Error("useApplyDialog must be used within ApplyDialogProvider")
  }
  return ctx
}

const INTAKES = ["February 2026", "June 2026", "September 2026", "February 2027"]

export function ApplyDialogProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const open = useCallback(() => {
    setSubmitted(false)
    setIsOpen(true)
  }, [])
  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <ApplyDialogContext.Provider value={{ open, close }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-dialog-title"
        >
          <button
            type="button"
            aria-label="Close application form"
            onClick={close}
            className="absolute inset-0 cursor-default bg-primary/60 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-border bg-primary px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="apply-dialog-title"
                    className="font-heading text-lg font-bold text-primary-foreground"
                  >
                    Apply to the BBA Programme
                  </h2>
                  <p className="text-xs text-primary-foreground/75">
                    Kuala Lumpur University of Science and Technology
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={close}
                className="rounded-md p-1 text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground">
                  Application Received
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Thank you for your interest in the BBA programme. Our
                  admissions team will be in touch within 3 working days.
                </p>
                <Button
                  onClick={close}
                  className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-6 py-6">
                <div className="grid gap-4">
                  <div className="grid gap-1.5">
                    <label
                      htmlFor="apply-name"
                      className="text-sm font-medium text-foreground"
                    >
                      Full Name
                    </label>
                    <input
                      id="apply-name"
                      name="name"
                      required
                      autoComplete="name"
                      className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <label
                        htmlFor="apply-email"
                        className="text-sm font-medium text-foreground"
                      >
                        Email
                      </label>
                      <input
                        id="apply-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <label
                        htmlFor="apply-phone"
                        className="text-sm font-medium text-foreground"
                      >
                        Phone
                      </label>
                      <input
                        id="apply-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                        placeholder="+60 1X-XXX XXXX"
                      />
                    </div>
                  </div>

                  <div className="grid gap-1.5">
                    <label
                      htmlFor="apply-intake"
                      className="text-sm font-medium text-foreground"
                    >
                      Preferred Intake
                    </label>
                    <select
                      id="apply-intake"
                      name="intake"
                      required
                      defaultValue=""
                      className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                    >
                      <option value="" disabled>
                        Select an intake
                      </option>
                      {INTAKES.map((intake) => (
                        <option key={intake} value={intake}>
                          {intake}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-1.5">
                    <label
                      htmlFor="apply-message"
                      className="text-sm font-medium text-foreground"
                    >
                      Message <span className="text-muted-foreground">(optional)</span>
                    </label>
                    <textarea
                      id="apply-message"
                      name="message"
                      rows={3}
                      className="resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                      placeholder="Tell us about your goals or questions"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Submit Application
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  By submitting, you agree to be contacted by the KLUST
                  admissions team.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </ApplyDialogContext.Provider>
  )
}

export function ApplyButton({
  children,
  className,
  size,
  variant,
}: {
  children: ReactNode
  className?: string
  size?: "default" | "sm" | "lg" | "icon"
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
}) {
  const { open } = useApplyDialog()
  return (
    <Button onClick={open} className={className} size={size} variant={variant}>
      {children}
    </Button>
  )
}
