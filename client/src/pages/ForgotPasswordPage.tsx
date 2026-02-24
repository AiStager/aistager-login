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
    <div style={{ padding: 24, maxWidth: 520 }}>
      <h2>{t("title")}</h2>
      <p>{t("subtitle")}</p>

      <form onSubmit={onSend}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("email")}
          autoComplete="email"
          style={{ width: "100%", padding: 10 }}
        />

        <button
          type="submit"
          disabled={busy || !email}
          style={{ marginTop: 10, width: "100%", padding: 10 }}
        >
          {busy ? t("sending") : t("send")}
        </button>
      </form>

      {msg && <div style={{ color: "green", marginTop: 10 }}>{msg}</div>}
      {err && <div style={{ color: "crimson", marginTop: 10 }}>{err}</div>}

      <div style={{ marginTop: 12 }}>
        <Link to={`/${safeLang}/login`}>{t("back")}</Link>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Forgot password",
    subtitle: "Enter your email and we’ll send you a reset link.",
    email: "Email",
    send: "Send reset link",
    sending: "Sending...",
    sent: "If this email exists, a reset link was sent. Check your inbox/spam.",
    failed: "Failed to send reset email",
    back: "Back to login",
  },
  tr: {
    title: "Şifremi unuttum",
    subtitle: "E-postanı yaz, sana şifre sıfırlama linki gönderelim.",
    email: "E-posta",
    send: "Sıfırlama linki gönder",
    sending: "Gönderiliyor...",
    sent: "Bu e-posta varsa, sıfırlama linki gönderildi. Gelen kutusu/spam’i kontrol et.",
    failed: "Sıfırlama e-postası gönderilemedi",
    back: "Girişe dön",
  },
} as const