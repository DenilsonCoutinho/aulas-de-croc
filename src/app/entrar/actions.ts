"use server";

import { isAPIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { excedeu } from "@/lib/limite";

export type EstadoLogin = { erro?: string; email?: string };

/**
 * Login pelo servidor: funciona mesmo quando o JavaScript do navegador não roda
 * (celulares antigos), porque o formulário é enviado como um POST normal.
 */
export async function entrar(_: EstadoLogin, dados: FormData): Promise<EstadoLogin> {
  const email = String(dados.get("email") ?? "").trim().toLowerCase();
  const senha = String(dados.get("senha") ?? "").trim(); // ignora espaços ao copiar do e-mail
  if (!email || !senha) return { erro: "Preencha o e-mail e a senha.", email };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sem-ip";
  if ((await excedeu(`entrar:ip:${ip}`)) || (await excedeu(`entrar:email:${email}`))) {
    return { erro: "Muitas tentativas. Espere 15 minutos e tente de novo.", email };
  }

  try {
    await auth.api.signInEmail({ body: { email, password: senha, rememberMe: true }, headers: h });
  } catch (erro) {
    if (isAPIError(erro) && erro.body?.code === "BANNED_USER") {
      return { erro: erro.message || "Seu acesso foi encerrado.", email };
    }
    return { erro: "E-mail ou senha incorretos. Confira e tente de novo.", email };
  }
  redirect("/");
}
