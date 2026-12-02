import { useEffect, useRef } from 'react';

// modal simples pra confirmar a exclusão (no lugar do window.confirm)
function ModalConfirmacao({ titulo, mensagem, onConfirmar, onCancelar }) {
  const botaoCancelar = useRef(null);

  // quando abre, o foco vai pro Cancelar (mais seguro)
  useEffect(() => {
    botaoCancelar.current.focus();
  }, []);

  useEffect(() => {
    function apertouTecla(e) {
      if (e.key === 'Escape') onCancelar();
    }
    document.addEventListener('keydown', apertouTecla);
    return () => document.removeEventListener('keydown', apertouTecla);
  }, [onCancelar]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        aria-describedby="modal-mensagem"
        className="w-full max-w-md rounded-lg bg-white dark:bg-gray-800 p-6 shadow-xl"
      >
        <h2 id="modal-titulo" className="text-lg font-bold mb-2">
          {titulo}
        </h2>
        <p id="modal-mensagem" className="mb-6 text-gray-700 dark:text-gray-300">
          {mensagem}
        </p>
        <div className="flex justify-end gap-2">
          <button ref={botaoCancelar} type="button" onClick={onCancelar} className="btn btn-secundario">
            Cancelar
          </button>
          <button type="button" onClick={onConfirmar} className="btn btn-perigo">
            Sim, excluir
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalConfirmacao;
