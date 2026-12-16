import { AcessoNegado, FalhaDeRede, SenhaInvalida } from '../dominio/erros.js';

export function mensagemDeErro(erro) {
  if (erro instanceof SenhaInvalida) return 'Senha incorreta.';
  if (erro instanceof AcessoNegado) return 'Acesso ao GitHub negado. O token pode ter expirado.';
  if (erro instanceof FalhaDeRede) return 'Sem conexão com o GitHub. Tente de novo.';
  if (erro instanceof RangeError) return erro.message;
  return 'Algo deu errado. Tente de novo.';
}

const plural = (quantidade, palavra) => `${quantidade} ${palavra}${Number(quantidade) === 1 ? '' : 's'}`;

export function descreverSituacao({ tipo, dias }) {
  if (tipo === 'paga') return 'Paga';
  if (tipo === 'atrasada') return `Atrasada há ${plural(-dias, 'dia')}`;
  if (tipo === 'proxima' && dias === 0) return 'Vence hoje';
  if (tipo === 'proxima' && dias === 1) return 'Vence amanhã';
  if (tipo === 'proxima') return `Vence em ${plural(dias, 'dia')}`;
  return '';
}
