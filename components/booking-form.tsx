"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { ChevronDown, Check, Loader2 } from "lucide-react"
import { Reveal } from "./reveal"
import { submitLead, type LeadState } from "@/app/actions/leads"

const initialState: LeadState = { status: "idle" }

export function BookingForm() {
  const [state, formAction] = useActionState(submitLead, initialState)
  const submitted = state.status === "success"

  return (
    <section id="booking" className="relative border-t border-border py-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[140px]" />
      <div className="relative mx-auto max-w-xl px-6">
        <Reveal className="mb-10 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">Let&apos;s build it</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Tell me what you want to automate.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Fill this out and I&apos;ll reach out to schedule a live demo tailored to your business.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {submitted ? (
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-accent/30 bg-surface/60 p-10 text-center glow">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold">Request received.</h3>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                Thanks — I&apos;ll be in touch shortly to set up your live demo.
              </p>
            </div>
          ) : (
            <form
              action={formAction}
              className="space-y-5 rounded-3xl border border-border bg-surface/50 p-8 sm:p-10"
            >
              <Field label="Name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Drew Elias"
                  className="input"
                />
              </Field>

              <Field label="Business Name" htmlFor="business">
                <input
                  id="business"
                  name="business"
                  type="text"
                  required
                  placeholder="Acme Co."
                  className="input"
                />
              </Field>

              <Field label="Email" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@business.com"
                  className="input"
                />
              </Field>

              <Field label="What do you want to automate?" htmlFor="automate">
                <div className="relative">
                  <select
                    id="automate"
                    name="automate"
                    required
                    defaultValue=""
                    className="input appearance-none pr-10"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="booking">Booking</option>
                    <option value="ai-agents">AI Agents</option>
                    <option value="crm-sync">CRM Sync</option>
                    <option value="something-else">Something Else</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                </div>
              </Field>

              {state.status === "error" && state.message ? (
                <p className="text-sm text-red-400" role="alert">
                  {state.message}
                </p>
              ) : null}

              <SubmitButton />
            </form>
          )}
        </Reveal>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--color-border);
          background-color: var(--color-surface-2);
          padding: 0.75rem 1rem;
          font-size: 0.925rem;
          color: var(--color-foreground);
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .input::placeholder { color: var(--color-muted); }
        .input:focus {
          border-color: var(--color-accent);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15);
        }
        select.input option { background-color: var(--color-surface-2); color: var(--color-foreground); }
      `}</style>
    </section>
  )
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Sending...
        </>
      ) : (
        "Request My Live Demo"
      )}
    </button>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
    </div>
  )
}
