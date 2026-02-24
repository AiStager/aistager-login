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
    <div style={{ padding: 24, maxWidth: 520 }}>
      <h2>{t("title")}</h2>
      <p>{t("subtitle")}</p>

      <div style={{ margin: "12px 0" }}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("email")}
          autoComplete="email"
          style={{ width: "100%", padding: 10 }}
        />
      </div>

      <button
        onClick={onResend}
        disabled={busy || !email}
        style={{ padding: 10, width: "100%" }}
      >
        {busy ? t("loading") : t("resend")}
      </button>

      {msg && <div style={{ color: "green", marginTop: 10 }}>{msg}</div>}
      {err && <div style={{ color: "crimson", marginTop: 10 }}>{err}</div>}

      <div style={{ marginTop: 12 }}>
        <Link to={`/${safeLang}/login`}>{t("backToLogin")}</Link>
      </div>

      <div style={{ marginTop: 10, fontSize: 12, opacity: 0.8 }}>
        {t("hint")}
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