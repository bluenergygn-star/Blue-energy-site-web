import { SUPABASE_KEY, SUPABASE_URL } from "@/config";

export interface Price { format: "kg6" | "kg12"; refill_price: number; deposit: number }
export interface Site { name: string; kind: string; is_open: boolean; closes_at: string | null; full_6: number; full_12: number }

const DEFAULT_PRICES: Price[] = [
  { format: "kg6", refill_price: 72000, deposit: 150000 },
  { format: "kg12", refill_price: 143500, deposit: 250000 },
];

/** Lecture publique Supabase, mise en cache 5 minutes côté serveur. */
async function get<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      headers: { apikey: SUPABASE_KEY },
      next: { revalidate: 300 },
    });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

export async function loadPrices(): Promise<Record<"kg6" | "kg12", Price>> {
  const rows = (await get<Price[]>("prices?select=format,refill_price,deposit")) ?? [];
  const all = [...DEFAULT_PRICES];
  for (const r of rows) {
    const i = all.findIndex((p) => p.format === r.format);
    if (i >= 0) all[i] = r;
  }
  return { kg6: all[0], kg12: all[1] };
}

/** Dépôts avec leur stock ; null si la base ne répond pas. */
export async function loadSites(): Promise<Site[] | null> {
  const rows = await get<Site[]>("v_sites?select=name,kind,is_open,closes_at,full_6,full_12&order=name");
  return rows && rows.length ? rows : null;
}

export function gnf(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
