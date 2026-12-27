import { useState } from "react";
import { urlDe } from "../lib/archivos";

type Props = { archivo: string; pie?: string; alt?: string };

export default function Foto({ archivo, pie = "", alt = "" }: Props) {
  const url = urlDe(archivo);
  const [rota, setRota] = useState(false);
  if (!url || rota) return null;
  return (
    <figure className="foto">
      <img src={url} alt={alt} loading="lazy" onError={() => setRota(true)} />
      {pie && <figcaption>{pie}</figcaption>}
    </figure>
  );
}
