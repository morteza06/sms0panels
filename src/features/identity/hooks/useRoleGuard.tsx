import { useAuthStore } from "../store/auth.store"

type RoleGuardProps ={
  requiredRoles: string[]
  children: React.ReactNode
}

export function RoleGuard ({ requiredRoles, children }: RoleGuardProps) {
  const { roles: userRoles, isAuthenticated } = useAuthStore()
  
  console.log("🛡 RoleGuard", { isAuthenticated, userRoles, requiredRoles })

  if (!isAuthenticated) return null

  if (!userRoles?.some(role => requiredRoles.includes(role))) {
    return null
  }

  return children
}
