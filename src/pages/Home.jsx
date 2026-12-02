import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProdutoCard from '../components/ProdutoCard';
import ModalConfirmacao from '../components/ModalConfirmacao';
import Carregando from '../components/Carregando';
import MensagemErro from '../components/MensagemErro';
import { useFetch } from '../hooks/useFetch';
import { useCarrinho } from '../hooks/useCarrinho';
import { listarProdutos, excluirProduto } from '../services/produtosService';

function Home() {
  const { dados: produtos, setDados: setProdutos, carregando, erro, recarregar } = useFetch(listarProdutos);
  const { remover } = useCarrinho();

  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const [ordem, setOrdem] = useState('');
  const [excluindoId, setExcluindoId] = useState(null);
  const [erroExcluir, setErroExcluir] = useState('');
  const [paraExcluir, setParaExcluir] = useState(null); // produto esperando confirmação

  async function confirmarExclusao() {
    const produto = paraExcluir;
    setParaExcluir(null);
    setErroExcluir('');
    setExcluindoId(produto.id);
    try {
      await excluirProduto(produto.id);
      setProdutos((lista) => lista.filter((p) => String(p.id) !== String(produto.id)));
      remover(produto.id); // se estava no carrinho, sai dele tambem
    } catch (e) {
      setErroExcluir(`Não foi possível excluir "${produto.nome}". Tente novamente.`);
    }
    setExcluindoId(null);
  }

  if (carregando) return <Carregando texto="Carregando produtos..." />;
  if (erro) return <MensagemErro mensagem={erro} onTentarNovamente={recarregar} />;

  if (!produtos || produtos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg mb-4">Nenhum produto cadastrado ainda.</p>
        <Link to="/cadastro" className="btn btn-primario">
          Cadastrar produto
        </Link>
      </div>
    );
  }

  const categorias = [...new Set(produtos.map((p) => p.categoria).filter(Boolean))].sort();

  let lista = produtos.filter((p) => p.nome.toLowerCase().includes(busca.trim().toLowerCase()));
  if (categoria) {
    lista = lista.filter((p) => p.categoria === categoria);
  }
  if (ordem === 'menor') {
    lista = [...lista].sort((a, b) => a.preco - b.preco);
  } else if (ordem === 'maior') {
    lista = [...lista].sort((a, b) => b.preco - a.preco);
  }

  const classeFiltro =
    'w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400';

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Produtos</h1>

      <div className="grid gap-3 sm:grid-cols-3 mb-6">
        <div>
          <label htmlFor="busca" className="block text-sm font-medium mb-1">
            Buscar por nome
          </label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Ex: teclado"
            className={classeFiltro}
          />
        </div>
        <div>
          <label htmlFor="categoria" className="block text-sm font-medium mb-1">
            Categoria
          </label>
          <select id="categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)} className={classeFiltro}>
            <option value="">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ordem" className="block text-sm font-medium mb-1">
            Ordenar por preço
          </label>
          <select id="ordem" value={ordem} onChange={(e) => setOrdem(e.target.value)} className={classeFiltro}>
            <option value="">Sem ordenação</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
          </select>
        </div>
      </div>

      {erroExcluir && (
        <p role="alert" className="mb-4 p-3 rounded-md bg-red-50 text-red-800 border border-red-300 dark:bg-red-950 dark:text-red-200 dark:border-red-800">
          {erroExcluir}
        </p>
      )}

      {lista.length === 0 ? (
        <p className="text-center py-8 text-gray-600 dark:text-gray-300">
          Nenhum produto encontrado com esses filtros.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {lista.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              onExcluir={setParaExcluir}
              excluindo={String(excluindoId) === String(produto.id)}
            />
          ))}
        </div>
      )}

      {paraExcluir && (
        <ModalConfirmacao
          titulo="Excluir produto"
          mensagem={`Deseja realmente excluir o produto "${paraExcluir.nome}"? Essa ação não pode ser desfeita.`}
          onConfirmar={confirmarExclusao}
          onCancelar={() => setParaExcluir(null)}
        />
      )}
    </section>
  );
}

export default Home;
