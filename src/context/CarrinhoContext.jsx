import { createContext, useState } from 'react';

export const CarrinhoContext = createContext(null);

// o id pode vir como numero ou texto dependendo da versão do json-server,
// entao sempre comparo como string
function mesmoId(a, b) {
  return String(a) === String(b);
}

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  function quantidadeNoCarrinho(id) {
    const item = itens.find((i) => mesmoId(i.id, id));
    return item ? item.quantidade : 0;
  }

  // retorna false se não deu pra adicionar por causa do estoque
  function adicionar(produto) {
    if (produto.estoque <= 0) return false;
    if (quantidadeNoCarrinho(produto.id) >= produto.estoque) return false;

    setItens((atual) => {
      const existe = atual.find((i) => mesmoId(i.id, produto.id));

      if (existe) {
        return atual.map((i) =>
          mesmoId(i.id, produto.id) ? { ...i, quantidade: i.quantidade + 1 } : i
        );
      }

      return [
        ...atual,
        {
          id: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          imagem: produto.imagem,
          estoque: produto.estoque,
          quantidade: 1,
        },
      ];
    });
    return true;
  }

  function aumentar(id) {
    setItens((atual) =>
      atual.map((i) =>
        mesmoId(i.id, id) && i.quantidade < i.estoque
          ? { ...i, quantidade: i.quantidade + 1 }
          : i
      )
    );
  }

  function diminuir(id) {
    setItens((atual) =>
      atual.map((i) =>
        mesmoId(i.id, id) && i.quantidade > 1
          ? { ...i, quantidade: i.quantidade - 1 }
          : i
      )
    );
  }

  function remover(id) {
    setItens((atual) => atual.filter((i) => !mesmoId(i.id, id)));
  }

  function limpar() {
    setItens([]);
  }

  // chamado depois de editar um produto: atualiza os dados e ajusta a
  // quantidade se o estoque novo ficou menor (ou tira do carrinho se zerou)
  function sincronizarProduto(produto) {
    setItens((atual) =>
      atual
        .map((i) => {
          if (!mesmoId(i.id, produto.id)) return i;
          return {
            ...i,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            estoque: produto.estoque,
            quantidade: Math.min(i.quantidade, produto.estoque),
          };
        })
        .filter((i) => i.quantidade > 0)
    );
  }

  const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0);
  const totalGeral = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0);

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        totalItens,
        totalGeral,
        adicionar,
        aumentar,
        diminuir,
        remover,
        limpar,
        sincronizarProduto,
        quantidadeNoCarrinho,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}
