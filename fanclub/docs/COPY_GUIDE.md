# Como mudar nomes (Fan Club, moeda, categorias) — sem mexer no código

Tudo fica em um lugar só:

- [`../config/fanclub.config.json`](../config/fanclub.config.json) → nomes, níveis, categorias, pontos, preços.
- [`../config/fanclub-copy.json`](../config/fanclub-copy.json) → frases prontas para o site/app (pt-BR).

## Onde editar

Open `config/fanclub.config.json` e mude:

| O que você quer mudar | Campo |
|---|---|
| Nome do artista | `brand.artistName` |
| Nome do Fan Club | `brand.fanClubName` (ex.: “Base BOSS”) |
| Slogan | `brand.fanClubTagline` |
| Nome da moeda | `currency.name` (ex.: “Moedas BOSS”) |
| Código/símbolo da moeda | `currency.code` / `currency.symbol` (ex.: `BOSS`, `B$`) |
| Nomes dos níveis (ranks) | `levels[].name` (na ordem) |
| Quanto XP para subir | `levels[].xpMin` |
| O que cada nível desbloqueia | `levels[].unlocks` |
| Nome da temporada | `seasons.name` |
| Categorias de fã | `fanCategories[].label` (ex.: Novato, Ativo, Super Fã…) |
| Pontos por ação | `engagementBuckets.<acao>.xp` / `.coins` |
| Tetos anti-spam | `engagementBuckets.<acao>.dailyCap` / `weeklyCap` |
| Preço em moedas | `rewards.examples[].costCoins` |

> **Dica:** depois de editar, feche e reabra a página do site (ou rode o build, quando existir). Se o site usar cópia fixa antiga, atualize `fanclub-copy.json` ou gere os textos a partir do config.

## Textos prontos (para colar no site/app)

Em `config/fanclub-copy.json`:
- `signupWelcome` — mensagem pós-cadastro.
- `howToEarn` — título “Como ganhar …”.
- `missionsTitle`, `storeTitle`, `rankTitle`, `seasonTitle`, `fanCamTitle` — títulos de seção.
- `legalDisclaimerShort` — rodapé jurídico curto.

## Exemplos rápidos

**Mudar só o nome do clube:**
```json
"fanClubName": "Clube do Paredão"
```

**Mudar a moeda:**
```json
"currency": { "name": "Moedas do Rolê", "code": "ROLE", "symbol": "R$" }
```

**Renomear um nível:**
```json
{ "id": "level_3", "name": "DJ da Base", "xpMin": 600, ... }
```

## Checklist depois de mudar nomes

- [ ] Conferir hero da landing (título = `fanClubName`, subtítulo = `fanClubTagline`)
- [ ] Conferir saldo (nome/símbolo da moeda bate com `currency`)
- [ ] Conferir barra de progresso (nome do nível atual = `levels[].name`)
- [ ] Conferir ranking (título da temporada = `seasons.name`)
- [ ] Conferir termos/regulamento (nome do clube e da moeda iguais em todo o texto)
