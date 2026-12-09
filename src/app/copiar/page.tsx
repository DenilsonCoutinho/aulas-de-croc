import type { Metadata } from "next";
import Link from "next/link";
import { decifrarAcesso } from "@/lib/copiar";
import { Cartao } from "../cartao";
import { CopiarDados } from "./copiar-dados";

export const metadata: Metadata = {
  title: "Seus dados de acesso · Aulas de Crochê",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function Copiar({ searchParams }: { searchParams: Promise<{ d?: string; c?: string }> }) {
  const { d, c } = await searchParams;
  const acesso = d ? decifrarAcesso(d) : null;
  if (!acesso) {
    return (
      <Cartao titulo="Link expirado" texto="Este link não vale mais. Entre com o e-mail e a senha do e-mail de acesso, ou peça uma senha nova.">
        <Link href="/entrar" className="botao">Ir para entrar</Link>
        <Link href="/esqueci-senha" className="link">Esqueci minha senha</Link>
      </Cartao>
    );
  }
  return (
    <Cartao titulo="Seus dados de acesso" texto="Toque em Copiar, ou entre direto sem digitar nada.">
      <CopiarDados email={acesso.email} senha={acesso.senha} destaque={c === "email" ? "email" : "senha"} />
    </Cartao>
  );
}
