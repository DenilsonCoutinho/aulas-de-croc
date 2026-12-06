import { NextResponse } from "next/server";
import { bloquearAcesso, liberarAcesso } from "@/lib/acesso";
import { db } from "@/lib/db";
import { lerEvento, produtoDoApp, webhookAutentico } from "@/lib/kiwify";

export async function POST(request: Request) {
  const corpo = await request.text();

  if (!webhookAutentico(new URL(request.url), corpo)) {
    return NextResponse.json({ erro: "não autorizado" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = JSON.parse(corpo);
  } catch {
    return NextResponse.json({ erro: "corpo inválido" }, { status: 400 });
  }

  const evento = lerEvento(json);
  if (!evento) return NextResponse.json({ erro: "payload inesperado" }, { status: 400 });

  if (evento.tipo === "ignorar") return NextResponse.json({ ok: true, acao: "ignorado" });
  if (!produtoDoApp(evento.productId)) {
    return NextResponse.json({ ok: true, acao: "ignorado: outro produto" });
  }

  const payload = JSON.stringify(evento.bruto);
  const atual = await db.query<{ status: string }>(`SELECT "status" FROM "compra" WHERE "orderId" = $1`, [evento.orderId]);

  // ── Compra aprovada ──────────────────────────────
  if (evento.tipo === "aprovada") {
    if (atual.rows[0]?.status === "APROVADA") {
      return NextResponse.json({ ok: true, acao: "ignorado: pedido já processado" });
    }
    const { userId, criado } = await liberarAcesso(evento.email, evento.nome);
    await salvarCompra(evento, "APROVADA", payload, userId);
    return NextResponse.json({ ok: true, acao: criado ? "conta criada" : "acesso reativado" });
  }

  // ── Reembolso ou chargeback ─────────────────────
  const status = evento.tipo === "reembolso" ? "REEMBOLSADA" : "CHARGEBACK";
  await salvarCompra(evento, status, payload, null);

  // Se a pessoa tiver outra compra aprovada (comprou duas vezes), não bloqueia.
  const outra = await db.query(
    `SELECT 1 FROM "compra" WHERE "email" = $1 AND "status" = 'APROVADA' AND "orderId" <> $2 LIMIT 1`,
    [evento.email, evento.orderId],
  );
  if (outra.rowCount) return NextResponse.json({ ok: true, acao: "mantido: há outra compra aprovada" });

  await bloquearAcesso(evento.email, evento.tipo === "reembolso" ? "reembolso" : "chargeback");
  return NextResponse.json({ ok: true, acao: "acesso bloqueado" });
}

async function salvarCompra(
  e: { orderId: string; email: string; productId?: string; productName?: string },
  status: string,
  payload: string,
  userId: string | null,
) {
  await db.query(
    `INSERT INTO "compra" ("orderId","email","productId","productName","status","payload","userId")
     VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7)
     ON CONFLICT ("orderId") DO UPDATE SET "status" = EXCLUDED."status", "payload" = EXCLUDED."payload",
       "userId" = COALESCE(EXCLUDED."userId", "compra"."userId"), "updatedAt" = now()`,
    [e.orderId, e.email, e.productId ?? null, e.productName ?? null, status, payload, userId],
  );
}
