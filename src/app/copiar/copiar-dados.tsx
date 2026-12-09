"use client";

import { useActionState, useState } from "react";
import { entrar, type EstadoLogin } from "../entrar/actions";

async function copiarTexto(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Celulares antigos: copia por uma caixa de texto escondida.
    const t = document.createElement("textarea");
    t.value = texto;
    t.setAttribute("readonly", "");
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
}

function Campo({ rotulo, valor, mono, foco }: { rotulo: string; valor: string; mono?: boolean; foco?: boolean }) {
  const [copiado, setCopiado] = useState(false);
  return (
    <div className={`copiar-campo${foco ? " foco" : ""}`}>
      <span className="copiar-rotulo">{rotulo}</span>
      <div className="copiar-linha">
        <span className={`copiar-valor${mono ? " mono" : ""}`}>{valor}</span>
        <button
          type="button"
          className={`copiar-botao${copiado ? " ok" : ""}`}
          onClick={async () => {
            if (await copiarTexto(valor)) {
              setCopiado(true);
              setTimeout(() => setCopiado(false), 2000);
            }
          }}
        >
          {copiado ? "Copiado!" : "Copiar"}
        </button>
      </div>
    </div>
  );
}

export function CopiarDados({ email, senha, destaque }: { email: string; senha: string; destaque: "email" | "senha" }) {
  const [estado, enviar, enviando] = useActionState<EstadoLogin, FormData>(entrar, {});
  return (
    <div className="form">
      <Campo rotulo="E-mail" valor={email} foco={destaque === "email"} />
      <Campo rotulo="Senha" valor={senha} mono foco={destaque === "senha"} />
      <form action={enviar}>
        <input type="hidden" name="email" value={email} />
        <input type="hidden" name="senha" value={senha} />
        {estado.erro && <p role="alert" className="erro">{estado.erro}</p>}
        <button type="submit" disabled={enviando} className="botao">{enviando ? "Entrando…" : "Entrar agora"}</button>
      </form>
    </div>
  );
}
