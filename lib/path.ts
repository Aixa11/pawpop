import type { PetProfile } from "./profile";

export type Step = { n: string; title: string; text: string; href: string };

export function bestPath(profile: PetProfile): Step[] {
  const skinFirst =
    profile.skin !== "normal"
      ? {
          n: "01",
          title: "Lab de materiales",
          text: "Hay piel sensible o dermatitis: no empieces por el color. Cruzá PVC, níquel y cuero teñido.",
          href: "/lab",
        }
      : {
          n: "01",
          title: "Medí a tu hijo pet",
          text: "Cuello y pecho en cm. Sin talle, cualquier collar lindo es un roce.",
          href: "/guia",
        };

  const kit =
    profile.lifestyle === "playa"
      ? { n: "03", title: "Kit Beach Please!", text: "Agua, bolsas, bandana. Cuero fuera.", href: "/kits#beach" }
      : profile.lifestyle === "campo"
        ? { n: "03", title: "Kit Road Trip / Everyday", text: "Identificación + pretal + correa larga.", href: "/kits#everyday-walk" }
        : { n: "03", title: "Kit Everyday Walk", text: "El camino más corto para empezar a comprar bien.", href: "/kits#everyday-walk" };

  return [
    skinFirst,
    {
      n: "02",
      title: "Armá el collar en 3D",
      text: "Color + material + charms. El Studio te tira listados de Mercado Libre de ese look.",
      href: "/studio",
    },
    kit,
    {
      n: "04",
      title: "Radar, no estrellas",
      text: "Rotación, reputación y límites. Si en otros lados el producto tiene descrédito, baja el score.",
      href: "/radar",
    },
    {
      n: "05",
      title: "Comprá en el vendedor",
      text: "PAWPOP no cobra ni despacha. El botón abre Mercado Libre. Guardá el perfil para la próxima.",
      href: "/radar",
    },
  ];
}
