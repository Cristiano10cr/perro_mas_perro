import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Perros from "./views/Perros";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Perros />
  </StrictMode>
);
