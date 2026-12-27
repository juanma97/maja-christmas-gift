import { CLAVE_ENSAYO } from "../content";

/** Acceso privado: ?ensayo=CLAVE. Funciona también en la web publicada. */
export const esEnsayo =
  CLAVE_ENSAYO !== "" && new URLSearchParams(location.search).get("ensayo") === CLAVE_ENSAYO;
