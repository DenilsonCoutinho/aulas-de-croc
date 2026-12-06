import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export type Usuario = { id: string; nome: string; email: string };

/**
 * Checagem completa da sessão (no banco). Use em toda página, rota e server action logada.
 */
export async function getUsuario(): Promise<Usuario> {
  const sessao = await auth.api.getSession({ headers: await headers() });
  if (!sessao || sessao.user.banned) redirect("/entrar");
  return { id: sessao.user.id, nome: sessao.user.name, email: sessao.user.email };
}

/** Para rotas de API: devolve o usuário ou null (sem redirecionar). */
export async function usuarioDaApi(request: Request): Promise<Usuario | null> {
  const sessao = await auth.api.getSession({ headers: request.headers });
  if (!sessao || sessao.user.banned) return null;
  return { id: sessao.user.id, nome: sessao.user.name, email: sessao.user.email };
}
