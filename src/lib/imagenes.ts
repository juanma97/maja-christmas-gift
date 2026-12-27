/* Dibuja en un canvas las imágenes de recuerdo (sin librerías). */
import { CARTA, FIRMA, RECUERDO, SOBRES, TEXTOS_INTERFAZ, type SobreDiario } from "../content";
import type { Momentos } from "./almacen";
import { urlDe } from "./archivos";
import { recortar, rellenar } from "./texto";

const ANCHO = 1080;
const MARGEN = 110;
const UTIL = ANCHO - MARGEN * 2;
const ALTO_MAXIMO = 6000;
const CUERPO = '"EB Garamond", Georgia, serif';
const PLUMA = '"Parisienne", "EB Garamond", cursive';
const MAQUINA = '"Courier Prime", monospace';
const TINTA = "#2e2418";
const GRANATE = "#7a1f2b";
const CREMA = "#f3e9d2";

type Ctx = CanvasRenderingContext2D;
type Bloque = { alto: number; pintar: (ctx: Ctx, y: number) => void };

const t = TEXTOS_INTERFAZ.recuerdo;

async function cargarFuentes(muestra: string) {
  await Promise.all(
    [`40px ${CUERPO}`, `italic 40px ${CUERPO}`, `40px ${PLUMA}`, `40px ${MAQUINA}`].map((f) =>
      document.fonts.load(f, muestra).catch(() => []),
    ),
  );
}

function lienzo(alto: number) {
  const c = document.createElement("canvas");
  c.width = ANCHO;
  c.height = alto;
  return [c, c.getContext("2d")!] as const;
}

const aBlob = (c: HTMLCanvasElement) =>
  new Promise<Blob>((ok, mal) =>
    c.toBlob((b) => (b ? ok(b) : mal(new Error("canvas"))), "image/jpeg", 0.92),
  );

/** Pseudoaleatorio con semilla, para que la textura sea siempre igual. */
function azar(semilla: number) {
  let s = semilla;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/** Parte el texto en líneas respetando los saltos escritos. */
function lineas(ctx: Ctx, texto: string, ancho: number): string[] {
  return texto.split("\n").flatMap((parrafo) => {
    const salida: string[] = [];
    let actual = "";
    for (const palabra of parrafo.split(" ")) {
      const prueba = actual ? `${actual} ${palabra}` : palabra;
      if (ctx.measureText(prueba).width <= ancho) {
        actual = prueba;
        continue;
      }
      if (actual) salida.push(actual);
      actual = "";
      // Palabras más largas que la línea.
      for (const letra of palabra) {
        if (ctx.measureText(actual + letra).width > ancho) {
          salida.push(actual);
          actual = "";
        }
        actual += letra;
      }
    }
    salida.push(actual);
    return salida;
  });
}

type Estilo = { fuente: string; interlinea: number; color?: string; alinear?: CanvasTextAlign };

function parrafo(ctx: Ctx, texto: string, e: Estilo): Bloque[] {
  if (!texto) return [];
  ctx.font = e.fuente;
  const alinear = e.alinear ?? "left";
  const x = alinear === "center" ? ANCHO / 2 : alinear === "right" ? ANCHO - MARGEN : MARGEN;
  return lineas(ctx, texto, UTIL).map((linea) => ({
    alto: e.interlinea,
    pintar: (c, y) => {
      c.font = e.fuente;
      c.fillStyle = e.color ?? TINTA;
      c.textAlign = alinear;
      c.textBaseline = "middle";
      c.fillText(linea, x, y + e.interlinea / 2);
    },
  }));
}

const espacio = (alto: number): Bloque => ({ alto, pintar: () => {} });

async function foto(ruta: string, pie = ""): Promise<Bloque[]> {
  const url = urlDe(ruta);
  if (!url) return [];
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
  } catch {
    return [];
  }
  const escala = Math.min((UTIL - 40) / img.width, 1100 / img.height);
  const w = img.width * escala;
  const h = img.height * escala;
  const altoMarco = h + 40 + (pie ? 60 : 0);
  return [
    espacio(50),
    {
      alto: altoMarco,
      pintar: (c, y) => {
        c.fillStyle = "#fffaf0";
        c.shadowColor = "rgba(0,0,0,.25)";
        c.shadowBlur = 24;
        c.fillRect((ANCHO - w) / 2 - 20, y, w + 40, altoMarco);
        c.shadowBlur = 0;
        c.drawImage(img, (ANCHO - w) / 2, y + 20, w, h);
        if (!pie) return;
        c.font = `italic 34px ${CUERPO}`;
        c.fillStyle = TINTA;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(pie, ANCHO / 2, y + h + 58, w);
      },
    },
  ];
}

