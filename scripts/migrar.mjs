// Aplica os arquivos de sql/ que ainda não rodaram (em ordem), cada um numa transação.
// Roda sozinho no build da Vercel ("npm run build"). Localmente: npm run db:migrar
import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

// Migração usa a conexão direta do Neon (sem "-pooler"), se existir.
const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) {
  console.error("[migrar] DATABASE_URL não definida.");
  process.exit(1);
}

const cliente = new pg.Client({ connectionString: url.replace(/-pooler(\.[^/]*neon\.tech)/, "$1") });
await cliente.connect();
try {
  // Trava para dois builds ao mesmo tempo não aplicarem a mesma migração.
  await cliente.query("SELECT pg_advisory_lock(7240531)");
  await cliente.query(`CREATE TABLE IF NOT EXISTS "_migracoes" ("nome" text PRIMARY KEY, "em" timestamptz NOT NULL DEFAULT now())`);
  const feitas = new Set((await cliente.query(`SELECT "nome" FROM "_migracoes"`)).rows.map((r) => r.nome));
  const arquivos = (await readdir(new URL("../sql/", import.meta.url))).filter((a) => a.endsWith(".sql")).sort();
  for (const arquivo of arquivos) {
    if (feitas.has(arquivo)) continue;
    const sql = await readFile(new URL(`../sql/${arquivo}`, import.meta.url), "utf8");
    await cliente.query("BEGIN");
    try {
      await cliente.query(sql);
      await cliente.query(`INSERT INTO "_migracoes" ("nome") VALUES ($1)`, [arquivo]);
      await cliente.query("COMMIT");
      console.log(`[migrar] aplicada: ${arquivo}`);
    } catch (erro) {
      await cliente.query("ROLLBACK");
      throw erro;
    }
  }
  console.log("[migrar] banco em dia.");
} finally {
  await cliente.end();
}
