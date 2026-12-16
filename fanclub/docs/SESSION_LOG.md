# Fan Club DJ BOSS — Registro de Sessão (SESSION_LOG)

> Gerado para retomada sem perda de contexto. Leia este arquivo antes de iniciar a próxima sessão.

---

## 1. Objetivo

**Escopo inicial:** O usuário (DJ BOSS, Mega Funk) queria ideias para uma área de Fã-Clube no site oficial, com foco em funcionalidades que tornem o cadastro valioso (rank, pontos, brindes, sorteios, chat, prévias, trends, vídeos de fãs). Orçamento limitado, equipe enxuta, público amplo com forte presença agro (sem limitar comunicação ao agro).

**Meta principal:** Construir um documento estratégico completo de um produto digital (Fan Club) + estrutura executável (fases pequenas, config editável) que possa ser apresentado a um desenvolvedor e transformado em produto real, com princípios: muito valor percebido com baixo custo operacional, qualidade > quantidade, segurança jurídica no Brasil (LGPD, sorteios, UGC).

---

## 2. Onde paramos

**Estado atual:** Nenhum código de aplicação foi escrito. Trabalho concluído = documentação + config + plano de fases + skeletons. Pronto para iniciar implementação da Fase 1.

**Arquivos criados/alterados:**

| Arquivo | Status | Descrição |
|---|---|---|
| `C:\CLAUDE\fan-club-dj-boss-estrategia.md` | Criado (639 linhas) | Documento estratégico completo (25 seções) |
| `C:\CLAUDE\fan-club-dj-boss-estrategia_backup_20261210.md` | Criado (backup) | Backup do documento principal |
| `C:\CLAUDE\fanclub\README.md` | Criado | Índice do projeto |
| `C:\CLAUDE\fanclub\config\fanclub.config.json` | Criado | Config único com todos os nomes editáveis |
| `C:\CLAUDE\fanclub\config\fanclub-copy.json` | Criado | Textos prontos pt-BR |
| `C:\CLAUDE\fanclub\docs\DESENVOLVIMENTO-POR-FASES.md` | Criado | 12 fases (0–11) com checklists e validações |
| `C:\CLAUDE\fanclub\docs\COPY_GUIDE.md` | Criado | Como mudar nomes sem mexer no código |
| `C:\CLAUDE\fanclub\docs\SESSION_LOG.md` | Criado (este arquivo) | Registro da sessão |
| `C:\CLAUDE\fanclub\mvp\web\fase1-landing-cadastro.md` | Criado | Skeleton da Fase 1 |
| `C:\CLAUDE\fanclub\mvp\db\schema.sql` | Criado | Schema Postgres/Supabase (ledger auditável) |
| `C:\CLAUDE\fanclub\mvp\api\README.md` | Criado | Regras de API (server-side, idempotência) |

**O que já está funcionando:** Config JSON validado via Node.js (leitura OK, nomes corretos). Documento estratégico completo com 25 seções, tabelas, matrizes e questionário. Plano de fases com dependências e ordem de execução.

**O que NÃO está funcionando / não foi feito:** Nenhuma página, rota, banco de dados ou aplicação real. Apenas documentação, config e skeletons.

---

## 3. O que mudou (decisões tomadas ao longo da conversa)

1. **De "rank sozinho" para sistema de 3 camadas:** XP/Nível (não gasta) + Moedas BOSS (gastável) + Selos (conquistas permanentes não compráveis). Motivo: rank sozinho não sustenta cadastro; separar moeda gasta de prestígio evita que fãs tenham medo de gastar.
2. **Nome da moeda definido como "Moedas BOSS"** (config editável para trocar).
3. **Ranks definidos:** Base do Set → Paredão Ativo → Caixa Pesada → Rei do Rolê → Lenda BOSS (editáveis no config).
4. **Categorias de fã definidas:** Novato, Ativo, Super Fã, Veterano, Embaixador (editáveis).
5. **Freemium como hipótese inicial** (acesso base gratuito + camada paga opcional na Fase 2), em vez de assinatura obrigatória no dia 1.
6. **Sorteio aleatório descartado no MVP** → substituído por **concurso cultural** (sem compra obrigatória, julgamento por critério objetivo) por segurança jurídica (Lei 5.768/71, Lei 13.756/18, SPA/MF).
7. **Chat/DM infinito descartado** → substituído por fila estruturada (Cartas ao artista + Pedidos de vídeo em lote mensal + Live com vagas limitadas).
8. **Trend com pontuação híbrida:** 40% engajamento (com teto) / 40% curadoria / 20% participação. Anti-farming (1 envio/pessoa, prazo, métricas verificáveis).
9. **Fan Cam (UGC) com fluxo de cessão de imagem** (art. 20 CC, Lei 9.610/98) antes de publicar — checkbox + termo + registro auditável (timestamp/IP/user-agent/versão).
10. **Validação anti-fraude:** crédito só server-side, `idempotency_key` única, tetos por ação, nunca confiar em clique do navegador.
11. **MVP enxuto priorizado:** 8 funcionalidades excelentes > 40 abandonadas. Operação manual antes de automações caras.
12. **Matriz de viabilidade técnica A/B/C/D** criada (Instagram, Spotify, TikTok, YouTube, WhatsApp, Telegram, smart links, ingressos, e-mail, geolocation).
13. **Estrutura de fases pequenas (0–11)** com dependências, checklists e validações.
14. **Config centralizado** (`fanclub.config.json`) para alterar todos os nomes sem mexer no código.

---

## 4. O que falhou e por que falhou (DESTAQUE PRINCIPAL)

