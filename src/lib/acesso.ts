import "server-only";
import { auth } from "./auth";

// O plugin admin adiciona "banned" ao usuário, mas o tipo interno não sabe disso.
const estaBloqueado = (u: object) => (u as { banned?: boolean | null }).banned === true;
import { enviarAcesso, enviarNovaSenha } from "./email";
import { gerarSenha } from "./senha";

/**
 * Compra aprovada: cria a conta (senha gerada + e-mail) ou, se o e-mail já existe,
 * só reativa o acesso, sem gerar senha nova.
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

  const senha = gerarSenha();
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

  // Se o e-mail falhar, a conta continua criada; o suporte reenvia o acesso
  // com POST /api/admin/reenviar-acesso (gera senha nova e manda de novo).
  try {
    await enviarAcesso(email, nome, senha);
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
 * Esqueci a senha: gera uma senha nova e envia por e-mail.
 * Não faz nada (em silêncio) se o e-mail não existe ou está bloqueado.
 */
export async function redefinirSenha(email: string) {
  const ctx = await auth.$context;
  const existente = await ctx.internalAdapter.findUserByEmail(email);
  if (!existente || estaBloqueado(existente.user)) return;

  const senha = gerarSenha();
  const hash = await ctx.password.hash(senha);
  const credencial = await ctx.internalAdapter.findCredentialAccount(existente.user.id);
  if (credencial) {
    await ctx.internalAdapter.updatePassword(existente.user.id, hash);
  } else {
    await ctx.internalAdapter.linkAccount({
      providerId: "credential",
      accountId: existente.user.id,
      userId: existente.user.id,
      password: hash,
    });
  }
  await enviarNovaSenha(email, senha);
}
