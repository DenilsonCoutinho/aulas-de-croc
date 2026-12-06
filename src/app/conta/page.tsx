import type { Metadata } from "next";
import Link from "next/link";
import { getUsuario } from "@/lib/sessao";
import { Cartao } from "../cartao";
import { BotaoSair, FormSenha } from "./forms";

export const metadata: Metadata = { title: "Conta · Aulas de Crochê" };

export default async function Conta() {
  const u = await getUsuario();
  return (
    <Cartao titulo="Minha conta" texto={u.email}>
      <FormSenha />
      <hr className="sep" />
      <BotaoSair />
      <Link href="/" className="link">Voltar para as aulas</Link>
    </Cartao>
  );
}
