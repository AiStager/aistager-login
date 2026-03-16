import { Route, Routes, Navigate } from "react-router-dom"
import LoginPage from "../pages/LoginPage"
import SignupPage from "../pages/SignupPage"
import VerifyEmailPage from "../pages/VerifyEmailPage"
import AccountPage from "../pages/AccountPage"
import AuthGuard from "../components/AuthGuard"
import ForgotPasswordPage from "../pages/ForgotPasswordPage"
import ResetPasswordPage from "../pages/ResetPasswordPage"

export default function AuthRoutes() {
  return (
    <Routes>
      <Route path="/:lang/login" element={<LoginPage />} />
      <Route path="/:lang/signup" element={<SignupPage />} />
      <Route path="/:lang/verify-email" element={<VerifyEmailPage />} />

      <Route
        path="/:lang/account"
        element={
          <AuthGuard>
            <AccountPage />
          </AuthGuard>
        }
      />

      <Route path="*" element={<Navigate to="/en/login" replace />} />
      <Route path="/:lang/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/:lang/reset-password" element={<ResetPasswordPage />} />
    </Routes>
  )
}