export default function GithubButton({
  onClick,
  disabled,
  label = "Continue with GitHub",
}: {
  onClick: () => void
  disabled?: boolean
  label?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="auth-oauth-btn"
    >
      <span className="auth-oauth-icon" aria-hidden="true">
        <GithubIcon />
      </span>
      <span className="auth-oauth-label">{label}</span>
      <span aria-hidden="true" />
    </button>
  )
}

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12A11.5 11.5 0 0 0 8.36 22.3c.58.1.79-.25.79-.56v-2.02c-3.18.69-3.85-1.35-3.85-1.35-.52-1.3-1.27-1.65-1.27-1.65-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.17 1.75 1.17 1.02 1.75 2.68 1.24 3.33.95.1-.75.4-1.24.72-1.53-2.54-.29-5.22-1.27-5.22-5.64 0-1.25.45-2.27 1.17-3.07-.12-.29-.5-1.46.11-3.05 0 0 .96-.31 3.15 1.17a10.9 10.9 0 0 1 5.74 0c2.18-1.48 3.14-1.17 3.14-1.17.62 1.59.24 2.76.12 3.05.73.8 1.17 1.82 1.17 3.07 0 4.38-2.69 5.35-5.25 5.63.41.35.77 1.03.77 2.08v3.09c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}