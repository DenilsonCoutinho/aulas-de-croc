import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { ETIQUETAS, contagemDoVideo, videoExiste } from "@/lib/estado";
import { usuarioDaApi } from "@/lib/sessao";

const corpoSchema = z.object({ videoId: z.string(), etiqueta: z.enum(ETIQUETAS), marcar: z.boolean() });

export async function POST(request: Request) {
  const u = await usuarioDaApi(request);
  if (!u) return NextResponse.json({ erro: "entre de novo" }, { status: 401 });

  const r = corpoSchema.safeParse(await request.json().catch(() => null));
  if (!r.success || !videoExiste(r.data.videoId)) return NextResponse.json({ erro: "pedido inválido" }, { status: 400 });
  const { videoId, etiqueta, marcar } = r.data;

  if (marcar) {
    await db.query(
      `INSERT INTO "voto" ("userId","videoId","etiqueta") VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`,
      [u.id, videoId, etiqueta],
    );
  } else {
    await db.query(`DELETE FROM "voto" WHERE "userId" = $1 AND "videoId" = $2 AND "etiqueta" = $3`, [u.id, videoId, etiqueta]);
  }
  return NextResponse.json({ ok: true, contagem: await contagemDoVideo(videoId) });
}
