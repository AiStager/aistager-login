import { useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

export default function VerifyEmailPage() {
  const { resendVerification } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const t = (key: keyof typeof dict.en) => dict[safeLang][key]

  const loc = useLocation()
  const initialEmail = (loc.state as any)?.email ?? ""

  const [email, setEmail] = useState(initialEmail)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  async function onResend() {
    setErr(null)
    setMsg(null)
    setBusy(true)
    try {
      await resendVerification(email)
      setMsg(t("resentOk"))
    } catch (e: any) {
      setErr(String(e?.message ?? t("resentFail")))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-wrap">
        <h1 className="auth-title">{t("title")}</h1>
        <div className="auth-subline">{t("subtitle")}</div>

        <div className="auth-form">
          <input
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("email")}
            autoComplete="email"
            disabled={busy}
          />

          <button className="auth-btn" onClick={onResend} disabled={busy || !email}>
            {busy ? t("loading") : t("resend")}
          </button>
        </div>

        {msg && <div className="auth-success">{msg}</div>}
        {err && <div className="auth-error">{err}</div>}

        <div style={{ marginTop: 14 }}>
          <Link className="auth-link" to={`/${safeLang}/login`}>
            {t("backToLogin")}
          </Link>
        </div>

        <div className="auth-footer" style={{ marginTop: 10 }}>
          {t("hint")}
        </div>
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Verify your email",
    subtitle: "We sent you an email. Please verify your account to continue.",
    email: "Email",
    resend: "Resend verification",
    loading: "Sending...",
    resentOk: "Verification email resent. Please check your inbox/spam folder.",
    resentFail: "Resend failed",
    backToLogin: "Back to login",
    hint: "If you already verified, go back to login and sign in.",
  },
  tr: {
    title: "E-postanı doğrula",
    subtitle: "Sana bir e-posta gönderdik. Devam etmek için hesabını doğrula.",
    email: "E-posta",
    resend: "Doğrulama e-postasını tekrar gönder",
    loading: "Gönderiliyor...",
    resentOk: "Doğrulama e-postası tekrar gönderildi. Gelen kutusu/spam’i kontrol et.",
    resentFail: "Tekrar gönderme başarısız",
    backToLogin: "Girişe dön",
    hint: "Zaten doğruladıysan giriş ekranına dönüp giriş yap.",
  },
} as const