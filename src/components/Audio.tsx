import { useRef, useState } from "react";
import { TEXTOS_INTERFAZ } from "../content";
import { urlDe } from "../lib/archivos";

/** Solo suena al pulsar: no hay autoplay ni precarga. */
export default function Audio({ archivo }: { archivo: string }) {
  const url = urlDe(archivo);
  const ref = useRef<HTMLAudioElement>(null);
  const [sonando, setSonando] = useState(false);
  const [roto, setRoto] = useState(false);
  if (!url || roto) return null;

  const alternar = () => {
    const audio = ref.current!;
    if (!audio.paused) return audio.pause();
    audio.play().catch((e: DOMException) => {
      if (e.name === "NotSupportedError") setRoto(true);
    });
  };

  const { escuchar, pausar } = TEXTOS_INTERFAZ.botones;
  return (
    <div className="audio">
      <audio
        ref={ref}
        src={url}
        preload="none"
        onPlay={() => setSonando(true)}
        onPause={() => setSonando(false)}
        onError={() => setRoto(true)}
      />
      <button type="button" className="boton" onClick={alternar}>
        <span aria-hidden="true">{sonando ? "❚❚" : "▶"}</span> {sonando ? pausar : escuchar}
      </button>
    </div>
  );
}
