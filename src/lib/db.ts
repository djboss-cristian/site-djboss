// Resolve o binding D1 do Cloudflare (process.env.DB no Workers runtime).
export function getDb(): any {
  const anyGlobal = globalThis as any;
  return anyGlobal?.process?.env?.DB || anyGlobal?.__env__?.DB || null;
}
