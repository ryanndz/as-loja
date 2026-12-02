export function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export const IMAGEM_PADRAO = '/sem-imagem.svg';

// troca pela imagem padrão quando a url nao carrega
export function imagemQuebrada(evento) {
  if (!evento.target.src.endsWith(IMAGEM_PADRAO)) {
    evento.target.src = IMAGEM_PADRAO;
  }
}
