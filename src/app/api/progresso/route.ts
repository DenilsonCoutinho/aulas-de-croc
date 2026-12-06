import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { aulaExiste, opcoesDaAula } from "@/lib/estado";
import { usuarioDaApi } from "@/lib/sessao";

const corpoSchema = z.discriminatedUnion("acao", [
  z.object({ acao: z.literal("feita"), aulaId: z.string(), feita: z.boolean() }),
  z.object({ acao: z.literal("opcao"), aulaId: z.string(), opcao: z.number().int().min(0), estilo: z.string().max(40) }),
  z.object({ acao: z.literal("abrir"), aulaId: z.string() }),
]);

export async function POST(request: Request) {
  const u = await usuarioDaApi(request);
  if (!u) return NextResponse.json({ erro: "entre de novo" }, { status: 401 });

  const r = corpoSchema.safeParse(await request.json().catch(() => null));
  if (!r.success || !aulaExiste(r.data.aulaId)) return NextResponse.json({ erro: "pedido inválido" }, { status: 400 });
  const c = r.data;

  if (c.acao === "feita") {
    await db.query(
      `INSERT INTO "progresso" ("userId","aulaId","feita") VALUES ($1,$2,$3)
       ON CONFLICT ("userId","aulaId") DO UPDATE SET "feita" = EXCLUDED."feita", "updatedAt" = now()`,
      [u.id, c.aulaId, c.feita],
    );
  } else if (c.acao === "opcao") {
    if (c.opcao >= opcoesDaAula(c.aulaId)) return NextResponse.json({ erro: "opção inválida" }, { status: 400 });
    await db.query(
      `INSERT INTO "progresso" ("userId","aulaId","opcao") VALUES ($1,$2,$3)
       ON CONFLICT ("userId","aulaId") DO UPDATE SET "opcao" = EXCLUDED."opcao", "updatedAt" = now()`,
      [u.id, c.aulaId, c.opcao],
    );
    // Conta qual estilo de vídeo ela mais escolhe ("Mais direto", "Mais detalhado"...).
    await db.query(
      `INSERT INTO "preferencia" ("userId","estilos") VALUES ($1, jsonb_build_object($2::text, 1))
       ON CONFLICT ("userId") DO UPDATE SET "estilos" = "preferencia"."estilos" ||
         jsonb_build_object($2::text, COALESCE(("preferencia"."estilos"->>$2)::int, 0) + 1), "updatedAt" = now()`,
      [u.id, c.estilo],
    );
  } else {
    await db.query(
      `INSERT INTO "preferencia" ("userId","ultimaAula") VALUES ($1,$2)
       ON CONFLICT ("userId") DO UPDATE SET "ultimaAula" = EXCLUDED."ultimaAula", "updatedAt" = now()`,
      [u.id, c.aulaId],
    );
  }
  return NextResponse.json({ ok: true });
}
