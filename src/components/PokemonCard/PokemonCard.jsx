import { useState } from 'react'
import Card from '../Card/Card'
import Badge from '../Badge/Badge'

export default function PokemonCard({ pokemon }) {
  const [imagemFalhou, setImagemFalhou] = useState(false)
  const imagem = pokemon.sprites?.other?.['official-artwork']?.front_default ?? pokemon.sprites?.front_default
  return <Card><div className="grid items-center gap-8 sm:grid-cols-2"><div className="grid min-h-64 place-items-center rounded-xl bg-gradient-to-br from-rose-950 to-zinc-950">{imagem && !imagemFalhou ? <img src={imagem} alt={`Ilustração de ${pokemon.name}`} width="256" height="256" onError={() => setImagemFalhou(true)} className="h-56 w-56 object-contain" /> : <p className="text-sm text-zinc-400">Ilustração indisponível</p>}</div><div><p className="font-mono text-sm text-rose-300">#{String(pokemon.id).padStart(3, '0')}</p><h2 className="mt-2 font-display text-4xl font-semibold capitalize">{pokemon.name}</h2><div className="mt-4 flex flex-wrap gap-2">{pokemon.types.map(({ type }) => <Badge key={type.name}>{type.name}</Badge>)}</div><dl className="mt-7 grid grid-cols-2 gap-4"><div><dt className="text-xs text-zinc-400">Altura</dt><dd className="mt-1 text-xl">{(pokemon.height / 10).toLocaleString('pt-BR')} m</dd></div><div><dt className="text-xs text-zinc-400">Peso</dt><dd className="mt-1 text-xl">{(pokemon.weight / 10).toLocaleString('pt-BR')} kg</dd></div></dl><p className="mt-6 text-xs text-zinc-500">Dados da PokeAPI. Tipos exibidos com os nomes fornecidos pela API.</p></div></div></Card>
}
