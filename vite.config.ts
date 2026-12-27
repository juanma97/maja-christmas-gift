import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { TEXTOS_INTERFAZ } from "./src/content";

const escapar = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Rellena index.html con los textos de content.ts (WhatsApp no ejecuta JavaScript). */
function metadatos(): Plugin {
  const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const urlSitio = process.env.SITE_URL ?? (dominio ? `https://${dominio}` : "");
  return {
    name: "metadatos",
    transformIndexHtml: (html) =>
      html
        .replaceAll("%IDIOMA%", escapar(TEXTOS_INTERFAZ.idioma))
        .replaceAll("%TITULO%", escapar(TEXTOS_INTERFAZ.tituloPagina))
        .replaceAll("%DESCRIPCION%", escapar(TEXTOS_INTERFAZ.descripcionVistaPrevia))
        .replaceAll("%SIN_JS%", escapar(TEXTOS_INTERFAZ.sinJavascript))
        .replaceAll("%URL_SITIO%", urlSitio.replace(/\/$/, "")),
  };
}

/** Lista de fotos y audios que existen, para no pintar nunca un hueco roto. */
function archivosPublicos(): Plugin {
  const ID = "virtual:archivos";
  const RESUELTO = "\0" + ID;
  const listar = () =>
    ["fotos", "audios"].flatMap((carpeta) => {
      const dir = resolve(__dirname, "public", carpeta);
      if (!existsSync(dir)) return [];
      return (readdirSync(dir, { recursive: true }) as string[]).map((f) =>
        `/${join(carpeta, f)}`.replaceAll("\\", "/").normalize("NFC"),
      );
    });
  return {
    name: "archivos-publicos",
    resolveId: (id) => (id === ID ? RESUELTO : undefined),
    load: (id) => (id === RESUELTO ? `export default ${JSON.stringify(listar())};` : undefined),
    configureServer(server) {
      const recargar = (ruta: string) => {
        if (!ruta.startsWith(resolve(__dirname, "public"))) return;
        const modulo = server.moduleGraph.getModuleById(RESUELTO);
        if (modulo) server.moduleGraph.invalidateModule(modulo);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", recargar).on("unlink", recargar);
    },
  };
}

export default defineConfig({
  plugins: [react(), metadatos(), archivosPublicos()],
});
