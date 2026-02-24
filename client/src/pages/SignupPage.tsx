import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"
import PasswordInput from "../components/PasswordInput"

export default function SignupPage() {
  const { signupWithEmail, isLoading } = useAuth()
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
      // Her koşulda verify sayfasına gönderiyoruz (UX + security)
      nav(`/${safeLang}/verify-email`, { state: { email } })
    } catch (e: any) {
      const msg = String(e?.message ?? t("signupFailed"))

      // “already registered” gibi durumlarda bile kullanıcıyı tıkamıyoruz:
      if (msg.toLowerCase().includes("already registered")) {
        nav(`/${safeLang}/verify-email`, { state: { email } })
        return
      }

      setError(msg)
    } finally {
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

      <form onSubmit={onSignup}>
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
            autoComplete="new-password"
            disabled={busy || isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={busy || isLoading}
          style={{ width: "100%", padding: 10 }}
        >
          {busy ? t("loading") : t("submit")}
        </button>
      </form>

      <div style={{ marginTop: 12 }}>
        <Link to={`/${safeLang}/login`}>{t("backToLogin")}</Link>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Signup",
    email: "Email",
    password: "Password",
    submit: "Create account",
    backToLogin: "Back to login",
    loading: "Loading...",
    signupFailed: "Signup failed",
  },
  tr: {
    title: "Kayıt Ol",
    email: "E-posta",
    password: "Şifre",
    submit: "Hesap oluştur",
    backToLogin: "Girişe dön",
    loading: "Yükleniyor...",
    signupFailed: "Kayıt başarısız",
  },
} as const