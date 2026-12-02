# 0003. Carrinho com Context API e sincronização após edição

- **Status:** Aceita
- **Data:** 2026-12-02

## Contexto
O carrinho é usado pelo Header, pela Home, por Detalhes, por Carrinho e por Editar, que não têm relação de pai e filho. O enunciado (4.4) pede Context API com um hook próprio. A regra de estoque (5) exige que, ao editar um produto e diminuir o estoque, a quantidade no carrinho seja ajustada. Na primeira versão, o carrinho guardava o estoque antigo e deixava a quantidade passar do limite.

## Decisão
- `CarrinhoProvider` envolve o `App` em `main.jsx` e guarda `itens` com `useState`.
- O hook `useCarrinho` faz o `useContext` e lança um erro se for usado fora do Provider.
- As regras de estoque ficam **dentro do Context**: `adicionar` e `aumentar` se recusam a passar do estoque, e `diminuir` não desce de 1. As telas apenas desativam os botões e mostram a mensagem.
- `sincronizarProduto(produto)` é chamado pela página Editar depois do PUT. Ele atualiza os dados do item, aplica `Math.min(quantidade, estoque)` e remove o item se a quantidade chegar a 0.
- `totalItens` e `totalGeral` são calculados com `reduce` e nunca guardados em state.

## Consequências
- A regra de estoque fica num lugar só. Mesmo que um botão falhe, o Context não deixa passar do limite.
- O carrinho **não persiste** ao recarregar a página. O opcional de localStorage não foi implementado.
- O carrinho só fica sabendo de edições feitas pela própria aplicação. Uma alteração direta no `db.json` não é refletida até o item ser adicionado de novo.
