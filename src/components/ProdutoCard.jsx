import { Link } from 'react-router-dom';
import { formatarPreco, imagemQuebrada } from '../utils';

function ProdutoCard({ produto, onExcluir, excluindo }) {
  const esgotado = produto.estoque === 0;

  return (
    <article className="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden">
      <div className="relative">
        <img
          src={produto.imagem}
          alt={produto.nome}
          onError={imagemQuebrada}
          className={`w-full h-48 object-cover ${esgotado ? 'grayscale' : ''}`}
        />
        {esgotado && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold uppercase px-2 py-1 rounded">
            Esgotado
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2">
        {produto.categoria && (
          <span className="text-xs text-indigo-600 dark:text-indigo-300 font-medium">
            {produto.categoria}
          </span>
        )}
        <h2 className="font-semibold leading-tight">{produto.nome}</h2>
        <p className="text-lg font-bold mt-auto">{formatarPreco(produto.preco)}</p>

        <Link to={`/produto/${produto.id}`} className="btn btn-primario w-full">
          Ver detalhes
        </Link>

        <div className="grid grid-cols-2 gap-2">
          <Link to={`/editar/${produto.id}`} className="btn btn-secundario">
            Editar
          </Link>
          <button
            type="button"
            onClick={() => onExcluir(produto)}
            disabled={excluindo}
            className="btn btn-perigo"
          >
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProdutoCard;
