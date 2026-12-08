import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <strong>Somos la firma de confianza en ventas pets para Mercado Libre.</strong>
        <p>
          PAWPOP no fabrica, no almacena y no cobra tu compra. Recomendamos y referimos. El vendedor
          gestiona precio, stock, envío y garantía. Los enlaces pueden generar comisión de afiliación.
        </p>
        <p>
          <Link href="/privacidad">Privacidad</Link>
          {" · "}
          <a href="https://www.mercadolibre.com.ar/l/afiliados" rel="noopener noreferrer">
            Programa de afiliados
          </a>
          {" · "}
          Good dogs. Great finds.
        </p>
      </div>
    </footer>
  );
}
