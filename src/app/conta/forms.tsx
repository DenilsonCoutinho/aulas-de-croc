"use client";

import { useActionState } from "react";
import { CampoSenha } from "../campo-senha";
import { sair, trocarSenha, type EstadoSenha } from "./actions";

export function FormSenha() {
  const [estado, acao, enviando] = useActionState<EstadoSenha, FormData>(trocarSenha, {});
  return (
    <form action={acao} className="form">
      <label htmlFor="atual">Senha atual</label>
      <CampoSenha id="atual" name="atual" autoComplete="current-password" />
      <label htmlFor="nova">Senha nova (mínimo 6)</label>
      <CampoSenha id="nova" name="nova" autoComplete="new-password" />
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
