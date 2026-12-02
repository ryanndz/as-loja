# MEMORY.md: Diário de bordo das sessões

Uma entrada por sessão de trabalho, a mais recente no topo. Cada entrada diz **o que foi feito**, **o que foi decidido** e **o que ficou pendente**, para que a próxima sessão (humana ou de IA) continue sem precisar redescobrir nada.

Modelo:

```markdown
## AAAA-MM-DD: título curto
**Feito:** ...
**Decidido:** ... (link para o ADR, se houver)
**Pendente:** ... (deve estar também no TASKS.md)
```

---

## 2026-12-02: Publicação no GitHub

**Feito:**
- Dois commits: correções da revisão (`6e3f97b`) e pasta `ia/` (`0a32b00`).
- Remote `origin` = https://github.com/ryanndz/as-loja.git, push da branch `master`. O repositório é público.
- Teste de "outra máquina": clone do GitHub numa pasta nova, `npm install` sem erros e sem vulnerabilidades, build ok, `npm run server` e `npm run dev` respondendo, sem `.env`. O `package-lock.json` traz os binários nativos de Windows, Mac e Linux.

- Seção "Uso de ferramentas de IA" do README reescrita: separa o uso durante o desenvolvimento do uso na revisão final (correções, testes, pasta `ia/`).

**Pendente:** enviar o link no ambiente da disciplina.

## 2026-12-02: Revisão geral contra o enunciado

**Feito:**
- Conferido o projeto item por item contra o enunciado. Build ok, versões batem com o README, nenhum fetch fora de services, API devolve 404 para id inexistente.
- Corrigidos: ordem do foco no formulário (`ORDEM_CAMPOS`), estoque visível em produto esgotado nos Detalhes, foco preso e devolvido no `ModalConfirmacao`, rótulo `sr-only` na quantidade do carrinho, `.env` no .gitignore.
- Testado num Edge headless via DevTools Protocol, com a API ligada e desligada: todos os casos passaram e não houve erro no console.

**Observação:** `npm run lint` não roda nesta máquina. O Controle de Aplicativo do Windows bloqueia o binário nativo do oxlint (`oxlint.win32-x64-msvc.node`). É um problema do ambiente, não do projeto.

**Pendente:** os mesmos itens de entrega no TASKS.md (GitHub, seção de IA do README, teste numa pasta nova). Os commits continuam concentrados num dia só.

## 2026-12-02: Organização para agentes

**Feito:**
- Projeto rodado localmente: API em :3001 e frontend em :5173, os dois respondendo.
- Criada a estrutura de documentação para agentes, toda dentro da pasta `ia/`: AGENTS.md, TASKS.md, MEMORY.md, architecture.md e adr/. O `.claude/CLAUDE.md` só importa o `ia/AGENTS.md`.

**Decidido:**
- Usar o AGENTS.md como fonte única das instruções para IA.
- Deixar esses arquivos numa pasta própria (`ia/`) para a raiz ficar limpa. Por isso, ferramentas que procuram AGENTS.md só na raiz (Codex, Cursor, Copilot) precisam ser apontadas para `ia/AGENTS.md`.
- O README continua sendo o documento de entrega para o professor. Os outros .md servem de apoio ao desenvolvimento.

**Pendente:** publicar no GitHub, revisar a seção de IA do README e testar a instalação numa pasta nova (ver TASKS.md).

## 2026-12-02: Desenvolvimento da aplicação (reconstruído do git log)

**Feito** (um commit por etapa):
1. `d745bd3` Estrutura com Vite, Tailwind, JSON Server e services da API
2. `2745b0f` Rotas com layout, listagem, exclusão com confirmação e 404
3. `2654884` Carrinho com Context API, página de detalhes e regras de estoque
4. `4e7e1c8` Formulário de cadastro e edição com validação e foco no campo inválido
5. `ba63d74` Tema claro e escuro
6. `165a3e1` Documentação e capturas de tela

**Decidido:** ver os ADRs 0001 a 0005 em [adr/](adr/).

**Dificuldade registrada:** no começo o carrinho guardava o estoque antigo depois de uma edição e deixava a quantidade passar do limite. Foi resolvido com `sincronizarProduto` ([ADR 0003](adr/0003-carrinho-com-context-e-sincronizacao.md)).
