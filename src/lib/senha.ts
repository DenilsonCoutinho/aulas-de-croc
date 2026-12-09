import { randomInt } from "node:crypto";

// Palavras do crochê, sem acento e sem letras que confundem.
const PALAVRAS = [
  "linha", "agulha", "novelo", "ponto", "laco", "flor", "renda",
  "trama", "barbante", "bico", "malha", "rosa", "cesto", "tapete", "manta",
  "touca", "bolsa", "sousplat", "girassol", "margarida", "pipoca", "leque", "concha",
];

/** Gera uma senha fácil de digitar no celular, ex.: "novelo4521" (sem hífen: um toque duplo seleciona a senha inteira). */
export function gerarSenha(): string {
  return `${PALAVRAS[randomInt(PALAVRAS.length)]}${randomInt(1000, 10000)}`;
}
