import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Carregando from '../components/Carregando';
import MensagemErro from '../components/MensagemErro';
import { useFetch } from '../hooks/useFetch';
import { useCarrinho } from '../hooks/useCarrinho';
import { buscarProduto } from '../services/produtosService';
import { formatarPreco, imagemQuebrada } from '../utils';

function Detalhes() {
  const { id } = useParams();
  const { dados: produto, carregando, erro, recarregar } = useFetch(
    (signal) => buscarProduto(id, signal),
    [id]
  );
  const { adicionar, quantidadeNoCarrinho } = useCarrinho();
  const [adicionado, setAdicionado] = useState(false);

  if (carregando) return <Carregando texto="Carregando produto..." />;
  if (erro) return <MensagemErro mensagem={erro} onTentarNovamente={recarregar} />;

  if (!produto) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-2">Produto não encontrado</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300">
          Não existe nenhum produto com o código "{id}".
        </p>
        <Link to="/" className="btn btn-primario">
          Voltar para a Home
        </Link>
      </div>
    );
  }

  const noCarrinho = quantidadeNoCarrinho(produto.id);
  const esgotado = produto.estoque === 0;
  const estoqueMaximo = !esgotado && noCarrinho >= produto.estoque;

  function clicarAdicionar() {
    const deuCerto = adicionar(produto);
    setAdicionado(deuCerto);
  }

  return (
    <article className="grid gap-6 md:grid-cols-2 bg-white dark:bg-gray-800 rounded-lg shadow p-4 md:p-6">
      <img
        src={produto.imagem}
        alt={produto.nome}
        onError={imagemQuebrada}
        className="w-full h-64 md:h-96 object-cover rounded-md"
      />

      <div className="flex flex-col gap-3">
        {produto.categoria && (
          <span className="text-sm text-indigo-600 dark:text-indigo-300 font-medium">{produto.categoria}</span>
        )}
        <h1 className="text-2xl md:text-3xl font-bold">{produto.nome}</h1>
        <p className="text-gray-700 dark:text-gray-300">{produto.descricao}</p>
        <p className="text-3xl font-bold">{formatarPreco(produto.preco)}</p>

        <p className="text-sm">
          {esgotado ? (
            <span className="inline-block bg-red-600 text-white font-bold uppercase px-2 py-1 rounded">Esgotado</span>
          ) : (
            <>
              Estoque: <strong>{produto.estoque}</strong> {produto.estoque === 1 ? 'unidade' : 'unidades'}
              {noCarrinho > 0 && <> ({noCarrinho} no carrinho)</>}
            </>
          )}
        </p>

        <button
          type="button"
          onClick={clicarAdicionar}
          disabled={esgotado || estoqueMaximo}
          className="btn btn-primario w-full sm:w-auto"
        >
          Adicionar ao carrinho
        </button>

        {estoqueMaximo && (
          <p role="alert" className="text-sm font-medium text-amber-700 dark:text-amber-400">
            Estoque máximo atingido
          </p>
        )}
        {adicionado && !estoqueMaximo && (
          <p role="status" className="text-sm text-green-700 dark:text-green-400">
            Produto adicionado ao carrinho.
          </p>
        )}

        <div className="flex flex-wrap gap-2 mt-auto pt-4">
          <Link to="/" className="btn btn-secundario">
            Voltar
          </Link>
          <Link to="/carrinho" className="btn btn-secundario">
            Ir para o carrinho
          </Link>
        </div>
      </div>
    </article>
  );
}

export default Detalhes;
