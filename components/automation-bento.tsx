"use client"

import { motion } from "framer-motion"
import { CalendarCheck, Bot, Workflow, ArrowUpRight } from "lucide-react"
import { Reveal } from "./reveal"

export function AutomationBento() {
  return (
    <section id="automation" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Automation powerhouse
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything your site should be doing while you sleep.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[200px]">
          {/* Smart Booking */}
          <Reveal className="md:col-span-3 md:row-span-2" delay={0.05}>
            <BentoCard
              icon={<CalendarCheck className="h-5 w-5" />}
              title="Smart Booking & Calendars"
              desc="Clients pick a slot, get confirmations, and land on your calendar automatically — no back-and-forth."
              className="h-full"
            >
              <CalendarMock />
            </BentoCard>
          </Reveal>

          {/* AI Agents */}
          <Reveal className="md:col-span-3 md:row-span-2" delay={0.12}>
            <BentoCard
              icon={<Bot className="h-5 w-5" />}
              title="Custom AI Agents & Chatbots"
              desc="Trained on your business to answer questions, qualify leads, and route requests in real time."
              className="h-full"
            >
              <AgentMock />
            </BentoCard>
          </Reveal>

          {/* Workflow Automations */}
          <Reveal className="md:col-span-3 md:row-span-2" delay={0.18}>
            <BentoCard
              icon={<Workflow className="h-5 w-5" />}
              title="Workflow Automations"
              desc="Sync new leads to your CRM and trigger automated email follow-ups the moment someone converts."
              className="h-full"
            >
              <WorkflowMock />
            </BentoCard>
          </Reveal>

          {/* Tech stack */}
          <Reveal className="md:col-span-3 md:row-span-2" delay={0.24}>
            <BentoCard
              icon={<ArrowUpRight className="h-5 w-5" />}
              title="Bleeding-Edge Tech Stack"
              desc="Built on the frameworks powering the fastest sites on the web today."
              className="h-full"
            >
              <StackMock />
            </BentoCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function BentoCard({
  icon,
  title,
  desc,
  children,
  className = "",
}: {
  icon: React.ReactNode
  title: string
  desc: string
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/50 p-6 transition-colors hover:border-accent/40 sm:p-7 ${className}`}
    >
      <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 text-accent">
        {icon}
      </div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{desc}</p>
      <div className="relative mt-6 flex-1">{children}</div>
    </div>
  )
}

function CalendarMock() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1)
  const booked = new Set([4, 9, 15, 16, 22, 25])
  return (
    <div className="rounded-2xl border border-border bg-surface-2/60 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-muted">
        <span className="font-medium text-foreground">June</span>
        <span className="font-mono text-accent">6 booked</span>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d) => (
          <motion.div
            key={d}
            initial={{ opacity: 0.4 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: d * 0.01 }}
            className={`grid aspect-square place-items-center rounded-md text-[10px] ${
              booked.has(d)
                ? "bg-accent font-semibold text-accent-foreground"
                : "bg-background/60 text-muted"
            }`}
          >
            {d}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function AgentMock() {
  return (
    <div className="space-y-2.5">
      <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-surface-2 px-3.5 py-2 text-xs text-foreground">
        Do you have anything free next Tuesday?
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-accent px-3.5 py-2 text-xs font-medium text-accent-foreground"
      >
        Yes — 10:00 AM or 2:30 PM are open. Want me to lock one in?
      </motion.div>
      <div className="flex items-center gap-1.5 pl-1 pt-1">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="text-[11px] text-muted">Agent online</span>
      </div>
    </div>
  )
}

function WorkflowMock() {
  const steps = ["New lead", "CRM sync", "Auto follow-up"]
  return (
    <div className="flex flex-col gap-2.5">
      {steps.map((s, i) => (
        <motion.div
          key={s}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i }}
          className="flex items-center gap-3 rounded-xl border border-border bg-surface-2/60 px-3.5 py-2.5"
        >
          <span className="grid h-6 w-6 place-items-center rounded-md bg-accent/15 font-mono text-[11px] text-accent">
            {i + 1}
          </span>
          <span className="text-xs text-foreground">{s}</span>
          <span className="ml-auto font-mono text-[10px] text-accent">done</span>
        </motion.div>
      ))}
    </div>
  )
}

function StackMock() {
  const stack = ["React", "Next.js", "Svelte"]
  return (
    <div className="grid grid-cols-3 gap-2">
      {stack.map((s) => (
        <div
          key={s}
          className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-2/60"
        >
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-accent to-accent-2" />
          <span className="text-[11px] font-medium text-foreground">{s}</span>
        </div>
      ))}
    </div>
  )
}
