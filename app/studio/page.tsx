"use client";

import { useEffect, useMemo, useState } from "react";
import { CollarScene } from "@/components/CollarScene";
import { collarColors, charms as charmOpts, materials, sizes } from "@/lib/brand";
import { loadProfile, recommendFromProfile, STUDIO_KEY } from "@/lib/profile";
import { mlListado } from "@/lib/ml";
import { materialLab, verdictLabel } from "@/lib/materials";

export default function StudioPage() {
  const [colorId, setColorId] = useState<(typeof collarColors)[number]["id"]>("peach");
  const [material, setMaterial] = useState<(typeof materials)[number]["id"]>("pvc");
  const [size, setSize] = useState<(typeof sizes)[number]["id"]>("m");
  const [picked, setPicked] = useState<string[]>(["flower"]);
  const [letter, setLetter] = useState("P");
  const [live, setLive] = useState<{ title: string; permalink: string; price: number | null }[]>([]);
  const [note, setNote] = useState("");

  const color = collarColors.find((c) => c.id === colorId)!;
  const mat = materials.find((m) => m.id === material)!;
  const lab = materialLab.find((m) => m.id === material) || materialLab[0];
  const profile = typeof window !== "undefined" ? loadProfile() : null;
  const skinWarn = profile?.skin && profile.skin !== "normal" && (material === "pvc" || material === "leather");

  const queries = useMemo(() => {
    const base = `${mat.query} ${color.name} ${size}`;
    const charmQ = picked.map((c) => charmOpts.find((x) => x.id === c)?.query).filter(Boolean) as string[];
    return [base, `${color.query} ${mat.name}`, ...charmQ.slice(0, 3)];
  }, [mat, color, size, picked]);

  useEffect(() => {
    localStorage.setItem(STUDIO_KEY, JSON.stringify({ colorId, material, size, picked, letter }));
    const t = setTimeout(() => {
      fetch(`/api/match?color=${colorId}&material=${material}&size=${size}&charms=${picked.join(",")}`)
        .then((r) => r.json())
        .then((d) => {
          setLive(d.live || []);
          setNote(d.disclaimer);
        })
        .catch(() => setNote("Usamos listados oficiales de Mercado Libre para este look."));
    }, 200);
    return () => clearTimeout(t);
  }, [colorId, material, size, picked, letter]);

  return (
    <main className="wrap" style={{ paddingTop: 24 }}>
      <p className="eyebrow">POP Studio</p>
      <h1 className="display" style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)" }}>
        Armá el collar. Nosotros encontramos el listado.
      </h1>
      <p className="lede">
        Render de marca para decidir vibe + material. Los productos son de vendedores de Mercado Libre.
        {skinWarn ? " Tu perfil marca piel sensible: este material pide vigilancia." : ""}
      </p>

      <div className="studio-layout" style={{ marginTop: 20 }}>
        <CollarScene
          className="studio-stage"
          state={{ color: color.hex, material, charms: picked, letter }}
        />
        <div className="card">
          <p className="eyebrow">Color club</p>
          <div className="swatches">
            {collarColors.map((c) => (
              <button
                key={c.id}
                className={`swatch ${c.id === colorId ? "on" : ""}`}
                style={{ background: c.hex }}
                aria-label={c.name}
                onClick={() => setColorId(c.id)}
              />
            ))}
          </div>
          <p className="eyebrow" style={{ marginTop: 16 }}>
            Material
          </p>
          <div className="ctrl">
            {materials.map((m) => (
              <button key={m.id} className={m.id === material ? "on" : ""} onClick={() => setMaterial(m.id)}>
                {m.name}
              </button>
            ))}
          </div>
          <p className="eyebrow">Talle</p>
          <div className="ctrl">
            {sizes.map((s) => (
              <button key={s.id} className={s.id === size ? "on" : ""} onClick={() => setSize(s.id)}>
                {s.name} · {s.neck}
              </button>
            ))}
          </div>
          <p className="eyebrow">Charms</p>
          <div className="ctrl">
            {charmOpts.map((c) => (
              <button
                key={c.id}
                className={picked.includes(c.id) ? "on" : ""}
                onClick={() =>
                  setPicked((p) => (p.includes(c.id) ? p.filter((x) => x !== c.id) : [...p, c.id].slice(0, 4)))
                }
              >
                {c.name}
              </button>
            ))}
          </div>
          <label>
            Letra
            <input maxLength={1} value={letter} onChange={(e) => setLetter(e.target.value.toUpperCase())} />
          </label>

          <div className="legal" style={{ marginTop: 16 }}>
            <strong>{verdictLabel(lab.verdict)} · {lab.name}</strong>
            <p>{lab.summary}</p>
            <p>
              <em>Consultá a tu vete.</em> {lab.forDermatitis}
            </p>
          </div>
        </div>
      </div>

      <section>
        <h2 className="display">Enlaces de Mercado Libre para este collar</h2>
        <p>{note}</p>
        <div className="ctrl">
          {queries.map((q) => (
            <a key={q} className="pill" href={mlListado(q)} target="_blank" rel="sponsored noopener">
              Ver más vendidos: {q}
            </a>
          ))}
        </div>
        {live.length > 0 && (
          <div className="grid-3">
            {live.map((item) => (
              <a key={item.title} className="card" href={item.permalink} target="_blank" rel="sponsored noopener">
                <strong>{item.title}</strong>
                <p>{item.price ? `$${item.price}` : "Precio en ML"}</p>
              </a>
            ))}
          </div>
        )}
        {profile && (
          <ul>
            {recommendFromProfile(profile).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
