import archivos from "virtual:archivos";

const existentes = new Set(archivos);

/** Devuelve la URL del archivo, o null si el campo está vacío o el archivo no existe. */
export function urlDe(ruta: string): string | null {
  const limpia = ruta.trim().normalize("NFC");
  return limpia && existentes.has(limpia) ? encodeURI(limpia) : null;
}
