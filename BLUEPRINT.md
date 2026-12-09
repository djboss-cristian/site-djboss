# BLUEPRINT — Site Oficial DJ GOS (Projeto "DJ Boss")
> Versão: v0.1 (planejamento)  
> Dono: DJ Gos (Cristian)  
> Objetivo: site de alto impacto que vira **máquina de marca + máquina de booking + hub de fãs** (não cartão de visita).

---

## 1) Objetivo de negócio (KPI real)
**Meta principal:** aumentar e qualificar **fechamentos de show** e **base própria de fãs**.

| KPI | Meta inicial (90 dias pós-lançamento) | Como medir |
|---|---:|---|
| Leads de booking (form + WhatsApp) | 30+/mês | GA4 events + CRM |
| Download de press kit | 50+/mês | evento `presskit_download` |
| Cadastros de fã (base própria) | 1.000+ | DB + opt-in |
| Cliques "Ouvir agora" / pre-save | 5.000+ | outbound clicks |
| Conversão visita → lead booking | >2% | funil GA4 |
| Receita merch (V2) | R$ X/mês (definir) | checkout |

**Regra de ouro:** toda seção do site precisa puxar para 1 de 3 ações: **(1) Contratar show, (2) Seguir/ouvir, (3) Cadastrar como fã**.

---

## 2) Posicionamento & mensagem
- **Quem é:** DJ Gos — Megafunk + Agronejo. Energia de arena. Público agro.
- **Prova:** 170M+ views (YouTube+Spotify), 3,5M ouvintes/mês Spotify, música "Na Castelo", 16 shows/mês, agenda nacional.
- **Promessa (hero, 3 segundos):** "O show que vira memória no agro." / "Megafunk que lota arena."
- **Tom:** premium, energético, direto. Nada genérico.

---

## 3) Benchmark (referências reais)

