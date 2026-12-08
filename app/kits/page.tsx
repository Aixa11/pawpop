import Link from "next/link";
import { kits, products, productUrl } from "@/lib/catalog";

export const metadata = { title: "Kits virtuales · PAWPOP" };

export default function KitsPage() {
  return (
    <main className="wrap" style={{ paddingTop: 28 }}>
      <p className="eyebrow">POP Studio · colecciones</p>
      <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
        Kits para armar, no para esperar un paquete único
      </h1>
      <p className="lede">
        Cada kit es una lista de publicaciones de terceros. Comprás ítem por ítem. Recomendamos un
        orden: seguridad y talle, después look.
      </p>
      {kits.map((kit) => {
        const items = products.filter((p) => kit.items.includes(p.id));
        return (
          <section key={kit.id} id={kit.id} className="card" style={{ marginBottom: 16 }}>
            <p className="eyebrow">{kit.vibe}</p>
            <h2 className="display">{kit.name}</h2>
            <p>{kit.path}</p>
            <div className="grid-3">
              {items.map((p) => (
                <article key={p.id}>
                  <span className={p.trustScore >= 80 ? "score" : "score warn"}>{p.trustScore} confianza</span>
                  <h3>{p.name}</h3>
                  <p>{p.why}</p>
                  <p>
                    <small>{p.limits}</small>
                  </p>
                  <p>
                    <strong>Precio:</strong> {p.priceHint}
                  </p>
                  <a className="cta" href={productUrl(p)} target="_blank" rel="sponsored noopener">
                    Ver en Mercado Libre
                  </a>
                </article>
              ))}
            </div>
          </section>
        );
      })}
      <p>
        ¿Querés el collar del kit en 3D? <Link href="/studio">Abrí el Studio</Link>.
      </p>
    </main>
  );
}
