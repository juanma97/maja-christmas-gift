import { useState } from "react";
import { TEXTOS_INTERFAZ } from "../content";
import type { Momentos } from "../lib/almacen";
import { imagenCarta, imagenesResumen, imagenesSobres } from "../lib/imagenes";
import Visor from "./Visor";

export default function Recuerdo({ momentos }: { momentos: Momentos }) {
  const [vista, setVista] = useState<{ paginas: Blob[]; nombre: string } | null>(null);
  const [preparando, setPreparando] = useState("");
  const [error, setError] = useState(false);
  const t = TEXTOS_INTERFAZ.recuerdo;

  const opciones = [
    { texto: t.resumen, nombre: t.archivoResumen, crear: () => imagenesResumen(momentos) },
    { texto: t.carta, nombre: t.archivoCarta, crear: imagenCarta },
    { texto: t.sobres, nombre: t.archivoSobre, crear: imagenesSobres },
  ];

  const abrir = async ({ nombre, crear }: (typeof opciones)[number]) => {
    setPreparando(nombre);
    setError(false);
    try {
      setVista({ paginas: await crear(), nombre });
    } catch {
      setError(true);
    } finally {
      setPreparando("");
    }
  };

  return (
    <section id="recuerdo" className="recuerdo" aria-labelledby="recuerdo-titulo">
      <h2 id="recuerdo-titulo">{t.encabezado}</h2>
      <p>{t.explicacion}</p>
      {opciones.map((o) => (
        <button
          key={o.nombre}
          type="button"
          className="boton"
          disabled={preparando !== ""}
          onClick={() => abrir(o)}
        >
          {preparando === o.nombre ? t.preparando : o.texto}
        </button>
      ))}
      {error && <p role="alert">{t.error}</p>}
      {vista && <Visor {...vista} onCerrar={() => setVista(null)} />}
    </section>
  );
}
