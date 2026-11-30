export default function Card({ numero, titulo, descricao, exemplo, children }) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      {numero && <span className="font-display text-sm text-rose-400">{numero}</span>}
      {titulo && <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-white">{titulo}</h2>}
      {descricao && <p className="mt-3 text-sm leading-relaxed text-zinc-400">{descricao}</p>}
      {exemplo && <code className="mt-5 block break-words border-t border-zinc-800 pt-4 text-xs text-rose-300">{exemplo}</code>}
      {children && <div className="mt-5">{children}</div>}
    </article>
  )
}
