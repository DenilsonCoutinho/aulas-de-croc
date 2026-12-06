"use client";

import { useActionState } from "react";
import { sair, trocarSenha, type EstadoSenha } from "./actions";

export function FormSenha() {
  const [estado, acao, enviando] = useActionState<EstadoSenha, FormData>(trocarSenha, {});
  return (
    <form action={acao} className="form">
      <label htmlFor="atual">Senha atual</label>
      <input id="atual" name="atual" type="password" required autoComplete="current-password" autoCapitalize="none" />
      <label htmlFor="nova">Senha nova (mínimo 8)</label>
      <input id="nova" name="nova" type="text" required minLength={8} autoComplete="new-password" autoCapitalize="none" />
      {estado.erro && <p role="alert" className="erro">{estado.erro}</p>}
      {estado.ok && <p role="status" className="sucesso">Pronto! Sua senha foi trocada.</p>}
      <button type="submit" disabled={enviando} className="botao">{enviando ? "Salvando…" : "Trocar senha"}</button>
    </form>
  );
}

export function BotaoSair() {
  return (
    <form action={sair}>
      <button type="submit" className="botao secundario">Sair da conta</button>
    </form>
  );
}
