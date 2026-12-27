import { Fragment, useEffect, useState } from "react";
import { FECHA_APERTURA, SOBRES } from "./content";
import Carta from "./components/Carta";
import Cielo from "./components/Cielo";
import CuentaAtras from "./components/CuentaAtras";
import Ensayo, { type Escena } from "./components/Ensayo";
import Fuegos from "./components/Fuegos";
import Recuerdo from "./components/Recuerdo";
import SobreGrande from "./components/SobreGrande";
import Sobres from "./components/Sobres";
import { useAbiertos } from "./lib/almacen";
import { esEnsayo } from "./lib/ensayo";
import { useAhora } from "./lib/reloj";

const APERTURA = Date.parse(FECHA_APERTURA);

export default function App() {
  const [ahora, saltar] = useAhora();
  const { abiertos, momentos, marcar, reemplazar } = useAbiertos();
  const [escena, setEscena] = useState<{ n: number; ir?: string }>({ n: 0 });
  const [recienAbierta, setRecienAbierta] = useState(false);
  const disponible = ahora >= APERTURA;
  const leyendo = disponible && abiertos.includes("carta");
  const completo = SOBRES.every(
    (s) => ahora >= Date.parse(s.fechaApertura) && abiertos.includes(`dia-${s.dia}`),
  );

  const elegirEscena = ({ fecha, abiertos: nuevos, momentos: tiempos, ir }: Escena) => {
    saltar(fecha);
    reemplazar(nuevos, tiempos);
    setRecienAbierta(false);
    // Cambiar de "n" reinicia la pantalla, así las animaciones se repiten.
    setEscena(({ n }) => ({ n: n + 1, ir }));
  };

  useEffect(() => {
    if (escena.ir) document.querySelector(escena.ir)?.scrollIntoView({ block: "center" });
    else window.scrollTo(0, 0);
  }, [escena]);

  return (
    <>
      <Cielo />
      <main key={escena.n} className={leyendo ? "lectura" : "portada"}>
        {leyendo ? (
          // Recién abierta, la carta va primero; al volver a entrar, los sobres.
          // Las claves evitan que React reinicie nada al cambiar el orden.
          (recienAbierta ? ["carta", "sobres"] : ["sobres", "carta"]).map((parte) =>
            parte === "carta" ? (
              <Carta key={parte} recienAbierta={recienAbierta} />
            ) : (
              <Fragment key={parte}>
                <Sobres ahora={ahora} abiertos={abiertos} marcar={marcar} />
                {completo && <Recuerdo momentos={momentos} />}
              </Fragment>
            ),
          )
        ) : (
          <>
            {!disponible && <CuentaAtras restante={APERTURA - ahora} />}
            <SobreGrande
              disponible={disponible}
              onAbierto={() => {
                setRecienAbierta(true);
                marcar("carta", ahora);
              }}
            />
          </>
        )}
      </main>
      {recienAbierta && <Fuegos />}
      {esEnsayo && <Ensayo onElegir={elegirEscena} />}
    </>
  );
}
