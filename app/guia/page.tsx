export const metadata = { title: "Cómo medir · PAWPOP" };

export default function GuiaPage() {
  return (
    <main className="wrap" style={{ paddingTop: 28 }}>
      <p className="eyebrow">Size guide</p>
      <h1 className="display" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
        Cómo medir sin adivinar
      </h1>
      <p className="lede">
        La holgura de dos dedos es una referencia general. No sustituye la tabla del fabricante ni a tu
        veterinario.
      </p>
      <div className="grid-2">
        <article className="card">
          <h3>Cuello · collar</h3>
          <ol>
            <li>Cinta métrica de tela, o hilo que después medís con regla.</li>
            <li>Pasala donde va a apoyar el collar, no más arriba hacia las orejas.</li>
            <li>Holgura: dos dedos planos entre cinta y piel. Si deja marca, está chico.</li>
            <li>Si no hay cinta: usá la palma. El borde no debe hundir el pelo.</li>
            <li>Anotá el cm en el perfil. El Studio sugiere XS–XL con ese número.</li>
          </ol>
        </article>
        <article className="card">
          <h3>Pecho · pretal</h3>
          <ol>
            <li>El perro parado, no sentado.</li>
            <li>Cinta detrás de las axilas, en el punto más ancho del tórax.</li>
            <li>Debe poder mover los hombros. Un pretal que sube al cuello es un collar disfrazado.</li>
            <li>En Y al frente suele rozar menos que los de H mal puestos.</li>
            <li>Cachorro: comprá ajustable. Crece más rápido que tu gana de gastar.</li>
          </ol>
        </article>
        <article className="card">
          <h3>Cuerpo · camas y alfombras</h3>
          <p>
            Medí de trufa a base de cola y de codo a codo con el animal echado de costado. Sumá margen
            para darse vuelta. Las alfombras refrigerantes chicas son marketing de foto, no de siesta.
          </p>
        </article>
        <article className="card">
          <h3>Manos si no hay cinta</h3>
          <p>
            Un palmo adulto ≈ 18–22 cm. No es preciso, sirve para no comprar XL a un dachshund. Confirmá
            en la publicación el rango en cm, no “raza mediana”, que no significa nada.
          </p>
        </article>
      </div>
    </main>
  );
}
