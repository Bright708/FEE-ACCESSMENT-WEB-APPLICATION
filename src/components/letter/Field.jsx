export const inputClass =
  'min-h-12 w-full border border-ink bg-white px-3 py-2.5 text-base font-normal text-ink'

/** A labelled form control with optional hint and error text. */
export default function Field({ label, hint, error, className = '', children }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm font-semibold ${className}`}>
      {label}
      {children}
      {hint && <span className="text-xs font-normal text-ink-muted">{hint}</span>}
      {error && <span className="text-sm font-normal text-alert">{error}</span>}
    </label>
  )
}
