export type PetProfile = {
  name: string;
  species: "perro" | "gato";
  breed: string;
  weightKg: string;
  neckCm: string;
  chestCm: string;
  skin: "normal" | "sensible" | "dermatitis";
  lifestyle: "depto" | "casa" | "playa" | "campo";
  notes: string;
  updatedAt: string;
};

export const PROFILE_KEY = "pawpop-pet-profile";
export const KIT_KEY = "pawpop-kit";
export const STUDIO_KEY = "pawpop-studio";

export const emptyProfile: PetProfile = {
  name: "",
  species: "perro",
  breed: "",
  weightKg: "",
  neckCm: "",
  chestCm: "",
  skin: "normal",
  lifestyle: "depto",
  notes: "",
  updatedAt: "",
};

export function loadProfile(): PetProfile {
  if (typeof window === "undefined") return emptyProfile;
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? { ...emptyProfile, ...JSON.parse(raw) } : emptyProfile;
  } catch {
    return emptyProfile;
  }
}

export function saveProfile(profile: PetProfile) {
  const next = { ...profile, updatedAt: new Date().toISOString() };
  localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
  return next;
}

export function recommendFromProfile(profile: PetProfile) {
  const tips: string[] = [];
  if (profile.skin !== "normal") {
    tips.push("Piel sensible: priorizá nylon acolchado o acero, no PVC nuevo ni níquel.");
  }
  if (profile.lifestyle === "playa") {
    tips.push("Estilo playa: Biothane o PVC bien enjuagado + bebedero plegable. Nada de cuero.");
  }
  if (profile.lifestyle === "depto") {
    tips.push("Depto: kit Everyday Walk + comedero lento si come disparado.");
  }
  const neck = Number(profile.neckCm);
  if (neck) {
    if (neck < 28) tips.push(`Cuello ${neck} cm → empezá por talle XS/S y confirmá con dos dedos.`);
    else if (neck < 40) tips.push(`Cuello ${neck} cm → talle M, medí también el pecho para el pretal.`);
    else tips.push(`Cuello ${neck} cm → L/XL. Pretal en Y, no collar de tiro.`);
  }
  if (!tips.length) tips.push("Completá cuello, pecho y piel: Peggy arma el camino con eso, no con likes.");
  return tips;
}
