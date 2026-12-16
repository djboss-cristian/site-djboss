# API — regras (Fase 2/10)

- **Crédito só server-side.** Nunca aceitar pontos vindos do navegador como verdade.
- Toda ação creditável exige `idempotency_key` única (ex.: `userId:daily_login:2026-12-10`).
- Tetos por ação vêm de `config/fanclub.config.json` (`engagementBuckets.*.dailyCap` / `weeklyCap`).
- Estornos são lançamentos `type='reversal'`; nunca apagar histórico.
- Endpoints skeleton (a implementar):
  - `POST /api/credit` — valida teto + idempotência, grava em `transactions`, atualiza `wallets`.
  - `GET /api/me` — saldo, XP, nível atual (calculado por `levels[].xpMin`).
  - `POST /api/admin/reverse` — estorno com motivo (auditoria).