function franqueo(): Bloque {
  const { correo } = TEXTOS_INTERFAZ;
  return {
    alto: 250,
    pintar: (c, y) => {
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.strokeStyle = c.fillStyle = "rgba(46,36,24,.6)";
      c.lineWidth = 3;
      for (const r of [105, 93]) {
        c.beginPath();
        c.arc(MARGEN + 105, y + 105, r, 0, Math.PI * 2);
        c.stroke();
      }
      const textos = [...correo.origen.split(","), correo.fechaMatasellos, ...correo.destino.split(",")];
      c.font = `24px ${MAQUINA}`;
      textos.forEach((s, i) =>
        c.fillText(s.trim().toUpperCase(), MARGEN + 105, y + 105 + (i - (textos.length - 1) / 2) * 29, 170),
      );
      const x = ANCHO - MARGEN - 190;
      c.fillStyle = "#fbf5e6";
      c.fillRect(x, y, 190, 210);
      c.fillStyle = "#0d1533";
      c.fillRect(x + 14, y + 14, 162, 182);
      c.fillStyle = CREMA;
      c.font = `30px ${MAQUINA}`;
      c.fillText(correo.pais, x + 95, y + 125, 150);
      c.fillText(correo.valorSello, x + 95, y + 165, 150);
      c.beginPath();
      c.moveTo(x + 45, y + 70);
      c.lineTo(x + 145, y + 35);
      c.lineTo(x + 118, y + 95);
      c.lineTo(x + 97, y + 74);
      c.closePath();
      c.fill();
    },
  };
}

function papel(ctx: Ctx, alto: number, aereo: boolean) {
  ctx.fillStyle = CREMA;
  ctx.fillRect(0, 0, ANCHO, alto);
  const r = azar(11);
  ctx.fillStyle = "rgba(120,90,40,.09)";
  for (let i = 0; i < alto * 9; i++) ctx.fillRect(r() * ANCHO, r() * alto, 2, 2);
  if (!aereo) return;
  // Borde de correo aéreo para el día especial.
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, ANCHO, alto);
  ctx.rect(36, 36, ANCHO - 72, alto - 72);
  ctx.clip("evenodd");
  for (let x = -alto, i = 0; x < ANCHO + alto; x += 60, i++) {
    ctx.fillStyle = i % 2 ? "#27407a" : GRANATE;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 34, 0);
    ctx.lineTo(x + 34 - alto, alto);
    ctx.lineTo(x - alto, alto);
    ctx.fill();
  }
  ctx.restore();
}

/** Reparte los bloques en una o varias páginas de papel. */
async function paginar(bloques: Bloque[], aereo = false): Promise<Blob[]> {
  const paginas: Bloque[][] = [[]];
  let alto = 0;
  for (const b of bloques) {
    if (alto + b.alto > ALTO_MAXIMO - MARGEN * 2 && alto) {
      paginas.push([]);
      alto = 0;
    }
    paginas[paginas.length - 1].push(b);
    alto += b.alto;
  }
  const blobs: Blob[] = [];
  for (const pagina of paginas) {
    const contenido = pagina.reduce((n, b) => n + b.alto, 0);
    const total = Math.ceil(Math.max(1350, contenido + MARGEN * 2));
    const [c, ctx] = lienzo(total);
    papel(ctx, total, aereo);
    let y = Math.max(MARGEN, (total - contenido) / 2);
    for (const b of pagina) {
      b.pintar(ctx, y);
      y += b.alto;
    }
    blobs.push(await aBlob(c));
  }
  return blobs;
}

