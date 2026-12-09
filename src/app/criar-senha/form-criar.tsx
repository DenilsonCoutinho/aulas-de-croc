"use client";

import { useActionState } from "react";
import { CampoSenha } from "../campo-senha";
import { criarSenha, type EstadoCriar } from "./actions";

export function FormCriar({ token }: { token: string }) {
  const [estado, enviar, enviando] = useActionState<EstadoCriar, FormData>(criarSenha, {});
  return (
    <form action={enviar} className="form">
      <input type="hidden" name="token" value={token} />
      <label htmlFor="senha">Senha</label>
      <CampoSenha id="senha" name="senha" autoComplete="new-password" />
      <label htmlFor="senha2">Repita a senha</label>
      <CampoSenha id="senha2" name="senha2" autoComplete="new-password" />
      <p className="dica">Pelo menos 6 letras ou números. Pode ser uma que você já lembra.</p>
      {estado.erro && <p role="alert" className="erro">{estado.erro}</p>}
      <button type="submit" disabled={enviando} className="botao">{enviando ? "Salvando…" : "Salvar senha"}</button>
    </form>
  );
}
