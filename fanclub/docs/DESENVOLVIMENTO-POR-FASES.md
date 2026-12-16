# Fan Club DJ BOSS — Desenvolvimento em fases pequenas

> **Nomes editáveis:** tudo está centralizado em [`../config/fanclub.config.json`](../config/fanclub.config.json).
> Edite ali: nome do artista, nome do Fan Club, nome da moeda, níveis (ranks), categorias de fã, pontos por ação e preços de recompensas.
> Textos prontos: [`../config/fanclub-copy.json`](../config/fanclub-copy.json) (pt-BR). Ver [`COPY_GUIDE.md`](COPY_GUIDE.md).

## Como ler este plano
- Cada **fase** é pequena, testável e entregável sozinha.
- **Não pule fases**: a Fase 2 depende da Fase 1 (cadastro + saldo), etc.
- **Validação manual primeiro**: APIs de Instagram/Spotify/TikTok/YouTube são B/C/D (ver matriz técnica no documento estratégico). No MVP, validação é por links únicos + upload + aprovação admin.
- **Sem estoque grande**: camadas de recompensa são digital/consensual antes de físico caro.

## Legenda de status
- `[ ]` todo — `- [x]` feito
- Cada fase lista: **Entregável** (o que fica pronto), **Checklist**, **Custo/complexidade**, **Validação** (como testar).

---

## FASE 0 — Fundação + nomes editáveis (agora)

**Entregável:** estrutura de pastas + config único de nomes + este plano.

- [x] `config/fanclub.config.json` (moeda, níveis, categorias, buckets de pontos, recompensas-exemplo)
- [x] `config/fanclub-copy.json` (textos pt-BR)
- [x] `docs/DESENVOLVIMENTO-POR-FASES.md` (este arquivo)
- [x] `docs/COPY_GUIDE.md` (como mudar nomes sem mexer no código)

**Custo:** R$ 0. **Complexidade:** baixa.
**Validação:** abrir o JSON e mudar um nome (ex.: `Base BOSS` → `Clube BOSS`); conferir que é só editar aqui.

---

## FASE 1 — Landing + cadastro + carteirinha digital (MVP mínimo viável)

**Entregável:** página pública que vende o cadastro + fluxo de cadastro que já recompensa (onboarding com XP/moedas iniciais).

- [ ] Página `/fanclub` (mobile-first): hero, “por que entrar”, prévia do Cofre, CTA de cadastro
- [ ] Cadastro (nome, e-mail/telefone, cidade, avatar, “como conheceu”)
- [ ] Completar perfil = ganho inicial (ver `engagementBuckets`: cadastro completo)
- [ ] Carteirinha digital (número de membro sequencial, data de entrada, nível inicial, avatar)
- [ ] LGPD: termos + checkbox de consentimento (registrar timestamp/IP/versão do termo)

**Custo:** hospedagem estática (R$ 0–R$ 50/mês). **Complexidade:** baixa.
**Validação:** 10 cadastros de teste; todos recebem carteirinha e saldo inicial.

---

## FASE 2 — Saldo, histórico e 3 missões simples (o loop que retém)

**Entregável:** usuário vê saldo de Moedas BOSS, XP, progresso ao próximo nível e faz 3 missões semanais.

- [ ] Dashboard do membro (saldo, nível atual, barra de progresso, missões)
- [ ] Histórico de transações auditável (crédito/débito/estorno) — **regra:** nunca creditar só por clique no navegador; sempre server-side com `idempotency_key`
- [ ] Missão 1: login do dia (teto 1/dia)
- [ ] Missão 2: Quiz da Semana (1/semana)
- [ ] Missão 3: votar em enquete (teto/dia)
- [ ] Tetos anti-spam por ação (ver config)

**Custo:** Supabase free→Pro ($25/mês quando escalar) + Vercel free. **Complexidade:** baixa–média.
**Validação:** repetir clique 10× não gera pontos além do teto; estorno admin funciona.

---

## FASE 3 — O Cofre (prévias de música + exclusivo)

**Entregável:** área logada onde só membro vê prévia/bastidor; desbloqueio coletivo como mecânica simples.

