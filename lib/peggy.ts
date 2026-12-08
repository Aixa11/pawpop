import { materialLab } from "./materials";
import { feederEvidence } from "./feeders";
import { kits, products } from "./catalog";
import type { PetProfile } from "./profile";

export type ChatMsg = { role: "user" | "peggy"; text: string };

const vet = " Consultá a tu vete antes de cambiar rutina, dieta o si hay herida, cojera o vómito.";

export function peggyReply(input: string, profile?: PetProfile): string {
  const q = input.toLowerCase();
  const pet = profile?.name ? `${profile.name}` : "tu hijo pet";

  if (/(hola|hey|buenas|peggy)/.test(q) && q.length < 24) {
    return `Hola, soy Peggy, la guía del Social Club. Contame de ${pet}: piel, talle o qué querés armar. No vendo stock: te armo el camino y te mando a Mercado Libre del vendedor.${vet}`;
  }

  if (/(dermatitis|alergia|roncha|rojo|picazon|picazón|sarpull)/.test(q) || /(goma|pvc|caucho|goma)/.test(q)) {
    const pvc = materialLab.find((m) => m.id === "pvc")!;
    return `${pvc.summary} ${pvc.forDermatitis} PAWPOP no certifica hipoalergénico: cruzamos evidencia de contacto, no hacemos diagnóstico.${vet}`;
  }

  if (/(medir|medida|talle|cuello|pecho|cinta|dedos)/.test(q)) {
    return `Medí con cinta suave (o hilo + regla). Cuello: donde apoya el collar, holgura de dos dedos — es referencia, no ley. Pecho: punto más ancho detrás de las axilas, para el pretal. Si no hay cinta, usá la palma: el cuello no debe quedar marcado. Guardá los cm en el perfil de ${pet} y el Studio te filtra talles.${vet}`;
  }

  if (/(comedero|feeder|voraz|bloat|gd v|torsion|torción|elevado)/.test(q)) {
    const slow = feederEvidence[0];
    const raised = feederEvidence[1];
    return `${slow.claim} ${slow.evidence} Sobre elevados: ${raised.evidence} Las 5 estrellas no ganan este debate.${vet}`;
  }

  if (/(kit|armar|combo|pack)/.test(q)) {
    const names = kits.map((k) => k.name).join(", ");
    return `Los kits son listas virtuales, no un paquete físico. Cada ítem se compra en su publicación. Colecciones: ${names}. Si es el primer perro, Welcome Puppy. Si hay un solo presupuesto, Everyday Walk.`;
  }

  if (/(precio|barato|comision|afiliad)/.test(q)) {
    return `PAWPOP no pone precio: el vendedor de Mercado Libre cobra. Nosotros referimos. El botón dice “Ver en Mercado Libre” y puede generar comisión si el programa está activo. No prometemos entrega ni garantía.`;
  }

  if (/(collar|studio|color|charm)/.test(q)) {
    return `En POP Studio elegís color, material, talle y charms. Te armo queries de Mercado Libre (best sellers) para ese look. Si ${profile?.skin === "dermatitis" ? "hay dermatitis, saltá PVC nuevo y níquel" : "la piel está ok, PVC o Biothane sirven para agua"}.`;
  }

  const hit = products.find((p) => q.includes(p.name.split(" ")[0].toLowerCase()) || q.includes(p.family.toLowerCase()));
  if (hit) {
    return `${hit.name}: ${hit.why} Límite: ${hit.limits} Score de confianza interno ${hit.trustScore}/100 (no son estrellas de ML).`;
  }

  return `Puedo hablar de materiales, medidas, comederos, kits o el collar 3D. Preguntame algo concreto: “¿PVC con dermatitis?”, “cómo mido el pecho”, “kit playa”.${vet}`;
}
