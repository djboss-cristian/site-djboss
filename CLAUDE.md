# Site DJ Boss (site-djboss)

- **Stack:** Next.js 16 + React 19 + TypeScript · Tailwind · Sanity · Cloudflare (D1 via `wrangler.toml`)
- **Comandos:** dev = `npm run dev` · build = `npm run build` · lint = `npm run lint`
- **Estrutura:** `src/` app · `fanclub/` · `cloudflare-d1-schema.sql`
- **Contexto:** `BLUEPRINT.md` (objetivo/KPIs) · `AUDITORIA-SITE-DJ-BOSS.md` · `FRONTEND_EVOLUTION_PLAN.md` · `REGISTRO-SESSION.md`
- **Status:** rodar a skill **Fases** conectando esta pasta
- **Segredos:** apenas nomes em `.env.example` — nunca colar valores reais no chat
- **Atenção:** ler `AGENTS.md` antes de codar (este Next.js tem breaking changes)

## Regras
1. Blocos pequenos e verificáveis; validar com build/lint antes de concluir.
2. `ADMIN_PASSWORD` e afins só no ambiente (Cloudflare/local) — nunca no chat.
