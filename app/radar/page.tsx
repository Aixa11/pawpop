"use client";

import { useEffect, useState } from "react";
import { products, productUrl } from "@/lib/catalog";
import type { RadarItem } from "@/lib/ml";

export default function RadarPage() {
  const [q, setQ] = useState("pretal perro antitirones");
  const [data, setData] = useState<{ live: boolean; note: string; items: RadarItem[]; rotatedAt: string } | null>(
    null
  );

  useEffect(() => {
    const t = setTimeout(() => {
      fetch(`/api/radar?q=${encodeURIComponent(q)}`)
        .then((r) => r.json())
        .then(setData)
        .catch(() => setData(null));
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <main className="wrap" style={{ paddingTop: 28 }}>
      <p className="eyebrow">Market Radar</p>
      <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
        Rotación real, descrédito incluido
      </h1>
      <p className="lede">
        Las 5 estrellas no alcanzan si en otros lados el producto no funciona. El score PAWPOP baja con
        níquel barato, comederos que se traban y claims médicos. Sube con talle claro, herraje serio y
        demanda recurrente.
      </p>
      <label>
        Buscar en el radar
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="collar pvc, fuente acero…" />
      </label>
      {data && (
        <p className="legal" style={{ marginTop: 12 }}>
          {data.note} Actualizado {new Date(data.rotatedAt).toLocaleString("es-AR")}.{" "}
          {data.live ? "API viva." : "Listados + curaduría."}
        </p>
      )}
      <div className="grid-3" style={{ marginTop: 18 }}>
        {(data?.items.length ? data.items : products.slice(0, 9).map((p) => ({
          id: p.id,
          title: p.name,
          price: null,
          currency: "ARS",
          permalink: productUrl(p),
          source: "curated" as const,
          query: p.query,
          trustNotes: [p.limits],
          trustScore: p.trustScore,
          checkedAt: new Date().toISOString(),
        }))).map((item) => (
          <article key={item.id} className="card">
            <span className={item.trustScore >= 80 ? "score" : item.trustScore >= 68 ? "score warn" : "score bad"}>
              {item.trustScore}
            </span>
            <h3>{item.title}</h3>
            <p>{item.price ? `${item.currency} ${item.price}` : "Precio en la publicación"}</p>
            <ul>
              {item.trustNotes.slice(0, 3).map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <a className="cta" href={item.permalink} target="_blank" rel="sponsored noopener">
              Abrir en Mercado Libre
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
