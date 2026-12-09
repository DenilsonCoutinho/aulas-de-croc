import "server-only";
import { randomBytes } from "node:crypto";
import { auth } from "./auth";

// O plugin admin adiciona "banned" ao usuário, mas o tipo interno não sabe disso.
const estaBloqueado = (u: object) => (u as { banned?: boolean | null }).banned === true;

/** Manda o e-mail com o link para criar (ou trocar) a senha. */
async function mandarLinkDeSenha(email: string, primeiraVez: boolean) {
  await auth.api.requestPasswordReset({
    body: { email, redirectTo: primeiraVez ? "/criar-senha?novo=1" : "/criar-senha" },
  });
}

/**
 * Compra aprovada: cria a conta e manda o e-mail com o link para a aluna criar a senha.
 * Se o e-mail já existe, só reativa o acesso.
 */
export async function liberarAcesso(email: string, nome: string) {
  const ctx = await auth.$context;
  const existente = await ctx.internalAdapter.findUserByEmail(email);

  if (existente) {
    if (estaBloqueado(existente.user)) {
      await ctx.internalAdapter.updateUser(existente.user.id, {
        banned: false,
        banReason: null,
        banExpires: null,
      });
    }
    return { userId: existente.user.id, criado: false };
  }

  // Senha aleatória só para a conta existir; a aluna cria a dela pelo link do e-mail.
  const senha = randomBytes(24).toString("hex");
  let userId: string;
  try {
    const { user } = await auth.api.createUser({
      body: { email, password: senha, name: nome || "Aluna" },
    });
    userId = user.id;
  } catch (erro) {
    // Duas entregas do mesmo webhook ao mesmo tempo: a outra já criou a conta.
    const criadoAgora = await ctx.internalAdapter.findUserByEmail(email);
    if (criadoAgora) return { userId: criadoAgora.user.id, criado: false };
    throw erro;
  }

  // Se o e-mail falhar, a conta continua criada; a aluna pode usar "Esqueci minha senha",
  // ou o suporte reenvia com POST /api/admin/reenviar-acesso.
  try {
    await mandarLinkDeSenha(email, true);
  } catch (erro) {
    console.error(`[acesso] falha ao enviar e-mail para ${email}`, erro);
  }
  return { userId, criado: true };
}

/** Reembolso ou chargeback: bloqueia e derruba todas as sessões na hora. */
export async function bloquearAcesso(email: string, motivo: string) {
  const ctx = await auth.$context;
  const existente = await ctx.internalAdapter.findUserByEmail(email);
  if (!existente) return null;

  await ctx.internalAdapter.updateUser(existente.user.id, {
    banned: true,
    banReason: motivo,
  });
  await ctx.internalAdapter.deleteUserSessions(existente.user.id);
  return existente.user.id;
}

/**
 * Esqueci a senha: manda o link para criar uma senha nova.
 * Não faz nada (em silêncio) se o e-mail não existe ou está bloqueado.
 */
export async function redefinirSenha(email: string) {
  const ctx = await auth.$context;
  const existente = await ctx.internalAdapter.findUserByEmail(email);
  if (!existente || estaBloqueado(existente.user)) return;
  await mandarLinkDeSenha(email, false);
}
