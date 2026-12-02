# AGENTS.md: Diretrizes para agentes de IA

Este arquivo é lido por qualquer assistente de IA (Claude, ChatGPT/Codex, Cursor, Copilot, Gemini) antes de mexer no projeto. Leia-o inteiro antes de começar.

## O projeto

Mini e-commerce em React feito para a **Avaliação Semestral (AS)** da disciplina Aplicações Frontend (ADS, ULBRA Torres). O trabalho é **individual** e o autor é o Ryan.

A loja lista produtos, mostra os detalhes, tem carrinho com regras de estoque e o CRUD completo de produtos. Os dados vêm de uma API simulada com o JSON Server (`db.json`). Não existe backend próprio.

Os arquivos de apoio para IA ficam todos nesta pasta `ia/`. O README fica na raiz porque o enunciado exige.

- Visão geral e entrega para o professor: [README.md](../README.md)
- Tarefas em aberto: [TASKS.md](TASKS.md)
- Histórico das sessões: [MEMORY.md](MEMORY.md)
- Arquitetura e fluxos: [architecture.md](architecture.md)
- Decisões técnicas: [adr/](adr/)

## Comandos

```bash
npm install       # dependências (Node 20.19+; o Vite 8 não roda no Node 18)
npm run server    # API: JSON Server 0.17.4 em http://localhost:3001
npm run dev       # frontend: Vite em http://localhost:5173
npm run lint      # oxlint
npm run build     # build de produção
```

O JSON Server grava as alterações direto no `db.json`. Para restaurar os dados originais: `git checkout db.json`.

## Regras obrigatórias do enunciado (não quebrar)

Essas regras valem nota. Qualquer mudança no código precisa respeitá-las:

1. **React + Vite em JavaScript** (sem TypeScript nos arquivos de código).
2. **Requisições só com `fetch` nativo.** Proibido axios, React Query e SWR.
3. **Estilo só com TailwindCSS.** Proibido Bootstrap, Material UI, shadcn ou qualquer biblioteca de componentes prontos.
4. **Rotas com react-router-dom.** O layout comum usa `<Outlet />`.
5. **Toda chamada à API fica em `src/services/`.** Componentes e páginas nunca usam `fetch` nem montam URLs.
6. **O endereço da API fica num lugar só:** `src/services/api.js` (lê `VITE_API_URL`).
7. **O carrinho é estado global com Context API**, acessado pelo hook `useCarrinho`.
8. **A versão do JSON Server fica fixa** (`0.17.4`) no package.json e registrada no README.
9. **O `db.json` tem pelo menos 8 produtos**, com pelo menos 1 de estoque zero e 1 de estoque baixo (1 ou 2 unidades). Hoje são 9.

## Convenções do código

- **Ids são comparados sempre como string** (`String(a) === String(b)`), porque o JSON Server pode gerar id número ou texto. Ver [ADR 0001](adr/0001-json-server-0.17-e-ids-como-string.md).
- Nomes de variáveis, funções, componentes e textos da interface **em português** (`adicionar`, `listarProdutos`, `ProdutoCard`).
- Componentes são funções com `export default` no final. Hooks e services usam export nomeado.
- O estado do carrinho é alterado só com atualização funcional (`setItens(atual => ...)`) e de forma imutável (`map`, `filter`, spread).
- Toda tela que busca dados trata **carregando, erro (com "Tentar novamente") e vazio/não encontrado**, usando `useFetch`, `<Carregando />` e `<MensagemErro />`.
- Acessibilidade: todo input tem `<label htmlFor>`, toda imagem tem `alt`, mensagens de erro e de estoque usam `role="alert"` e o foco fica visível com `focus-visible:ring`.
- Botões usam as classes `.btn`, `.btn-primario`, `.btn-secundario` e `.btn-perigo` de `src/index.css`.
- Toda cor nova precisa da variante `dark:` correspondente (o tema escuro é uma funcionalidade entregue).

## Pastas

```
src/
  components/   peças reutilizáveis (Header, Layout, ProdutoCard, ProdutoForm, modal, estados)
  pages/        uma página por rota
  context/      CarrinhoContext (estado global)
  hooks/        useFetch, useCarrinho, useTema
  services/     api.js (URL) e produtosService.js (GET/POST/PUT/DELETE)
  utils.js      formatarPreco, imagem substituta
docs/prints/    capturas de tela usadas no README
ia/             estes arquivos de apoio para IA (AGENTS, TASKS, MEMORY, arquitetura, ADRs)
.claude/        CLAUDE.md, que só importa este AGENTS.md
```

## Como trabalhar neste projeto

1. Leia [TASKS.md](TASKS.md) para saber o que está em aberto.
2. Prefira soluções simples a soluções "espertas". Não use padrões que a disciplina não cobre (por exemplo `useReducer`, `useMemo` ou bibliotecas extras) sem pedir antes.
3. Antes de dar uma tarefa como pronta, teste com o JSON Server ligado **e** desligado.
4. Ao terminar uma sessão de trabalho:
   - marque as tarefas concluídas em [TASKS.md](TASKS.md);
   - acrescente uma entrada em [MEMORY.md](MEMORY.md) (data, o que foi feito, o que ficou pendente);
   - se tomou uma decisão técnica relevante, crie um ADR novo em `ia/adr/` (veja o modelo em [adr/README.md](adr/README.md));
   - se a mudança afeta algo que o README documenta, atualize o README.
5. Commits em português, curtos, descrevendo a funcionalidade (veja `git log`).
6. Não commitar `node_modules`, `.env` nem arquivos `.local`.
