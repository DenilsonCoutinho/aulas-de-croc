// Simula a Kiwify chamando o webhook, para testar sem fazer uma compra de verdade.
//
// Uso (com o app rodando em outro terminal, `npm run dev`):
//   node --env-file=.env scripts/simular-webhook.mjs aprovada maria@teste.com "Maria Silva"
//   node --env-file=.env scripts/simular-webhook.mjs reembolso maria@teste.com
//   node --env-file=.env scripts/simular-webhook.mjs chargeback maria@teste.com
//
// Use o mesmo número de pedido para aprovada/reembolso com PEDIDO=123:
//   PEDIDO=123 node --env-file=.env scripts/simular-webhook.mjs aprovada maria@teste.com

import { createHmac } from "node:crypto";

const [tipo = "aprovada", email = "teste@exemplo.com", nome = "Maria Teste"] = process.argv.slice(2);
const base = process.env.APP_URL ?? "http://localhost:3000";
const pedido = process.env.PEDIDO ?? `teste-${Date.now()}`;

const eventos = {
  aprovada: { webhook_event_type: "order_approved", order_status: "paid" },
  reembolso: { webhook_event_type: "order_refunded", order_status: "refunded" },
  chargeback: { webhook_event_type: "chargeback", order_status: "chargedback" },
  pix: { webhook_event_type: "pix_created", order_status: "waiting_payment" },
};
if (!eventos[tipo]) {
  console.error(`Tipo desconhecido: ${tipo}. Use: ${Object.keys(eventos).join(", ")}`);
  process.exit(1);
}

const produtoId = (process.env.KIWIFY_PRODUCT_IDS ?? "").split(",")[0]?.trim() || "produto-teste";
const corpo = JSON.stringify({
  order_id: pedido,
  ...eventos[tipo],
  Product: { product_id: produtoId, product_name: "Aulas de Crochê" },
  Customer: { email, full_name: nome, first_name: nome.split(" ")[0] },
});

const url = new URL("/api/kiwify", base);
url.searchParams.set("segredo", process.env.KIWIFY_WEBHOOK_SEGREDO ?? "");
if (process.env.KIWIFY_WEBHOOK_TOKEN) {
  url.searchParams.set("signature", createHmac("sha1", process.env.KIWIFY_WEBHOOK_TOKEN).update(corpo).digest("hex"));
}

const resposta = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: corpo });
console.log(`Pedido ${pedido} (${tipo}) → HTTP ${resposta.status}`, await resposta.text());
