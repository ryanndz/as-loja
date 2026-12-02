# 0002. Camada de services e hook useFetch

- **Status:** Aceita
- **Data:** 2026-12-02

## Contexto
O enunciado (5.2) pede que todas as chamadas à API fiquem em `services` e que componentes não usem `fetch` nem montem URLs. O endereço da API precisa estar num lugar só (2.2). Home, Detalhes e Editar repetiriam a mesma lógica de carregando, erro e "tentar novamente".

## Decisão
- `src/services/api.js` guarda só a `API_URL` (lida de `VITE_API_URL`, com `http://localhost:3001` como valor padrão).
- `src/services/produtosService.js` tem uma função por operação: `listarProdutos`, `buscarProduto`, `criarProduto`, `atualizarProduto` e `excluirProduto`.
  - `tratarResposta` lança um erro quando `!resposta.ok`, porque o `fetch` não rejeita nos erros HTTP.
  - `buscarProduto` devolve `null` no 404, para separar "não encontrado" de "API fora do ar".
- O hook `useFetch(funcaoDoService, dependencias)` controla `dados`, `carregando` e `erro`, oferece `recarregar()` para o botão "Tentar novamente" e cancela a requisição com `AbortController` na limpeza do efeito.

## Consequências
- As páginas ficam curtas e todas tratam os três estados do mesmo jeito.
- O `useFetch` recebe uma função, não uma URL, então a regra "componente não monta URL" continua valendo.
- `buscar` não está nas dependências do efeito, porque ela é recriada a cada render e causaria um loop. Quem chama passa as dependências reais (ex.: `[id]`).
