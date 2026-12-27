import { TEXTOS_INTERFAZ } from "../content";

const { correo } = TEXTOS_INTERFAZ;

export function Sello({ className = "" }: { className?: string }) {
  return (
    <span className={`sello ${className}`} aria-hidden="true">
      <span className="sello-dibujo">
        <svg viewBox="0 0 40 30">
          <path d="M3 17l34-12-9 21-7-7z M21 19l16-14-23 11z" fill="currentColor" />
        </svg>
        <span>{correo.pais}</span>
        <small>{correo.valorSello}</small>
      </span>
    </span>
  );
}

export function Matasellos({ className = "" }: { className?: string }) {
  return (
    <span className={`matasellos ${className}`} aria-hidden="true">
      <span className="matasellos-circulo">
        {[...correo.origen.split(","), correo.fechaMatasellos, ...correo.destino.split(",")].map((linea, i) => (
          <span key={i}>{linea.trim()}</span>
        ))}
      </span>
      <svg viewBox="0 0 60 30" className="matasellos-ondas">
        {[5, 12, 19, 26].map((y) => (
          <path key={y} d={`M0 ${y}q7.5-5 15 0t15 0t15 0t15 0`} fill="none" stroke="currentColor" />
        ))}
      </svg>
    </span>
  );
}
