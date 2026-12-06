"use server";

import { randomUUID } from "node:crypto";
import { z } from "zod";
import { liberarAcesso, redefinirSenha } from "@/lib/acesso";
import { db } from "@/lib/db";

export type EstadoPedido = { enviado: boolean; erro?: string };

const ESPERA_MIN = 5;

export async function pedirNovaSenha(_: EstadoPedido, dados: FormData): Promise<EstadoPedido> {
  const email = z.email().safeParse(String(dados.get("email") ?? "").trim().toLowerCase());
  if (!email.success) return { enviado: false, erro: "Digite um e-mail válido." };

  // No máximo 1 senha nova a cada 5 minutos por e-mail (evita spam na caixa da pessoa).
  const chave = `nova-senha:${email.data}`;
  const recente = await db.query(`SELECT 1 FROM "verification" WHERE "identifier" = $1 AND "expiresAt" > now()`, [chave]);

  if (!recente.rowCount) {
    await db.query(`DELETE FROM "verification" WHERE "identifier" = $1`, [chave]);
    await db.query(
      `INSERT INTO "verification" ("id","identifier","value","expiresAt") VALUES ($1,$2,'1',$3)`,
      [randomUUID(), chave, new Date(Date.now() + ESPERA_MIN * 60_000)],
    );
    try {
      // E-mails liberados pelo dono (EMAILS_LIBERADOS, separados por vírgula) ganham conta mesmo sem compra:
      // útil para testes e cortesias.
      const liberados = (process.env.EMAILS_LIBERADOS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
      const existe = await db.query(`SELECT 1 FROM "user" WHERE "email" = $1`, [email.data]);
      if (!existe.rowCount && liberados.includes(email.data)) await liberarAcesso(email.data, "Aluna");
      else await redefinirSenha(email.data);
    } catch (erro) {
      console.error("[esqueci-senha] falha ao enviar", erro);
      return { enviado: false, erro: "Não conseguimos enviar agora. Tente de novo em alguns minutos." };
    }
  }

  // Resposta sempre igual: não revela quais e-mails são clientes.
  return { enviado: true };
}
