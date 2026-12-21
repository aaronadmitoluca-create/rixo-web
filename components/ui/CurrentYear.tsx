"use client";
import { useEffect, useState } from "react";

/** Año automático: se calcula en el navegador para no depender de la fecha de compilación. */
export function CurrentYear() {
  const [y, setY] = useState(() => new Date().getFullYear());
  useEffect(() => setY(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{y}</span>;
}
