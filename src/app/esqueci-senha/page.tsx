import type { Metadata } from "next";
import { Cartao } from "../cartao";
import { FormEsqueci } from "./form-esqueci";

export const metadata: Metadata = { title: "Esqueci a senha · Aulas de Crochê" };

export default function EsqueciSenha() {
  return (
    <Cartao titulo="Esqueci minha senha" texto="Digite o e-mail da compra. Vamos mandar um link para você escolher uma senha nova.">
      <FormEsqueci />
    </Cartao>
  );
}
