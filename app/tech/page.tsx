import { feederEvidence } from "@/lib/feeders";
import { mlListado } from "@/lib/ml";

export const metadata = { title: "Comederos con evidencia · PAWPOP" };

export default function TechPage() {
  return (
    <main className="wrap" style={{ paddingTop: 28 }}>
      <p className="eyebrow">Pet Tech sin cuento</p>
      <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
        Qué comedero sí funciona
      </h1>
      <p className="lede">
        Un ranking de estrellas no distingue un plato de acero de un gadget que deja a tu perro sin
        cena. Acá va evidencia, límites y el link de Mercado Libre para que compares vos.
      </p>
      {feederEvidence.map((f) => (
        <article key={f.id} className="card" style={{ marginBottom: 14 }}>
          <span className={f.works ? "score" : "score bad"}>{f.works ? "PAWPOP lo sostiene" : "No es default"}</span>
          <h2 className="display">{f.title}</h2>
          <p>
            <strong>{f.claim}</strong>
          </p>
          <p>{f.starsLie}</p>
          <p>{f.evidence}</p>
          <p>{f.pawpop}</p>
          <p>
            <a href={f.source} rel="noopener noreferrer">
              Fuente
            </a>
            {" · "}
            <a href={mlListado(f.title)} target="_blank" rel="sponsored noopener">
              Ver opciones en Mercado Libre
            </a>
          </p>
          <p>
            <em>Consultá a tu vete, sobre todo en razas de pecho profundo.</em>
          </p>
        </article>
      ))}
    </main>
  );
}
