import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { db } from "./db";
import { enviarCriarSenha } from "./email";

const DIA = 60 * 60 * 24;

// Na Vercel, sem BETTER_AUTH_URL definido, usa o domínio de produção do projeto.
const urlProducao = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.NODE_ENV === "production"
    ? "https://tudodecroche.com"
    : undefined;

export const auth = betterAuth({
  appName: "Aulas de Crochê",
  baseURL: process.env.BETTER_AUTH_URL || urlProducao,
  // O endereço antigo continua aceito, para não quebrar links e favoritos que já existam.
  trustedOrigins: ["https://tudodecroche.com", "https://www.tudodecroche.com", "https://aulasdecroche.vercel.app"],
  secret: process.env.BETTER_AUTH_SECRET,
  database: db,

  // Só e-mail e senha. Ninguém se cadastra sozinho: a conta nasce pelo webhook da Kiwify,
  // e a aluna cria a própria senha pelo link que chega no e-mail (igual ao Desenho em Crochê).
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 6,
    resetPasswordTokenExpiresIn: 3 * DIA, // 3 dias, para dar tempo de ver o e-mail
    sendResetPassword: async ({ user, url }) => {
      // o link de boas-vindas leva "novo=1" no endereço de volta
      const primeiraVez = decodeURIComponent(url).includes("novo=1");
      await enviarCriarSenha(user.email, user.name, url, primeiraVez);
    },
  },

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
