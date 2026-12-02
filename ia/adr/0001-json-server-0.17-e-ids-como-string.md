# 0001. JSON Server 0.17.4 e ids comparados como string

- **Status:** Aceita
- **Data:** 2026-12-02

## Contexto
O enunciado (2.2) exige fixar a versão do JSON Server e avisa que versões diferentes geram ids de tipos diferentes. A 0.17.x gera números (`1`, `2`). A 1.0 (beta) gera texto (`"a1b2"`). A URL `/produto/:id` sempre entrega o id como **texto**, enquanto o carrinho guarda o id que veio da API. Por isso `1 === "1"` daria `false`.

## Decisão
- Fixar `"json-server": "0.17.4"` no package.json (sem `^`) e registrar a versão no README.
- Comparar ids sempre convertendo para string: a função `mesmoId(a, b)` no CarrinhoContext e `String(p.id) !== String(produto.id)` na Home.

## Consequências
- O carrinho funciona com qualquer versão do JSON Server.
- Toda comparação de id nova precisa usar `String()`. Essa regra está no AGENTS.md.
- A 0.17.4 grava as alterações direto no `db.json`. Para restaurar: `git checkout db.json`.
