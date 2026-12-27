import { useEffect, useRef, useState } from "react";
import { TEXTOS_INTERFAZ } from "../content";

type Props = { paginas: Blob[]; nombre: string; onCerrar: () => void };

function descargar(archivos: File[]) {
  archivos.forEach((archivo, i) =>
    window.setTimeout(() => {
      const enlace = document.createElement("a");
      enlace.href = URL.createObjectURL(archivo);
      enlace.download = archivo.name;
      enlace.click();
      window.setTimeout(() => URL.revokeObjectURL(enlace.href), 10_000);
    }, i * 350),
  );
}

/** En el móvil abre "Compartir" (permite guardar en Fotos); en el ordenador descarga. */
async function guardar(archivos: File[]) {
  const tactil = window.matchMedia("(pointer: coarse)").matches;
  if (tactil && navigator.canShare?.({ files: archivos })) {
    try {
      return await navigator.share({ files: archivos });
    } catch (e) {
      if ((e as DOMException).name === "AbortError") return;
    }
  }
  descargar(archivos);
}

export default function Visor({ paginas, nombre, onCerrar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [urls, setUrls] = useState<string[]>([]);
  const t = TEXTOS_INTERFAZ.recuerdo;

  useEffect(() => {
    const nuevas = paginas.map((p) => URL.createObjectURL(p));
    setUrls(nuevas);
    return () => nuevas.forEach((u) => URL.revokeObjectURL(u));
  }, [paginas]);

  useEffect(() => {
    const dialogo = ref.current!;
    if (!dialogo.open) dialogo.showModal();
    document.body.classList.add("sin-scroll");
    return () => document.body.classList.remove("sin-scroll");
  }, []);

  const archivo = (k: number) =>
    new File([paginas[k]], `${nombre}${paginas.length > 1 ? `-${k + 1}` : ""}.jpg`, {
      type: "image/jpeg",
    });
  const varias = paginas.length > 1;

  return (
    <dialog ref={ref} className="dialogo visor" aria-label={nombre} onClose={onCerrar}>
      <div className="visor-imagen">{urls[i] && <img src={urls[i]} alt={`${nombre} ${i + 1}`} />}</div>
      {varias && (
        <div className="visor-paso">
          <button type="button" className="boton" disabled={i === 0} onClick={() => setI(i - 1)}>
            {t.anterior}
          </button>
          <span>
            {i + 1} / {paginas.length}
          </span>
          <button
            type="button"
            className="boton"
            disabled={i === paginas.length - 1}
            onClick={() => setI(i + 1)}
          >
            {t.siguiente}
          </button>
        </div>
      )}
      <p className="visor-pista">{t.pista}</p>
      <div className="visor-acciones">
        <button type="button" className="boton" onClick={() => guardar([archivo(i)])}>
          {t.guardar}
        </button>
        {varias && (
          <button type="button" className="boton" onClick={() => guardar(paginas.map((_, k) => archivo(k)))}>
            {t.guardarTodas}
          </button>
        )}
        <button type="button" className="boton boton--claro" onClick={() => ref.current?.close()}>
          {TEXTOS_INTERFAZ.botones.cerrar}
        </button>
      </div>
    </dialog>
  );
}
