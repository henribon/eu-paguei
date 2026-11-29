import { SenhaInvalida } from '../dominio/erros.js';
import { base64ParaBytes, bytesParaBase64 } from '../infra/base64.js';

const ITERACOES_PADRAO = 1_000_000;
const BYTES_DE_SAL = 16;
const BYTES_DE_IV = 12;

async function derivarChave(senha, sal, iteracoes, usos) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: iteracoes },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    usos,
  );
}

export async function fecharCofre(segredo, senha, iteracoes = ITERACOES_PADRAO) {
  const sal = crypto.getRandomValues(new Uint8Array(BYTES_DE_SAL));
  const iv = crypto.getRandomValues(new Uint8Array(BYTES_DE_IV));
  const chave = await derivarChave(senha, sal, iteracoes, ['encrypt']);
  const cifra = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chave, new TextEncoder().encode(segredo));
  return { iteracoes, sal: bytesParaBase64(sal), iv: bytesParaBase64(iv), cifra: bytesParaBase64(cifra) };
}

export async function abrirCofre(senha, cofre) {
  const chave = await derivarChave(senha, base64ParaBytes(cofre.sal), cofre.iteracoes, ['decrypt']);
  try {
    const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ParaBytes(cofre.iv) }, chave, base64ParaBytes(cofre.cifra));
    return new TextDecoder().decode(claro);
  } catch {
    throw new SenhaInvalida();
  }
}
