# Arquitetura: diagramas e fluxos

Os diagramas usam [Mermaid](https://mermaid.js.org/). O GitHub e o VS Code mostram como imagem, e qualquer IA consegue ler o texto.

## 1. Camadas

```mermaid
flowchart TB
  subgraph UI["Interface (React)"]
    P[pages/] --> C[components/]
  end
  P --> H[hooks/ useFetch, useCarrinho, useTema]
  H --> CTX[context/ CarrinhoContext]
  H --> S[services/ produtosService]
  P --> S
  S --> API[(JSON Server :3001<br/>db.json)]
```

Regra: só `services/` fala com a API. As páginas chamam funções do service, direto ou através do `useFetch`.

## 2. Árvore de componentes

```mermaid
flowchart TB
  main[main.jsx] --> SM[StrictMode] --> BR[BrowserRouter] --> CP[CarrinhoProvider] --> App
  App --> L[Layout]
  L --> Header
  L --> O{{Outlet}}
  L --> Footer[footer]
  O --> Home
  O --> Detalhes
  O --> Carrinho
  O --> Cadastro
  O --> Editar
  O --> NaoEncontrada
  Home --> ProdutoCard
  Home --> ModalConfirmacao
  Cadastro --> ProdutoForm
  Editar --> ProdutoForm
```

## 3. Rotas e navegação

| Rota | Página | Dados |
|---|---|---|
| `/` | Home | `GET /produtos` |
| `/produto/:id` | Detalhes | `GET /produtos/:id` |
| `/carrinho` | Carrinho | só o Context, sem API |
| `/cadastro` | Cadastro | `POST /produtos` |
| `/editar/:id` | Editar | `GET` + `PUT /produtos/:id` |
| `*` | NaoEncontrada | não usa |

```mermaid
flowchart LR
  Home -- Ver detalhes --> Detalhes
  Home -- Editar --> Editar
  Home -- Excluir --> Modal{Confirma?}
  Modal -- sim: DELETE --> Home
  Detalhes -- Adicionar --> Detalhes
  Detalhes -- Ir para o carrinho --> Carrinho
  Header -- Novo produto --> Cadastro
  Cadastro -- POST ok: navigate('/') --> Home
  Editar -- PUT ok: navigate('/') --> Home
  Carrinho -- vazio: Ver produtos --> Home
```

## 4. Busca de dados (useFetch)

```mermaid
sequenceDiagram
  participant Pg as Página
  participant UF as useFetch
  participant Sv as produtosService
  participant API as JSON Server
  Pg->>UF: useFetch(listarProdutos)
  UF->>UF: carregando = true
  UF->>Sv: buscar(signal)
  Sv->>API: fetch GET
  alt resposta ok
    API-->>Sv: 200 + JSON
    Sv-->>UF: dados
  else 404 em buscarProduto
    Sv-->>UF: null (produto não encontrado)
  else API fora do ar
    Sv-->>UF: erro
    UF->>UF: erro = mensagem
  end
  UF-->>Pg: { dados, carregando, erro, recarregar }
  Note over Pg,UF: "Tentar novamente" chama recarregar(),<br/>que muda "tentativa" e roda o efeito de novo
  Note over UF: Ao desmontar: AbortController.abort()
```

## 5. Carrinho e regras de estoque

Estado: `itens = [{ id, nome, preco, imagem, estoque, quantidade }]`. Os valores `totalItens` e `totalGeral` são calculados a cada render com `reduce`.

```mermaid
flowchart TB
  A[adicionar produto] --> B{estoque = 0?}
  B -- sim --> X[recusa: botão desativado]
  B -- não --> C{qtd no carrinho >= estoque?}
  C -- sim --> Y[recusa: Estoque máximo atingido]
  C -- não --> D{já está no carrinho?}
  D -- sim --> E[quantidade + 1]
  D -- não --> F[novo item, quantidade 1]

  G[editar produto: PUT] --> H[sincronizarProduto]
  H --> I["quantidade = min(quantidade, novo estoque)"]
  I --> J{quantidade = 0?}
  J -- sim --> K[remove do carrinho]

  M[excluir produto: DELETE] --> N["remover(id) do carrinho"]
```

Quem consome o Context (via `useCarrinho`):

| Componente | Usa |
|---|---|
| Header | `totalItens` |
| Home | `remover` |
| Detalhes | `adicionar`, `quantidadeNoCarrinho` |
| Carrinho | `itens`, `totalGeral`, `aumentar`, `diminuir`, `remover`, `limpar` |
| Editar | `sincronizarProduto` |

## 6. Formulário (cadastro e edição)

```mermaid
flowchart LR
  S[submit] --> V["validar(valores)"]
  V --> E{tem erro?}
  E -- sim --> F["foca o 1º campo inválido (useRef)"]
  E -- não --> B[enviando = true, botão desativado]
  B --> O["onSalvar(produto)"]
  O -- ok --> N["navigate('/')"]
  O -- falha --> M[mostra erro e mantém o que foi digitado]
```
