import { materialLab, verdictLabel } from "@/lib/materials";

export const metadata = { title: "Lab de materiales · PAWPOP" };

export default function LabPage() {
  return (
    <main className="wrap" style={{ paddingTop: 28 }}>
      <p className="eyebrow">Análisis que no está en el título de la publicación</p>
      <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
        ¿Un collar de goma le hace mal si tiene dermatitis?
      </h1>
      <p className="lede">
        No diagnosticamos. Cruzamos dermatología veterinaria de contacto con el material que estás por
        referir. La respuesta honesta: a veces sí, a veces no, y se confirma sacando el collar — con tu
        vete.
      </p>
      {materialLab.map((m) => (
        <article key={m.id} className="card" style={{ marginBottom: 14 }}>
          <span className={m.verdict === "habilitable" ? "score" : m.verdict === "cuidado" ? "score warn" : "score bad"}>
            {verdictLabel(m.verdict)}
          </span>
          <h2 className="display">{m.name}</h2>
          <p>{m.summary}</p>
          <h3>Qué dice la evidencia</h3>
          <ul>
            {m.science.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p>
            <strong>Si hay dermatitis:</strong> {m.forDermatitis}
          </p>
          <p>
            <strong>Cuidado práctico:</strong> {m.care.join(" · ")}
          </p>
          <p>
            Fuentes:{" "}
            {m.sources.map((s) => (
              <a key={s.href} href={s.href} rel="noopener noreferrer">
                {s.label}{" "}
              </a>
            ))}
          </p>
          <p>
            <em>Consultá a tu vete.</em>
          </p>
        </article>
      ))}
    </main>
  );
}
