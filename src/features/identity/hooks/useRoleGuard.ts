import { redirect } from "next/navigation"
import { useAuthStore } from "../store/auth.store"

export type RoleGuardFn = () => Promise<void>

export const RoleGuard = async (check: RoleGuardFn): Promise<void> => {
  const { roles } = useAuthStore.getState()

  if (!roles || roles.length === 0) {
    console.warn("⛔ No roles found, redirecting")
    redirect("/login")
  }

  await check()
}
