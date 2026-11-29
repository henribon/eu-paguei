export const bytesParaBase64 = (bytes) =>
  btoa(Array.from(new Uint8Array(bytes), (byte) => String.fromCharCode(byte)).join(''));

export const base64ParaBytes = (texto) =>
  Uint8Array.from(atob(texto.replace(/\s/g, '')), (caractere) => caractere.charCodeAt(0));

export const textoParaBase64 = (texto) => bytesParaBase64(new TextEncoder().encode(texto));

export const base64ParaTexto = (texto) => new TextDecoder().decode(base64ParaBytes(texto));
