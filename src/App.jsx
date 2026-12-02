import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Detalhes from './pages/Detalhes';
import Carrinho from './pages/Carrinho';
import Cadastro from './pages/Cadastro';
import Editar from './pages/Editar';
import NaoEncontrada from './pages/NaoEncontrada';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="produto/:id" element={<Detalhes />} />
        <Route path="carrinho" element={<Carrinho />} />
        <Route path="cadastro" element={<Cadastro />} />
        <Route path="editar/:id" element={<Editar />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  );
}

export default App;
