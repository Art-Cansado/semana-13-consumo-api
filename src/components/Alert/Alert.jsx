const variants = {
  success: { style: 'border-emerald-500/30 bg-emerald-950/60 text-emerald-200', icon: '✓' },
  error: { style: 'border-red-500/30 bg-red-950/60 text-red-200', icon: '!' },
  warning: { style: 'border-amber-500/30 bg-amber-950/60 text-amber-200', icon: '△' },
}
export default function Alert({ children, variant = 'success', titulo }) {
  const appearance = variants[variant] ?? variants.success
  return (
    <div role={variant === 'error' ? 'alert' : 'status'} className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${appearance.style}`}>
      <span aria-hidden="true" className="font-bold">{appearance.icon}</span>
      <div>{titulo && <p className="mb-1 font-semibold">{titulo}</p>}<div>{children}</div></div>
    </div>
  )
}
