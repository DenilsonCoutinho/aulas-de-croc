import "server-only";
import { Pool } from "pg";

// Um único pool por processo (evita abrir conexões demais no dev com hot reload).
const g = globalThis as unknown as { pool?: Pool };

// O Neon manda "sslmode=require"; o driver pg trata isso como verify-full e avisa no log.
// Deixamos explícito para manter a mesma segurança sem o aviso.
function urlDoBanco() {
  return (process.env.DATABASE_URL ?? "").replace(/sslmode=(require|prefer|verify-ca)\b/, "sslmode=verify-full");
}

export const db = g.pool ?? new Pool({ connectionString: urlDoBanco(), connectionTimeoutMillis: 15_000, max: 5 });
if (process.env.NODE_ENV !== "production") g.pool = db;