- [ ] Sala de escuta (snippet curto + contagem regressiva)
- [ ] Desbloqueio coletivo (X participações/escutas → libera trecho completo) — contador simples, sem API cara
- [ ] “Primeira fila” (top do mês ou sorteados ouvem 24h antes) — lista manual no MVP
- [ ] Easter egg simples (pista em trecho/capa → selo)

**Custo:** baixo (áudio hospedado em R2/Supabase Storage; egress grátis no R2). **Complexidade:** média.
**Validação:** deslogado não vê; logado vê; contador coletivo abre o trecho.

---

## FASE 4 — Pedidos estruturados (carta + vídeo) + admin

**Entregável:** substitui DM infinito por fila controlada; **não** é chat livre no MVP.

- [ ] Formulário “Carta ao artista” (limite/mês por categoria, custa moedas)
- [ ] Formulário “Pedido de vídeo” (abraço/parabéns/shoutout; formato e data; gravar em lote mensal)
- [ ] Painel admin mínimo (aprovar/rejeitar/estornar; ver consentimentos)
- [ ] Fila com SLA e mensagens de status (“em análise”, “gravado”, “recusado — motivo”)

**Custo:** baixo. **Complexidade:** média.
**Validação:** admin aprova 5 pedidos; usuário recebe status; moedas debitadas só na aprovação (ou regra clara).

---

## FASE 5 — Ranking + selos (status social sem gastar)

**Entregável:** ranking semanal/mensal + selos permanentes (não compráveis).

- [ ] Ranking mensal (Temporada) + permanente (nível)
- [ ] Selos: “Fã fundador” (primeiros cadastros), “7 dias seguidos”, “Top da Temporada”, conquistas secretas
- [ ] Hall da Fama simples (destaques do mês, curados)
- [ ] Perfil com vitrine (nível, selos, cidade, coleção)

**Custo:** baixo (queries simples). **Complexidade:** média.
**Validação:** ranking ordena certo; selo não pode ser comprado na loja.

---

## FASE 6 — Fan Cam (vídeos dos fãs) + moderação + cessão

**Entregável:** biblioteca colaborativa de shows; **só publica com cessão registrada**.

- [ ] Upload foto/vídeo (limite de tamanho; compressão; galeria por evento/cidade/música)
- [ ] Fluxo de cessão: checkbox + termo (escopo, prazo, revogação) + registro auditável (timestamp/IP/user-agent/versão)
- [ ] Moderação antes de publicar; “conteúdo da semana” curado
- [ ] Pontuação híbrida por envio aprovado (participação + curadoria + engajamento com teto)
- [ ] Aviso “seu vídeo pode aparecer no telão do show” (regra escrita, sem promessa vaga)

**Custo:** médio (storage de vídeo; avaliar Mux/R2 quando passar de ~100 GB). **Complexidade:** média–alta.
**Validação:** sem cessão, não publica; vídeo aprovado gera crédito único (idempotente).

---

## FASE 7 — Lojinha + resgate (gastar moedas com sentido)

**Entregável:** membro gasta Moedas BOSS em itens úteis; escassez e drops numerados.

- [ ] Catálogo por camada (lojinha / drop limitado / conquista / lendário) — ver config
- [ ] Resgate digital primeiro (wallpapers, kits, acesso antecipado); físico só com estoque controlado
- [ ] Drops numerados (`#042 de 500`) + card digital com QR (escaneia → entra na vitrine)
- [ ] Saldo nunca fica “sem destino”: ao menos 2 itens baratos sempre disponíveis

**Custo:** variável (estoque). **Complexidade:** média.
**Validação:** resgate debita saldo; item numerado é único; estorno devolve moedas.

---

## FASE 8 — Sorteios/campanhas juridicamente seguras

**Entregável:** mecânica legal no Brasil; no MVP, **concurso cultural** em vez de sorteio aleatório.

- [ ] Concurso cultural (“melhor vídeo da trend”, “melhor frase”) — **sem compra obrigatória**; julgamento com critério objetivo publicado
- [ ] Sorteio aleatório só com: regulamento, valor total ≤ limite de dispensa (ver spa) **ou** autorização SPA/MF; chances públicas; histórico de ganhadores
- [ ] Trends oficiais com pontuação híbrida (40% engajamento com teto / 40% curadoria / 20% participação) + anti-farming (1 envio/pessoa, prazo, métricas verificáveis quando possível)
- [ ] Advogado revisou termos antes de anunciar

