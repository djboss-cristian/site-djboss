# Deploy DJ BOSS — Cloudflare Pages + D1 (passo a passo)

## 1. Criar o banco D1
1. Acesse o Dashboard da Cloudflare > **Workers & Pages** > **D1**.
2. Clique em **Create database**.
3. Nome: `djboss-db` > **Create**.
4. Abra o banco criado > aba **Console**.
5. Cole o conteúdo completo de `cloudflare-d1-schema.sql` (arquivo na raiz do projeto) e clique em **Execute**. Isso cria as tabelas `fans`, `show_requests`, `booking_requests` e as views.

## 2. Conectar o D1 ao projeto Pages
1. Vá em **Workers & Pages** > seu projeto (ex.: `site-djboss` ou o nome que criou).
2. Aba **Settings** > **Bindings** (Configurações > Vínculos).
3. **Add binding** > **D1 database**.
   - Variable name: `DB` (exatamente `DB`, em maiúsculas).
   - Database: `djboss-db`.
4. Salve.

## 3. Variáveis de ambiente
Em **Settings > Variables and Secrets** (ou Environment variables), adicione em **Production**:

```
NEXT_PUBLIC_SITE_URL = https://djboss.com.br
ADMIN_PASSWORD = <defina uma senha forte para o /admin>
```

Opcionais (quando tiver as contas):
```
NEXT_PUBLIC_META_PIXEL_ID = <ID do pixel>
NEXT_PUBLIC_GA_MEASUREMENT_ID = <ID do GA4>
NEXT_PUBLIC_GTM_ID = <ID do GTM>
```

## 4. Build settings (muito importante)
Em **Settings > Build > Build settings**:

| Campo | Valor |
|---|---|
| Build command | `npm run build` |
| Déploy command | **deixe em branco** (vazio) |
| Root directory | `/` |

Salve e clique em **Deploy** (ou faça um novo push).

## 5. Domínio personalizado
1. Na aba **Custom domains** do projeto Pages, adicione:
   - `djboss.com.br`
   - `www.djboss.com.br`
2. A Cloudflare mostra os **nameservers** (ex.: `xxx.ns.cloudflare.com`).
3. No **Registro.br** (ou onde registrou o domínio), troque os nameservers pelos da Cloudflare.
4. Aguarde a propagação (pode levar algumas horas). A Cloudflare emite o certificado HTTPS automaticamente.

## 6. Testar
- Site: `https://djboss.com.br`
- Painel: `https://djboss.com.br/admin` (senha = `ADMIN_PASSWORD`)
- Teste os formulários (fã clube, pedir show, orçamento) e confira se aparecem no `/admin`.

## Comandos úteis (Wrangler CLI, opcional)
```powershell
# Instalar (global, uma vez)
npm install -g wrangler

# Criar o banco pelo terminal (alternativa ao dashboard)
wrangler d1 create djboss-db

# Executar o schema
wrangler d1 execute djboss-db --file=cloudflare-d1-schema.sql

# Listar bancos
wrangler d1 list
```

## Observações
- Sem o bind `DB` conectado, os formulários respondem, mas **não salvam** (o `/admin` mostra “D1 não configurado”).
- Para trocar conteúdo (agenda, músicas, etc.), edite os JSONs em `src/content/` no GitHub. A Cloudflare redeploya automaticamente.
- Para subir arquivos (fotos, press kit, rider), coloque em `public/` no GitHub.