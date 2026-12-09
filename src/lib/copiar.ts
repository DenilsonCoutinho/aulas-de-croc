import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

// Os botões "Copiar" do e-mail abrem /copiar?d=..., onde d é o e-mail e a senha
// cifrados com a chave do app (AES-256-GCM). Assim a senha não fica legível no link.
const VALIDADE_DIAS = 30;

function chave() {
  const segredo = process.env.BETTER_AUTH_SECRET;
  if (!segredo) throw new Error("BETTER_AUTH_SECRET não definida");
  return createHash("sha256").update(`copiar:${segredo}`).digest();
}

export function cifrarAcesso(email: string, senha: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", chave(), iv);
  const dados = JSON.stringify({ e: email, s: senha, x: Date.now() + VALIDADE_DIAS * 864e5 });
  const corpo = Buffer.concat([c.update(dados, "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), corpo]).toString("base64url");
}

export function decifrarAcesso(d: string): { email: string; senha: string } | null {
  try {
    const b = Buffer.from(d, "base64url");
    const dc = createDecipheriv("aes-256-gcm", chave(), b.subarray(0, 12));
    dc.setAuthTag(b.subarray(12, 28));
    const texto = Buffer.concat([dc.update(b.subarray(28)), dc.final()]).toString("utf8");
    const { e, s, x } = JSON.parse(texto);
    if (typeof e !== "string" || typeof s !== "string" || typeof x !== "number" || Date.now() > x) return null;
    return { email: e, senha: s };
  } catch {
    return null;
  }
}