**Custo:** jurídico pontual + operacional. **Complexidade:** média (jurídica) / baixa (técnica).
**Validação:** regulamento publicado; ganhadores com comprovação; odds claras.

---

## FASE 9 — Comunidade leve (sem chat próprio caro)

**Entregável:** motivo real para voltar; escolhe canal existente antes de construir chat.

- [ ] Mural (postar/reagir com tetos de pontos) **ou** sala no Telegram/WhatsApp com bot de boas-vindas (deep link com parâmetro)
- [ ] Salas por cidade (opcional), mural de conquistas, calendário de eventos
- [ ] Metas comunitárias (desbloquear recompensa coletiva)
- [ ] Moderação com regras publicadas e equipe nomeada

**Custo:** baixo se usar Telegram/WhatsApp; médio se construir mural próprio. **Complexidade:** média.
**Validação:** ≥ X% de membros ativos/semana em 30 dias (definir meta no questionário).

---

## FASE 10 — Arquitetura técnica final + LGPD + painéis

**Entregável:** sistema auditável, seguro e escalável.

- [ ] Banco: `users`, `wallets` (saldo), `transactions` (ledger imutável), `levels`, `missions`, `consents`, `fan_cam_uploads`, `redemptions`, `raffle_entries`
- [ ] Regra de ouro anti-fraude: crédito só server-side; `idempotency_key` única; tetos por ação; nunca confiar em clique do navegador
- [ ] Auth (e-mail/magic link ou OAuth), perfil, notificações (e-mail/WhatsApp opt-in)
- [ ] Admin: campanhas, moderação, relatórios (KPIs: cadastros, retenção D7/D30/D90, participação em missões, pontos distribuídos×resgatados, convites)
- [ ] LGPD: base legal registrada, direitos do titular (acesso/exclusão), retenção, menores (consentimento parental onde aplicável)

**Custo:** Supabase Pro + Vercel Pro a partir de ~5–10k membros (ver documento estratégico). **Complexidade:** média–alta.
**Validação:** teste de pentest básico; duplicidade de requisição não duplica crédito.

---

## FASE 11 — Escala e monetização (só com evidência)

**Entregável:** crescer sem quebrar as fases anteriores.

- [ ] Temporada sazonal (8–10 semanas) com tema e recompensas expiráveis
- [ ] Parceiros/marcas (incl. agro, sem limitar o posicionamento) e drops co-branded
- [ ] Premium opcional (Pix recorrente / apoia.se / Patreon) **somente** se o questionário mostrar disposição a pagar
- [ ] Experiências lendárias (ex.: camarim) apenas com regras contratuais e jurídicas fechadas

**Custo:** variável. **Complexidade:** média–alta.
**Validação:** receita cobre infra + operação; churn monitorado.

---

## Ordem de execução (resumo)

| Fase | Nome curto | Depende de | Entrega que o fã sente |
|---|---|---|---|
| 0 | Nomes editáveis | — | (interno) |
| 1 | Cadastro + carteirinha | 0 | “Entrei e já ganhei algo” |
| 2 | Saldo + 3 missões | 1 | “Volto amanhã por mais” |
| 3 | Cofre (prévias) | 2 | “Só membro escuta antes” |
| 4 | Cartas/vídeos pedidos | 2 | “Fui ouvido, sem spam” |
| 5 | Ranking + selos | 2 | “Subi de nível e exibo” |
| 6 | Fan Cam | 4, 5 | “Meu vídeo no mural/telão” |
| 7 | Lojinha | 2, 5 | “Moeda vale algo” |
| 8 | Concursos/sorteios seguros | 6, 7 | “Participo com chance real” |
| 9 | Comunidade leve | 5 | “Não estou sozinho” |
| 10 | Arquitetura final | 1–9 | (interno, escala) |
| 11 | Escala/monetização | 1–10 + dados | “Vale continuar” |

## O que NÃO fazer cedo
- App nativo próprio, chat livre sem moderação, sorteio aleatório sem revisão jurídica, automação de Stories/áudio do Instagram (não detectável via API oficial — classe D), estoque físico grande para “drop” sem demanda validada.
