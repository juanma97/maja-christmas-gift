import { useEffect, useRef } from "react";
import { CARTA, FIRMA, TEXTOS_INTERFAZ } from "../content";
import { recortar } from "../lib/texto";
import { Matasellos, Sello } from "./Correo";
import Foto from "./Foto";

export default function Carta({ recienAbierta }: { recienAbierta: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!recienAbierta) return;
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [recienAbierta]);

  const texto = recortar(CARTA.texto);

  return (
    <article
      ref={ref}
      tabIndex={-1}
      className={`papel carta ${recienAbierta ? "carta--entra" : ""}`}
      aria-label={CARTA.titulo || TEXTOS_INTERFAZ.tituloPagina}
    >
      <header className="carta-franqueo">
        <Matasellos />
        <Sello />
      </header>
      {CARTA.titulo && <h1>{CARTA.titulo}</h1>}
      {CARTA.saludo && <p className="saludo">{CARTA.saludo}</p>}
      {texto && <div className="texto">{texto}</div>}
      {CARTA.despedida && <p className="despedida">{CARTA.despedida}</p>}
      {FIRMA && <p className="firma">{FIRMA}</p>}
      {CARTA.fotos.map((foto) => (
        <Foto key={foto.archivo} {...foto} />
      ))}
    </article>
  );
}
