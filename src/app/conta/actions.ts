"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getUsuario } from "@/lib/sessao";

export type EstadoSenha = { ok?: boolean; erro?: string };

export async function trocarSenha(_: EstadoSenha, dados: FormData): Promise<EstadoSenha> {
  await getUsuario();
  const atual = String(dados.get("atual") ?? "").trim();
  const nova = String(dados.get("nova") ?? "").trim();
  if (nova.length < 8) return { erro: "A senha nova precisa ter pelo menos 8 letras ou números." };
  try {
    await auth.api.changePassword({ body: { currentPassword: atual, newPassword: nova, revokeOtherSessions: false }, headers: await headers() });
  } catch {
    return { erro: "A senha atual não confere. Confira e tente de novo." };
  }
  return { ok: true };
}

export async function sair() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/entrar");
}
