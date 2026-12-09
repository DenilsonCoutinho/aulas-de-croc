"use client";

import Link from "next/link";
import { useActionState } from "react";
import { CampoSenha } from "../campo-senha";
import { entrar, type EstadoLogin } from "./actions";

export function FormLogin({ pronto }: { pronto?: boolean }) {
  const [estado, enviar, enviando] = useActionState<EstadoLogin, FormData>(entrar, {});

  return (
    <form action={enviar} className="form">
      <label htmlFor="email">E-mail da compra</label>
      <input id="email" name="email" type="email" required defaultValue={estado.email} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <label htmlFor="senha">Senha</label>
      <CampoSenha id="senha" name="senha" autoComplete="current-password" />
      {pronto && !estado.erro && <p role="status" className="sucesso">Senha criada! Agora entre com o seu e-mail e a senha nova.</p>}
      {estado.erro && <p role="alert" className="erro">{estado.erro}</p>}
      <button type="submit" disabled={enviando} className="botao">{enviando ? "Entrando…" : "Entrar"}</button>
      <Link href="/esqueci-senha" className="link">Esqueci minha senha</Link>
    </form>
  );
}
