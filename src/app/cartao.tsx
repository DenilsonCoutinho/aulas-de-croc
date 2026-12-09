import type { ReactNode } from "react";

/** Moldura das telas de entrar, esqueci a senha e conta. */
export function Cartao({ titulo, texto, children }: { titulo: string; texto?: string; children: ReactNode }) {
  return (
    <main className="auth">
      <div className="auth-marca">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" width={52} height={41} />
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
