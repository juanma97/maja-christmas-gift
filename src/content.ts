/*
 * TODO EL TEXTO DE LA WEB VIVE AQUÍ.
 *
 * - Sustituye cada texto pendiente y ejecuta `npm run revisar` para ver qué falta.
 * - Los textos entre comillas invertidas (`...`) respetan tus saltos de línea tal cual.
 * - No escribas sangría al principio de las líneas dentro de ellos: se vería en pantalla.
 * - Las fotos van en public/fotos (se escriben como "/fotos/nombre.jpg").
 * - Los audios van en public/audios (se escriben como "/audios/nombre.m4a").
 * - Un campo opcional vacío ("") no deja hueco.
 */

export type Foto = {
  archivo: string;
  pie: string;
  alt: string;
};

export type Carta = {
  titulo: string;
  saludo: string;
  texto: string;
  despedida: string;
  fotos: Foto[];
};

export type SobreDiario = {
  dia: number;
  fechaApertura: string;
  titulo: string;
  texto: string;
  foto: string;
  audio: string;
};

/** Nombre de quien recibe la carta. */
export const DESTINATARIA = "Maja";

/** Tu firma, al final de la carta. */
export const FIRMA = "Con mucho cariño, Juanma";

/** Momento en que se puede abrir el sobre grande (siempre con zona horaria). */
export const FECHA_APERTURA = "2027-01-01T00:00:00+01:00";

/** Lo que se ve en la portada. */
export const PORTADA = {
  /** Texto escrito en el sobre. */
  textoSobre: "Za Maja",
  /** Aviso al tocar el sobre antes de tiempo. */
  mensajeEspera: "No seas impaciente justo despues de fin de año podras abrirlo ;)",
};

/** La carta principal. */
export const CARTA: Carta = {
  titulo: "Feliz 2027 ❤️",
  saludo: "Bok Bok Maja",
  // Deja una línea en blanco entre párrafos
  texto: `Hace casi 4 meses que nos conocemos y aunque parezca poco tiempo, has sido lo mejor que me ha pasado este año y en mucho tiempo.\nDeseo que el 2027 sea un gran año para ti, que tengas mucha salud tú y toda tu familia.\nEn cuanto al trabajo, que consigas todo lo que te propongas, eres la mejor y yo siempre estaré apoyándote.\nY respecto al amor... tranquila que conmigo vas a tener de sobra, no te preocupes 😉.\nCheers🥂 para que este sea nuestro primer fin de año de muchos más, pero el ultimo que pasemos separados.\n\nEspero que esta carta virtual te haga sonreír y te recuerde lo mucho que me importas.\nPienso en ti cada día ❤️`,
  despedida: "Te extraño mucho y estoy deseando verte pronto.",
  fotos: [
    // { archivo: "/fotos/ejemplo.jpg", pie: "", alt: "" },
  ],
};

