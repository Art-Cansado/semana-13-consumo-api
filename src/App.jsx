import { useState } from 'react'
import Frame from './components/Frame/Frame'
import Input from './components/Input/Input'
import Button from './components/Button/Button'
import Card from './components/Card/Card'
import Alert from './components/Alert/Alert'
import PokemonCard from './components/PokemonCard/PokemonCard'
import useBuscaPokemon from './hooks/useBuscaPokemon'

export default function App() {
  const [termo, setTermo] = useState('')
  const [erroCampo, setErroCampo] = useState('')
  const { status, dados, mensagem, buscar, limpar } = useBuscaPokemon()

  function limparBusca() { limpar(); setTermo(''); setErroCampo('') }
  function enviar(event) {
    event.preventDefault()
    if (!termo.trim()) { limpar(); setErroCampo('Digite o nome ou o número de um Pokémon.'); return }
    setErroCampo('')
    buscar(termo.trim().toLowerCase())
  }

  return <Frame semana="13" titulo="Uma busca. Um novo Pokémon." descricao="Explore dados reais de uma API pública. Pesquise pelo nome ou número e acompanhe cada etapa da consulta."><div className="grid items-start gap-6 lg:grid-cols-[1fr_1.6fr]"><Card titulo="Encontre seu Pokémon" descricao="Exemplos: pikachu, bulbasaur ou 25."><form noValidate onSubmit={enviar} className="space-y-4"><Input label="Nome ou número" placeholder="Ex.: pikachu" value={termo} onChange={(event) => { setTermo(event.target.value); setErroCampo('') }} error={erroCampo} autoComplete="off" /><div className="flex flex-wrap gap-3"><Button type="submit">{status === 'loading' ? 'Buscar outro' : 'Buscar Pokémon'}</Button><Button variant="secondary" onClick={limparBusca}>Limpar</Button></div></form><p className="mt-6 text-xs leading-relaxed text-zinc-500">Ao abrir a página, Pikachu é consultado automaticamente. Novas buscas acontecem ao enviar o formulário.</p></Card><section aria-label="Resultado da busca" aria-busy={status === 'loading'} className="min-w-0"><div aria-live="polite">{status === 'loading' && <Card><div role="status" className="flex min-h-64 items-center justify-center gap-3 text-sm text-zinc-300"><span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-700 border-t-rose-400 motion-reduce:animate-none" />Buscando Pokémon...</div></Card>}{status === 'idle' && <Card titulo="Pronto para explorar?" descricao="Digite um nome ou número no campo ao lado para começar uma nova busca." />}{status === 'not-found' && <Card titulo="Não encontramos esse Pokémon" descricao={mensagem}><Button variant="secondary" onClick={limparBusca}>Limpar busca</Button></Card>}{status === 'error' && <Alert variant="error" titulo="Não foi possível conectar">{mensagem}<div className="mt-4"><Button size="sm" onClick={() => buscar(termo.trim() || 'pikachu')}>Tentar novamente</Button></div></Alert>}</div>{status === 'success' && <PokemonCard key={dados.id} pokemon={dados} />}</section></div></Frame>
}