| Referência | O que copiar (bem feito) | Gap que o DJ Gos vai explorar |
|---|---|---|
| [Alok](https://alokmusic.com/) | Identidade forte, tour/agenda, releases, merch, booking | Área do contratante pouco "self-service"; fã pouco capturado |
| [Martin Garrix](https://martingarrix.com/) | Hero visual absurdo, tour, música, merch/ecossistema | Press kit técnico não é protagonista |
| [David Guetta](https://davidguetta.com/) | Hero cinematográfico, tour, vídeos, loja, newsletter | Pouca personalização por região; vitrine > plataforma |
| [Vintage Culture](https://vintageculture.com/) | Branding premium, tour, releases, merch | Pouco foco em press kit para contratantes/agências |
| [Hardwell](https://www.djhardwell.com/) | Agenda, música, marca forte, ecossistema label | Pouca área de fã/CRM próprio |

**Diferencial DJ Gos:** unir **impacto de artista global** + **press kit self-service para contratante** + **captura de fã (CRM próprio)** + **integração com operação real (DJ Boss Sistema)**. Isso ninguém do circuito faz bem.

---

## 4) Sitemap (estrutura de páginas)

```
/                       Home (cinemática)
/agenda                 Agenda de shows (pública)
/musica                 Releases / plataformas
/videos                 Clipes, aftermovies, bastidores
/fotos                  Galerias
/sobre                  Bio / release / números
/contratante            BOOKING HUB (foco conversão)
/contratante/presskit   Downloads (PDF, fotos, logos, rider)
/loja                   Merch / produtos
/fan-club               Cadastro + área do fã
/wallpapers             Downloads exclusivos
/sorteios               Campanhas / sorteios da marca
/contato                Contato geral
/parceiros              Mídia kit para marcas (agro)
/noticias               Blog / novidades
/p/{slug}               Landing de campanha (ads)
/admin                  CMS (equipe)
```

---

## 5) Especificação por módulo (o que cada um TEM)

### 5.1 Home (impacto máximo)
- **Hero full-screen:** vídeo de show (loop, sem áudio, autoplay muted) + foto fallback.
- **Headline:** frase de impacto + sub (Megafunk / Agronejo).
- **CTAs primários:** `Contratar show` (vai p/ /contratante) | `Ouvir agora` (Spotify).
- **Bloco "Próximos shows":** 3-5 datas + link "ver agenda completa".
- **Player destaque:** último lançamento (embed Spotify/YouTube).
- **Números (prova social):** 170M views • 3,5M ouvintes/mês • 16 shows/mês • Tour nacional.
- **Galeria teaser:** 6 fotos fortes.
- **Merch destaque:** 3 produtos.
- **Captura fã:** banner "Entre pro fã-clube / ganhe wallpapers e sorteios".
- **Rodapé:** redes, contato booking, newsletter, selo agência.

### 5.2 Agenda (/agenda)
- Lista de shows: data, cidade/UF, evento/casa, status (confirmado / em breve / sold out).
- Filtros: mês, estado.
- CTA por show: "Quero o DJ Gos na minha cidade" (form/WhatsApp pré-preenchido).
- Passados (opcional): "já passamos por" (prova social).
- **Admin:** atualizar sem dev (CMS).

### 5.3 Música (/musica)
- Destaque do lançamento atual (capa grande + links).
- Grid de releases (Spotify/YouTube/Deezer/Apple Music/SoundCloud).
- Embed player.
- Botão "Pre-save" (quando houver campanha).

### 5.4 Vídeos (/videos)
- Player principal + grid.
- Categorias: Clipes | Aftermovies | Bastidores | Remixes.
- Embed YouTube (canal oficial).

### 5.5 Fotos (/fotos)
- Galerias por evento/ensaio (álbuns).
- Lightbox, download de selecionadas (baixa/média).
- Fotos oficiais para imprensa linkam para /contratante/presskit.

### 5.6 Sobre / Release (/sobre)
- **Release curto (press):** 1 parágrafo copiável.
- **Release completo:** história, estilo (Megafunk/Agronejo), conquistas.
- **Bio em 3 tamanhos:** 50 / 150 / 400 palavras (copiar/colar para imprensa).
- Timeline de marcos (Castelo, 170M views, etc.).
- Números atualizados.

### 5.7 Contratante / Booking (/contratante) — PÁGINA QUE FAZ DINHEIRO
- **Headline:** "Leve o show do DJ Gos para o seu evento."
- **Formulário inteligente (lead qualificado):**
  - Nome, empresa/casa, WhatsApp, e-mail
  - Cidade/UF, data desejada, tipo de evento (festa, feira agro, rodeio, casa noturna, corporativo)
  - Estimativa de público, orçamento (faixa)
  - Mensagem
- **CTA WhatsApp direto** (botão flutuante + fixo) com mensagem pré-preenchida.
- **Bloco "O que você recebe":** press kit, rider, contato ágil.
- **Prova:** números, vídeos de show lotado, logos de eventos/casas.
- **Contato management/agência** (e-mail/telefone).
- **Entrega:** lead entra no CRM do DJ Boss Sistema (webhook) + notificação WhatsApp/e-mail.

### 5.8 Press Kit (/contratante/presskit)
Downloads organizados (público ou com gate de e-mail — definir):
- Press kit PDF (1-pager) + Press kit completo
- Fotos oficiais em alta (packs .zip, por look/ensaio)
- Logos (SVG, PNG fundo claro/escuro)
- Rider técnico (som, luz, palco) + mapa de palco (PDF)
- Bio (curta/média/longa) copiar
- Clipping / links
- **Regra:** sempre atualizado, versão datada.

### 5.9 Loja (/loja)
- **MVP:** vitrine + checkout link (WhatsApp/Instagram shop/link externo) ou Stripe/Mercado Pago simples.
- **V2:** loja própria (catálogo, carrinho, frete, pagamento Pix/cartão).
- Produtos: camisetas, bonés, acessórios, drops limitados.
- Selos: "drop limitado", "oficial".

### 5.10 Fan Club (/fan-club) — CAPTURA DE BASE PRÓPRIA
- **Cadastro:** nome, WhatsApp, e-mail, cidade/UF, data de nascimento (opcional), "quero saber de shows na minha cidade" (opt-in LGPD).
- **Benefícios:** wallpapers exclusivos, avisos de show na sua cidade, sorteios, pré-save.
- **Área do fã (V2, login simples):** baixar wallpapers, ver sorteios ativos, cupons.
- **Integração:** vira contato no CRM (DJ Boss) com tag `fã`, cidade, origem.

### 5.11 Wallpapers (/wallpapers)
- Packs celular (9:16) e desktop (16:9).
- Preview + download direto.
- Alguns livres, alguns exclusivos para fã cadastrado (gate = captura).

### 5.12 Sorteios (/sorteios)
- Lista de sorteios ativos/encerrados.
- Página do sorteio: prêmio, regra, prazo, contador, CTA "participar".
- **Mecânica MVP:** cadastro + seguir/compartilhar (honesto, regras claras).
- **V2:** validação automática, sorteio auditável, página de ganhadores.

### 5.13 Parceiros / Mídia Kit (/parceiros) — NOVA RECEITA
- Para marcas do agro: alcance, público, formatos (post, presença, show, ativação).
- Mídia kit PDF download.
- Formulário "seja parceiro".

### 5.14 Notícias (/noticias)
- Lançamentos, agenda fechada, conquistas.
- Posts curtos, compartilháveis (OG bonito).

### 5.15 Admin (/admin)
- CMS para: agenda, releases, fotos, vídeos, wallpapers, sorteios, produtos, posts.
- Sem depender de dev para rotina.

---

## 6) Funcionalidades transversais (em tudo)
- **WhatsApp flutuante** (contextual: booking).
- **Player sticky** (opcional) com último som.
- **Captura de lead** em pontos estratégicos (pop-up/section, sem ser chato).
- **SEO:** titles/meta, OG, sitemap, robots, schema `MusicGroup`, `MusicEvent`, `Product`.
- **Performance:** Core Web Vitals verde, imagens WebP/AVIF, vídeo hero otimizado.
- **Analytics:** GA4 + Meta Pixel + TikTok Pixel + eventos (lead, presskit, cadastro, play).
- **LGPD:** consentimento, política de privacidade, opt-out.
- **Acessibilidade & mobile-first** (maioria do público vem do Instagram/mobile).
- **i18n pronto:** PT-BR MVP; EN/ES V2.

---

## 7) Arquitetura & stack recomendada

| Camada | Escolha | Por quê |
|---|---|---|
| Front | **Next.js (App Router) + Tailwind** | SEO, performance, escala |
| CMS | **Sanity** (ou Strapi) | Assessoria atualiza sem dev |
| DB/Auth | **Supabase** (Postgres + Auth + Storage) | Leads/fãs próprios, integra com DJ Boss |
| Storage mídia | Supabase Storage / Cloudflare R2 | Fotos HD, press kit, wallpapers |
| Forms/CRM | Webhook → **DJ Boss Sistema** + e-mail | Lead cai direto na operação |
| E-mail | Resend (ou Brevo) | Newsletter/transacional |
| Pagamentos (V2) | Mercado Pago / Stripe | Pix/cartão |
| Deploy | **Vercel** | CDN global, preview, simples |
| Analytics | GA4 + Meta/TikTok Pixel | Medir ROI |

**Princípio:** dados dos fãs e leads são **seus** (no seu DB/CRM), não presos em rede social.

---

## 8) Integrações (ecossistema DJ Boss)
- **DJ Boss Sistema (CRM):** todo lead de booking/fã → cria contato + tag + origem.
- **Agenda:** sincronizar shows (DJ Boss ↔ site).
- **WhatsApp Business:** CTA direto + notificações de lead.
- **Spotify/YouTube/Instagram/TikTok:** embeds e links oficiais.
- **Pixel/Ads:** remarketing para quem visitou / baixou press kit / não concluiu cadastro.

---

## 9) Roadmap de entrega

### MVP (lançamento — impacto + booking + captura)
1. Home cinematográfica + números + player
2. Agenda pública + CTA "quero na minha cidade"
3. Contratante + formulário qualificado + WhatsApp
4. Press kit completo (downloads organizados)
5. Música + Vídeos + Fotos
6. Fan Club (cadastro) + Wallpapers
7. Sobre/Release + Contato
8. SEO + Analytics + Pixels + LGPD
9. CMS admin básico

### V2 (receita & comunidade)
10. Loja própria (Pix/cartão)
11. Sorteios com mecânica completa
12. Área do fã logada + segmentação por cidade
13. Integração profunda DJ Boss (CRM/contratos/financeiro)
14. Página Parceiros (mídia kit agro) + ads/sponsors
15. EN/ES

### V3 (escala)
16. Blog automatizado / calendário editorial
17. Pré-save campaigns / landing por lançamento
18. Painel de métricas para o artista

---

## 10) Checklist de assets (o que o DJ Gos precisa fornecer)
**Marca**
- [ ] Logo vetor (SVG/AI) + versões (claro/escuro/ícone)
- [ ] Paleta/identidade (se houver manual)
- [ ] Fontes oficiais (se houver)

**Mídia**
- [ ] Vídeo hero (show, 10-20s, alta, sem áudio) + versão vertical
- [ ] 20-30 fotos profissionais em alta (show, ensaio, bastidor)
- [ ] Logos de eventos/casas onde já tocou (prova social)
- [ ] Links: Spotify, YouTube, Instagram, TikTok, SoundCloud

**Conteúdo**
- [ ] Bio curta/média/longa + release
- [ ] Rider técnico (som/luz/palco) + mapa de palco
- [ ] Agenda atual (próximas datas)
- [ ] Contato booking/management (WhatsApp, e-mail)

**Comercial**
- [ ] Produtos merch (fotos, preços) — se for vender
- [ ] Regras/premiações de sorteio (se ativo no lançamento)
- [ ] Domínio e acesso DNS

---

## 11) Domínio — decisão
- Domínio desejado informado: `www.djboss.com`.
- **Status verificado:** `djboss.com` **NÃO está disponível** para registro (já registrado por terceiros).
- Opções:
  1. **Se você já é o dono de djboss.com:** usar ele (só apontar DNS). ✅ Melhor cenário.
  2. **Se não é seu:** registrar alternativa e redirecionar depois — disponíveis (verificados): `djgos.com` (~US$18.99/ano), `djgosmusic.com` (~US$18.99/ano). (Também dá para conectar um `.com.br` que você já tenha em outro provedor.)
- **Recomendação:** manter marca pessoal forte no domínio (`djgos.com`) OU usar `djboss.com` se for seu. Definir o canônico antes do SEO.

---

## 12) Critérios de "site foda" (aceite)
- [ ] Em 3s o visitante entende quem é e quer ouvir/contratar.
- [ ] Contratante consegue baixar press kit + pedir orçamento em < 30s.
- [ ] Fã consegue se cadastrar em < 20s.
- [ ] Mobile impecável (80%+ do tráfego).
- [ ] Carrega rápido (LCP < 2.5s).
- [ ] Você atualiza agenda/foto sem me chamar.

---

## 13) Próximas decisões (preciso da sua resposta)
1. **Domínio:** `djboss.com` é seu? Se não, vamos de `djgos.com`?
2. **Loja no MVP:** link externo (WhatsApp/insta) ou checkout próprio?
3. **Press kit:** download livre ou com gate (pede e-mail/WhatsApp) pra capturar lead?
4. **Você já tem:** logo em SVG, rider técnico, fotos em alta, vídeo hero?
5. **Nome do projeto:** o site é "DJ Gos" (artista) ou "DJ Boss" (marca)? (isso muda o branding do topo)

---
*Blueprint criado para guiar execução. Próximo passo: aprovar este mapa → montar wireframe da Home + página Contratante → desenvolver MVP.* 
