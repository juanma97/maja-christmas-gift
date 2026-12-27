import { TEXTOS_INTERFAZ } from "../content";

const formato = new Intl.DateTimeFormat(TEXTOS_INTERFAZ.localeFechas, {
  timeZone: TEXTOS_INTERFAZ.zonaHorariaFechas,
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

export const formatearFecha = (iso: string) => formato.format(new Date(iso));

export const rellenar = (plantilla: string, valores: Record<string, string | number>) =>
  plantilla.replace(/\{(\w+)\}/g, (todo, clave: string) => String(valores[clave] ?? todo));

/** Quita líneas vacías al principio y al final sin tocar lo de dentro. */
export const recortar = (texto: string) => texto.replace(/^\s*\n|\s+$/g, "");

export const sinMovimiento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
