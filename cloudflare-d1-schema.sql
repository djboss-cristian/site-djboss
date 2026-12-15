-- Cloudflare D1 Schema para DJ BOSS
-- Execute este SQL no console do D1 (Dashboard Cloudflare > Workers & Pages > D1 > djboss-db > Console)

-- Tabela: fãs (cadastro no fã clube)
CREATE TABLE IF NOT EXISTS fans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  city TEXT NOT NULL,
  uf TEXT NOT NULL,
  source TEXT DEFAULT 'fanclub', -- 'fanclub', 'inline', 'home'
  created_at TEXT DEFAULT (datetime('now'))
);

-- Índices para consultas frequentes
CREATE INDEX IF NOT EXISTS idx_fans_city_uf ON fans(city, uf);
CREATE INDEX IF NOT EXISTS idx_fans_created_at ON fans(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_fans_whatsapp ON fans(whatsapp);

-- Tabela: pedidos de show (mapa de demanda)
CREATE TABLE IF NOT EXISTS show_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  whatsapp TEXT,
  city TEXT NOT NULL,
  uf TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_show_requests_city_uf ON show_requests(city, uf);
CREATE INDEX IF NOT EXISTS idx_show_requests_created_at ON show_requests(created_at DESC);

-- Tabela: pedidos de orçamento (contratantes)
CREATE TABLE IF NOT EXISTS booking_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL,
  uf TEXT NOT NULL,
  event_date TEXT,
  event_type TEXT,
  message TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_booking_requests_city_uf ON booking_requests(city, uf);
CREATE INDEX IF NOT EXISTS idx_booking_requests_created_at ON booking_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_booking_requests_event_date ON booking_requests(event_date);

-- View: Ranking de cidades mais pedidas (para o /admin e Home)
CREATE VIEW IF NOT EXISTS v_city_ranking AS
SELECT
  LOWER(city) as city,
  UPPER(uf) as uf,
  COUNT(*) as count,
  MAX(created_at) as last_request
FROM show_requests
WHERE city IS NOT NULL AND city != ''
GROUP BY LOWER(city), UPPER(uf)
ORDER BY count DESC;

-- View: Contagem de fãs por cidade
CREATE VIEW IF NOT EXISTS v_fans_by_city AS
SELECT
  LOWER(city) as city,
  UPPER(uf) as uf,
  COUNT(*) as count
FROM fans
WHERE city IS NOT NULL AND city != ''
GROUP BY LOWER(city), UPPER(uf)
ORDER BY count DESC;

-- View: Próximos eventos a partir dos pedidos de orçamento
CREATE VIEW IF NOT EXISTS v_upcoming_bookings AS
SELECT
  id, name, whatsapp, email, city, uf, event_date, event_type, created_at
FROM booking_requests
WHERE event_date IS NOT NULL AND event_date != ''
ORDER BY date(event_date) ASC;