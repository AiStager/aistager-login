import { useState } from "react"
import { useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

export default function AccountPage() {
  const { user, logout } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const t = (key: keyof typeof dict.en) => dict[safeLang][key]

  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onLogout() {
    setErr(null)
    setBusy(true)
    try {
      await logout()
    } catch (e: any) {
      setErr(String(e?.message ?? t("logoutFail")))
      setBusy(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-wrap">
        <h1 className="auth-title">{t("title")}</h1>
        <div className="auth-subline">{t("subtitle")}</div>

        <div className="auth-form">
          <div className="auth-input" style={{ display: "grid", alignItems: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <span style={{ opacity: 0.85, fontWeight: 700 }}>{t("email")}</span>
              <span style={{ opacity: 0.95, fontWeight: 800 }}>{user?.email ?? "-"}</span>
            </div>
          </div>

          <div className="auth-input" style={{ display: "grid", alignItems: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <span style={{ opacity: 0.85, fontWeight: 700 }}>{t("userId")}</span>
              <span style={{ opacity: 0.95, fontWeight: 800 }}>
                {user?.id ? shortId(user.id) : "-"}
              </span>
            </div>
          </div>

          <div className="auth-input" style={{ display: "grid", alignItems: "center" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
              <span style={{ opacity: 0.85, fontWeight: 700 }}>{t("verified")}</span>
              <span style={{ opacity: 0.95, fontWeight: 800 }}>
                {user?.emailVerified ? t("yes") : t("no")}
              </span>
            </div>
          </div>

          <button className="auth-btn" onClick={onLogout} disabled={busy}>
            {busy ? t("loggingOut") : t("logout")}
          </button>
        </div>

        {err && <div className="auth-error">{err}</div>}

      </div>
    </div>
  )
}

function shortId(id: string) {
  if (id.length <= 12) return id
  return `${id.slice(0, 6)}…${id.slice(-4)}`
}

const dict = {
  en: {
    title: "Account",
    subtitle: "You are signed in.",
    email: "Email",
    userId: "User ID",
    verified: "Email verified",
    yes: "Yes",
    no: "No",
    logout: "Logout",
    loggingOut: "Logging out...",
    logoutFail: "Logout failed",
  },
  tr: {
    title: "Hesap",
    subtitle: "Giriş yaptın.",
    email: "E-posta",
    userId: "Kullanıcı ID",
    verified: "E-posta doğrulandı",
    yes: "Evet",
    no: "Hayır",
    logout: "Çıkış yap",
    loggingOut: "Çıkış yapılıyor...",
    logoutFail: "Çıkış başarısız",
  },
} as const