function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="flex flex-col items-center gap-3 py-12" role="status">
      <div className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin"></div>
      <p className="text-gray-600 dark:text-gray-300">{texto}</p>
    </div>
  );
}

export default Carregando;