const cuerpo: Estilo = { fuente: `42px ${CUERPO}`, interlinea: 64 };

export async function imagenCarta(): Promise<Blob[]> {
  await cargarFuentes(JSON.stringify([CARTA, FIRMA]));
  const [, ctx] = lienzo(1);
  const fotos = await Promise.all(CARTA.fotos.map((f) => foto(f.archivo, f.pie)));
  return paginar([
    franqueo(),
    ...parrafo(ctx, CARTA.titulo, { fuente: `88px ${PLUMA}`, interlinea: 120, color: GRANATE, alinear: "center" }),
    espacio(40),
    ...parrafo(ctx, CARTA.saludo, cuerpo),
    espacio(24),
    ...parrafo(ctx, recortar(CARTA.texto), cuerpo),
    espacio(48),
    ...parrafo(ctx, CARTA.despedida, { ...cuerpo, alinear: "right" }),
    ...parrafo(ctx, FIRMA, { fuente: `68px ${PLUMA}`, interlinea: 100, alinear: "right" }),
    ...fotos.flat(),
  ]);
}

async function imagenSobre(sobre: SobreDiario, especial: boolean): Promise<Blob[]> {
  const [, ctx] = lienzo(1);
  const etiqueta = especial
    ? TEXTOS_INTERFAZ.sobres.diaEspecial
    : rellenar(TEXTOS_INTERFAZ.sobres.dia, { dia: sobre.dia });
  return paginar(
    [
      ...parrafo(ctx, etiqueta.toUpperCase(), { fuente: `36px ${MAQUINA}`, interlinea: 60, alinear: "center" }),
      ...parrafo(ctx, sobre.titulo, { fuente: `80px ${PLUMA}`, interlinea: 112, color: GRANATE, alinear: "center" }),
      espacio(40),
      ...parrafo(ctx, recortar(sobre.texto), cuerpo),
      ...(await foto(sobre.foto)),
    ],
    especial,
  );
}

export async function imagenesSobres(): Promise<Blob[]> {
  await cargarFuentes(JSON.stringify(SOBRES));
  const paginas: Blob[] = [];
  for (const [i, sobre] of SOBRES.entries()) {
    paginas.push(...(await imagenSobre(sobre, i === SOBRES.length - 1)));
  }
  return paginas;
}

/* ---- Resumen en diapositivas verticales ---- */

const ALTO = 1920;
const FONDOS = [
  ["#070b1f", "#27407a"],
  ["#571019", "#a13443"],
  ["#0d1533", "#1f5c5a"],
  ["#3b1d4f", "#7a1f2b"],
  ["#8a5a1f", "#3d2410"],
];

type Diapositiva = { antes: string; grande: string; despues?: string };

function texto(ctx: Ctx, valor: string, fuente: (px: number) => string, px: number, y: number, altoMax: number) {
  // Reduce la letra hasta que quepa.
  let filas: string[];
  do {
    ctx.font = fuente(px);
    filas = lineas(ctx, valor, UTIL);
    px -= 4;
  } while (filas.length * px * 1.35 > altoMax && px > 24);
  const paso = (px + 4) * 1.3;
  filas.forEach((f, i) => ctx.fillText(f, ANCHO / 2, y + (i - (filas.length - 1) / 2) * paso));
}

