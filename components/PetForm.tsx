"use client";

import { useEffect, useState } from "react";
import { emptyProfile, loadProfile, recommendFromProfile, saveProfile, type PetProfile } from "@/lib/profile";

export function PetForm() {
  const [profile, setProfile] = useState<PetProfile>(emptyProfile);
  const [saved, setSaved] = useState(false);
  const tips = recommendFromProfile(profile);

  useEffect(() => setProfile(loadProfile()), []);

  function set<K extends keyof PetProfile>(key: K, value: PetProfile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  return (
    <div className="card">
      <p className="eyebrow">Perfil de tu hijo pet</p>
      <h3>Lo guardamos acá, en tu navegador</h3>
      <p>Sirve para el Studio, Peggy y los kits. No mandamos estos datos a un servidor de marketing.</p>
      <div className="form-grid">
        <label>
          Nombre
          <input value={profile.name} onChange={(e) => set("name", e.target.value)} placeholder="Lola" />
        </label>
        <label>
          Especie
          <select value={profile.species} onChange={(e) => set("species", e.target.value as PetProfile["species"])}>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
          </select>
        </label>
        <label>
          Raza / mezcla
          <input value={profile.breed} onChange={(e) => set("breed", e.target.value)} />
        </label>
        <label>
          Peso kg
          <input value={profile.weightKg} onChange={(e) => set("weightKg", e.target.value)} inputMode="decimal" />
        </label>
        <label>
          Cuello cm
          <input value={profile.neckCm} onChange={(e) => set("neckCm", e.target.value)} inputMode="decimal" />
        </label>
        <label>
          Pecho cm
          <input value={profile.chestCm} onChange={(e) => set("chestCm", e.target.value)} inputMode="decimal" />
        </label>
        <label>
          Piel
          <select value={profile.skin} onChange={(e) => set("skin", e.target.value as PetProfile["skin"])}>
            <option value="normal">Normal</option>
            <option value="sensible">Sensible</option>
            <option value="dermatitis">Dermatitis / alergia</option>
          </select>
        </label>
        <label>
          Vida
          <select value={profile.lifestyle} onChange={(e) => set("lifestyle", e.target.value as PetProfile["lifestyle"])}>
            <option value="depto">Depto</option>
            <option value="casa">Casa con patio</option>
            <option value="playa">Playa / río</option>
            <option value="campo">Campo / viajes</option>
          </select>
        </label>
      </div>
      <label style={{ marginTop: 10 }}>
        Notas
        <textarea rows={2} value={profile.notes} onChange={(e) => set("notes", e.target.value)} />
      </label>
      <div className="hero-actions">
        <button
          className="cta"
          type="button"
          onClick={() => {
            saveProfile(profile);
            setSaved(true);
          }}
        >
          Guardar perfil
        </button>
        {saved && <span className="chip">Listo. Peggy ya lo usa.</span>}
      </div>
      <ul>
        {tips.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
