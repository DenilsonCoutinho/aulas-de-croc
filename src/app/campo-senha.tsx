"use client";

import { useState } from "react";

/** Campo de senha com o "olho" para mostrar ou esconder o que foi digitado. */
export function CampoSenha({ id, name, autoComplete }: { id: string; name: string; autoComplete: string }) {
  const [ver, setVer] = useState(false);
  return (
    <div className="senha">
      <input id={id} name={name} type={ver ? "text" : "password"} required autoComplete={autoComplete} autoCapitalize="none" autoCorrect="off" spellCheck={false} />
      <button
        type="button"
        className="olho"
        onClick={() => setVer((v) => !v)}
        aria-label={ver ? "Esconder a senha" : "Mostrar a senha"}
        aria-pressed={ver}
        title={ver ? "Esconder a senha" : "Mostrar a senha"}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
          {ver && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </div>
  );
}
