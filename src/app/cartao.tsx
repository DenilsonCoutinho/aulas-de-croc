import type { ReactNode } from "react";

/** Moldura das telas de entrar, esqueci a senha e conta. */
export function Cartao({ titulo, texto, children }: { titulo: string; texto?: string; children: ReactNode }) {
  return (
    <main className="auth">
      <div className="auth-marca">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="11" r="8" /><path d="M7.3 5.6c3.6 1 7.6 4.6 9.1 12.3" /><path d="M5.2 9.6c3.4.3 7 2.9 8.3 8.8" /><path d="M11 3.3c3 2.4 6 6.6 6.6 12.6" /><path d="M7.5 16.8C5.5 18 3.8 19.6 2.5 21.5" /></svg>
        Aulas de Crochê
      </div>
      <section className="auth-card">
        <h1>{titulo}</h1>
        {texto && <p className="auth-texto">{texto}</p>}
        {children}
      </section>
    </main>
  );
}
