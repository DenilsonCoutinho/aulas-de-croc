import "server-only";
import nodemailer from "nodemailer";

const APP_URL =
  process.env.APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NODE_ENV === "production"
      ? "https://aulasdecroche.vercel.app"
      : "http://localhost:3000");
const REMETENTE = process.env.EMAIL_FROM ?? `"Aulas de Crochê" <${process.env.SMTP_USER}>`;

function transportador() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: Number(process.env.SMTP_PORT ?? 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

async function enviar(para: string, assunto: string, html: string, texto: string) {
  // Sem SMTP configurado (ex.: desenvolvimento), só mostra o e-mail no terminal.
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(`\n[e-mail não enviado: SMTP não configurado]\nPara: ${para}\nAssunto: ${assunto}\n${texto}\n`);
    return;
  }
  await transportador().sendMail({ from: REMETENTE, to: para, subject: assunto, html, text: texto });
}

function moldura(titulo: string, corpo: string) {
  return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#FBF3F4;font-family:Arial,Helvetica,sans-serif;color:#2B1419">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:20px;padding:32px">
<tr><td>
<p style="margin:0 0 4px;font-size:15px;font-weight:bold;color:#8E2A4B">Aulas de Crochê</p>
<h1 style="margin:0 0 20px;font-size:26px;line-height:1.2;color:#2B1419">${titulo}</h1>
${corpo}
<p style="margin:28px 0 0;font-size:13px;color:#76525C">Não encontrou este e-mail de primeira? Ele pode ter ido para Promoções ou Spam. Marque como "não é spam" para receber os próximos.</p>
</td></tr></table></td></tr></table></body></html>`;
}

function caixaAcesso(email: string, senha: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FBE3EA;border-radius:14px;padding:18px 20px;margin:0 0 20px">
<tr><td style="font-size:16px;line-height:1.9">
<strong>Site:</strong> <a href="${APP_URL}" style="color:#8E2A4B">${APP_URL}</a><br>
<strong>E-mail:</strong> ${email}<br>
<strong>Senha:</strong> <span style="font-family:monospace;font-size:19px">${senha}</span>
</td></tr></table>
<p style="margin:0 0 20px"><a href="${APP_URL}/entrar" style="display:inline-block;background:#8E2A4B;color:#ffffff;text-decoration:none;font-weight:bold;font-size:17px;padding:14px 26px;border-radius:14px">Entrar nas aulas</a></p>`;
}

export async function enviarAcesso(para: string, nome: string, senha: string) {
  const primeiroNome = nome.split(" ")[0] || "";
  const html = moldura(
    "Seu acesso chegou!",
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.5">Olá${primeiroNome ? `, ${primeiroNome}` : ""}! Obrigada pela compra. Use os dados abaixo para entrar:</p>
${caixaAcesso(para, senha)}
<p style="margin:0;font-size:14px;line-height:1.5;color:#76525C">Dica: depois de entrar, toque em "Adicionar à tela inicial" no navegador para as aulas ganharem um ícone no celular. Você pode trocar a senha quando quiser em "Conta".</p>`,
  );
  const texto = `Seu acesso às Aulas de Crochê chegou!\n\nSite: ${APP_URL}\nE-mail: ${para}\nSenha: ${senha}\n\nVocê pode trocar a senha em "Conta".`;
  await enviar(para, "Seu acesso às Aulas de Crochê chegou!", html, texto);
}

export async function enviarNovaSenha(para: string, senha: string) {
  const html = moldura(
    "Sua nova senha",
    `<p style="margin:0 0 16px;font-size:16px;line-height:1.5">Você pediu uma nova senha. A senha antiga não funciona mais.</p>
${caixaAcesso(para, senha)}
<p style="margin:0;font-size:14px;line-height:1.5;color:#76525C">Se não foi você que pediu, entre com a senha acima e troque-a em "Conta".</p>`,
  );
  const texto = `Sua nova senha das Aulas de Crochê\n\nSite: ${APP_URL}\nE-mail: ${para}\nSenha: ${senha}`;
  await enviar(para, "Sua nova senha das Aulas de Crochê", html, texto);
}
