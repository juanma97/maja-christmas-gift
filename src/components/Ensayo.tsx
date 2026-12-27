import { useState } from "react";
import { FECHA_APERTURA, SOBRES, TEXTOS_INTERFAZ } from "../content";
import type { Momentos } from "../lib/almacen";
import { rellenar } from "../lib/texto";

/** Fecha simulada, lo que queda abierto y, si procede, adónde desplazarse. */
export type Escena = { fecha: number | null; abiertos: string[]; momentos?: Momentos; ir?: string };

const APERTURA = Date.parse(FECHA_APERTURA);

/** Todo abierto, con tiempos inventados solo para ver el resumen en el ensayo. */
function todoAbierto(): Escena {
  const momentos: Momentos = {};
  for (const s of SOBRES) momentos[`dia-${s.dia}`] = Date.parse(s.fechaApertura) + s.dia * 7 * 60_000;
  return {
    fecha: Math.max(...SOBRES.map((s) => Date.parse(s.fechaApertura))) + 3_600_000,
    abiertos: ["carta", ...Object.keys(momentos)],
    momentos,
    ir: "#recuerdo",
  };
}

export default function Ensayo({ onElegir }: { onElegir: (escena: Escena) => void }) {
  const [visible, setVisible] = useState(true);
  const t = TEXTOS_INTERFAZ.ensayo;

  const elegir = (escena: Escena) => {
    setVisible(false);
    onElegir(escena);
  };

  return (
    <nav className="ensayo" aria-label={t.abrirPanel}>
      {visible && (
        <>
          {/* 15 segundos antes, para ver llegar el cero. */}
          <button type="button" onClick={() => elegir({ fecha: APERTURA - 15_000, abiertos: [] })}>
            {t.cuentaAtras}
          </button>
          <button type="button" onClick={() => elegir({ fecha: APERTURA + 1000, abiertos: [] })}>
            {t.sobreGrande}
          </button>
          {SOBRES.map((s) => (
            <button
              key={s.dia}
              type="button"
              onClick={() =>
                elegir({ fecha: Date.parse(s.fechaApertura) + 1000, abiertos: ["carta"], ir: `[data-dia="${s.dia}"]` })
              }
            >
              {rellenar(t.dia, { dia: s.dia })}
            </button>
          ))}
          <button type="button" onClick={() => elegir(todoAbierto())}>
            {t.recuerdo}
          </button>
          <button type="button" onClick={() => elegir({ fecha: null, abiertos: [] })}>
            {t.hoy}
          </button>
        </>
      )}
      <button type="button" aria-expanded={visible} onClick={() => setVisible(!visible)}>
        {visible ? t.cerrarPanel : t.abrirPanel}
      </button>
    </nav>
  );
}
