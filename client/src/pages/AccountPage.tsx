import { useParams } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

export default function AccountPage() {
  const { user, logout } = useAuth()
  const { lang } = useParams()
  const safeLang = lang === "tr" ? "tr" : "en"
  const t = (key: keyof typeof dict.en) => dict[safeLang][key]

  return (
    <div style={{ padding: 24, maxWidth: 520 }}>
      <h2>{t("title")}</h2>

      <div style={{ marginTop: 10 }}>
        <div>
          <strong>{t("email")}:</strong> {user?.email ?? "-"}
        </div>
        <div>
          <strong>{t("userId")}:</strong> {user?.id ?? "-"}
        </div>
        <div>
          <strong>{t("verified")}:</strong>{" "}
          {user?.emailVerified ? t("yes") : t("no")}
        </div>
      </div>

      <button
        onClick={logout}
        style={{ marginTop: 16, padding: 10, width: "100%" }}
      >
        {t("logout")}
      </button>
    </div>
  )
}

const dict = {
  en: {
    title: "Account",
    email: "Email",
    userId: "User ID",
    verified: "Email verified",
    yes: "Yes",
    no: "No",
    logout: "Logout",
  },
  tr: {
    title: "Hesap",
    email: "E-posta",
    userId: "Kullanıcı ID",
    verified: "E-posta doğrulandı",
    yes: "Evet",
    no: "Hayır",
    logout: "Çıkış yap",
  },
} as const