/** Los 10 sobres pequeños, uno por día. `foto` y `audio` son opcionales. */
export const SOBRES: SobreDiario[] = [
  {
    dia: 1,
    fechaApertura: "2027-01-01T09:00:00+01:00",
    titulo: "Primer dia del año",
    texto: `Y para empezar el año... un chiste!\n\n- ¿Qué le dice un jardinero a otro?\n- Disfrutemos mientras podamos.🤣\nFeliz año cariño 🥰`,
    foto: "/fotos/dia-1.jpg",
    audio: "",
  },
  {
    dia: 2,
    fechaApertura: "2027-01-02T09:00:00+01:00",
    titulo: "Propositos de año nuevo",
    texto: `Yo creo que ya es hora de retomar el ejercicio y la dieta, pero no te preocupes que yo te ayudaré a cumplirlos 💪.\n\nY si no, siempre podemos hacer trampa juntos guapisima 😚😏.`,
    foto: "/fotos/dia-2.jpg",
    audio: "",
  },
  {
    dia: 3,
    fechaApertura: "2027-01-03T09:00:00+01:00",
    titulo: "Mi ultimo dia de vacaciones",
    texto: `Llamame a la noche que te cuento como me fue en mi ultimo dia de vacaciones y te digo un secreto 🤫.`,
    foto: "/fotos/dia-3.jpg",
    audio: "",
  },
  {
    dia: 4,
    fechaApertura: "2027-01-04T09:00:00+01:00",
    titulo: "Nuestro primer dia de trabajo del año",
    texto: `Hoy es nuestro primer día de trabajo del año y estoy seguro de que será un gran día para ambos.\nMucho animo con la semana, recuerda que eres increible, hermosa y la mejor mujer del mundo❤️💼✨`,
    foto: "/fotos/dia-4.jpg",
    audio: "",
  },
  {
    dia: 5,
    fechaApertura: "2027-01-05T09:00:00+01:00",
    titulo: "Noche de reyes",
    texto: `En España seguimos con los regalos..., ¿te has portado bien este año?\nQuiza los reyes te traigan algo especial, pero si no, siempre puedes contar conmigo para hacerte feliz 😘.`,
    foto: "/fotos/dia-5.jpg",
    audio: "",
  },
  {
    dia: 6,
    fechaApertura: "2027-01-06T09:00:00+01:00",
    titulo: "Dia de reyes",
    texto: `Creo... que los reyes se han equivocado y te han dejado algo por Pedrezuela 😮\nTendre que esperar a que vuelvas para que lo abras.`,
    foto: "/fotos/dia-6.jpg",
    audio: "",
  },
  {
    dia: 7,
    fechaApertura: "2027-01-07T09:00:00+01:00",
    titulo: "¿Sabes que es lo que mas me gusta de ti?",
    texto: `Que eres la chica más increíble que he conocido y me haces sentir muy afortunado de tenerte en mi vida ❤️.`,
    foto: "/fotos/dia-7.jpg",
    audio: "",
  },
  {
    dia: 8,
    fechaApertura: "2027-01-08T09:00:00+01:00",
    titulo: "Por fin, ultimo finde sin vernos",
    texto: `No puedo esperar a que llegue el lunes para verte y abrazarte, pero mientras tanto, disfruta de tu último fin de semana sin mí 😘.`,
    foto: "/fotos/dia-8.jpg",
    audio: "",
  },
  {
    dia: 9,
    fechaApertura: "2027-01-09T09:00:00+01:00",
    titulo: "¿Ya tienes la maleta lista?",
    texto: `Espero que tengas todo listo para volver, porque Kira ya esta lista para verte de nuevo, guau, guau 🐶.\n\nYo también estoy deseando verte y abrazarte 😘.`,
    foto: "/fotos/dia-9.jpg",
    audio: "",
  },
  {
    // El día que vuelve: este sobre tiene un diseño especial.
    dia: 10,
    fechaApertura: "2027-01-10T09:00:00+01:00",
    titulo: "Por fin vuelves ❤️",
    texto: `Se me han hecho eternos estos días sin ti, pero por fin vuelves y no puedo esperar a abrazarte y besarte 😘.\n\nQue tengas buen vuelo de regreso.`,
    foto: "/fotos/dia-10.jpg",
    audio: "",
  },
];

/** El resumen final de recuerdo. */
export const RECUERDO = {
  /** Frase tuya para la última diapositiva. Deja "" para quitarla. */
  frase: `Gracias por estos días tan bonitos, me has hecho muy feliz ❤️`,
  /** Distancia en línea recta entre Madrid y Zagreb. */
  kilometros: 1701,
};

/**
 * Tu acceso privado para probarlo todo: añade ?ensayo=CLAVE al final de la web.
 * No le mandes a Maja ese enlace. Deja "" para desactivarlo.
 */
export const CLAVE_ENSAYO: string = "maja-620ca2fb";

