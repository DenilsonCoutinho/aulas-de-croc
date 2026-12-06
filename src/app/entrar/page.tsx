import type { Metadata } from "next";
import { Cartao } from "../cartao";
import { FormLogin } from "./form-login";

export const metadata: Metadata = { title: "Entrar · Aulas de Crochê" };

export default function Entrar() {
  return (
    <Cartao titulo="Entrar nas aulas" texto="Use o e-mail da compra e a senha que enviamos para você.">
      <FormLogin />
    </Cartao>
  );
}
