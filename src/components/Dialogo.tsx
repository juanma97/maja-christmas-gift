import { useEffect, useRef } from "react";
import { TEXTOS_INTERFAZ, type SobreDiario } from "../content";
import { recortar, rellenar } from "../lib/texto";
import Audio from "./Audio";
import Foto from "./Foto";

type Props = { sobre: SobreDiario; especial: boolean; onCerrar: () => void };

export default function Dialogo({ sobre, especial, onCerrar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = TEXTOS_INTERFAZ.sobres;

  useEffect(() => {
    const dialogo = ref.current!;
    if (!dialogo.open) dialogo.showModal();
    document.body.classList.add("sin-scroll");
    return () => document.body.classList.remove("sin-scroll");
  }, []);

  const texto = recortar(sobre.texto);
  const etiqueta = rellenar(t.dia, { dia: sobre.dia });

  return (
    <dialog
      ref={ref}
      className="dialogo"
      aria-label={sobre.titulo || etiqueta}
      onClose={onCerrar}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className={`papel nota ${especial ? "nota--especial" : ""}`}>
        <p className="nota-dia">{especial ? t.diaEspecial : etiqueta}</p>
        {sobre.titulo && <h2>{sobre.titulo}</h2>}
        {texto && <div className="texto">{texto}</div>}
        <Foto archivo={sobre.foto} />
        <Audio archivo={sobre.audio} />
        <button type="button" className="boton boton--cerrar" onClick={() => ref.current?.close()}>
          {TEXTOS_INTERFAZ.botones.cerrar}
        </button>
      </div>
    </dialog>
  );
}
