export type MaterialCard = {
  id: string;
  name: string;
  verdict: "habilitable" | "cuidado" | "evitar-si";
  summary: string;
  science: string[];
  sources: { label: string; href: string }[];
  forDermatitis: string;
  care: string[];
};

export const materialLab: MaterialCard[] = [
  {
    id: "pvc",
    name: "Goma / PVC",
    verdict: "cuidado",
    summary:
      "Impermeable y fácil de lavar. No es automáticamente seguro para un perro con dermatitis: los plastificantes del recubrimiento y la humedad atrapada bajo el collar pueden irritar.",
    science: [
      "La dermatitis de contacto tiene forma irritativa (dosis-dependiente) y alérgica (el sistema reacciona a un alérgeno concreto). Aparece en banda donde apoya el collar.",
      "La humedad reduce la barrera cutánea y aumenta el contacto del material con la piel (Small and Large Animal Dermatology Handbook, UMN).",
      "PVC/TPU recubierto (incluye muchos “tipo Biothane”) puede contener plastificantes que gatillan a individuos susceptibles. No es prueba de que el material sea tóxico para todos.",
    ],
    sources: [
      {
        label: "UMN — Contact dermatitis in animals",
        href: "https://open.lib.umn.edu/animaldermatology/chapter/contact-allergy-small-and-large-animals/",
      },
      {
        label: "Collar contact dermatitis (revisión clínica)",
        href: "https://www.zubairkhalid.com/knowledge/veterinary-medicine/skin-allergy-and-ear-care/dog-allergic-to-collar",
      },
    ],
    forDermatitis:
      "Si hay enrojecimiento en el cuello, sacá el collar 7–14 días y consultá a tu vete. Si mejora y vuelve al ponerlo, el material o el tinte es el sospechoso — no “el PVC en general”.",
    care: [
      "Holgura de dos dedos: referencia general, no sustituye la guía del fabricante.",
      "Secá el cuello y el collar después del agua.",
      "Alterná con pretal acolchado mientras sana la piel.",
    ],
  },
  {
    id: "biothane",
    name: "Biothane / TPU",
    verdict: "habilitable",
    summary:
      "Cinta no porosa, se limpia, no absorbe saliva ni barro. Habilitable para la mayoría si el hardware es de calidad. Sigue siendo un recubrimiento sintético.",
    science: [
      "El recubrimiento evita que el tejido retenga humedad, un factor de dermatitis irritativa.",
      "Algunos perros reaccionan igual al coating. Un caso anecdótico no es epidemiología: sirve como ilustración de prueba de eliminación.",
    ],
    sources: [
      {
        label: "Materiales de collar y alergia de contacto",
        href: "https://www.kissamo.com/post/can-dogs-and-cats-be-allergic-to-their-collar-or-pet-tags-a-guide-to-gentler-non-toxic-pet-gear",
      },
    ],
    forDermatitis:
      "Opción razonable si el problema era nylon húmedo. Si el brote empezó con un Biothane nuevo, no lo fuerces. Consultá a tu vete.",
    care: ["Enjuagá sal y cloro.", "Revisá bordes cortantes.", "Preferí hebillas de acero, no zamak niquelado."],
  },
  {
    id: "nylon",
    name: "Nylon",
    verdict: "habilitable",
    summary:
      "Liviano y transpirable si está seco. El problema suele ser el tinte, el acabado o el nylon sucio, no la fibra en abstracto.",
    science: [
      "Un perro “alérgico al nylon” a menudo reacciona al colorante o al apresto.",
      "El nylon húmedo contra el cuello reproduce el factor humedad de la dermatitis de contacto.",
    ],
    sources: [
      {
        label: "Best collars for sensitive skin (vet-oriented)",
        href: "https://www.kindvetwellness.com/learn/best-collar-for-dogs-with-sensitive-skin-vet-approved-guide",
      },
    ],
    forDermatitis:
      "Elegí nylon sin recubrimiento vinílico, costuras planas y color claro (menos carga de tinte). Lavá sin suavizante perfumado.",
    care: ["Lavá y secá 100%.", "Acolchado si hay roce.", "No lo dejes puesto 24/7 si hay lesión."],
  },
  {
    id: "leather",
    name: "Cuero",
    verdict: "cuidado",
    summary:
      "Se amolda, pero curtientes y tintes son alérgenos clásicos. Absorbe agua y se pone rígido o mohoso.",
    science: [
      "Los agentes de curtido y los tintes del cuero figuran entre desencadenantes de dermatitis de contacto en cuello.",
    ],
    sources: [
      {
        label: "Collar contact dermatitis",
        href: "https://www.zubairkhalid.com/knowledge/veterinary-medicine/skin-allergy-and-ear-care/dog-allergic-to-collar",
      },
    ],
    forDermatitis: "Evitá cuero teñido oscuro si hay piel activa. No es collar de playa.",
    care: ["Nunca lo dejes empapado.", "Si hay olor a humedad, retirálo."],
  },
  {
    id: "silicone",
    name: "Silicona",
    verdict: "habilitable",
    summary:
      "Lisa, no porosa, fácil de desinfectar. Buena para agua. En calor extremo puede dar más temperatura de contacto.",
    science: [
      "La silicona de grado médico es químicamente inerte comparada con PVC plastificado, pero “grado médico” hay que leerlo en la ficha, no en el título de Mercado Libre.",
    ],
    sources: [
      {
        label: "Kind Vet Wellness — silicone/biothane",
        href: "https://www.kindvetwellness.com/learn/best-collar-for-dogs-with-sensitive-skin-vet-approved-guide",
      },
    ],
    forDermatitis: "Candidata si el nylon mojado era el problema. Confirmá que no haya perfume ni glitter con metal.",
    care: ["Enjuagá.", "No estires de más: se deforma y cambia el talle."],
  },
  {
    id: "nickel",
    name: "Herrajes niquelados",
    verdict: "evitar-si",
    summary:
      "El níquel es el alérgeno metálico de contacto más frecuente. Chapas y hebillas baratas lo liberan contra la piel.",
    science: [
      "La liberación de níquel se mide en µg/cm²/semana. Aceros 304 de calidad liberan mucho menos que baños niquelados baratos.",
    ],
    sources: [
      {
        label: "Kissamo — nickel vs stainless",
        href: "https://www.kissamo.com/post/can-dogs-and-cats-be-allergic-to-their-collar-or-pet-tags-a-guide-to-gentler-non-toxic-pet-gear",
      },
    ],
    forDermatitis: "Si la raya está exactamente bajo la chapa, cambiá a acero inoxidable. Consultá a tu vete si hay herida abierta.",
    care: ["Chapa de acero grabada.", "Hebilla soldada, no pintada."],
  },
];

export function verdictLabel(v: MaterialCard["verdict"]) {
  if (v === "habilitable") return "Habilitable con matices";
  if (v === "cuidado") return "Usable con vigilancia";
  return "Evitá si hay piel activa";
}
