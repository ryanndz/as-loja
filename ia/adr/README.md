# ADR: Registro de decisões de arquitetura

Cada arquivo registra **uma** decisão técnica: por que ela foi tomada e o que ela causa.
| Nº | Decisão | Status |
|---|---|---|
| [0001](0001-json-server-0.17-e-ids-como-string.md) | JSON Server 0.17.4 e ids comparados como string | Aceita |
| [0002](0002-camada-de-services-e-usefetch.md) | Camada de services + hook useFetch | Aceita |
| [0003](0003-carrinho-com-context-e-sincronizacao.md) | Carrinho com Context API e sincronização após edição | Aceita |
| [0004](0004-modal-proprio-na-exclusao.md) | Modal próprio em vez de window.confirm | Aceita |
| [0005](0005-tema-escuro-com-classe-dark.md) | Tema escuro com a classe `.dark` + localStorage | Aceita |

## Modelo para um ADR novo

Nome do arquivo: `NNNN-titulo-curto.md` (número sequencial).

```markdown
# NNNN. Título da decisão

- **Status:** Proposta | Aceita | Substituída por NNNN
- **Data:** AAAA-MM-DD

## Contexto
Qual problema ou restrição levou a essa decisão.

## Decisão
O que foi escolhido.

## Consequências
O que fica melhor, o que fica pior, o que precisa ser lembrado.
```
