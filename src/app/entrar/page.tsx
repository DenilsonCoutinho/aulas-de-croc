import type { Metadata } from "next";
import { Cartao } from "../cartao";
import { FormLogin } from "./form-login";

export const metadata: Metadata = { title: "Entrar · Aulas de Crochê" };

export default async function Entrar({ searchParams }: { searchParams: Promise<{ pronto?: string }> }) {
  const { pronto } = await searchParams;
  return (
    <Cartao titulo="Entrar nas aulas" texto="Use o e-mail da compra e a senha que você criou.">
      <FormLogin pronto={pronto === "1"} />
    </Cartao>
  );
}
