import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"
import PasswordInput from "../components/PasswordInput"

export default function ResetPasswordPage() {
  const { updatePassword } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const t = (key: keyof typeof dict.en) => dict[safeLang][key]
  const nav = useNavigate()

  const [p1, setP1] = useState("")
  const [p2, setP2] = useState("")
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  async function onReset(e: React.FormEvent) {
    e.preventDefault()
    setErr(null)
    setMsg(null)

    if (p1.length < 6) {
      setErr(t("tooShort"))
      return
    }
    if (p1 !== p2) {
      setErr(t("noMatch"))
      return
    }

    setBusy(true)
    try {
      await updatePassword(p1)
      setMsg(t("ok"))
      setTimeout(() => nav(`/${safeLang}/login`), 900)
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
        <div className="auth-subline">
          {t("subtitle")} <br />
          <Link to={`/${safeLang}/login`}>{t("goLogin")}</Link>
        </div>

        <form className="auth-form" onSubmit={onReset}>
          <PasswordInput
            value={p1}
            onChange={setP1}
            placeholder={t("newPassword")}
            autoComplete="new-password"
            disabled={busy}
          />

          <PasswordInput
            value={p2}
            onChange={setP2}
            placeholder={t("confirmPassword")}
            autoComplete="new-password"
            disabled={busy}
          />

          <button className="auth-btn" type="submit" disabled={busy}>
            {busy ? t("saving") : t("save")}
          </button>
        </form>

        {msg && <div className="auth-success">{msg}</div>}
        {err && <div className="auth-error">{err}</div>}
      </div>
    </div>
  )
}

const dict = {
  en: {
    title: "Reset your password",
    subtitle: "Your new password must be different to pervasively used passwords.",
    goLogin: "Go to login",
    newPassword: "Password",
    confirmPassword: "Confirm Password",
    save: "Reset Password",
    saving: "Saving...",
    ok: "Password updated. Redirecting to login...",
    failed: "Failed to update password",
    tooShort: "Password must be at least 6 characters.",
    noMatch: "Passwords do not match.",
  },
  tr: {
    title: "Şifreyi yenile",
    subtitle: "Yeni şifren, sık kullanılan şifrelerden farklı olmalı.",
    goLogin: "Girişe git",
    newPassword: "Şifre",
    confirmPassword: "Şifre (tekrar)",
    save: "Şifreyi Sıfırla",
    saving: "Kaydediliyor...",
    ok: "Şifre güncellendi. Giriş sayfasına yönlendiriliyorsun...",
    failed: "Şifre güncellenemedi",
    tooShort: "Şifre en az 6 karakter olmalı.",
    noMatch: "Şifreler aynı değil.",
  },
} as const