import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"

export default function RequireAuth() {
  const user = useAuthStore((s) => s.user)
  const isBootstrapped = useAuthStore((s) => s.isBootstrapped)
  const location = useLocation()

  if (!isBootstrapped) return null
  if (!user) return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />
  return <Outlet />
}

