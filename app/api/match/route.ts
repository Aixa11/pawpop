import { NextRequest, NextResponse } from "next/server";
import { collarColors, materials, sizes } from "@/lib/brand";
import { mlListado, searchMercadoLibre } from "@/lib/ml";

export async function GET(req: NextRequest) {
  const color = req.nextUrl.searchParams.get("color") || "peach";
  const material = req.nextUrl.searchParams.get("material") || "pvc";
  const size = req.nextUrl.searchParams.get("size") || "m";
  const charms = req.nextUrl.searchParams.get("charms") || "";

  const colorMeta = collarColors.find((c) => c.id === color) || collarColors[5];
  const matMeta = materials.find((m) => m.id === material) || materials[0];
  const sizeMeta = sizes.find((s) => s.id === size) || sizes[2];

  const queries = [
    `${matMeta.query} ${colorMeta.query.replace("collar perro ", "")} ${sizeMeta.query}`,
    `${colorMeta.query} ${matMeta.name}`,
    charms
      ? charms
          .split(",")
          .map((c) => `${c} collar perro`)
          .join(" ")
      : "dije collar perro",
  ];

  const primary = queries[0];
  const live = await searchMercadoLibre(primary, 6);

  return NextResponse.json({
    query: primary,
    links: queries.map((q) => ({ q, href: mlListado(q) })),
    live,
    disclaimer:
      "Los enlaces abren listados reales de Mercado Libre. PAWPOP no fabrica estos collares. El color del render es una guía, no un pantone del vendedor.",
  });
}
