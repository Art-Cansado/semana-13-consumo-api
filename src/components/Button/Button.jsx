const variants = {
  primary: 'bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-400',
  secondary: 'border border-zinc-600 bg-transparent text-zinc-100 hover:bg-zinc-800 focus-visible:ring-zinc-400',
  danger: 'bg-red-900 text-red-100 hover:bg-red-800 focus-visible:ring-red-400',
}
const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-5 py-3 text-sm' }

export default function Button({ children, variant = 'primary', size = 'md', type = 'button', className = '', ...props }) {
  return <button {...props} type={type} className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}>{children}</button>
}
