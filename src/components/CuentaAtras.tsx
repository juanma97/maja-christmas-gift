import { TEXTOS_INTERFAZ } from "../content";

export default function CuentaAtras({ restante }: { restante: number }) {
  const t = TEXTOS_INTERFAZ.cuentaAtras;
  const total = Math.max(0, Math.ceil(restante / 1000));
  const partes = [
    [Math.floor(total / 86400), t.dias],
    [Math.floor(total / 3600) % 24, t.horas],
    [Math.floor(total / 60) % 60, t.minutos],
    [total % 60, t.segundos],
  ] as const;

  return (
    <section className="cuenta" aria-label={t.etiqueta}>
      <h1>{t.titulo}</h1>
      <div className="cuenta-cifras" role="timer">
        {partes.map(([valor, [uno, varios]]) => (
          <span key={varios}>
            <strong>{String(valor).padStart(2, "0")}</strong>
            <small>{valor === 1 ? uno : varios}</small>
          </span>
        ))}
      </div>
    </section>
  );
}
