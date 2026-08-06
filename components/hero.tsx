"use client"

import { motion, type Variants } from "framer-motion"
import { ArrowRight, Zap } from "lucide-react"

const ease = [0.21, 0.47, 0.32, 0.98] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.span
          variants={item}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted"
        >
          <Zap className="h-3.5 w-3.5 text-accent" />
          Automation-first web development
        </motion.span>

        <motion.h1
          variants={item}
          className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          I Build High-Performance Websites That{" "}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            Automate Your Business.
          </span>
        </motion.h1>

        <motion.p variants={item} className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
          Beautiful, blazing-fast frontends built with{" "}
          <span className="font-medium text-foreground">React</span>,{" "}
          <span className="font-medium text-foreground">Next.js</span>, and{" "}
          <span className="font-medium text-foreground">Svelte</span> — wired to automations that run your
          scheduling, inquiries, and customer service around the clock.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#booking"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            Book a Live Demo
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#automation"
            className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-surface"
          >
            See what I build
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
