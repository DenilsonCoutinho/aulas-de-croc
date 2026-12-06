"use client";

import { useEffect, useRef } from "react";
import type { Modulo } from "@/content/aulas";
import type { Estado } from "@/lib/estado";
import { iniciar } from "./motor";

/** Casca React do app. A interface em si é desenhada pelo motor (motor.js), que já estava pronto e testado. */
export function AulasApp(props: { modulos: Modulo[]; estado: Estado; nome: string }) {
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!raiz.current) return;
    return iniciar(raiz.current, props);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div ref={raiz} />;
}
