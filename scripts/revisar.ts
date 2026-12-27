import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as contenido from "../src/content";

const publico = resolve(dirname(fileURLToPath(import.meta.url)), "..", "public");
const pendientes: string[] = [];
const faltan: string[] = [];
const errores: string[] = [];

/** ¿Existe con ese nombre exacto? Vercel distingue mayúsculas; el Mac no. */
function existe(ruta: string): boolean {
  let actual = publico;
  for (const parte of ruta.split("/").filter(Boolean)) {
    if (!existsSync(actual)) return false;
    const nombre = readdirSync(actual).find((n) => n.normalize("NFC") === parte.normalize("NFC"));
    if (!nombre) return false;
    actual = join(actual, nombre);
  }
  return actual !== publico;
}

function comprobarArchivo(donde: string, ruta: string, carpeta: "fotos" | "audios") {
  const limpia = ruta.trim();
  if (!limpia || limpia.includes("[EDITAR]")) return;
  if (!limpia.startsWith(`/${carpeta}/`)) errores.push(`${donde}: debe empezar por /${carpeta}/ (ahora "${limpia}")`);
  else if (!existe(limpia)) faltan.push(`${donde}: public${limpia}`);
}

function comprobarFecha(donde: string, fecha: string) {
  if (!/(Z|[+-]\d{2}:\d{2})$/.test(fecha) || Number.isNaN(Date.parse(fecha)))
    errores.push(`${donde}: fecha sin zona horaria o no válida ("${fecha}")`);
}

function recorrer(valor: unknown, ruta: string) {
  if (typeof valor === "string") {
    if (valor.includes("[EDITAR]")) pendientes.push(ruta);
  } else if (valor && typeof valor === "object") {
    for (const [clave, hijo] of Object.entries(valor)) {
      recorrer(hijo, Array.isArray(valor) ? `${ruta}[${clave}]` : `${ruta}.${clave}`);
    }
  }
}

for (const [nombre, valor] of Object.entries(contenido)) recorrer(valor, nombre);

comprobarFecha("FECHA_APERTURA", contenido.FECHA_APERTURA);
contenido.CARTA.fotos.forEach((f, i) => {
  if (!f.archivo.trim()) errores.push(`CARTA.fotos[${i}].archivo está vacío`);
  comprobarArchivo(`CARTA.fotos[${i}].archivo`, f.archivo, "fotos");
});
contenido.SOBRES.forEach((s, i) => {
  const donde = `SOBRES[${i}] (día ${s.dia})`;
  comprobarFecha(`${donde}.fechaApertura`, s.fechaApertura);
  comprobarArchivo(`${donde}.foto`, s.foto, "fotos");
  comprobarArchivo(`${donde}.audio`, s.audio, "audios");
});
const dias = contenido.SOBRES.map((s) => s.dia).join(",");
if (dias !== "1,2,3,4,5,6,7,8,9,10") errores.push(`SOBRES debe tener los días 1 a 10 en orden (ahora: ${dias})`);
if (!existe("/vista-previa.png")) faltan.push("Vista previa de WhatsApp: public/vista-previa.png");

function listar(titulo: string, lineas: string[]) {
  if (!lineas.length) return;
  console.log(`\n${titulo} (${lineas.length})`);
  for (const l of lineas) console.log(`  - ${l}`);
}

listar("Textos con [EDITAR]", pendientes);
listar("Archivos que faltan", faltan);
listar("Errores", errores);
if (!pendientes.length && !faltan.length && !errores.length) console.log("Todo listo para enviar.");
console.log();
if (errores.length) process.exitCode = 1;
