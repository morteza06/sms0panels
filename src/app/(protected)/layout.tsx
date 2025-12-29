"use client"

import { useHydrateAuth } from "@/features/identity/hooks/useHydrateAuth"

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useHydrateAuth()

  console.log("🧱 protected layout mounted")

  return <>{children}</>
}