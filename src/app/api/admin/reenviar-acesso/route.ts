import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { redefinirSenha } from "@/lib/acesso";

/**
 * Suporte: "não recebi meu acesso". Gera uma senha nova e envia de novo.
 *
 * curl -X POST https://SEU-APP/api/admin/reenviar-acesso \
 *   -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
 *   -d '{"email":"cliente@email.com"}'
 */
export async function POST(request: Request) {
  const token = process.env.ADMIN_TOKEN;
  const enviado = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token || !iguais(enviado, token)) {
    return NextResponse.json({ erro: "não autorizado" }, { status: 401 });
  }

  const corpo = z.object({ email: z.email() }).safeParse(await request.json().catch(() => null));
  if (!corpo.success) return NextResponse.json({ erro: "informe um e-mail válido" }, { status: 400 });

  await redefinirSenha(corpo.data.email.trim().toLowerCase());
  return NextResponse.json({ ok: true, aviso: "se a conta existe e está ativa, uma senha nova foi enviada" });
}

function iguais(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}