/** Botones, avisos, cuenta atrás, sellos, título y vista previa. */
export const TEXTOS_INTERFAZ = {
  /** Título de la pestaña y de la vista previa de WhatsApp: que no desvele nada. */
  tituloPagina: "Maja 🎁",
  descripcionVistaPrevia: "Toc toc Maja!, tienes correo.",
  idioma: "es",
  /** Formato de fechas. */
  localeFechas: "es-ES",
  zonaHorariaFechas: "Europe/Madrid",
  sinJavascript: "Activa JavaScript para abrir tu correo.",

  cuentaAtras: {
    titulo: "Aun faltan...",
    etiqueta: "Tiempo que falta para abrir el sobre",
    dias: ["día", "días"],
    horas: ["hora", "horas"],
    minutos: ["min", "min"],
    segundos: ["seg", "seg"],
  },

  sobreGrande: {
    cerrado: "Sobre cerrado. Todavía no se puede abrir",
    abrir: "Abrir el sobre",
    pista: "Toca el sobre para abrirlo",
  },

  sobres: {
    encabezado: "Un sobre cada día",
    /** {dia} se sustituye por el número del día. */
    dia: "Día {dia}",
    diaEspecial: "El día que vuelves",
    /** {fecha} se sustituye por la fecha de apertura. */
    seAbre: "Se abre el {fecha}",
    listo: "Toca para abrir",
    releer: "Releer",
    espera: "Este sobre aún está en camino. Vuelve el {fecha}.",
  },

  botones: {
    cerrar: "Cerrar",
    escuchar: "Escuchar",
    pausar: "Pausar",
  },

  /** Panel de pruebas (solo lo ves tú, con la clave). */
  ensayo: {
    abrirPanel: "Modo ensayo",
    cerrarPanel: "Ocultar",
    cuentaAtras: "Cuenta atrás",
    sobreGrande: "Abrir carta",
    /** {dia} se sustituye por el número del día. */
    dia: "Día {dia}",
    hoy: "Hoy (real)",
    recuerdo: "Recuerdo",
  },

  /** Descargas de recuerdo (aparecen al abrir los 10 sobres). */
  recuerdo: {
    encabezado: "Para guardar siempre",
    explicacion: "Has abierto todos los sobres. Llévatelos contigo.",
    carta: "La carta",
    sobres: "Los 10 sobres",
    resumen: "Nuestro resumen",
    preparando: "Preparando…",
    error: "No se pudo preparar la imagen. Inténtalo otra vez.",
    guardar: "Guardar imagen",
    guardarTodas: "Guardar todas",
    anterior: "Anterior",
    siguiente: "Siguiente",
    pista: "También puedes mantener pulsada la imagen para guardarla.",
    /** Nombres de los archivos descargados. */
    archivoCarta: "carta",
    archivoSobre: "sobre-dia",
    archivoResumen: "resumen",
    /** Diapositivas. {n} se sustituye por la cifra. */
    portadaTitulo: "Nuestro invierno en sobres",
    diasTitulo: "Un sobre cada día durante",
    diasTexto: "{n} días",
    sobresTitulo: "En total,",
    sobresTexto: "{n} sobres",
    palabrasTitulo: "Con",
    palabrasTexto: "{n} palabras",
    distanciaTitulo: "Cruzando",
    distanciaTexto: "{n} km",
    impacienteTitulo: "Tu sobre más impaciente",
    impacienteTexto: "Día {n}",
    /** {tiempo} es lo que tardó en abrirlo desde que se pudo. */
    impacienteDetalle: "Lo abriste {tiempo} después",
    unidades: { minutos: "min", horas: "h", dias: "días" },
  },

  /** Sellos y matasellos. */
  correo: {
    origen: "Madrid, España",
    destino: "Zagreb, Croacia",
    pais: "España",
    via: "Correo por IA",
    valorSello: "1 beso",
    fechaMatasellos: "01·01·27",
  },
};
