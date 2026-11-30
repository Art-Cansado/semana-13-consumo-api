# Entregável 6 — Semana 13

**Repositório:** [https://github.com/Art-Cansado/semana-13-consumo-api](https://github.com/Art-Cansado/semana-13-consumo-api)

Desenvolvimento de Interfaces Dinâmicas e Reativas — Consumo de API Pública.

Buscador Pokémon com React, Vite e Tailwind CSS. Autor: Arthur Gabriel.

## Executar

Node.js 22.12+ ou 24 LTS. `npm ci`, seguido de `npm run dev`. Verificações: `npm run lint` e `npm run build`. Prévia: `npm run preview`. Requer internet para consultar a API e carregar ilustrações; não exige chave.

## API e organização

Endpoint: `https://pokeapi.co/api/v2/pokemon/{nome-ou-id}`.

- `src/services/api.js`: função async/await, fetch, response.ok e conversão do JSON.
- `src/hooks/useBuscaPokemon.js`: estado da requisição e cancelamento com AbortController.
- `src/components/PokemonCard`: card do resultado; converte decímetros em metros e hectogramas em quilogramas.
- `src/App.jsx`: formulário controlado, validação e escolha da interface conforme o estado.

O useEffect chama a função assíncrona carregarInicial para buscar Pikachu ao montar. A busca enviada pelo usuário chama buscar no evento de submit, conforme a dica da atividade, sem depender de cada tecla digitada. Uma nova busca ou a ação Limpar cancela a requisição anterior. A limpeza do efeito cancela a requisição ao desmontar, e a resposta abortada não altera a tela.

| Estado | Feedback |
| --- | --- |
| idle | Convite para iniciar uma consulta |
| loading | Texto e indicador de carregamento |
| success | Card com nome, ID, imagem, tipos, peso e altura |
| not-found | Mensagem amigável para HTTP 404 e botão Limpar busca |
| error | Mensagem de falha e botão Tentar novamente |

Campo vazio ou só espaços apresenta mensagem associada ao input. Um erro na imagem mostra uma alternativa textual sem ocultar os dados.

## Teste manual

1. Abra a página e confira o carregamento inicial de Pikachu.
2. Pesquise bulbasaur ou 25.
3. Pesquise zzzpokemoninexistente: confira a tela de não encontrado e Limpar busca.
4. Desconecte a internet e pesquise: confira o erro de conexão; reconecte e tente novamente.
5. Faça buscas seguidas ou limpe durante o carregamento: a resposta antiga não deve reaparecer.
6. Envie vazio e teste em uma tela pequena.

## Reflexão

**Por que o useEffect é o local ideal para chamadas de API? Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?**

O useEffect permite sincronizar o componente com um sistema externo após a renderização. É apropriado para carregar dados na montagem ou quando uma dependência muda, sem executar a requisição no corpo da renderização. Aqui ele cuida do carregamento inicial. Quando a chamada é consequência direta de um envio de formulário, o evento de submit é o lugar mais claro; não precisamos criar um efeito apenas para reagir ao clique. Bibliotecas e roteadores também podem oferecer mecanismos de carregamento mais completos.

fetch rejeita sua Promise em falhas como erros de rede, mas normalmente resolve mesmo quando a resposta HTTP é 404 ou 500. response.ok indica status entre 200 e 299; verificá-lo permite transformar uma resposta HTTP inválida em erro. try/catch captura esse erro lançado, falhas de rede e erros na leitura do JSON. O código distingue 404 dos demais problemas para apresentar feedback adequado e ignora cancelamentos intencionais. Assim, a interface sai do carregamento para sucesso, não encontrado ou erro, em vez de ficar travada.

## Referências

- [PokeAPI — Documentação](https://pokeapi.co/docs/v2)
- [React — useEffect](https://react.dev/reference/react/useEffect)
