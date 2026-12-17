// Rate limit simples em memória (por instância do Worker).
// Suficiente para travar brute force e spam básicos; para limite global
// use Cloudflare WAF Rate Limiting no dashboard.
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

// Limpa entradas expiradas para o Map não crescer indefinidamente.
function sweep(now: number) {
  if (buckets.size < 1000) return;
  for (const [key, b] of buckets) {
    if (b.resetAt <= now) buckets.delete(key);
  }
}

export function getClientIp(req: Request): string {
  const headers = req.headers;
  return (
    headers.get("cf-connecting-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/**
 * Consome 1 tentativa do bucket. Retorna { ok, retryAfter }.
 * ok=false quando o limite foi atingido dentro da janela.
 */
export function take(
  key: string,
  limit: number,
  windowMs: number
): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  sweep(now);
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return { ok: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfter: 0 };
}

/** Zera o bucket (usado após login bem-sucedido). */
export function reset(key: string) {
  buckets.delete(key);
}
