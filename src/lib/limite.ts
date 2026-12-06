import "server-only";
import { randomUUID } from "node:crypto";
import { db } from "./db";

/** Conta tentativas por chave numa janela. Devolve true se passou do limite. */
export async function excedeu(chave: string, max = 10, janelaMs = 15 * 60_000) {
  const agora = Date.now();
  const r = await db.query<{ count: number; lastRequest: string }>(
    `SELECT "count","lastRequest" FROM "rateLimit" WHERE "key" = $1`, [chave]);
  const atual = r.rows[0];
  if (!atual || agora - Number(atual.lastRequest) > janelaMs) {
    await db.query(
      `INSERT INTO "rateLimit" ("id","key","count","lastRequest") VALUES ($1,$2,1,$3)
       ON CONFLICT ("key") DO UPDATE SET "count" = 1, "lastRequest" = EXCLUDED."lastRequest"`,
      [randomUUID(), chave, agora]);
    return false;
  }
  if (atual.count >= max) return true;
  await db.query(`UPDATE "rateLimit" SET "count" = "count" + 1 WHERE "key" = $1`, [chave]);
  return false;
}
