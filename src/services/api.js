export class ErroHttp extends Error {
  constructor(status) {
    super(`A API respondeu com o código ${status}.`)
    this.name = 'ErroHttp'
    this.status = status
  }
}

export async function buscarPokemon(termo, signal) {
  const busca = String(termo).trim().toLowerCase()
  const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(busca)}`, { signal })
  if (!resposta.ok) throw new ErroHttp(resposta.status)
  const dados = await resposta.json()
  if (!dados || typeof dados.name !== 'string' || !Number.isInteger(dados.id) || !Array.isArray(dados.types) || !dados.types.every((item) => typeof item?.type?.name === 'string') || !Number.isFinite(dados.height) || !Number.isFinite(dados.weight)) throw new Error('A API retornou dados em um formato inesperado.')
  return dados
}
