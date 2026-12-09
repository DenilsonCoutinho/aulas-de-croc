import type { Metadata } from "next";
import Link from "next/link";
import { Cartao } from "../cartao";
import { FormCriar } from "./form-criar";

export const metadata: Metadata = { title: "Criar senha · Aulas de Crochê", robots: { index: false }, referrer: "no-referrer" };

export default async function CriarSenha({ searchParams }: { searchParams: Promise<{ token?: string; novo?: string; error?: string }> }) {
  const { token, novo, error } = await searchParams;
  if (!token || error) {
    return (
      <Cartao titulo="Link vencido" texto="Esse link não vale mais. Peça um novo e ele chega no seu e-mail.">
        <Link href="/esqueci-senha" className="botao">Pedir um link novo</Link>
        <Link href="/entrar" className="link">Voltar para entrar</Link>
      </Cartao>
    );
  }
  const primeira = novo === "1";
  return (
    <Cartao titulo={primeira ? "Crie sua senha" : "Senha nova"} texto={primeira ? "Falta só isso para você começar as aulas!" : "Escolha uma senha nova para entrar."}>
      <FormCriar token={token} />
    </Cartao>
  );
}
