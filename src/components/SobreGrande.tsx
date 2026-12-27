import { useEffect, useRef, useState } from "react";
import { PORTADA, TEXTOS_INTERFAZ } from "../content";
import { sinMovimiento } from "../lib/texto";
import { Matasellos, Sello } from "./Correo";

/** Silueta original de un pájaro cantor alzando el vuelo. */
function Pajaro() {
  return (
    <svg viewBox="0 0 100 100" className="pajaro">
      <path d="M8 47L21 42C23 34 34 32 40 39L45 43C39 33 35 22 39 7L44 17L47 9L50 21L55 16C58 27 60 37 57 47C62 33 73 22 93 15L85 26L95 27L82 35L89 40L76 43L80 49C74 53 69 56 64 59L90 77L77 75L81 89L57 68C48 72 37 68 32 59C28 52 21 48 8 47Z" />
    </svg>
  );
}

type Fase = "cerrado" | "lacre" | "solapa" | "carta";

type Props = { disponible: boolean; onAbierto: () => void };

export default function SobreGrande({ disponible, onAbierto }: Props) {
  const [fase, setFase] = useState<Fase>("cerrado");
  const [aviso, setAviso] = useState(false);
  const temporizadores = useRef<number[]>([]);

  useEffect(() => () => temporizadores.current.forEach(window.clearTimeout), []);

  const tocar = () => {
    if (!disponible) return setAviso(true);
    if (fase !== "cerrado") return;
    if (sinMovimiento()) return onAbierto();
    setFase("lacre");
    const luego = (ms: number, f: () => void) => temporizadores.current.push(window.setTimeout(f, ms));
    luego(600, () => setFase("solapa"));
    luego(1400, () => setFase("carta"));
    luego(2900, onAbierto);
  };

  const t = TEXTOS_INTERFAZ.sobreGrande;

  return (
    <div className="escena">
      <button
        type="button"
        className={`sobre sobre--${fase} ${disponible ? "sobre--disponible" : ""}`}
        onClick={tocar}
        aria-label={`${disponible ? t.abrir : t.cerrado}. ${PORTADA.textoSobre}`}
      >
        <span className="sobre-fondo" />
        <span className="sobre-hoja" />
        <span className="sobre-frente" />
        <span className="sobre-direccion">{PORTADA.textoSobre}</span>
        <Matasellos className="sobre-matasellos" />
        <Sello className="sobre-sello" />
        <span className="sobre-solapa" />
        <span className="lacre" aria-hidden="true">
          <span className="lacre-mitad lacre-izq">
            <Pajaro />
          </span>
          <span className="lacre-mitad lacre-der">
            <Pajaro />
          </span>
        </span>
      </button>
      <p className="pista" role="status">
        {disponible ? (fase === "cerrado" ? t.pista : "") : aviso ? PORTADA.mensajeEspera : ""}
      </p>
    </div>
  );
}
