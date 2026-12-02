# Minha Loja - Mini E-commerce com React e JSON Server

Trabalho da Avaliação Semestral (AS) da disciplina de Aplicações Frontend - ADS ULBRA Torres.

**Aluno:** Ryan
**Formato:** individual

Aplicação em React que simula uma loja virtual pequena. Dá pra ver os produtos, abrir os detalhes, colocar no carrinho (respeitando o estoque) e cadastrar, editar e excluir produtos. Os dados vem de uma API simulada com o JSON Server.

> Mesmo sendo individual, fiz também a tela de edição (`/editar/:id`) e as regras de estoque, que só eram obrigatórias pra dupla.

---

## Tecnologias e versões

| Tecnologia | Versão |
|---|---|
| React | 19.3.1 |
| Vite | 8.4.1 |
| react-router-dom | 7.18.7 |
| TailwindCSS (com @tailwindcss/vite) | 4.3.5 |
| JSON Server | **0.17.4** (versão fixa no package.json) |
| Node.js usado no desenvolvimento | 24.16.0 |

As requisições são feitas com o `fetch` nativo, sem axios. Não usei nenhuma biblioteca de componentes prontos, todo o visual é Tailwind.

**Sobre a versão do JSON Server:** escolhi a 0.17.4 porque ela gera ids numéricos (`1`, `2`, `3`...). A versão 1.0 (beta) gera ids em texto. Pra não ter problema de comparação no carrinho, todas as comparações de id são feitas convertendo pra string (`String(a) === String(b)`), então funciona nas duas versões.

---

## Como rodar

Pré-requisito: ter o Node.js instalado, versão 20.19 ou mais nova (o Vite 8 não roda no Node 18).

```bash
# 1. instalar as dependências
npm install

# 2. em um terminal, iniciar a API (JSON Server na porta 3001)
npm run server

# 3. em outro terminal, iniciar o frontend
npm run dev
```

