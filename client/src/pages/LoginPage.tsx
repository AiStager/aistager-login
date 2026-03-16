import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

import PasswordInput from "../components/PasswordInput"
import GoogleButton from "../components/GoogleButton"
import GithubButton from "../components/GithubButton"

export default function LoginPage() {
  const { loginWithEmail, loginWithGoogle, loginWithGithub, isLoading } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const nav = useNavigate()

  const t = (key: keyof typeof dict.en) => dict[safeLang][key]

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onEmailLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await loginWithEmail(email, password)
      nav(`/${safeLang}/account`)
    } catch (e: any) {
      setError(String(e?.message ?? t("loginFailed")))
    } finally {
      setBusy(false)
    }
  }

  async function onGoogle() {
    setError(null)
    setBusy(true)
    try {
      await loginWithGoogle()
      // supabase redirect yapacak
    } catch (e: any) {
      setError(String(e?.message ?? t("googleFailed")))
      setBusy(false)
    }
  }

  async function onGithub() {
    setError(null)
    setBusy(true)
    try {
      await loginWithGithub()
    } catch (e: any) {
      setError(String(e?.message ?? t("githubFailed")))
      setBusy(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-wrap">
        <h1 className="auth-title">{t("title")}</h1>
        <div className="auth-subline">
          {t("noAccount")}{" "}
          <Link to={`/${safeLang}/signup`}>{t("register")}</Link>
        </div>

        <form className="auth-form" onSubmit={onEmailLogin}>
          <input
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("email")}
            autoComplete="email"
            disabled={busy || isLoading}
          />

          <PasswordInput
            value={password}
            onChange={setPassword}
            placeholder={t("password")}
            autoComplete="current-password"
            disabled={busy || isLoading}
          />

          <Link className="auth-link" to={`/${safeLang}/forgot-password`}>
            {t("forgot")}
          </Link>

          <button className="auth-btn" type="submit" disabled={busy || isLoading}>
            {busy ? t("loading") : t("signin")}
          </button>
        </form>

        {error && <div className="auth-error">{error}</div>}

        <div className="auth-divider">{t("or")}</div>

        <div className="auth-social">
          <GoogleButton
            onClick={onGoogle}
            disabled={busy || isLoading}
            variant="full"
            label={t("google")}
          />

          <GithubButton
            onClick={onGithub}
            disabled={busy || isLoading}
            label={t("github")}
          />
        </div>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Welcome Back",
    noAccount: "Don't have an account?",
    register: "Register now",
    email: "Email",
    password: "Password",
    forgot: "Forgot Password",
    signin: "Sign in",
    or: "Or sign in with",
    google: "Continue with Google",
    loading: "Loading...",
    loginFailed: "Login failed",
    googleFailed: "Google login failed",
    github: "Continue with GitHub",
    githubFailed: "GitHub login failed",
  },
  tr: {
    title: "Tekrar Hoş Geldiniz",
    noAccount: "Hesabın yok mu?",
    register: "Hemen kayıt ol",
    email: "E-posta",
    password: "Şifre",
    forgot: "Şifremi Unuttum",
    signin: "Giriş Yap",
    or: "Ya da şununla giriş yap",
    google: "Google ile devam et",
    loading: "Yükleniyor...",
    loginFailed: "Giriş başarısız",
    googleFailed: "Google ile giriş başarısız",
    github: "GitHub ile devam et",
    githubFailed: "GitHub ile giriş başarısız",
  },
} as const