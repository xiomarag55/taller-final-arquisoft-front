import React from "react";
import TokenGenerator from "./tokenGenerator";

export default function App() {
  // Delegamos toda la UI de generación/gestión de tokens
  // al componente `TokenGenerator` para mantener App limpio.
  return <TokenGenerator />;
}
