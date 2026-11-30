export default function Frame({ semana, titulo, descricao, children }) {
  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-rose-600 focus:p-4">Pular para o conteúdo</a>
      <header className="border-b border-zinc-800"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6"><a href="#" className="flex items-center gap-3 font-display font-semibold"><span aria-hidden="true" className="rounded-lg bg-rose-600 px-2.5 py-2 text-sm">&lt;/&gt;</span>Meu espaço de estudos</a><span className="text-xs text-zinc-400">REACT LAB / {semana}</span></div></header>
      <main id="conteudo" className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-rose-400">DESENVOLVIMENTO DE INTERFACES · SEMANA {semana}</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">{titulo}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">{descricao}</p>
        <div className="mt-10">{children}</div>
      </main>
      <footer className="border-t border-zinc-800 px-5 py-6 text-center text-xs text-zinc-500">Arthur Gabriel · Desenvolvimento de Interfaces Dinâmicas e Reativas</footer>
    </div>
  )
}
