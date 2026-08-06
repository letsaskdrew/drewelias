import { Lock, PlayCircle } from "lucide-react"
import { Reveal } from "./reveal"

export function DemoArea() {
  return (
    <section id="work" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">See my work</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            The best parts don&apos;t live on a screenshot.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Most of my best work happens inside internal business backends and automations — the systems
            quietly running behind the scenes. Booking a live demo is the best way to see them actually work.
          </p>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {["Booking system", "AI support agent", "CRM automation"].map((label, i) => (
            <Reveal key={label} delay={0.08 * i}>
              <div className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/50 p-6">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative flex items-center gap-2 text-xs text-muted">
                  <Lock className="h-3.5 w-3.5" />
                  Private build
                </div>
                <div className="relative">
                  <span className="text-lg font-semibold tracking-tight">{label}</span>
                  <p className="mt-1 text-sm text-muted">Case study available on request</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col items-center justify-between gap-6 rounded-3xl border border-accent/30 bg-surface/60 p-8 glow sm:flex-row sm:p-10">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground sm:flex">
                <PlayCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">Want the real thing?</h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
                  I&apos;ll walk you through live automations built for businesses like yours and show exactly
                  how they&apos;d fit into your workflow.
                </p>
              </div>
            </div>
            <a
              href="#booking"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
            >
              Book a Live Demo
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
