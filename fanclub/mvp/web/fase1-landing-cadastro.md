# Fase 1 — Landing + cadastro + carteirinha (skeleton)

> Preencher na implementação. Os nomes vêm de `config/fanclub.config.json` (`brand`, `currency`, `levels`).

## Telas
- `GET /fanclub` — hero (nome do clube + slogan), benefícios, prévia do Cofre, CTA.
- `GET /fanclub/cadastro` — formulário (nome, e-mail/telefone, cidade, avatar).
- `GET /fanclub/carteirinha` — número de membro, data de entrada, nível inicial, avatar.

## Regras
- Cadastro completo credita XP/moedas iniciais (server-side, idempotente).
- Consentimento LGPD registrado com timestamp/IP/versão do termo.
- Mobile-first; sem dependência de app nativo no MVP.
