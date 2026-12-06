import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { db } from "./db";

const DIA = 60 * 60 * 24;

// Na Vercel, sem BETTER_AUTH_URL definido, usa o domínio de produção do projeto.
const urlProducao = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NODE_ENV === "production"
    ? "https://aulasdecroche.vercel.app"
    : undefined;

export const auth = betterAuth({
  appName: "Aulas de Crochê",
  baseURL: process.env.BETTER_AUTH_URL || urlProducao,
  secret: process.env.BETTER_AUTH_SECRET,
  database: db,

  // Só e-mail e senha. Ninguém se cadastra sozinho: a conta nasce pelo webhook da Kiwify.
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 8 },

  // Sessão válida por 90 dias e renovada 1x por dia de uso.
  session: { expiresIn: 90 * DIA, updateAge: DIA },

  // No máximo 10 logins a cada 15 minutos por IP. Guardado no banco (na Vercel cada instância tem memória própria).
  rateLimit: {
    enabled: true,
    storage: "database",
    customRules: { "/sign-in/email": { window: 15 * 60, max: 10 } },
  },

  plugins: [
    // admin: campo "banned" no usuário e bloqueio automático de login de quem foi bloqueado.
    admin({ bannedUserMessage: "Seu acesso foi encerrado. Se acha que é um engano, fale com o suporte." }),
    // nextCookies precisa ser o último plugin.
    nextCookies(),
  ],
});
