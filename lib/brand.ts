export const palette = {
  vanilla: "#F9F3E5",
  grape: "#493A67",
  lilac: "#C3B0E8",
  butter: "#F9DF84",
  matcha: "#BDD58D",
  peach: "#ED8D76",
  ocean: "#98C9E0",
  bubble: "#F2AEC3",
} as const;

export const collarColors = [
  { id: "vanilla", name: "Vanilla Sand", hex: palette.vanilla, query: "collar perro crema beige" },
  { id: "grape", name: "Grape Jam", hex: palette.grape, query: "collar perro violeta morado" },
  { id: "lilac", name: "Lilac Wave", hex: palette.lilac, query: "collar perro lila lavanda" },
  { id: "butter", name: "Butter Sun", hex: palette.butter, query: "collar perro amarillo" },
  { id: "matcha", name: "Matcha Park", hex: palette.matcha, query: "collar perro verde" },
  { id: "peach", name: "Peach Fizz", hex: palette.peach, query: "collar perro rosa salmon" },
  { id: "ocean", name: "Ocean Breeze", hex: palette.ocean, query: "collar perro celeste" },
  { id: "bubble", name: "Bubblegum", hex: palette.bubble, query: "collar perro rosa" },
] as const;

export const materials = [
  { id: "pvc", name: "PVC / goma", query: "collar pvc impermeable perro" },
  { id: "biothane", name: "Biothane / TPU", query: "collar biothane perro" },
  { id: "nylon", name: "Nylon", query: "collar nylon perro" },
  { id: "leather", name: "Cuero", query: "collar cuero perro" },
  { id: "silicone", name: "Silicona", query: "collar silicona perro" },
] as const;

export const sizes = [
  { id: "xs", name: "XS", neck: "18–28 cm", query: "xs chico" },
  { id: "s", name: "S", neck: "25–35 cm", query: "small" },
  { id: "m", name: "M", neck: "32–42 cm", query: "mediano" },
  { id: "l", name: "L", neck: "40–52 cm", query: "grande" },
  { id: "xl", name: "XL", neck: "48–65 cm", query: "xl" },
] as const;

export const charms = [
  { id: "flower", name: "Flor", query: "charm flor perro" },
  { id: "fruit", name: "Fruta", query: "charm fruta perro" },
  { id: "star", name: "Estrella", query: "dije estrella collar perro" },
  { id: "planet", name: "Planeta", query: "dije planeta perro" },
  { id: "letter", name: "Letra", query: "letra metal collar perro" },
  { id: "wing", name: "Alita", query: "alitas perro arnes" },
] as const;
