import type { Modulo } from "@/content/aulas";
import type { Estado } from "@/lib/estado";
export function iniciar(root: HTMLElement, dados: { modulos: Modulo[]; estado: Estado; nome: string }): () => void;
