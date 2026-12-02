# 0004. Modal próprio em vez de window.confirm

- **Status:** Aceita
- **Data:** 2026-12-02

## Contexto
O enunciado (4.2) pede confirmação antes do DELETE. O `window.confirm` funciona, mas não segue o visual da aplicação nem o tema escuro, e não permite escolher em qual botão o foco começa.

## Decisão
Criar o componente `ModalConfirmacao`:
- a Home guarda o produto em `paraExcluir`, e quando esse valor existe o modal aparece;
- o foco começa em **Cancelar** (`useRef`), que é a opção segura;
- a tecla Esc fecha o modal (o listener é registrado no `useEffect` e removido na limpeza);
- usa `role="alertdialog"`, `aria-modal`, `aria-labelledby` e `aria-describedby`.

## Consequências
- Visual consistente e acessível por teclado.
- Mais código que o `window.confirm`, mas o componente pode ser reaproveitado em outras confirmações.
