import "server-only";
import nodemailer from "nodemailer";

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
  return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#F6EFE4;font-family:Arial,Helvetica,sans-serif;color:#3A2A22">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:20px;padding:32px">
<tr><td>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 14px"><tr><td style="padding-right:10px"><img src="https://aulasdecroche.vercel.app/logo-email.png" width="60" height="50" alt="" style="display:block;border:0"></td><td style="font-family:Georgia,serif;font-size:20px;color:#3A2A22">Aulas de <i style="color:#9A4560">Crochê</i></td></tr></table>
<h1 style="margin:0 0 18px;font-family:Georgia,serif;font-weight:normal;font-size:28px;line-height:1.2;color:#3A2A22">${titulo}</h1>
${corpo}
<p style="margin:28px 0 0;font-size:13px;color:#7A685B">Não encontrou este e-mail de primeira? Ele pode ter ido para Promoções ou Spam. Marque como "não é spam" para receber os próximos.</p>
</td></tr></table></td></tr></table></body></html>`;
}

function esc(t: string) {
  return t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** E-mail com o botão para criar a senha (compra nova) ou trocar a senha (esqueci a senha). */
export async function enviarCriarSenha(para: string, nome: string, url: string, primeiraVez: boolean) {
  const primeiroNome = (nome || "").split(" ")[0];
  const ola = primeiroNome && primeiroNome !== "Aluna" ? `Olá, ${esc(primeiroNome)}! ` : "Olá! ";
  const titulo = primeiraVez ? "Seu acesso chegou!" : "Trocar sua senha";
  const texto = primeiraVez
    ? `${ola}Obrigada pela compra. Para começar as aulas, toque no botão e crie a sua senha. O link vale por 3 dias.`
    : "Recebemos um pedido para trocar a sua senha. Toque no botão para escolher uma nova. Se não foi você, pode ignorar este e-mail.";
  const botao = primeiraVez ? "Criar minha senha" : "Escolher nova senha";
  const html = moldura(
    titulo,
    `<p style="margin:0 0 22px;font-size:16px;line-height:1.55">${texto}</p>
<p style="margin:0 0 22px"><a href="${esc(url)}" style="display:inline-block;background:#9A4560;color:#ffffff;text-decoration:none;font-weight:bold;font-size:17px;padding:15px 28px;border-radius:999px">${botao}</a></p>
<p style="margin:0 0 6px;font-size:14px;line-height:1.5;color:#7A685B">Seu e-mail de acesso é <strong style="color:#3A2A22">${esc(para)}</strong>.</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#7A685B">Se o botão não abrir, copie este endereço no navegador:<br><span style="word-break:break-all">${esc(url)}</span></p>`,
  );
  const textoPuro = `${titulo}\n\n${texto}\n\n${botao}: ${url}\n\nSeu e-mail de acesso: ${para}`;
  await enviar(para, primeiraVez ? "Crie sua senha das Aulas de Crochê" : "Trocar a senha das Aulas de Crochê", html, textoPuro);
}
