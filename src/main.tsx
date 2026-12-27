import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/eb-garamond/600.css";
import "@fontsource/parisienne/400.css";
import "@fontsource/courier-prime/400.css";
import "./styles.css";
import App from "./App";
import { PORTADA } from "./content";

// Se cargan al entrar para que ningún texto cambie de letra al aparecer.
const muestra = `${PORTADA.mensajeEspera} aáčćšžđñ`;
for (const fuente of [
  '400 1em "EB Garamond"',
  'italic 400 1em "EB Garamond"',
  '600 1em "EB Garamond"',
  '400 1em "Parisienne"',
  '400 1em "Courier Prime"',
]) {
  document.fonts?.load(fuente, muestra).catch(() => {});
}

// Al volver a entrar se empieza arriba, con los sobres a la vista.
history.scrollRestoration = "manual";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
