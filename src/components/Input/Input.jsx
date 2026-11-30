import { useId } from 'react'

export default function Input({ label, error = '', hint = '', id, className = '', ...props }) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const descriptionId = `${inputId}-description`
  return (
    <div className="w-full space-y-2">
      <label htmlFor={inputId} className="block text-sm font-medium text-zinc-200">{label}</label>
      <input {...props} id={inputId} aria-invalid={Boolean(error)} aria-describedby={error || hint ? descriptionId : undefined} className={`w-full rounded-lg border bg-zinc-950 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 disabled:opacity-50 ${error ? 'border-red-500 focus:ring-red-400' : 'border-zinc-700 focus:border-rose-400 focus:ring-rose-400/30'} ${className}`} />
      {(error || hint) && <p id={descriptionId} className={`text-xs ${error ? 'text-red-300' : 'text-zinc-400'}`}>{error || hint}</p>}
    </div>
  )
}
