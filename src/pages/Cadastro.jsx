import { useNavigate } from 'react-router-dom';
import ProdutoForm from '../components/ProdutoForm';
import { criarProduto } from '../services/produtosService';

function Cadastro() {
  const navigate = useNavigate();

  async function salvar(produto) {
    await criarProduto(produto);
    navigate('/');
  }

  return (
    <section className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Novo produto</h1>
      <ProdutoForm onSalvar={salvar} textoBotao="Cadastrar" />
    </section>
  );
}

export default Cadastro;
