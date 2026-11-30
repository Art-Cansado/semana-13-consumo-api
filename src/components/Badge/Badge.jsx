const variants = {
  primary: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
  success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  warning: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  neutral: 'border-zinc-600 bg-zinc-800 text-zinc-300',
}
export default function Badge({ children, variant = 'primary' }) {
  return <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${variants[variant] ?? variants.primary}`}>{children}</span>
}
