function MensagemErro({ mensagem, onTentarNovamente }) {
  return (
    <div
      role="alert"
      className="max-w-lg mx-auto my-8 p-6 rounded-lg border border-red-300 bg-red-50 text-red-800 dark:bg-red-950 dark:border-red-800 dark:text-red-200 text-center"
    >
      <p className="font-semibold mb-1">Não foi possível falar com a API.</p>
      <p className="text-sm mb-4">{mensagem}</p>
      {onTentarNovamente && (
        <button type="button" onClick={onTentarNovamente} className="btn btn-perigo">
          Tentar novamente
        </button>
      )}
    </div>
  );
}

export default MensagemErro;
