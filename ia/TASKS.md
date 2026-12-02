# TASKS.md: Backlog das atividades

Status: `- [ ]` a fazer · `- [x]` feito. A numeração entre parênteses é a do enunciado da AS.

Formato do trabalho: **individual**. A edição (4.6) e as regras de estoque (5) foram feitas mesmo assim, como extra.

## Em andamento

_(nada no momento)_

## A fazer: entrega

- [ ] Enviar o link https://github.com/ryanndz/as-loja no ambiente da disciplina. (9.1)
- [x] Seção "Uso de ferramentas de IA" do README revisada, sem o comentário de rascunho, incluindo a revisão final e a pasta `ia/`. (7)
- [x] Criar o repositório no GitHub e enviar o código: https://github.com/ryanndz/as-loja, branch `master`. (9.1)
- [x] Professor como colaborador: não é preciso, porque o repositório é público. (9.1)
- [x] Clonar o projeto numa pasta nova e rodar seguindo só o README: `npm install`, `npm run server` e `npm run dev` funcionaram, sem `.env`. (9.2)

## A fazer: opcionais (extra, até 0,5 ponto; hoje há 0,2)

- [ ] Carrinho no localStorage, guardando id + quantidade e revalidando na API ao carregar (0,1)
- [ ] Paginação na Home com `_page` e `_limit` do JSON Server (0,1)
- [ ] Favoritos com localStorage e página própria (0,1)
- [ ] Finalizar compra: POST em /pedidos, PATCH no estoque e página de confirmação (0,2)
- [ ] Login e rotas protegidas usando /usuarios (0,2)
- [ ] Publicação do frontend + API acessível (0,1)

## Riscos conhecidos

- Os 6 commits foram feitos todos no mesmo dia (2026-12-02). O critério "Estrutura" (9) pede commits distribuídos ao longo do desenvolvimento. Os próximos trabalhos devem ser commitados em partes.

## Feito

### Correções da revisão geral (2026-12-02)
- [x] Foco no primeiro campo inválido segue a ordem da tela (Estoque vem antes da URL da imagem)
- [x] Detalhes de produto esgotado mostram "Estoque: 0 unidades" junto do selo
- [x] Modal de exclusão: Tab não sai do modal e o foco volta para o Excluir ao fechar
- [x] Quantidade no carrinho anunciada como "Quantidade: n" para leitor de tela
- [x] `.env` no .gitignore

### Critérios de avaliação (9)
- [x] Estrutura: pastas components/pages/context/hooks/services, um formulário para cadastro e edição
- [x] Rotas: layout com Outlet, todas as rotas, 404, redirecionamentos com useNavigate
- [x] Carrinho e Context API: hook useCarrinho, operações, total, carrinho vazio
- [x] Regras de estoque: bloqueios nos detalhes e no carrinho, ajuste na edição (`sincronizarProduto`), remoção na exclusão
- [x] CRUD e estados: GET/POST/PUT/DELETE com confirmação; carregando, erro e vazio
- [x] Validações: todas as regras, mensagem abaixo do campo, foco com useRef
- [x] Tailwind, responsividade e acessibilidade (375 / 768 / 1280 px)
- [x] Documentação: README com todas as seções da parte 6

### Capturas obrigatórias (6.1), em docs/prints/
- [x] Home com produto esgotado (01)
- [x] Home no celular (02)
- [x] Detalhes (03)
- [x] Cadastro preenchido (04)
- [x] Cadastro com erros (05)
- [x] Edição (06)
- [x] Confirmação de exclusão (07)
- [x] Carrinho com itens (08)
- [x] Carrinho com estoque máximo (09)
- [x] Erro da API (10)
- [x] Página 404 (11)

### Lista de conferência (9.2)
- [x] Produto com estoque zero, estoque baixo e id inexistente
- [x] Formulário vazio e com valores inválidos
- [x] API desligada
- [x] Tela de celular
- [x] Todas as capturas no README
- [x] Instalação em pasta nova seguindo só o README

### Opcionais
- [x] Busca, filtro e ordenação (0,1)
- [x] Tema claro e escuro (0,1)
