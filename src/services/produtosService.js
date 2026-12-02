import { API_URL } from './api';

const URL_PRODUTOS = `${API_URL}/produtos`;

async function tratarResposta(resposta) {
  if (!resposta.ok) {
    throw new Error('A API respondeu com status ' + resposta.status);
  }
  return resposta.json();
}

export async function listarProdutos(signal) {
  const resposta = await fetch(URL_PRODUTOS, { signal });
  return tratarResposta(resposta);
}

// retorna null quando o produto nao existe (404)
export async function buscarProduto(id, signal) {
  const resposta = await fetch(`${URL_PRODUTOS}/${id}`, { signal });

  if (resposta.status === 404) {
    return null;
  }

  return tratarResposta(resposta);
}

export async function criarProduto(produto) {
  const resposta = await fetch(URL_PRODUTOS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return tratarResposta(resposta);
}

export async function atualizarProduto(id, produto) {
  const resposta = await fetch(`${URL_PRODUTOS}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(produto),
  });
  return tratarResposta(resposta);
}

export async function excluirProduto(id) {
  const resposta = await fetch(`${URL_PRODUTOS}/${id}`, { method: 'DELETE' });

  if (!resposta.ok) {
    throw new Error('A API respondeu com status ' + resposta.status);
  }
}
