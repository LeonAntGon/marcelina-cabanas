import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Gallery from "@/components/Gallery";
import { SITE, whatsappUrl } from "@/lib/site";

const saludo = whatsappUrl("Hola, quisiera consultar por las cabañas La Marcelina.");
const mapa = `https://www.google.com/maps?q=${encodeURIComponent("Calle 35 entre 1 y 2, Laguna de Lobos, Buenos Aires")}&output=embed`;

const comodidades = [
  ["Parrilla propia", "Cada cabaña tiene la suya, para el asado sin turnos."],
  ["Aire acondicionado", "Y salamandra en algunas unidades para las noches frías."],
  ["Cocina equipada y TV", "Para instalarte y no depender de salir a comer."],
  ["Ropa blanca", "Incluida en la estadía."],
  ["Desayuno seco", "Consultá qué incluye al momento de reservar."],
  ["Wifi y estacionamiento", "Wifi sin cargo y lugar para el auto al aire libre."],
];

export default function Home() {
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <header className="cabecera">
        <a href="#inicio" className="marca">La Marcelina <span>Cabañas</span></a>
        <nav aria-label="Secciones">
          <a href="#predio">El predio</a>
          <a href="#cabanas">Las cabañas</a>
          <a href="#llegar">Cómo llegar</a>
        </nav>
        <a href="#consulta" className="boton boton-verde">Consultar fechas</a>
      </header>

      <main id="contenido">
        <section id="inicio" className="portada">
          <div className="portada-muro">
            <h1>Cabañas con pileta a cinco cuadras de la laguna</h1>
            <p>
              Un complejo familiar en Laguna de Lobos, a pocos kilómetros de la
              ciudad de Buenos Aires, para descansar al aire libre.
            </p>
            <div className="acciones">
              <a href="#consulta" className="boton boton-oscuro">Consultar fechas</a>
              <a href={saludo} className="boton boton-linea" target="_blank" rel="noopener noreferrer">
                Escribir por WhatsApp
              </a>
            </div>
          </div>
          <div className="portada-foto">
            <Image src="/fotos/parque-quincho.jpg" alt="Parque de La Marcelina con quincho de techo de tejas y la pileta al costado" fill priority sizes="(max-width: 900px) 100vw, 56vw" />
          </div>
        </section>

        <section id="predio" className="bloque">
          <div className="titulo">
            <h2>El predio</h2>
            <p>Parque cuidado, árboles grandes, galerías de ladrillo y flores en verano. Tocá una foto para verla grande.</p>
          </div>
          <Gallery />
        </section>

        <section className="pileta" aria-labelledby="pileta-titulo">
          <Image src="/fotos/pileta.jpg" alt="Pileta del complejo rodeada de sauces y eucaliptos" fill sizes="100vw" />
          <div className="pileta-texto">
            <h2 id="pileta-titulo">Pileta grande y profunda</h2>
            <p>Con solárium, para pasar los días de calor sin moverte del complejo.</p>
          </div>
        </section>

        <section id="cabanas" className="bloque">
          <div className="titulo">
            <h2>Las cabañas</h2>
            <p>Alojamientos independientes, amplios y luminosos. El equipamiento puede variar entre unidades.</p>
          </div>
          <ul className="comodidades">
            {comodidades.map(([nombre, detalle]) => (
              <li key={nombre}>
                <h3>{nombre}</h3>
                <p>{detalle}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="familia">
          <h2>Te reciben Samanta, Héctor y su familia</h2>
          <p>Están atentos a lo que necesites durante la estadía, con trato directo y cercano.</p>
        </section>

        <section id="consulta" className="bloque consulta">
          <div className="titulo">
            <h2>Consultá tus fechas</h2>
            <p>Elegí las noches y cuántos son. Se abre WhatsApp con el mensaje listo y la familia te confirma disponibilidad y precio.</p>
            <dl className="antes">
              <dt>Antes de venir</dt>
              <dd>El agua del lugar no es potable: traé agua mineral para tomar.</dd>
              <dd>El estacionamiento no tiene techo.</dd>
              <dd>Preguntá por el equipamiento de la cocina si pensás cocinar.</dd>
            </dl>
          </div>
          <ContactForm />
        </section>

        <section id="llegar" className="bloque llegar">
          <div>
            <h2>Cómo llegar</h2>
            <address>{SITE.direccion}</address>
            <h3>Colectivos</h3>
            <p>Líneas 88, 432, 501 y 502 desde Lobos. Línea 296 desde Roque Pérez.</p>
            <h3>Combis desde Buenos Aires</h3>
            <p>Lobos Bus, Tu Bus y Del Sur.</p>
          </div>
          <iframe title="Mapa de ubicación de La Marcelina Cabañas" src={mapa} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </section>
      </main>

      <footer className="pie">
        <p className="marca">La Marcelina <span>Cabañas</span></p>
        <p>WhatsApp <a href={saludo} target="_blank" rel="noopener noreferrer">{SITE.telefono}</a></p>
        <p>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </p>
      </footer>
    </>
  );
}
