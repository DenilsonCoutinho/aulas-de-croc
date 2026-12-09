"use server";

import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type EstadoCriar = { erro?: string };

export async function criarSenha(_: EstadoCriar, dados: FormData): Promise<EstadoCriar> {
  const token = String(dados.get("token") ?? "");
  const senha = String(dados.get("senha") ?? "");
  const senha2 = String(dados.get("senha2") ?? "");
  if (!token) return { erro: "Esse link não vale mais. Peça um novo em \"Esqueci minha senha\"." };
  if (senha.length < 6) return { erro: "A senha precisa ter pelo menos 6 letras ou números." };
  if (senha !== senha2) return { erro: "As duas senhas estão diferentes." };
  try {
    await auth.api.resetPassword({ body: { newPassword: senha, token } });
  } catch {
    return { erro: "Esse link venceu ou já foi usado. Peça um novo em \"Esqueci minha senha\"." };
  }
  redirect("/entrar?pronto=1");
}
