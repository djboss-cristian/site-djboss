# Fan Club DJ BOSS — projeto

Estrutura pequena e editável para desenvolver o Fan Club em fases.

## Comece aqui

1. [`config/fanclub.config.json`](config/fanclub.config.json) — **edite os nomes aqui** (Fan Club, moeda, níveis, categorias, pontos).
2. [`docs/DESENVOLVIMENTO-POR-FASES.md`](docs/DESENVOLVIMENTO-POR-FASES.md) — plano em 12 fases pequenas (0–11), com checklist e validações.
3. [`docs/COPY_GUIDE.md`](docs/COPY_GUIDE.md) — como mudar nomes sem mexer no código.
4. [`../fan-club-dj-boss-estrategia.md`](../fan-club-dj-boss-estrategia.md) — documento estratégico completo (benchmarking, economia, técnica, jurídico).

## Pastas

- `config/` — nomes e textos editáveis (fan club, moeda `Moedas BOSS`, ranks, categorias).
- `docs/` — plano por fases e guia de cópia.
- `mvp/web/` — skeletons da Fase 1 (landing/cadastro/carteirinha) — preencher quando começar o código.
- `mvp/db/` — schema inicial (ledger auditável, consentimentos, idempotência).
- `mvp/api/` — rotas skeleton (crédito só server-side).
