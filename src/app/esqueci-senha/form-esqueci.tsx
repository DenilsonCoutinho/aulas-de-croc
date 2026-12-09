"use client";

import Link from "next/link";
import { useActionState } from "react";
import { pedirNovaSenha, type EstadoPedido } from "./actions";

const inicial: EstadoPedido = { enviado: false };

export function FormEsqueci() {
  const [estado, acao, enviando] = useActionState(pedirNovaSenha, inicial);

  if (estado.enviado) {
    return (
      <div className="form">
        <p role="status" className="sucesso">Pronto! Se esse e-mail tiver uma compra, o link chega em alguns minutos. Olhe também a caixa de spam.</p>
        <Link href="/entrar" className="botao">Voltar para entrar</Link>
      </div>
    );
  }
  return (
    <form action={acao} className="form">
      <label htmlFor="email">E-mail da compra</label>
      <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" autoCapitalize="none" />
      {estado.erro && <p role="alert" className="erro">{estado.erro}</p>}
      <button type="submit" disabled={enviando} className="botao">{enviando ? "Enviando…" : "Mandar o link"}</button>
      <Link href="/entrar" className="link">Voltar para entrar</Link>
    </form>
  );
}
