import { Link, NavLink } from 'react-router-dom';
import { useCarrinho } from '../hooks/useCarrinho';
import { useTema } from '../hooks/useTema';

function classeLink({ isActive }) {
  const base =
    'px-3 py-2 rounded-md text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white';
  return isActive
    ? `${base} bg-indigo-800 text-white`
    : `${base} text-indigo-100 hover:bg-indigo-500`;
}

function Header() {
  const { totalItens } = useCarrinho();
  const { tema, alternarTema } = useTema();

  return (
    <header className="bg-indigo-600 dark:bg-indigo-900 shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="text-xl font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
        >
          Minha Loja
        </Link>

        <nav className="flex flex-wrap items-center gap-1" aria-label="Menu principal">
          <NavLink to="/" end className={classeLink}>
            Home
          </NavLink>
          <NavLink to="/carrinho" className={classeLink}>
            Carrinho ({totalItens})
          </NavLink>
          <NavLink to="/cadastro" className={classeLink}>
            Novo produto
          </NavLink>
          <button
            type="button"
            onClick={alternarTema}
            className="ml-1 px-3 py-2 rounded-md text-sm font-medium bg-indigo-500 text-white hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {tema === 'escuro' ? 'Tema claro' : 'Tema escuro'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
