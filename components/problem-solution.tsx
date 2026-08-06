import { FileText, Bot } from "lucide-react"
import { Reveal } from "./reveal"

export function ProblemSolution() {
  return (
    <section id="solution" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="mb-14 text-center font-mono text-xs uppercase tracking-[0.2em] text-accent">
            The difference
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-border bg-surface/50 p-8 sm:p-10">
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-muted">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-muted">
                Traditional websites are just digital brochures.
              </h2>
              <p className="mt-4 leading-relaxed text-muted/80">
                They sit there looking pretty, waiting for someone to email you. Every lead, booking, and
                follow-up still lands on your plate — turning your site into another task instead of a teammate.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-accent/30 bg-surface/60 p-8 glow sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
              <div className="relative mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Bot className="h-5 w-5" />
              </div>
              <h2 className="relative text-2xl font-semibold tracking-tight">
                My sites act as automated employees.
              </h2>
              <p className="relative mt-4 leading-relaxed text-muted">
                They handle your scheduling, inquiries, and customer service 24/7 — capturing leads, booking
                appointments, and answering questions while you focus on the work that actually needs you.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
