import { NextResponse } from "next/server";
import { getClientIp, reset, take } from "@/lib/rateLimit";

// Comparação em tempo constante: evita canal lateral de timing
// ao comparar a senha enviada com ADMIN_PASSWORD.
function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  // Compara sempre o mesmo tamanho lógico (hash) para não vazar o comprimento.
  const len = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < len; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

function audit(req: Request, result: "allowed" | "denied" | "throttled") {
  const entry = {
    ts: new Date().toISOString(),
    event: "admin_access",
    result,
    route: new URL(req.url).pathname,
    ip: getClientIp(req),
    ua: req.headers.get("user-agent")?.slice(0, 120) || "",
  };
  // Logs ficam no Cloudflare (Workers Logs / wrangler tail).
  if (result === "allowed") console.log(JSON.stringify(entry));
  else console.warn(JSON.stringify(entry));
}

const LIMIT = 10; // tentativas
const WINDOW_MS = 15 * 60 * 1000; // por 15 minutos

/**
 * Valida a senha admin (header x-admin-password) com limite de tentativas.
 * Retorna uma resposta de erro quando negado, ou null quando autorizado.
 */
export function checkAdmin(req: Request): NextResponse | null {
  const key = `admin:${getClientIp(req)}`;
  const attempt = take(key, LIMIT, WINDOW_MS);

  if (!attempt.ok) {
    audit(req, "throttled");
    return NextResponse.json(
      { ok: false, error: "Muitas tentativas. Tente novamente mais tarde." },
      { status: 429, headers: { "Retry-After": String(attempt.retryAfter) } }
    );
  }

  const password = process.env.ADMIN_PASSWORD || "";
  const header = req.headers.get("x-admin-password") || "";

  // Sem senha configurada = acesso negado por padrão.
  if (!password || !header || !safeEqual(header, password)) {
    audit(req, "denied");
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  reset(key);
  audit(req, "allowed");
  return null;
}
