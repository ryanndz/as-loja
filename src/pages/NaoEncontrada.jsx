import { Link } from 'react-router-dom';

function NaoEncontrada() {
  return (
    <div className="text-center py-16">
      <p className="text-6xl font-bold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="text-2xl font-bold mt-2 mb-2">Página não encontrada</h1>
      <p className="mb-6 text-gray-600 dark:text-gray-300">O endereço que você tentou acessar não existe.</p>
      <Link to="/" className="btn btn-primario">
        Voltar para a Home
      </Link>
    </div>
  );
}

export default NaoEncontrada;
