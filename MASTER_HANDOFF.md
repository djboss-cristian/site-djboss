# MASTER HANDOFF — Site (Site Oficial DJ BOSS + Fan Club)

- **Versão do documento:** 1.1 (unificado + preparo git)
- **Gerado em:** 2026-12-15 (unificação dos handoffs)
- **Atualizado em:** 2026-12-15 (preparo de publicação no GitHub — sem push nesta sessão de agente)
- **Pasta canônica:** `C:\0_Dev\Site` (raiz = Site Oficial; subpasta `fanclub/` = Fan Club)
- **Package name declarado:** `site-djboss` (raiz)
- **Repo GitHub oficial:** `https://github.com/djboss-cristian/site-djboss.git` (remote `origin`, confirmado)
- **Branch:** `main` (tracking `origin/main`)
- **Último commit local (no momento desta atualização):** ver `git log --oneline -1` (push pendente de confirmação do usuário)
- **Domínio alvo:** `djboss.com.br`
- **Sessão/plataforma de origem:** Claude Code (desktop), tarefa de organização em `C:\0_Dev`

> **Nota de origem:** Fonte única — `# HANDOFF MESTRE — ECOSSISTEMA DIGI.md` (Área de Trabalho, 2026-12-10), que cobre **Site Oficial + Fan Club** (hoje reunidos nesta pasta). Este canônico a adota como base; o original integral está em `C:\0_Dev\_quarentena_handoffs\2026-12-15\Site\`. `REGISTRO-SESSION.md` (raiz) e `fanclub/docs/SESSION_LOG.md` são logs de sessão e **permanecem** onde estão.

---

## 1. Identificação

- **Nome do projeto:** Site — plataforma oficial do artista DJ BOSS (Mega Funk / Agronejo), com dois pilares:
  1. **Site Oficial Institucional & Captação** (Next.js + Tailwind + Cloudflare Pages/D1), conteúdo configurável via JSON em `src/content/` (sem Sanity CMS).
  2. **Fan Club DJ BOSS** (`fanclub/`) — área de membros faseada (XP/Níveis + Moedas BOSS gastáveis + Selos permanentes), configuração centralizada em JSON, blindagem jurídica BR.
- **Stack Site:** Next.js 16 + React + Tailwind 4 (turbopack) + Cloudflare Pages/D1; deps incluem `@sanity/client` (resíduo da decisão descartada — ver D-S2).
- **Stack Fan Club:** planejamento + skeletons (`config/`, `docs/`, `mvp/{api,db,web}`); schema em `mvp/db/schema.sql`.

## 2. Estado atual (síntese da fonte, 2026-12-10)

### A. Site Oficial — build verde, deploy pendente
- `npx next build` passando em todas as rotas (conforme fonte).
- Rotas ativas: `/`, `/agenda`, `/musica`, `/lancamento`, `/videos`, `/fotos`, `/contratante` (`BookingForm`), `/faclube` (`FanClubForm`), `/admin` (login `ADMIN_PASSWORD`, abas, exportação CSV).
- Conteúdo 100% JSON: `src/content/settings.json`, `site-config.json` (liga/desliga seções), `tracks.json`, `release.json`.
- Infra D1 pronta: `cloudflare-d1-schema.sql`, `wrangler.toml` (binding `DB`), `DEPLOY-CLOUDFLARE.md`.
- **Pendente:** `git push` + configuração final na Cloudflare Pages para `djboss.com.br`. **Atenção:** build command `npm run build`, **Deploy command VAZIO** (ver §5).

### B. Fan Club — planejamento/skeletons prontos, sem código de plataforma
- Docs estratégicos (639 linhas) + plano 12 fases (0–11) + schema SQL auditável + configs JSON validadas (`config/fanclub.config.json`, `fanclub-copy.json`).
- Níveis: Base do Set → Paredão Ativo → Caixa Pesada → Rei do Rolê → Lenda BOSS. Moeda `Moedas BOSS` (B$). Categorias: Novato/Ativo/Super Fã/Veterano/Embaixador.
- Nenhuma página da nova plataforma codificada; `/faclube` atual é só o formulário de captação.

## 3. Decisões registradas

**Site:**
- D-S1: **Sem Sanity CMS** — conteúdo via JSON em `src/content/`.
- D-S2: Remover `--no-lint` (incompatível com Next.js 16); Deploy command na Cloudflare Pages **vazio**.
- D-S3: Mapa interativo via iframe OpenStreetMap (substitui SVG estático); pre-save Spotify como link em `release.json` (OAuth real futuro).
- Descartado: "dashboard personalizável" e "command palette" (sem sentido em site institucional).

**Fan Club:**
- D-F1: Gamificação em 3 camadas (XP/Nível + Moedas gastáveis + Selos); freemium como hipótese (grátis Fase 1, pago opcional Fase 2).
- D-F2: **Concursos Culturais** no lugar de sorteios (sem compra obrigatória — Lei 5.768/71, SPA/MF); promessa "camarim vitalício" **descartada** (prêmio anual fechado na Fase 3).
- D-F3: Fan Cam/UGC exige cessão expressa de imagem/autor (art. 20 CC, Lei 9.610/98) com registro auditável antes de publicar; menores: autodeclaração + consentimento parental (LGPD art. 14).
- D-F4: Sem chat/DM livre (fila estruturada); crédito de pontos **só server-side** com `idempotency_key` e tetos diários; pontuação Trend híbrida 40/40/20.

## 4. Falhas conhecidas — NÃO repetir

| Falha | Regra |
|---|---|
| `git push` via ferramenta bloqueado pelo harness | **Nunca** tentar push pela ferramenta; usuário roda no PowerShell local |
| Porta 3000 ocupada; `taskkill` falhou no Git Bash | Pedir ao usuário para encerrar o processo na porta 3000 no terminal Windows |
| Deploy command preenchido na Cloudflare Pages quebrava o deploy | Build `npm run build`; Deploy command **VAZIO** |
| `--no-lint` no `package.json` quebrava build (Next 16) | Manter `"build": "next build"` |
| Scripts Python regex em lote (`AssertionError`, `TS1434` EOF em `Toast.tsx`, `Counter.tsx` Module not found) | Editar com ferramentas nativas; validar existência/import antes do build |
| APIs externas limitadas (Meta Stories/Reels; Spotify sem webhook pre-save) | Validar missões sociais via link único/upload + aprovação admin |
| Pontos validados no client = fraude de XP/Moedas | Toda transação no back-end com `idempotency_key` |

## 5. Próximos passos (ordem da fonte)

**Etapa 1 — Site no ar:**
1. Verificar import de `Counter` em `src/components/ShowRequestMap.tsx`; garantir `npm run build` limpo.
2. Usuário (PowerShell local): `git add -A`, commit, `git push` — **na pasta canônica atual** (ver S-2 abaixo).
3. Cloudflare Pages: build `npm run build`, Deploy command vazio, domínio `djboss.com.br`.

**Etapa 2 — Fan Club:** implementar por fases (`fanclub/docs/DESENVOLVIMENTO-POR-FASES.md`), começando pela Fase 1 (landing/cadastro), com semântica jurídica D-F2/D-F3 desde o início.

## 6. Arquivos de referência

- `fan-club-dj-boss-estrategia.md` (+ backup `_backup_20261210.md`) — documento estratégico mestre (25 seções).
- `fanclub/config/fanclub.config.json` (nomes editáveis) · `fanclub/docs/COPY_GUIDE.md` · `fanclub/docs/DESENVOLVIMENTO-POR-FASES.md`
- `BLUEPRINT.md`, `AUDITORIA-SITE-DJ-BOSS.md`, `DEPLOY-CLOUDFLARE.md`, `FRONTEND_EVOLUTION_PLAN.md` (raiz).

## 7. Conflitos resolvidos, fontes e pendências de organização

- **S-1 (escopo duplo resolvido):** a fonte cobre Site + Fan Club. Como ambos vivem em `C:\0_Dev\Site` (raiz + `fanclub/`), este canônico único os mantém em seções próprias (§2A/§2B, §3) — **sem misturar** com os outros 5 projetos.
- **S-2 (.git validado):** o `.git` desta pasta existe e aponta para `https://github.com/djboss-cristian/site-djboss.git` (origin, main). Observação: `node_modules/` e `.next/` não estão nesta cópia (instalados localmente para validação; ignorados pelo git).  
- **S-4 (2026-12-15, pre-push):** verificação de resíduos cruzados = LIMPO (sem evidência dos outros 5 projetos). `npm run build` passou (18 rotas). `npm run lint` falha por 74 erros pré-existentes em `src/` (não introduzidos nesta tarefa). Histórico/working tree sem segredos commitados. `.gitignore` normalizado e `.env.example` adicionado. Backup idêntico `fan-club-dj-boss-estrategia_backup_20261210.md` removido. Pasta vazia `C:CLAUDEsite-djbosssrccontent` (nome malformado) ficou na raiz — **remoção manual necessária** (a ferramenta de agente bloqueou o rmdir por segurança). Push não executado pela sessão de agente.
- **S-3 (logs mantidos):** `REGISTRO-SESSION.md` e `fanclub/docs/SESSION_LOG.md` não são handoffs e permanecem nos lugares atuais.

### Fontes unificadas (1) → quarentena

| Fonte original | Data | Tamanho | Hash SHA-256 (12) |
|---|---|---|---|
| `C:\Users\Cristian\Desktop\# HANDOFF MESTRE — ECOSSISTEMA DIGI.md` | 2026-12-10 19:11 | 10.209 | `4dfd00f0ceb3` |

Destino: `C:\0_Dev\_quarentena_handoffs\2026-12-15\Site\<nome>__<origem>\`.

## 8. Histórico deste handoff

| Versão | Data | Origem | Observação |
|---|---|---|---|
| 1.0 | 2026-12-15 | Unificação (Fase 2 de handoffs) | Base: HANDOFF MESTRE (Site + Fan Club); original na quarentena; `.git` pendente (S-2) |
| 1.1 | 2026-12-15 | Preparo git/publicação | Recon OK (remote oficial confirmado). .gitignore/.env.example normalizados; docs/handoff/fanclub commitados localmente; build passou; lint pré-existente falhando; sem segredos no histórico; push pendente de execução pelo usuário (PowerShell) |