async function diapositiva(d: Diapositiva, i: number): Promise<Blob> {
  const [c, ctx] = lienzo(ALTO);
  const [a, b] = FONDOS[i % FONDOS.length];
  const degradado = ctx.createLinearGradient(0, 0, ANCHO, ALTO);
  degradado.addColorStop(0, a);
  degradado.addColorStop(1, b);
  ctx.fillStyle = degradado;
  ctx.fillRect(0, 0, ANCHO, ALTO);
  const r = azar(31 + i);
  ctx.fillStyle = "rgba(253,246,227,.55)";
  for (let n = 0; n < 140; n++) {
    ctx.beginPath();
    ctx.arc(r() * ANCHO, r() * ALTO, 1 + r() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(231,185,106,.7)";
  ctx.lineWidth = 3;
  ctx.strokeRect(50, 50, ANCHO - 100, ALTO - 100);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = CREMA;
  texto(ctx, d.antes, (px) => `italic ${px}px ${CUERPO}`, 68, 560, 300);
  ctx.fillStyle = "#e7b96a";
  texto(ctx, d.grande, (px) => `${px}px ${PLUMA}`, 190, 960, 640);
  ctx.fillStyle = CREMA;
  if (d.despues) texto(ctx, d.despues, (px) => `${px}px ${CUERPO}`, 58, 1400, 320);
  texto(ctx, TEXTOS_INTERFAZ.correo.destino, (px) => `${px}px ${MAQUINA}`, 34, 1790, 80);
  return aBlob(c);
}

const contarPalabras = () =>
  [
    CARTA.titulo,
    CARTA.saludo,
    CARTA.texto,
    CARTA.despedida,
    ...SOBRES.flatMap((s) => [s.titulo, s.texto]),
  ]
    .join(" ")
    .split(/\s+/)
    .filter((p) => /\p{L}|\p{N}/u.test(p)).length;

function duracion(ms: number) {
  const min = Math.max(1, Math.round(ms / 60000));
  if (min < 60) return `${min} ${t.unidades.minutos}`;
  if (min < 60 * 48) return `${Math.round(min / 60)} ${t.unidades.horas}`;
  return `${Math.round(min / 1440)} ${t.unidades.dias}`;
}

export async function imagenesResumen(momentos: Momentos): Promise<Blob[]> {
  const { origen, destino } = TEXTOS_INTERFAZ.correo;
  const n = (plantilla: string, valor: number) =>
    rellenar(plantilla, { n: valor.toLocaleString(TEXTOS_INTERFAZ.localeFechas) });
  const impaciente = SOBRES.flatMap((s) => {
    const cuando = momentos[`dia-${s.dia}`];
    return cuando ? [{ dia: s.dia, espera: cuando - Date.parse(s.fechaApertura) }] : [];
  }).sort((a, b) => a.espera - b.espera)[0];

  const diapositivas: Diapositiva[] = [
    { antes: `${origen.split(",")[0]} → ${destino.split(",")[0]}`, grande: t.portadaTitulo },
    { antes: t.diasTitulo, grande: n(t.diasTexto, SOBRES.length) },
    { antes: t.sobresTitulo, grande: n(t.sobresTexto, SOBRES.length + 1) },
    { antes: t.palabrasTitulo, grande: n(t.palabrasTexto, contarPalabras()) },
    { antes: t.distanciaTitulo, grande: n(t.distanciaTexto, RECUERDO.kilometros) },
  ];
  if (impaciente) {
    diapositivas.push({
      antes: t.impacienteTitulo,
      grande: n(t.impacienteTexto, impaciente.dia),
      despues: rellenar(t.impacienteDetalle, { tiempo: duracion(impaciente.espera) }),
    });
  }
  const frase = recortar(RECUERDO.frase);
  if (frase) diapositivas.push({ antes: frase, grande: CARTA.titulo, despues: FIRMA });

  await cargarFuentes(JSON.stringify([diapositivas, CARTA]));
  return Promise.all(diapositivas.map(diapositiva));
}
