import { useEffect, useState } from 'react';

// recebe uma funcao do service (nao uma URL) e controla loading, erro e dados.
// recarregar() serve pro botao "Tentar novamente"
export function useFetch(buscar, dependencias = []) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    const controle = new AbortController();

    setCarregando(true);
    setErro('');

    buscar(controle.signal)
      .then((resultado) => setDados(resultado))
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setErro('Verifique se o JSON Server está rodando (npm run server) e tente novamente.');
      })
      .finally(() => {
        if (!controle.signal.aborted) setCarregando(false);
      });

    // cancela a requisição se o componente sair da tela antes de terminar
    return () => controle.abort();
  }, [...dependencias, tentativa]);

  function recarregar() {
    setTentativa((t) => t + 1);
  }

  return { dados, setDados, carregando, erro, recarregar };
}
