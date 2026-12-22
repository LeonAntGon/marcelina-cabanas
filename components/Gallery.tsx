"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const fotos = [
  { src: "/fotos/galeria-cabana.jpg", alt: "Galería de ladrillo con puerta verde y maceta colgante" },
  { src: "/fotos/agapantos.jpg", alt: "Agapantos en flor junto a una galería" },
  { src: "/fotos/santa-rita.jpg", alt: "Pared amarilla con enredadera de flores rojas" },
  { src: "/fotos/patio-cabanas.jpg", alt: "Patio de césped entre dos construcciones de ladrillo" },
  { src: "/fotos/parque-quincho.jpg", alt: "Quincho con pérgola en el parque" },
  { src: "/fotos/pileta.jpg", alt: "Pileta con árboles de fondo" },
];

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState(0);
  const mover = (paso: number) => setActual((i) => (i + paso + fotos.length) % fotos.length);

  return (
    <>
      <div className="galeria">
        {fotos.map((foto, i) => (
          <button key={foto.src} type="button" onClick={() => { setActual(i); dialog.current?.showModal(); }}>
            <Image src={foto.src} alt={foto.alt} fill sizes="(max-width: 700px) 50vw, 33vw" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="visor"
        aria-label="Foto ampliada"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") mover(1);
          if (e.key === "ArrowLeft") mover(-1);
        }}
      >
        <div className="visor-foto">
          <Image src={fotos[actual].src} alt={fotos[actual].alt} fill sizes="100vw" />
        </div>
        <div className="visor-controles">
          <button type="button" onClick={() => mover(-1)}>Anterior</button>
          <span aria-live="polite">{actual + 1} de {fotos.length}</span>
          <button type="button" onClick={() => mover(1)}>Siguiente</button>
          <button type="button" onClick={() => dialog.current?.close()}>Cerrar</button>
        </div>
      </dialog>
    </>
  );
}
