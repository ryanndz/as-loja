# 0005. Tema escuro com a classe `.dark` e localStorage

- **Status:** Aceita
- **Data:** 2026-12-02

## Contexto
O opcional "Tema claro e escuro" (8) pede as variantes `dark:` do Tailwind e que a escolha do usuário seja lembrada. No Tailwind v4 o `dark:` segue a preferência do sistema por padrão, o que não permite um botão de alternar.

## Decisão
- Em `src/index.css`: `@custom-variant dark (&:where(.dark, .dark *));` faz o `dark:` depender da classe `.dark` no `<html>`.
- O hook `useTema` guarda `tema` ('claro' ou 'escuro'), lê o valor inicial do `localStorage` e, num `useEffect`, coloca ou tira a classe `dark` no `document.documentElement` e salva a escolha.
- O botão no Header chama `alternarTema`.

## Consequências
- Toda cor nova precisa da variante `dark:` correspondente.
- Na primeira visita o tema é sempre claro, porque a preferência do sistema não é consultada.
- Ao recarregar a página pode aparecer um piscar rápido no tema claro antes do React aplicar o escuro. Aceitável para o escopo do trabalho.
