import { useCallback, useEffect, useState } from "react";

const CON_ZONA = /(Z|[+-]\d{2}:\d{2})$/;

/** Desfase del modo de prueba (?fecha=...). En producción siempre es 0. */
function desfaseDePrueba(): number {
  if (!import.meta.env.DEV) return 0;
  // Un "+" sin codificar llega como espacio.
  const fecha = new URLSearchParams(location.search).get("fecha")?.replace(" ", "+");
  if (!fecha) return 0;
  const t = Date.parse(fecha);
  if (!CON_ZONA.test(fecha) || Number.isNaN(t)) {
    console.warn(`?fecha no válida (necesita zona horaria): ${fecha}`);
    return 0;
  }
  return t - Date.now();
}

let desfase = desfaseDePrueba();
const ahora = () => Date.now() + desfase;

/** Devuelve la hora y una función para saltar a otra (null = hora real). */
export function useAhora() {
  const [t, setT] = useState(ahora);
  useEffect(() => {
    const tic = () => setT(ahora());
    const id = window.setInterval(tic, 1000);
    document.addEventListener("visibilitychange", tic);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tic);
    };
  }, []);
  const saltar = useCallback((destino: number | null) => {
    desfase = destino === null ? 0 : destino - Date.now();
    setT(ahora());
  }, []);
  return [t, saltar] as const;
}
