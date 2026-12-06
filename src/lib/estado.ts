import "server-only";
import { MODULOS } from "@/content/aulas";
import { db } from "./db";

export const ETIQUETAS = ["didatica", "direto", "devagar", "ver", "canhota", "dificil"] as const;

const AULAS = new Map(MODULOS.flatMap((m) => m.aulas.map((a) => [a.id, a] as const)));
const VIDEOS = new Set(MODULOS.flatMap((m) => m.aulas.flatMap((a) => a.videos.map((v) => v.youtube))));
export const aulaExiste = (id: string) => AULAS.has(id);
export const videoExiste = (id: string) => VIDEOS.has(id);
export const opcoesDaAula = (id: string) => AULAS.get(id)?.videos.length ?? 0;

export type Estado = {
  feitas: string[];
  escolha: Record<string, number>;
  ultima: string | null;
  estilos: Record<string, number>;
  meusVotos: Record<string, string[]>;
  contagem: Record<string, Record<string, number>>;
};

/** Tudo o que a aluna precisa ao abrir o app, numa ida só ao banco. */
export async function carregarEstado(userId: string): Promise<Estado> {
  const [prog, pref, meus, cont] = await Promise.all([
    db.query<{ aulaId: string; feita: boolean; opcao: number | null }>(
      `SELECT "aulaId","feita","opcao" FROM "progresso" WHERE "userId" = $1`, [userId]),
    db.query<{ ultimaAula: string | null; estilos: Record<string, number> }>(
      `SELECT "ultimaAula","estilos" FROM "preferencia" WHERE "userId" = $1`, [userId]),
    db.query<{ videoId: string; etiqueta: string }>(
      `SELECT "videoId","etiqueta" FROM "voto" WHERE "userId" = $1`, [userId]),
    db.query<{ videoId: string; etiqueta: string; n: string }>(
      `SELECT "videoId","etiqueta",count(*) AS n FROM "voto" GROUP BY 1,2`),
  ]);

  const estado: Estado = { feitas: [], escolha: {}, ultima: null, estilos: {}, meusVotos: {}, contagem: {} };
  for (const p of prog.rows) {
    if (!aulaExiste(p.aulaId)) continue;
    if (p.feita) estado.feitas.push(p.aulaId);
    if (p.opcao != null) estado.escolha[p.aulaId] = p.opcao;
  }
  const pr = pref.rows[0];
  if (pr) {
    estado.ultima = pr.ultimaAula && aulaExiste(pr.ultimaAula) ? pr.ultimaAula : null;
    estado.estilos = pr.estilos ?? {};
  }
  for (const v of meus.rows) (estado.meusVotos[v.videoId] ??= []).push(v.etiqueta);
  for (const c of cont.rows) (estado.contagem[c.videoId] ??= {})[c.etiqueta] = Number(c.n);
  return estado;
}

export async function contagemDoVideo(videoId: string) {
  const r = await db.query<{ etiqueta: string; n: string }>(
    `SELECT "etiqueta",count(*) AS n FROM "voto" WHERE "videoId" = $1 GROUP BY 1`, [videoId]);
  return Object.fromEntries(r.rows.map((x) => [x.etiqueta, Number(x.n)]));
}
