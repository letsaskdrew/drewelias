import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { ProblemSolution } from "@/components/problem-solution"
import { AutomationBento } from "@/components/automation-bento"
import { DemoArea } from "@/components/demo-area"
import { BookingForm } from "@/components/booking-form"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <SiteNav />
      <Hero />
      <ProblemSolution />
      <AutomationBento />
      <DemoArea />
      <BookingForm />
      <SiteFooter />
    </main>
  )
}
