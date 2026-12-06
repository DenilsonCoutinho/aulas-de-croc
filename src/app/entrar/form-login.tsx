"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { entrar, type EstadoLogin } from "./actions";

export function FormLogin() {
  const [estado, enviar, enviando] = useActionState<EstadoLogin, FormData>(entrar, {});
  const [mostrar, setMostrar] = useState(false);

  return (
    <form action={enviar} className="form">
      <label htmlFor="email">E-mail da compra</label>
      <input id="email" name="email" type="email" required defaultValue={estado.email} autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <label htmlFor="senha">Senha</label>
      <div className="senha">
        <input id="senha" name="senha" type={mostrar ? "text" : "password"} required autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false} />
        <button type="button" onClick={() => setMostrar((m) => !m)} aria-pressed={mostrar}>{mostrar ? "Esconder" : "Mostrar"}</button>
      </div>
      {estado.erro && <p role="alert" className="erro">{estado.erro}</p>}
      <button type="submit" disabled={enviando} className="botao">{enviando ? "Entrando…" : "Entrar"}</button>
      <Link href="/esqueci-senha" className="link">Esqueci minha senha</Link>
    </form>
  );
}
