import { useCallback, useState } from "react";
import { esEnsayo } from "./ensayo";

// El ensayo guarda aparte para no mezclarse con lo abierto de verdad.
const CLAVE = esEnsayo ? "carta-ensayo" : "carta-abiertos";

// En desarrollo, ?olvidar borra lo recordado para repetir las animaciones.
if (import.meta.env.DEV && new URLSearchParams(location.search).has("olvidar")) {
  try {
    localStorage.removeItem(CLAVE);
  } catch {
    /* sin almacenamiento */
  }
}

function leer(): string[] {
  try {
    const datos: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
    return Array.isArray(datos) ? datos.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export type Momentos = Record<string, number>;

const CLAVE_MOMENTOS = `${CLAVE}-momentos`;

function leerMomentos(): Momentos {
  try {
    const datos: unknown = JSON.parse(localStorage.getItem(CLAVE_MOMENTOS) ?? "{}");
    return datos && typeof datos === "object" ? (datos as Momentos) : {};
  } catch {
    return {};
  }
}

function guardar(clave: string, valor: unknown) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* modo privado o almacenamiento lleno */
  }
}

/** Sobres ya abiertos. Si localStorage falla, se recuerdan solo mientras dure la visita. */
export function useAbiertos() {
  const [estado, setEstado] = useState(() => ({ abiertos: leer(), momentos: leerMomentos() }));

  const reemplazar = useCallback((abiertos: string[], momentos: Momentos = {}) => {
    guardar(CLAVE, abiertos);
    guardar(CLAVE_MOMENTOS, momentos);
    setEstado({ abiertos, momentos });
  }, []);

  const marcar = useCallback((id: string, cuando: number) => {
    setEstado((previo) => {
      if (previo.abiertos.includes(id)) return previo;
      const abiertos = [...previo.abiertos, id];
      const momentos = { ...previo.momentos, [id]: cuando };
      guardar(CLAVE, abiertos);
      guardar(CLAVE_MOMENTOS, momentos);
      return { abiertos, momentos };
    });
  }, []);

  return { ...estado, marcar, reemplazar };
}
