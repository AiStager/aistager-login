import { Navigate, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode
}) {
  const { isLoading, isAuthenticated } = useAuth()
  const { lang } = useParams()
  const safeLang = lang || "en"

  if (isLoading) return <div>Loading...</div>

  if (!isAuthenticated) {
    return <Navigate to={`/${safeLang}/login`} replace />
  }

  return <>{children}</>
}