import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"
import GoogleButton from "../components/GoogleButton"
import PasswordInput from "../components/PasswordInput"

export default function LoginPage() {
  const { loginWithEmail, loginWithGoogle, isLoading } = useAuth()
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
      // Supabase redirect yapacak
    } catch (e: any) {
      setError(String(e?.message ?? t("googleFailed")))
      setBusy(false)
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 420 }}>
      <h2>{t("title")}</h2>

      {error && (
        <div style={{ color: "crimson", marginBottom: 10 }}>
          {error}
        </div>
      )}

      <form onSubmit={onEmailLogin}>
        <div style={{ marginBottom: 10 }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("email")}
            autoComplete="email"
            style={{ width: "100%", padding: 10 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <PasswordInput
            value={password}
            onChange={setPassword}
            placeholder={t("password")}
            autoComplete="current-password"
            disabled={busy || isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={busy || isLoading}
          style={{ width: "100%", padding: 10 }}
        >
          {busy ? t("loading") : t("login")}
        </button>
      </form>

      <GoogleButton
        onClick={onGoogle}
        disabled={busy || isLoading}
        label={t("google")}
      />

      <div style={{ marginTop: 12 }}>
        <Link to={`/${safeLang}/forgot-password`}>{t("forgot")}</Link>
      </div>

      <div style={{ marginTop: 12 }}>
        <Link to={`/${safeLang}/signup`}>{t("signupLink")}</Link>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Login",
    email: "Email",
    password: "Password",
    login: "Login",
    google: "Continue with Google",
    signupLink: "Create an account",
    loading: "Loading...",
    loginFailed: "Login failed",
    googleFailed: "Google login failed",
    forgot: "Forgot password?",
  },
  tr: {
    title: "Giriş",
    email: "E-posta",
    password: "Şifre",
    login: "Giriş Yap",
    google: "Google ile devam et",
    signupLink: "Hesap oluştur",
    loading: "Yükleniyor...",
    loginFailed: "Giriş başarısız",
    googleFailed: "Google ile giriş başarısız",
    forgot: "Şifremi unuttum",
  },
} as const