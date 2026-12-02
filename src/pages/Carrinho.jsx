import { Link } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';
import { formatarPreco, imagemQuebrada } from '../utils';

function Carrinho() {
  const { itens, totalGeral, aumentar, diminuir, remover, limpar } = useCarrinho();

  if (itens.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300">Adicione produtos pela página de detalhes.</p>
        <Link to="/" className="btn btn-primario">
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Carrinho</h1>

      <ul className="space-y-3">
        {itens.map((item) => {
          const noLimite = item.quantidade >= item.estoque;
          return (
            <li
              key={item.id}
              className="flex flex-col sm:flex-row gap-4 bg-white dark:bg-gray-800 rounded-lg shadow p-4"
            >
              <img
                src={item.imagem}
                alt={item.nome}
                onError={imagemQuebrada}
                className="w-full sm:w-28 h-40 sm:h-28 object-cover rounded-md"
              />

              <div className="flex-1 flex flex-col gap-1">
                <h2 className="font-semibold">{item.nome}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Preço unitário: {formatarPreco(item.preco)}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Estoque máximo: {item.estoque}</p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => diminuir(item.id)}
                    disabled={item.quantidade <= 1}
                    aria-label={`Diminuir quantidade de ${item.nome}`}
                    className="btn btn-secundario px-3"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold" aria-live="polite">
                    <span className="sr-only">Quantidade: </span>
                    {item.quantidade}
                  </span>
                  <button
                    type="button"
                    onClick={() => aumentar(item.id)}
                    disabled={noLimite}
                    aria-label={`Aumentar quantidade de ${item.nome}`}
                    className="btn btn-secundario px-3"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => remover(item.id)}
                    className="btn btn-perigo ml-auto sm:ml-4"
                  >
                    Remover
                  </button>
                </div>

                {noLimite && (
                  <p role="alert" className="text-sm font-medium text-amber-700 dark:text-amber-400 mt-1">
                    Estoque máximo atingido: só temos {item.estoque} {item.estoque === 1 ? 'unidade' : 'unidades'} deste produto.
                  </p>
                )}
              </div>

              <p className="sm:text-right font-bold sm:min-w-32">
                <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Subtotal</span>
                {formatarPreco(item.preco * item.quantidade)}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <p className="text-xl">
          Total: <strong>{formatarPreco(totalGeral)}</strong>
        </p>
        <div className="flex gap-2">
          <Link to="/" className="btn btn-secundario">
            Continuar comprando
          </Link>
          <button type="button" onClick={limpar} className="btn btn-perigo">
            Limpar carrinho
          </button>
        </div>
      </div>
    </section>
  );
}

export default Carrinho;
