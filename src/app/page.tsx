import { MODULOS } from "@/content/aulas";
import { carregarEstado } from "@/lib/estado";
import { getUsuario } from "@/lib/sessao";
import { AulasApp } from "./aulas-app";

export const dynamic = "force-dynamic";

export default async function Inicio() {
  const u = await getUsuario();
  const estado = await carregarEstado(u.id);
  return <AulasApp modulos={MODULOS} estado={estado} nome={u.nome} />;
}