Depois é só abrir o endereço que o Vite mostrar no terminal (normalmente http://localhost:5173).

O endereço da API fica definido em um lugar só, no arquivo `src/services/api.js`. Por padrão é `http://localhost:3001`. Se precisar trocar, dá pra criar um arquivo `.env` na raiz (tem um exemplo em `.env.example`):

```
VITE_API_URL=http://localhost:3001
```

Obs: o JSON Server grava as alterações direto no `db.json`. Se quiser voltar os dados originais, é só rodar `git checkout db.json`.

---

## Estrutura de pastas

```
loja-as/
├── db.json                  -> banco de dados do JSON Server (9 produtos)
├── public/
│   └── sem-imagem.svg       -> imagem usada quando a URL do produto não carrega
├── docs/prints/             -> capturas de tela usadas neste README
└── src/
    ├── main.jsx             -> ponto de entrada (BrowserRouter + CarrinhoProvider)
    ├── App.jsx              -> definição das rotas
    ├── index.css            -> import do Tailwind + classes dos botões
    ├── utils.js             -> formatação de preço e troca de imagem quebrada
    ├── services/
    │   ├── api.js           -> URL base da API (único lugar)
    │   └── produtosService.js -> todas as chamadas fetch (GET, POST, PUT, DELETE)
    ├── context/
    │   └── CarrinhoContext.jsx -> estado global do carrinho
    ├── hooks/
    │   ├── useCarrinho.js   -> hook pra acessar o carrinho
    │   ├── useFetch.js      -> hook de busca com loading, erro e "tentar novamente"
    │   └── useTema.js       -> tema claro/escuro salvo no localStorage
    ├── components/
    │   ├── Layout.jsx       -> cabeçalho + <Outlet /> + rodapé
    │   ├── Header.jsx       -> links Home, Carrinho (com quantidade), Novo produto e tema
    │   ├── ProdutoCard.jsx  -> card da listagem
    │   ├── ProdutoForm.jsx  -> formulário único de cadastro e edição (com validação)
    │   ├── ModalConfirmacao.jsx -> modal pra confirmar a exclusão
    │   ├── Carregando.jsx   -> indicador de carregamento
    │   └── MensagemErro.jsx -> mensagem de erro com botão "Tentar novamente"
    └── pages/
        ├── Home.jsx         -> listagem, busca, filtro, ordenação e exclusão
        ├── Detalhes.jsx     -> detalhes do produto e "Adicionar ao carrinho"
        ├── Carrinho.jsx
        ├── Cadastro.jsx
        ├── Editar.jsx
        └── NaoEncontrada.jsx -> página 404
```

Os componentes nunca usam `fetch` nem montam URL, eles só chamam as funções de `services/produtosService.js`.

### Rotas e navegação

| Rota | Página |
|---|---|
| `/` | Home (listagem de produtos) |
| `/produto/:id` | Detalhes do produto |
| `/carrinho` | Carrinho |
| `/cadastro` | Cadastro de produto |
| `/editar/:id` | Edição de produto |
| `*` | Página 404 |

Todas as rotas ficam dentro de uma rota pai que usa o componente `Layout`, que tem o cabeçalho e um `<Outlet />`. Assim o cabeçalho não é repetido em cada página.

Fluxo principal: **Home** → "Ver detalhes" → **Detalhes** → "Adicionar ao carrinho" → **Carrinho**. Pela Home também dá pra ir pra **Editar** (botão Editar) ou excluir. Pelo cabeçalho vai pra **Novo produto**. Depois de cadastrar ou editar, o `useNavigate` manda de volta pra Home.

---

## Context API (carrinho)

O carrinho fica em `src/context/CarrinhoContext.jsx`. Criei o contexto com `createContext` e um componente `CarrinhoProvider`, que envolve toda a aplicação no `main.jsx`. Por isso qualquer página consegue acessar o carrinho.

**O que ele guarda:** um array `itens`, onde cada item tem `id`, `nome`, `preco`, `imagem`, `estoque` e `quantidade`. Também calcula `totalItens` (soma das quantidades, mostrado no cabeçalho) e `totalGeral` (soma de preço × quantidade).

**Funções:**

| Função | O que faz |
|---|---|
| `adicionar(produto)` | adiciona 1 unidade. Não deixa se o estoque for 0 ou se já chegou no estoque |
| `aumentar(id)` | +1, só se a quantidade for menor que o estoque |
| `diminuir(id)` | -1, mínimo 1 |
| `remover(id)` | tira o item do carrinho |
| `limpar()` | esvazia o carrinho |
| `sincronizarProduto(produto)` | usado depois de editar: atualiza os dados e ajusta a quantidade se o estoque diminuiu |
| `quantidadeNoCarrinho(id)` | quantas unidades daquele produto já estão no carrinho |

Pra acessar, as páginas usam o hook próprio `useCarrinho()` (`src/hooks/useCarrinho.js`), que faz o `useContext` e dá erro se for usado fora do provider.

**Quem consome:** `Header` (quantidade total), `Detalhes` (adicionar e verificar estoque), `Carrinho` (listar, aumentar, diminuir, remover, limpar), `Home` (remove do carrinho quando exclui um produto) e `Editar` (sincroniza o produto editado).

---

## Consumo da API

Base: `http://localhost:3001`

| Método | Endpoint | Uso |
|---|---|---|
| GET | `/produtos` | lista os produtos na Home |
| GET | `/produtos/:id` | busca um produto (Detalhes e Editar) |
| POST | `/produtos` | cadastra um produto |
| PUT | `/produtos/:id` | atualiza um produto |
| DELETE | `/produtos/:id` | exclui um produto |

Exemplos (estão em `src/services/produtosService.js`):

```js
// GET
const resposta = await fetch(`${API_URL}/produtos`);

// POST
await fetch(`${API_URL}/produtos`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: 'Caderno', descricao: '...', preco: 29.9, imagem: 'https://...', estoque: 20 }),
});

// PUT
await fetch(`${API_URL}/produtos/3`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: 3, nome: 'Notebook 14 Polegadas', /* ...todos os campos... */ estoque: 1 }),
});

// DELETE
await fetch(`${API_URL}/produtos/3`, { method: 'DELETE' });
```

**Tratamento de erros:** toda função do service confere `resposta.ok`. Se não for ok, lança um erro. No caso do GET de um produto, se a API responder 404 a função retorna `null`, e a página mostra "Produto não encontrado" em vez de quebrar. Quando a API está desligada o `fetch` falha e aparece a mensagem de erro com o botão **Tentar novamente**.

**Loading:** as buscas usam o hook `useFetch`, que controla os estados `carregando`, `erro` e `dados` com `useState`, faz a requisição dentro de um `useEffect` e usa um `AbortController` pra cancelar a requisição se o usuário sair da página antes dela terminar (essa é a "limpeza" do useEffect). A função `recarregar()` é usada pelo botão Tentar novamente.

Os três estados (carregando, erro e vazio) aparecem na Home e nos Detalhes. No formulário o botão fica desativado e mostra "Salvando..." enquanto envia.

---

## Funcionalidades implementadas

- Listagem dos produtos com imagem, nome, preço, botão Ver detalhes, Editar e Excluir
- Selo **Esgotado** nos produtos com estoque zero
- Imagem substituta quando a URL da imagem não carrega (evento `onError`) - o produto "Mochila para Notebook" do db.json tem um link quebrado de propósito pra mostrar isso
- Página de detalhes com `useParams`
- Carrinho global com Context API: aumentar, diminuir, remover, limpar, subtotal e total
- Cadastro (POST), edição (PUT) e exclusão (DELETE) com confirmação
- Página 404
- Estados de carregando, erro e vazio

### Regras de estoque

- Produto com estoque 0: botão "Adicionar ao carrinho" desativado e selo Esgotado.
- A quantidade no carrinho nunca passa do estoque. Quando chega no limite, o botão de adicionar (nos detalhes) e o botão "+" (no carrinho) ficam desativados e aparece a mensagem **"Estoque máximo atingido"**.
- Se um produto for editado e o estoque novo for menor que a quantidade no carrinho, a quantidade é reduzida pro estoque novo. Se o estoque virar 0, o item sai do carrinho (função `sincronizarProduto`).
- Se o produto for excluído, ele sai do carrinho também.
- Não tem finalização de compra, então o estoque da API não diminui quando adiciona no carrinho.

### Validação do formulário

O mesmo componente `ProdutoForm` é usado no cadastro e na edição. Ao enviar, a função `validar` confere:

| Campo | Regra |
|---|---|
| Nome | obrigatório, pelo menos 3 caracteres |
| Descrição | obrigatória |
| Preço | número válido, maior que zero (aceita vírgula ou ponto) |
| URL da imagem | obrigatória, começando com `http://` ou `https://` |
| Estoque | número inteiro, maior ou igual a zero |

Se tiver erro, o envio é bloqueado, a mensagem aparece embaixo do campo (com `role="alert"`) e o foco vai pro **primeiro campo inválido** usando `useRef`. Se a requisição falhar (API fora do ar), aparece uma mensagem de erro e o que foi digitado continua no formulário.

### Acessibilidade e responsividade

- Todo campo tem `<label>` associado com `htmlFor`
- Toda imagem tem `alt` com o nome do produto
- Foco do teclado visível (`focus-visible:ring`) e tudo acessível com Tab
- Mensagens de erro e de estoque com `role="alert"`, e campos com erro com `aria-invalid`
- O modal de exclusão usa `role="alertdialog"`, o foco começa no botão Cancelar, o Tab não sai do modal, fecha com Esc e, ao fechar, o foco volta para o botão Excluir
- Grid de produtos com 1 coluna no celular, 2 no tablet, 3 ou 4 no desktop. Testado em 375px, 768px e 1280px.

---

## Capturas de tela

**1. Home com a listagem de produtos.** O "Headphone Sem Fio" tem estoque zero e aparece com o selo Esgotado. A "Mochila para Notebook" está com a imagem substituta porque a URL dela não carrega.

![Home desktop](docs/prints/01-home-desktop.png)

**2. Home em tela de celular (375px).** Os cards ficam em uma coluna e o menu quebra a linha.

![Home celular](docs/prints/02-home-celular.png)

**3. Detalhes de um produto.**

![Detalhes](docs/prints/03-detalhes.png)

**4. Cadastro com o formulário preenchido corretamente.**

![Cadastro preenchido](docs/prints/04-cadastro-preenchido.png)

**5. Cadastro com erros de validação.** Nome com menos de 3 caracteres, preço negativo, URL sem http e estoque quebrado. O foco foi pro campo Nome, que é o primeiro inválido.

![Cadastro com erros](docs/prints/05-cadastro-com-erros.png)

**6. Edição de um produto existente.** O formulário já abre preenchido com os dados que vieram da API (é o mesmo componente do cadastro).

![Edição](docs/prints/06-edicao-produto.png)

**7. Confirmação de exclusão.** O DELETE só é enviado depois de clicar em "Sim, excluir".

![Confirmação de exclusão](docs/prints/07-confirmacao-exclusao.png)

**8. Carrinho com itens adicionados**, mostrando nome, quantidade, preço unitário, subtotal, estoque máximo e total geral.

![Carrinho](docs/prints/08-carrinho-com-itens.png)

**9. Carrinho com a mensagem de estoque máximo atingido.** O Notebook tem 2 unidades em estoque e já tem 2 no carrinho, então o botão "+" fica desativado.

![Estoque máximo no carrinho](docs/prints/09-carrinho-estoque-maximo.png)

Nos detalhes o botão "Adicionar ao carrinho" também é desativado:

![Estoque máximo nos detalhes](docs/prints/03b-detalhes-estoque-maximo.png)

**10. Estado de erro da API (JSON Server desligado).**

![Erro da API](docs/prints/10-erro-api.png)

**11. Página 404.**

![Página 404](docs/prints/11-pagina-404.png)

Outros estados:

| Produto com id inexistente | Carrinho vazio |
|---|---|
| ![Produto não encontrado](docs/prints/03c-produto-nao-encontrado.png) | ![Carrinho vazio](docs/prints/08b-carrinho-vazio.png) |

---

## Decisões técnicas e dificuldades

Separei todas as chamadas da API em `services` e criei o hook `useFetch` pra não repetir a lógica de loading/erro em cada página. A maior dificuldade foi a regra de estoque no carrinho quando o produto é editado: no começo o carrinho guardava o estoque antigo e deixava passar do limite, então criei a função `sincronizarProduto`, que é chamada depois do PUT. Também tive que cuidar da comparação de ids, porque dependendo da versão do JSON Server o id vem como número ou texto (resolvi comparando sempre como string). Troquei o `window.confirm` por um modal próprio na exclusão porque fica melhor visualmente e dá pra controlar o foco.

---

## Uso de ferramentas de IA

Usei o **Claude** (da Anthropic), pela extensão Claude Code no VS Code, como assistente de código.

**Durante o desenvolvimento**, pra:

- tirar dúvidas sobre React Router 7 e Tailwind 4 (configuração do plugin do Vite e do modo escuro);
- ajudar a estruturar o Context do carrinho e a regra de sincronizar o estoque depois da edição;
- revisar o formulário de validação e a parte de acessibilidade;
- ajudar a escrever esta documentação e tirar as capturas de tela.

**Na revisão final**, pra:

- conferir o projeto item por item contra o enunciado. Dessa revisão saíram algumas correções: o foco no formulário passou a seguir a ordem da tela (o Estoque vem antes da URL da imagem), os Detalhes de produto esgotado passaram a mostrar o estoque, o Tab ficou preso dentro do modal de exclusão e a quantidade no carrinho ganhou um texto pra leitor de tela;
- testar essas correções num navegador automatizado, com a API ligada e desligada, e testar a instalação do zero numa pasta nova seguindo só este README;
- organizar a pasta `ia/`, com as instruções pra assistentes de IA (`AGENTS.md`), a lista de tarefas, o histórico das sessões e o registro das decisões técnicas.

Revisei e testei todo o código entregue.

---

## Funcionalidades opcionais implementadas

- **Busca, filtro e ordenação:** na Home tem busca por nome, filtro por categoria e ordenação por menor/maior preço.
- **Tema claro e escuro:** botão no cabeçalho que alterna usando as variantes `dark:` do Tailwind. A escolha fica salva no localStorage (hook `useTema`).

![Tema escuro](docs/prints/12-tema-escuro.png)
