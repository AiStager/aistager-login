import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

import GoogleButton from "../components/GoogleButton"
import PasswordInput from "../components/PasswordInput"
import GithubButton from "../components/GithubButton"

export default function SignupPage() {
  const { signupWithEmail, loginWithGoogle, loginWithGithub, isLoading } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const nav = useNavigate()

  const t = (key: keyof typeof dict.en) => dict[safeLang][key]

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function onSignup(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await signupWithEmail(email, password)
      nav(`/${safeLang}/verify-email`, { state: { email } })
    } catch (e: any) {
      const msg = String(e?.message ?? t("signupFailed"))
      if (msg.toLowerCase().includes("already registered")) {
        nav(`/${safeLang}/verify-email`, { state: { email } })
        return
      }
      setError(msg)
    } finally {
      setBusy(false)
    }
  }

  async function onGoogle() {
    setError(null)
    setBusy(true)
    try {
      await loginWithGoogle()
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
          {t("haveAccount")} <Link to={`/${safeLang}/login`}>{t("login")}</Link>
        </div>

        <form className="auth-form" onSubmit={onSignup}>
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
            autoComplete="new-password"
            disabled={busy || isLoading}
          />

          <button className="auth-btn" type="submit" disabled={busy || isLoading}>
            {busy ? t("loading") : t("signup")}
          </button>
        </form>

        {error && <div className="auth-error">{error}</div>}

        <div className="auth-divider">{t("or")}</div>

        <div className="auth-social">
          <GoogleButton onClick={onGoogle} disabled={busy || isLoading} variant="full" label ={t("google")}/>
          <GithubButton onClick={onGithub} disabled={busy || isLoading} label ={t("github")}/>
        </div>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Sign Up",
    haveAccount: "Already have an account?",
    login: "Log in",
    email: "Email",
    password: "Password",
    signup: "Sign up",
    or: "Or sign up with",
    google: "Continue with Google",
    loading: "Loading...",
    signupFailed: "Signup failed",
    googleFailed: "Google login failed",
    github: "Continue with GitHub",
    githubFailed: "GitHub login failed",
  },
  tr: {
    title: "Kayıt Ol",
    haveAccount: "Zaten hesabın var mı?",
    login: "Giriş yap",
    email: "E-posta",
    password: "Şifre",
    signup: "Kayıt ol",
    or: "Ya da şununla kayıt ol",
    google: "Google ile devam et",
    loading: "Yükleniyor...",
    signupFailed: "Kayıt başarısız",
    googleFailed: "Google ile giriş başarısız",
    github: "GitHub ile devam et",
    githubFailed: "GitHub ile giriş başarısız",
  },
} as const