import { Link, useNavigate, useParams } from 'react-router-dom';
import ProdutoForm from '../components/ProdutoForm';
import Carregando from '../components/Carregando';
import MensagemErro from '../components/MensagemErro';
import { useFetch } from '../hooks/useFetch';
import { useCarrinho } from '../hooks/useCarrinho';
import { buscarProduto, atualizarProduto } from '../services/produtosService';

function Editar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { sincronizarProduto } = useCarrinho();
  const { dados: produto, carregando, erro, recarregar } = useFetch(
    (signal) => buscarProduto(id, signal),
    [id]
  );

  async function salvar(dadosForm) {
    const atualizado = await atualizarProduto(id, { ...dadosForm, id: produto.id });
    // se o estoque diminuiu o carrinho tem que acompanhar
    sincronizarProduto(atualizado);
    navigate('/');
  }

  if (carregando) return <Carregando texto="Carregando produto..." />;
  if (erro) return <MensagemErro mensagem={erro} onTentarNovamente={recarregar} />;

  if (!produto) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-2">Produto não encontrado</h1>
        <Link to="/" className="btn btn-primario mt-4">
          Voltar para a Home
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Editar produto</h1>
      <ProdutoForm
        key={produto.id}
        valoresIniciais={{
          nome: produto.nome,
          descricao: produto.descricao,
          preco: String(produto.preco),
          imagem: produto.imagem,
          estoque: String(produto.estoque),
          categoria: produto.categoria || '',
        }}
        onSalvar={salvar}
        textoBotao="Salvar alterações"
      />
    </section>
  );
}

export default Editar;
