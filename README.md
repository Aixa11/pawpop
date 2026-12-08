# PAWPOP Social Club

Plataforma de descubrimiento y afiliación para mascotas. **No vendemos stock.** Recomendamos kits, collares y pet tech; la compra se cierra en Mercado Libre.

Firma: **somos la firma de confianza en ventas pets para Mercado Libre.**

## Qué incluye

- Landing ilustrada estilo club playero (Fraunces + Plus Jakarta Sans, paleta del dossier)
- **POP Studio 3D**: armás color, material, talle y charms; te abre listados de Mercado Libre de ese look
- Kits virtuales (Butterfly, Beach Please!, Everyday Walk, etc.)
- Market Radar con score propio (no solo estrellas)
- Lab de materiales con evidencia (dermatitis de contacto, PVC, níquel)
- Guía de medidas (cinta, manos, pecho)
- Comederos con papers (comedero lento sí frena; elevado no es default en razas grandes)
- Perfil de “hijo pet” en `localStorage`
- Chat **Peggy**
- Aviso de afiliación en cada CTA

## Correr en local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Deploy (Vercel)

1. `npm run build` para verificar.
2. Subí el repo a GitHub.
3. Importá el proyecto en [vercel.com](https://vercel.com) (framework Next.js).
4. Variables opcionales:
   - `ML_ACCESS_TOKEN` — token de [Mercado Libre Developers](https://developers.mercadolibre.com.ar) para precios y ranking vivos.
   - `NEXT_PUBLIC_AFFILIATE_QS` — query string **oficial** del programa de afiliados, sin inventar parámetros.

Sin token, el radar usa curaduría + links a `listado.mercadolibre.com.ar` ordenados por más vendidos.

## Afiliados

- Registro: https://www.mercadolibre.com.ar/l/afiliados
- Hasta habilitar la cuenta, dejá `NEXT_PUBLIC_AFFILIATE_QS` vacío. Los botones siguen abriendo Mercado Libre.

## Contenido editorial

Peggy y el Lab no reemplazan al veterinario. Toda recomendación de piel, GDV o dieta lleva **consultá a tu vete**.
