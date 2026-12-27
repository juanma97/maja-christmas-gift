import { useEffect, useRef } from "react";
import { sinMovimiento } from "../lib/texto";

type Chispa = { x: number; y: number; vx: number; vy: number; vida: number; color: string };

const COLORES = ["#e7b96a", "#d9646f", "#c8872f", "#7f9be0"];
const RAFAGAS = 8;

export default function Fuegos() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lienzo = ref.current!;
    const ctx = lienzo.getContext("2d");
    if (!ctx || sinMovimiento()) return;

    const escala = Math.min(window.devicePixelRatio || 1, 2);
    const ancho = window.innerWidth;
    const alto = window.innerHeight;
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    ctx.scale(escala, escala);

    let chispas: Chispa[] = [];
    let lanzadas = 0;
    let proxima = 0;
    let antes = 0;
    let id = 0;

    const explotar = () => {
      const x = ancho * (0.15 + Math.random() * 0.7);
      const y = alto * (0.1 + Math.random() * 0.4);
      const color = COLORES[lanzadas % COLORES.length];
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * Math.PI * 2;
        const v = 0.6 + Math.random() * 1.8;
        chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, color });
      }
      lanzadas++;
    };

    const pintar = (t: number) => {
      const paso = antes ? Math.min((t - antes) / 16.7, 3) : 1;
      antes = t;
      if (lanzadas < RAFAGAS && t >= proxima) {
        explotar();
        proxima = t + 550;
      }
      ctx.clearRect(0, 0, ancho, alto);
      for (const c of chispas) {
        c.x += c.vx * paso;
        c.y += c.vy * paso;
        c.vx *= 0.98 ** paso;
        c.vy = c.vy * 0.98 ** paso + 0.018 * paso;
        c.vida -= 0.011 * paso;
        ctx.globalAlpha = Math.max(c.vida, 0) * 0.85;
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
      chispas = chispas.filter((c) => c.vida > 0);
      if (lanzadas < RAFAGAS || chispas.length) id = requestAnimationFrame(pintar);
    };

    id = requestAnimationFrame(pintar);
    return () => cancelAnimationFrame(id);
  }, []);

  return <canvas ref={ref} className="fuegos" aria-hidden="true" />;
}
