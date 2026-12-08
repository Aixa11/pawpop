export const metadata = { title: "Privacidad · PAWPOP" };

export default function PrivacyPage() {
  return (
    <main className="wrap" style={{ paddingTop: 28, maxWidth: 760 }}>
      <h1 className="display">Privacidad y afiliación</h1>
      <p>
        El perfil de tu mascota se guarda en localStorage de tu navegador. No es una historia clínica.
        Podés borrar los datos de sitio cuando quieras.
      </p>
      <p>
        Los clics a Mercado Libre pueden atribuir una comisión al programa de afiliados si está
        habilitado. PAWPOP no procesa pagos ni datos de envío.
      </p>
      <p>
        Peggy responde con una base editorial. No reemplaza atención veterinaria. Ante dermatitis, GDV,
        traumatismo o duda de talle extremo, consultá a tu vete.
      </p>
    </main>
  );
}