- `[FALHA]` **Busca por música "DJ BOSS + Ana Castela" não retornou resultado verificável.** O subagent de pesquisa web não encontrou evidência confiável de colaboração entre "DJ BOSS" (Mega Funk) e Ana Castela, nem discografia/hits confirmados. Causa raiz: nome genérico ("DJ BOSS") + possível grafia diferente; pesquisa por string exata não encontrou fontes. Solução: pedir ao usuário link (Spotify/YouTube/Instagram) ou nome exato na capa para refazer busca focada.
- `[FALHA]` **Pesquisa de benchmarking ainda estava rodando quando o documento foi consolidado.** O documento estratégico foi escrito com conhecimento consolidado das plataformas em vez de dados frescos da pesquisa. Causa raiz: paralelização de 3 subagents; o consolidador não esperou todos terminarem. Solução: pesquisa chegou depois e foi incorporada na seção 3.1.1 do documento.
- `[FALHA]` **Nenhuma implementação real foi feita nesta sessão.** Apenas documentação, config e skeletons. Causa raiz: escopo da sessão era estratégico/planejamento, não implementação. Solução: próxima sessão deve começar pela Fase 1 (landing + cadastro + carteirinha).
- `[FALHA]` **Rank sozinho foi identificado como insuficiente.** A ideia inicial do usuário ("pensei até em criar um rank") não sustenta cadastro sozinha. Causa raiz: rank sem benefícios/desbloqueios é só um número. Solução: rank + moeda gastável + selos permanentes + desbloqueios reais por nível.
- `[FALHA]` **Sorteio aleatório com prêmio de valor não é livre no Brasil.** Exige autorização da SPA/MF (Lei 5.768/71, Lei 13.756/18) se valor total > R$ 10.000; sorteio vinculado a compra é crime. Causa raiz: legislação de promoções comerciais. Solução: concurso cultural (sem compra obrigatória) no MVP; sorteio aleatório só com regulamento + autorização.
- `[FALHA]` **Detecção de compartilhamento em Stories do Instagram é impossível via API oficial** (classe D). Também não dá para detectar uso de áudio do artista em Reels de terceiros. Causa raiz: limitações da Meta Graph API. Solução: validar por links únicos + upload de comprovante + aprovação admin.
- `[FALHA]` **Spotify "pre-save" não é evento nativo da API.** É agendamento via ferramentas terceiras; confirmação só pós-release via saved tracks. Causa raiz: Spotify Web API não oferece webhooks. Solução: confirmação pós-release + polling; no MVP, validar por print/upload.
- `[FALHA]` **Chat/DM infinito inviável para o artista.** DM aberto gera sobrecarga e fãs se sentem ignorados. Causa raiz: modelo parasocial sem estrutura. Solução: fila estruturada (cartas em lote, pedidos de vídeo mensais, lives com vagas sorteadas).
- `[FALHA]` **"Camarim vitalício" é compromisso contratual de longo prazo.** Não pode ser prometido sem formalização. Causa raiz: risco jurídico/operacional. Solução: prêmio anual máximo com regras e termos fechados, apenas na Fase 3.
- `[FALHA]` **UGC (Fan Cam) sem cessão expressa viola art. 20 CC e Lei 9.610/98.** Publicar vídeo de fã em redes do artista = uso comercial = indenização por danos. Causa raiz: direito de imagem/autor. Solução: fluxo de cessão obrigatório antes de publicar (checkbox + termo + registro auditável).
- `[FALHA]` **Menores de idade exigem consentimento parental** para dados/sorteios/workshops (LGPD art. 14). Causa raiz: legislação. Solução: autodeclaração + verificação parental para atividades de risco.
- `[FALHA]` **Crédito de pontos por clique no navegador é fraudável.** Causa raiz: cliente não confiável. Solução: crédito só server-side com idempotency_key e tetos.
- `[FALHA]` **Documento inicial era genérico.** Primeira versão (resposta anterior) não tinha fontes, matrizes, custos reais. Causa raiz: não havia pesquisa aprofundada. Solução: 3 subagents de pesquisa (benchmarking, APIs, legal/custos) + consolidação.

---

## 5. Próximo passo

**Ação imediata e prioritária (assim que abrir a nova conversa):**

> Implementar a **Fase 1 — Landing + cadastro + carteirinha digital** em `C:\CLAUDE\fanclub\mvp\web\`, usando os nomes de `config/fanclub.config.json`, com:
> 1. Página `/fanclub` (mobile-first) com hero, benefícios, prévia do Cofre, CTA de cadastro.
> 2. Formulário de cadastro (nome, e-mail/telefone, cidade, avatar) com consentimento LGPD registrado.
> 3. Carteirinha digital (número de membro sequencial, data de entrada, nível inicial, avatar).
> 4. Crédito inicial de XP/moedas server-side (idempotente) ao completar cadastro.
>
> **Stack sugerida:** Next.js ou HTML estático + Supabase (auth + DB) + Vercel (hosting). Começar simples; validar com 10 cadastros de teste antes de avançar para Fase 2.
>
> **Antes de codar:** se o usuário quiser validar desire com fãs primeiro, aplicar o questionário da seção 21 do documento estratégico e ajustar nomes no config.

**Arquivos de referência para a próxima sessão:**
- `C:\CLAUDE\fanclub\docs\DESENVOLVIMENTO-POR-FASES.md` (plano por fases)
- `C:\CLAUDE\fanclub\config\fanclub.config.json` (nomes editáveis)
- `C:\CLAUDE\fanclub\mvp\db\schema.sql` (schema inicial)
- `C:\CLAUDE\fan-club-dj-boss-estrategia.md` (documento estratégico completo)
- `C:\CLAUDE\fanclub\docs\SESSION_LOG.md` (este arquivo)
