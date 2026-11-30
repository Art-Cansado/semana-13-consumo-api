import { useCallback, useEffect, useRef, useState } from 'react'
import { buscarPokemon } from '../services/api'

export default function useBuscaPokemon() {
  const [resultado, setResultado] = useState({ status: 'loading', dados: null, mensagem: '' })
  const controle = useRef(null)

  const consultar = useCallback(async (termo, signal) => {
    setResultado({ status: 'loading', dados: null, mensagem: '' })
    try {
      const dados = await buscarPokemon(termo, signal)
      if (!signal.aborted) setResultado({ status: 'success', dados, mensagem: '' })
    } catch (erro) {
      if (signal.aborted) return
      setResultado({ status: erro.status === 404 ? 'not-found' : 'error', dados: null, mensagem: erro.status === 404 ? 'Nenhum Pokémon encontrado. Confira o nome ou tente outro número.' : 'Não foi possível consultar a API. Verifique sua conexão e tente novamente.' })
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    controle.current = controller
    async function carregarInicial() {
      await consultar('pikachu', controller.signal)
    }
    carregarInicial()
    return () => controle.current?.abort()
  }, [consultar])

  function buscar(termo) {
    controle.current?.abort()
    const controller = new AbortController()
    controle.current = controller
    consultar(termo, controller.signal)
  }

  function limpar() {
    controle.current?.abort()
    setResultado({ status: 'idle', dados: null, mensagem: '' })
  }

  return { ...resultado, buscar, limpar }
}
