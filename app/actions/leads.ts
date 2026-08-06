"use server"

import { db } from "@/lib/db"
import { leads } from "@/lib/db/schema"

export type LeadState = {
  status: "idle" | "success" | "error"
  message?: string
}

const AUTOMATE_OPTIONS = ["booking", "ai-agents", "crm-sync", "something-else"]

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const name = String(formData.get("name") ?? "").trim()
  const business = String(formData.get("business") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const automate = String(formData.get("automate") ?? "").trim()

  if (!name || !business || !email || !automate) {
    return { status: "error", message: "Please fill out every field." }
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailValid) {
    return { status: "error", message: "Please enter a valid email address." }
  }

  if (!AUTOMATE_OPTIONS.includes(automate)) {
    return { status: "error", message: "Please pick a valid option." }
  }

  try {
    await db.insert(leads).values({ name, business, email, automate })
    return { status: "success" }
  } catch (error) {
    console.log("[v0] submitLead error:", error)
    return { status: "error", message: "Something went wrong. Please try again." }
  }
}
