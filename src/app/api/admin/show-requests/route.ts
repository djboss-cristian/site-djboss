import { NextRequest, NextResponse } from "next/server";
import { checkAdmin } from "@/lib/adminAuth";
import { getDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  const denied = checkAdmin(req);
  if (denied) return denied;

  const db = getDb();
  if (!db) return NextResponse.json({ items: [], ranking: [], source: "no-db" });

  try {
    const { results } = await db.prepare(
      "SELECT city, uf, name, whatsapp, created_at FROM show_requests ORDER BY created_at DESC LIMIT 1000"
    ).all();
    const rows = (results || []) as any[];
    const map = new Map<string, { city: string; uf: string; count: number }>();
    for (const r of rows) {
      const key = `${String(r.city).toLowerCase()}|${String(r.uf).toLowerCase()}`;
      const prev = map.get(key);
      if (prev) prev.count += 1;
      else map.set(key, { city: r.city, uf: r.uf, count: 1 });
    }
    const ranking = Array.from(map.values()).sort((a, b) => b.count - a.count);
    return NextResponse.json({ items: rows, ranking });
  } catch {
    return NextResponse.json({ items: [], ranking: [], source: "error" });
  }
}
