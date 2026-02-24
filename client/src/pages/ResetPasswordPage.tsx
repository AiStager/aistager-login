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
      // İstersen direkt login’e yönlendirebiliriz:
      setTimeout(() => nav(`/${safeLang}/login`), 800)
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

      <form onSubmit={onReset}>
        <PasswordInput
          value={p1}
          onChange={setP1}
          placeholder={t("newPassword")}
          autoComplete="new-password"
          disabled={busy}
        />

        <div style={{ height: 10 }} />

        <PasswordInput
          value={p2}
          onChange={setP2}
          placeholder={t("confirmPassword")}
          autoComplete="new-password"
          disabled={busy}
        />

        <button
          type="submit"
          disabled={busy}
          style={{ marginTop: 10, width: "100%", padding: 10 }}
        >
          {busy ? t("saving") : t("save")}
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
    title: "Reset password",
    subtitle: "Set a new password for your account.",
    newPassword: "New password",
    confirmPassword: "Confirm new password",
    save: "Save new password",
    saving: "Saving...",
    ok: "Password updated. Redirecting to login...",
    failed: "Failed to update password",
    tooShort: "Password must be at least 6 characters.",
    noMatch: "Passwords do not match.",
    back: "Back to login",
  },
  tr: {
    title: "Şifre sıfırla",
    subtitle: "Hesabın için yeni bir şifre belirle.",
    newPassword: "Yeni şifre",
    confirmPassword: "Yeni şifre (tekrar)",
    save: "Yeni şifreyi kaydet",
    saving: "Kaydediliyor...",
    ok: "Şifre güncellendi. Giriş sayfasına yönlendiriliyorsun...",
    failed: "Şifre güncellenemedi",
    tooShort: "Şifre en az 6 karakter olmalı.",
    noMatch: "Şifreler aynı değil.",
    back: "Girişe dön",
  },
} as const