"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CollarScene } from "@/components/CollarScene";
import { PetForm } from "@/components/PetForm";
import { bestPath } from "@/lib/path";
import { kits, products } from "@/lib/catalog";
import { loadProfile } from "@/lib/profile";
import { palette } from "@/lib/brand";

export default function HomePage() {
  const [steps, setSteps] = useState(bestPath(loadProfile()));
  useEffect(() => setSteps(bestPath(loadProfile())), []);

  return (
    <main>
      <div className="wrap hero">
        <div>
          <p className="eyebrow">The Happy Pet Club · Argentina</p>
          <h1 className="display">
            Your pet.
            <br />
            Your kit.
            <br />
            Your vibe.
          </h1>
          <p className="lede">
            Estamos hartos de no consentir bien. PAWPOP es la conexión: análisis de materiales, medidas
            reales y rotación de Mercado Libre — no un altar de cinco estrellas. Somos la firma de
            confianza en ventas pets para Mercado Libre.
          </p>
          <div className="hero-actions">
            <Link className="cta peach" href="/studio">
              Armá tu collar 3D
            </Link>
            <Link className="cta ghost" href="/kits">
              Ver kits virtuales
            </Link>
          </div>
          <div className="chip-row">
            <span className="chip">Afiliación · sin stock</span>
            <span className="chip">Siempre: consultá a tu vete</span>
            <span className="chip">Good dogs. Great finds.</span>
          </div>
        </div>
        <div className="scene" aria-hidden>
          <div className="sun" />
          <div className="cloud a" />
          <div className="cloud b" />
          <div className="umbrella" />
          <div className="blanket" />
          <CollarScene
            className="scene-3d"
            state={{ color: palette.peach, material: "pvc", charms: ["flower", "star"], letter: "P" }}
          />
          <div className="scene-caption">Picnic club · render de marca, no catálogo propio</div>
        </div>
      </div>

      <div className="wrap">
        <p className="legal">
          Publicidad de afiliación. Cada compra se cierra en la tienda del vendedor original. PAWPOP no
          promete precio, entrega ni que el color del render coincida al milímetro con la publicación.
        </p>

        <section>
          <div className="section-head">
            <p className="eyebrow">Camino más corto</p>
            <h2 className="display" style={{ fontSize: "2.4rem" }}>
              Cómo consentimos de verdad
            </h2>
          </div>
          {steps.map((s) => (
            <Link key={s.n} href={s.href} className="step" style={{ textDecoration: "none" }}>
              <div className="num">{s.n}</div>
              <div>
                <strong>{s.title}</strong>
                <p style={{ margin: "4px 0 0" }}>{s.text}</p>
              </div>
            </Link>
          ))}
        </section>

        <section className="grid-2">
          <PetForm />
          <div className="card">
            <p className="eyebrow">Trending con criterio</p>
            <h3>No promocionamos por volumen solo</h3>
            <p>
              Rotación alta en bolsas, chapas y pretales. Ticket alto en fuentes y comederos con cámara —
              estos últimos bajan de score si hay descrédito por atascos.
            </p>
            <div className="grid-3" style={{ marginTop: 12 }}>
              {products.slice(0, 6).map((p) => (
                <div key={p.id}>
                  <span className={p.trustScore >= 80 ? "score" : p.trustScore >= 70 ? "score warn" : "score bad"}>
                    {p.trustScore}
                  </span>
                  <div style={{ fontWeight: 800, marginTop: 6 }}>{p.name}</div>
                  <small>{p.rotation}</small>
                </div>
              ))}
            </div>
            <Link className="cta" href="/radar" style={{ marginTop: 16 }}>
              Abrir Market Radar
            </Link>
          </div>
        </section>

        <section>
          <p className="eyebrow">Colecciones</p>
          <h2 className="display" style={{ fontSize: "2.2rem" }}>
            Kits virtuales, no cajas mágicas
          </h2>
          <div className="grid-3">
            {kits.slice(0, 6).map((k) => (
              <Link key={k.id} href={`/kits#${k.id}`} className="card" style={{ textDecoration: "none" }}>
                <p className="eyebrow">{k.vibe}</p>
                <h3>{k.name}</h3>
                <p>{k.path}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
