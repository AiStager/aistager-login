import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

export default function ForgotPasswordPage() {
  const { sendPasswordResetEmail } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const t = (key: keyof typeof dict.en) => dict[safeLang][key]

  const [email, setEmail] = useState("")
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  async function onSend(e: React.FormEvent) {
    e.preventDefault()
    setErr(null)
    setMsg(null)
    setBusy(true)
    try {
      await sendPasswordResetEmail(email)
      setMsg(t("sent"))
    } catch (e: any) {
      setErr(String(e?.message ?? t("failed")))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-wrap">
        <h1 className="auth-title">{t("title")}</h1>
        <div className="auth-subline">{t("subtitle")}</div>

        <form className="auth-form" onSubmit={onSend}>
          <input
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("email")}
            autoComplete="email"
            disabled={busy}
          />

          <button className="auth-btn" type="submit" disabled={busy || !email}>
            {busy ? t("sending") : t("continue")}
          </button>
        </form>

        {msg && <div className="auth-success">{msg}</div>}
        {err && <div className="auth-error">{err}</div>}

        {/* İstersen bunu da kaldırabiliriz; ama Login/Signup'ta link var diye uyumlu duruyor */}
        <Link className="auth-link" to={`/${safeLang}/login`}>
          {t("back")}
        </Link>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Reset Your Password",
    subtitle: "Please enter your email and we'll send you a reset link.",
    email: "Email",
    continue: "Send reset link",
    sending: "Sending...",
    sent: "If that email exists, we sent a reset link. Check your inbox/spam.",
    failed: "Failed to send reset email",
    back: "Back to login",
  },
  tr: {
    title: "Şifre Sıfırlama",
    subtitle: "E-postanı gir, sana şifre sıfırlama bağlantısı gönderelim.",
    email: "E-posta",
    continue: "Sıfırlama linki gönder",
    sending: "Gönderiliyor...",
    sent: "Eğer e-posta varsa link gönderildi. Gelen kutusu/spam’i kontrol et.",
    failed: "Sıfırlama e-postası gönderilemedi",
    back: "Girişe dön",
  },
} as const