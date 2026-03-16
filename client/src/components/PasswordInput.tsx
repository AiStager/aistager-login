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
    <div className="auth-pass">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        disabled={disabled}
      />

      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        disabled={disabled}
        aria-label={show ? "Hide password" : "Show password"}
        title={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}