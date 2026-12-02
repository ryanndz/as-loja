import { useRef, useState } from 'react';

const VAZIO = { nome: '', descricao: '', preco: '', imagem: '', estoque: '', categoria: '' };

// ordem dos campos na tela, usada pra saber qual é o primeiro com erro
const ORDEM_CAMPOS = ['nome', 'descricao', 'preco', 'imagem', 'estoque'];

function validar(valores) {
  const erros = {};

  if (valores.nome.trim() === '') {
    erros.nome = 'Informe o nome do produto.';
  } else if (valores.nome.trim().length < 3) {
    erros.nome = 'O nome precisa ter pelo menos 3 caracteres.';
  }

  if (valores.descricao.trim() === '') {
    erros.descricao = 'Informe a descrição.';
  }

  const preco = Number(String(valores.preco).replace(',', '.'));
  if (String(valores.preco).trim() === '' || Number.isNaN(preco)) {
    erros.preco = 'Informe um preço válido.';
  } else if (preco <= 0) {
    erros.preco = 'O preço deve ser maior que zero.';
  }

  const imagem = valores.imagem.trim();
  if (imagem === '') {
    erros.imagem = 'Informe a URL da imagem.';
  } else if (!imagem.startsWith('http://') && !imagem.startsWith('https://')) {
    erros.imagem = 'A URL deve começar com http:// ou https://';
  }

  const estoque = Number(valores.estoque);
  if (String(valores.estoque).trim() === '' || !Number.isInteger(estoque)) {
    erros.estoque = 'O estoque deve ser um número inteiro.';
  } else if (estoque < 0) {
    erros.estoque = 'O estoque não pode ser negativo.';
  }

  return erros;
}

function classeInput(temErro) {
  const base =
    'w-full rounded-md border px-3 py-2 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2';
  return temErro
    ? `${base} border-red-500 focus:ring-red-400`
    : `${base} border-gray-300 dark:border-gray-600 focus:ring-indigo-400 focus:border-indigo-500`;
}

function ProdutoForm({ valoresIniciais, onSalvar, textoBotao = 'Salvar' }) {
  const [valores, setValores] = useState({ ...VAZIO, ...valoresIniciais });
  const [erros, setErros] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState('');

  const refs = {
    nome: useRef(null),
    descricao: useRef(null),
    preco: useRef(null),
    imagem: useRef(null),
    estoque: useRef(null),
  };

  function alterar(evento) {
    const { name, value } = evento.target;
    setValores((atual) => ({ ...atual, [name]: value }));
  }

  async function enviar(evento) {
    evento.preventDefault();
    setErroEnvio('');

    const novosErros = validar(valores);
    setErros(novosErros);

    const primeiroInvalido = ORDEM_CAMPOS.find((campo) => novosErros[campo]);
    if (primeiroInvalido) {
      refs[primeiroInvalido].current.focus();
      return;
    }

    const produto = {
      nome: valores.nome.trim(),
      descricao: valores.descricao.trim(),
      preco: Number(String(valores.preco).replace(',', '.')),
      imagem: valores.imagem.trim(),
      estoque: Number(valores.estoque),
      categoria: valores.categoria.trim(),
    };

    setEnviando(true);
    try {
      await onSalvar(produto);
    } catch (e) {
      // os valores digitados continuam no state, so mostra o erro
      setErroEnvio('Não foi possível salvar o produto. Verifique se a API está rodando e tente de novo.');
      setEnviando(false);
    }
  }

  function campo(nome, label, props = {}) {
    const idErro = `erro-${nome}`;
    return (
      <div>
        <label htmlFor={nome} className="block text-sm font-medium mb-1">
          {label}
        </label>
        <input
          id={nome}
          name={nome}
          ref={refs[nome]}
          value={valores[nome]}
          onChange={alterar}
          aria-invalid={erros[nome] ? 'true' : 'false'}
          aria-describedby={erros[nome] ? idErro : undefined}
          className={classeInput(erros[nome])}
          {...props}
        />
        {erros[nome] && (
          <p id={idErro} role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {erros[nome]}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={enviar} noValidate className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
      {erroEnvio && (
        <div role="alert" className="p-3 rounded-md bg-red-50 text-red-800 border border-red-300 dark:bg-red-950 dark:text-red-200 dark:border-red-800">
          {erroEnvio}
        </div>
      )}

      {campo('nome', 'Nome', { type: 'text' })}

      <div>
        <label htmlFor="descricao" className="block text-sm font-medium mb-1">
          Descrição
        </label>
        <textarea
          id="descricao"
          name="descricao"
          ref={refs.descricao}
          rows="3"
          value={valores.descricao}
          onChange={alterar}
          aria-invalid={erros.descricao ? 'true' : 'false'}
          aria-describedby={erros.descricao ? 'erro-descricao' : undefined}
          className={classeInput(erros.descricao)}
        ></textarea>
        {erros.descricao && (
          <p id="erro-descricao" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
            {erros.descricao}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {campo('preco', 'Preço (R$)', { type: 'text', inputMode: 'decimal', placeholder: 'Ex: 99.90' })}
        {campo('estoque', 'Estoque', { type: 'number', min: '0', step: '1' })}
      </div>

      {campo('imagem', 'URL da imagem', { type: 'url', placeholder: 'https://...' })}

      <div>
        <label htmlFor="categoria" className="block text-sm font-medium mb-1">
          Categoria <span className="text-gray-500 dark:text-gray-400 font-normal">(opcional)</span>
        </label>
        <input
          id="categoria"
          name="categoria"
          type="text"
          value={valores.categoria}
          onChange={alterar}
          className={classeInput(false)}
        />
      </div>

      <button type="submit" disabled={enviando} className="btn btn-primario w-full sm:w-auto">
        {enviando ? 'Salvando...' : textoBotao}
      </button>
    </form>
  );
}

export default ProdutoForm;
