const AFFILIATE_QS = process.env.NEXT_PUBLIC_AFFILIATE_QS || "";

export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export function mlListado(query: string) {
  const slug = slugify(query);
  const url = `https://listado.mercadolibre.com.ar/${slug}_OrderId_BEST_SELLERS`;
  return withAffiliate(url);
}

export function withAffiliate(url: string) {
  if (!AFFILIATE_QS) return url;
  const joiner = url.includes("?") ? "&" : "?";
  return `${url}${joiner}${AFFILIATE_QS.replace(/^\?/, "")}`;
}

export type RadarItem = {
  id: string;
  title: string;
  price: number | null;
  currency: string;
  permalink: string;
  thumbnail?: string;
  soldQuantity?: number | null;
  sellerReputation?: string | null;
  source: "live" | "curated";
  query: string;
  trustNotes: string[];
  trustScore: number;
  checkedAt: string;
};

export async function searchMercadoLibre(query: string, limit = 8): Promise<RadarItem[]> {
  const token = process.env.ML_ACCESS_TOKEN;
  if (!token) return [];

  const url = new URL("https://api.mercadolibre.com/sites/MLA/search");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("sort", "relevance");

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 600 },
  });

  if (!res.ok) return [];
  const data = (await res.json()) as {
    results?: Array<{
      id: string;
      title: string;
      price: number;
      currency_id: string;
      permalink: string;
      thumbnail: string;
      sold_quantity?: number;
      seller?: { seller_reputation?: { power_seller_status?: string; level_id?: string } };
    }>;
  };

  return (data.results || []).map((item) => {
    const notes: string[] = [];
    const sold = item.sold_quantity ?? 0;
    if (sold > 500) notes.push("Volumen histórico alto: no es rotación mensual verificada.");
    if (item.seller?.seller_reputation?.power_seller_status) {
      notes.push(`Vendedor: ${item.seller.seller_reputation.power_seller_status}.`);
    }
    const score = scoreListing({ sold, title: item.title, reputation: item.seller?.seller_reputation?.level_id });
    return {
      id: item.id,
      title: item.title,
      price: item.price,
      currency: item.currency_id,
      permalink: withAffiliate(item.permalink),
      thumbnail: item.thumbnail,
      soldQuantity: item.sold_quantity ?? null,
      sellerReputation: item.seller?.seller_reputation?.level_id ?? null,
      source: "live" as const,
      query,
      trustNotes: notes,
      trustScore: score,
      checkedAt: new Date().toISOString(),
    };
  });
}

export function scoreListing(input: { sold: number; title: string; reputation?: string }) {
  let score = 55;
  if (input.sold > 200) score += 8;
  if (input.sold > 1000) score += 6;
  if (input.reputation?.includes("5_green")) score += 12;
  if (input.reputation?.includes("4_light_green")) score += 6;
  const title = input.title.toLowerCase();
  if (/(antitiron|anti tiron|y-front|y front)/.test(title)) score += 4;
  if (/(tpx|tpu|biothane|pvc|impermeable)/.test(title)) score += 3;
  if (/(barato|oferton|liquidacion)/.test(title)) score -= 8;
  if (/(niquel|nickel)/.test(title)) score -= 4;
  return Math.max(20, Math.min(92, score));
}
