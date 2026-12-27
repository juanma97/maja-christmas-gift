import { useEffect, useState } from "react";
import { SOBRES, TEXTOS_INTERFAZ, type SobreDiario } from "../content";
import { formatearFecha, rellenar } from "../lib/texto";
import Dialogo from "./Dialogo";

type Props = { ahora: number; abiertos: string[]; marcar: (id: string, cuando: number) => void };

const ULTIMO = Math.max(...SOBRES.map((s) => s.dia));

export default function Sobres({ ahora, abiertos, marcar }: Props) {
  const [leyendo, setLeyendo] = useState<SobreDiario | null>(null);
  const [aviso, setAviso] = useState("");
  const t = TEXTOS_INTERFAZ.sobres;

  useEffect(() => {
    if (!aviso) return;
    const id = window.setTimeout(() => setAviso(""), 4000);
    return () => window.clearTimeout(id);
  }, [aviso]);

  const tocar = (sobre: SobreDiario, disponible: boolean) => {
    if (!disponible) {
      return setAviso(rellenar(t.espera, { fecha: formatearFecha(sobre.fechaApertura) }));
    }
    setAviso("");
    marcar(`dia-${sobre.dia}`, ahora);
    setLeyendo(sobre);
  };

  return (
    <section className="diarios" aria-labelledby="diarios-titulo">
      <h2 id="diarios-titulo">{t.encabezado}</h2>
      <ul>
        {SOBRES.map((sobre) => {
          const disponible = ahora >= Date.parse(sobre.fechaApertura);
          const abierto = disponible && abiertos.includes(`dia-${sobre.dia}`);
          const especial = sobre.dia === ULTIMO;
          const estado = abierto ? "abierto" : disponible ? "listo" : "cerrado";
          const fecha = formatearFecha(sobre.fechaApertura);
          return (
            <li key={sobre.dia} data-dia={sobre.dia} className={especial ? "especial" : ""}>
              <button
                type="button"
                className={`mini mini--${estado}`}
                onClick={() => tocar(sobre, disponible)}
              >
                <span className="mini-sobre" aria-hidden="true">
                  <span className="mini-solapa" />
                  <span className="mini-lacre">{sobre.dia}</span>
                </span>
                <span className="mini-dia">
                  {especial ? t.diaEspecial : rellenar(t.dia, { dia: sobre.dia })}
                </span>
                <span className="mini-estado">
                  {abierto ? t.releer : disponible ? t.listo : rellenar(t.seAbre, { fecha })}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className={`aviso ${aviso ? "aviso--visible" : ""}`} role="status">
        {aviso}
      </p>
      {leyendo && (
        <Dialogo sobre={leyendo} especial={leyendo.dia === ULTIMO} onCerrar={() => setLeyendo(null)} />
      )}
    </section>
  );
}
