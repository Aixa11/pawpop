import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/catalog";
import { mlListado, searchMercadoLibre, type RadarItem } from "@/lib/ml";

export const revalidate = 300;

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q") || "collar perro";
  const live = await searchMercadoLibre(query, 10);

  const curated: RadarItem[] = products
    .filter((p) => !query || p.query.includes(query.split(" ")[0]) || p.name.toLowerCase().includes(query.toLowerCase()) || query.length < 4)
    .slice(0, 12)
    .map((p) => ({
      id: p.id,
      title: p.name,
      price: null,
      currency: "ARS",
      permalink: mlListado(query.length > 3 ? `${p.query} ${query}` : p.query),
      source: "curated" as const,
      query: p.query,
      trustNotes: [p.why, p.limits, `Rotación estimada: ${p.rotation}.`],
      trustScore: p.trustScore,
      checkedAt: new Date().toISOString(),
    }));

  const items = live.length ? live : curated;
  const hour = new Date().getHours();
  const rotated = items.slice(hour % Math.max(1, items.length)).concat(items.slice(0, hour % Math.max(1, items.length)));

  return NextResponse.json({
    live: live.length > 0,
    query,
    rotatedAt: new Date().toISOString(),
    note: live.length
      ? "Ranking vivo vía API oficial de Mercado Libre."
      : "Sin token de Developers: mostramos curaduría PAWPOP + listados oficiales ordenados por más vendidos. Pegá ML_ACCESS_TOKEN para precios en vivo.",
    items: rotated.slice(0, 16),
  });
}
