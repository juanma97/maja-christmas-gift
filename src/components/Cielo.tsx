import { memo } from "react";

// Estrellas con posiciones fijas (pseudoaleatorias con semilla).
function crearEstrellas(n: number) {
  let s = 7;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: n }, () => ({
    left: `${azar() * 100}%`,
    top: `${azar() * 100}%`,
    r: 1 + azar() * 1.8,
    retardo: `${azar() * 6}s`,
  }));
}

const ESTRELLAS = crearEstrellas(90);

export default memo(function Cielo() {
  return (
    <div className="cielo" aria-hidden="true">
      {ESTRELLAS.map((e, i) => (
        <span
          key={i}
          className="estrella"
          style={{ left: e.left, top: e.top, width: e.r, height: e.r, animationDelay: e.retardo }}
        />
      ))}
      <div className="luna" />
    </div>
  );
});
