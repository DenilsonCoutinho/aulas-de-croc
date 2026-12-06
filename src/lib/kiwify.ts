import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

/**
 * Segurança do webhook, em duas camadas:
 * 1. Segredo na URL (obrigatório): cadastre na Kiwify a URL
 *    https://SEU-APP/api/kiwify?segredo=VALOR_DE_KIWIFY_WEBHOOK_SEGREDO
 * 2. Assinatura (se a Kiwify mandar ?signature=...): HMAC-SHA1 do corpo com o token do webhook.
 *    Confira no painel da Kiwify se o token e o formato batem antes de lançar.
 */
export function webhookAutentico(url: URL, corpoBruto: string): boolean {
  const segredoEsperado = process.env.KIWIFY_WEBHOOK_SEGREDO;
  if (!segredoEsperado) return false;
  if (!iguais(url.searchParams.get("segredo") ?? "", segredoEsperado)) return false;

  const assinatura = url.searchParams.get("signature");
  const token = process.env.KIWIFY_WEBHOOK_TOKEN;
  if (assinatura && token) {
    const calculada = createHmac("sha1", token).update(corpoBruto).digest("hex");
    if (!iguais(assinatura.toLowerCase(), calculada)) return false;
  }
  return true;
}

function iguais(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

// Só os campos que usamos; o resto do payload é guardado bruto em Purchase.payload.
const payloadSchema = z.looseObject({
  order_id: z.coerce.string(),
  order_status: z.string().optional(),
  webhook_event_type: z.string().optional(),
  Product: z.looseObject({
    product_id: z.coerce.string().optional(),
    product_name: z.string().optional(),
  }).optional(),
  // Customer vem null em venda de afiliado sem permissão para ver o comprador.
  Customer: z.looseObject({
    email: z.string().nullish(),
    full_name: z.string().nullish(),
    first_name: z.string().nullish(),
  }).nullish(),
});

export type TipoEvento = "aprovada" | "reembolso" | "chargeback" | "ignorar";

export type EventoKiwify = {
  tipo: TipoEvento;
  orderId: string;
  email: string;
  nome: string;
  productId?: string;
  productName?: string;
  bruto: unknown;
};

export function lerEvento(json: unknown): EventoKiwify | null {
  const r = payloadSchema.safeParse(json);
  if (!r.success) return null;
  const p = r.data;

  const email = (p.Customer?.email ?? "").trim().toLowerCase();
  return {
    // Sem e-mail não há a quem dar acesso: ignora.
    tipo: email ? classificar(p.webhook_event_type, p.order_status) : "ignorar",
    orderId: p.order_id,
    email,
    nome: (p.Customer?.full_name ?? p.Customer?.first_name ?? "").trim(),
    productId: p.Product?.product_id,
    productName: p.Product?.product_name,
    bruto: json,
  };
}

function classificar(evento?: string, status?: string): TipoEvento {
  const e = (evento ?? "").toLowerCase();
  const s = (status ?? "").toLowerCase();
  if (e === "order_approved" || (!e && (s === "paid" || s === "approved"))) return "aprovada";
  if (e === "order_refunded" || (!e && s === "refunded")) return "reembolso";
  if (e === "chargeback" || (!e && s === "chargedback")) return "chargeback";
  return "ignorar"; // Pix gerado, boleto, carrinho abandonado, recusada...
}

/** Só o produto do app libera acesso (ignora order bump). Vazio = aceita qualquer produto. */
export function produtoDoApp(productId?: string) {
  const ids = (process.env.KIWIFY_PRODUCT_IDS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (ids.length === 0) return true;
  return !!productId && ids.includes(productId);
}
