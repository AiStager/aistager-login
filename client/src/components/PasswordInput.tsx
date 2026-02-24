import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

export default function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete,
  disabled,
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
  autoComplete?: string
  disabled?: boolean
}) {
  const [show, setShow] = useState(false)

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        border: "1px solid #d1d5db",
        borderRadius: 8,
        padding: "0 10px",
        height: 44,
        backgroundColor: "#fff",
      }}
    >
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        disabled={disabled}
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          height: "100%",
          fontSize: 14,
          background: "transparent",
        }}
      />

      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        disabled={disabled}
        aria-label={show ? "Hide password" : "Show password"}
        style={{
          border: "none",
          background: "transparent",
          cursor: disabled ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 4,
          color: "#6b7280",
        }}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}