const MILISSEGUNDOS_POR_DIA = 86_400_000;

export const chaveDoMes = (ano, mes) => `${ano}-${String(mes).padStart(2, '0')}`;

export function deslocarMes(ano, mes, delta) {
  const data = new Date(ano, mes - 1 + delta, 1);
  return { ano: data.getFullYear(), mes: data.getMonth() + 1 };
}

export function dataDeVencimento(dia, ano, mes) {
  const ultimoDia = new Date(ano, mes, 0).getDate();
  return new Date(ano, mes - 1, Math.min(dia, ultimoDia));
}

export const estaPaga = (dados, chave, id) => (dados.pagamentos[chave] ?? []).includes(id);

export function definirPagamento(dados, chave, id, pago) {
  const pagas = new Set(dados.pagamentos[chave] ?? []);
  if (pago) pagas.add(id);
  else pagas.delete(id);

  const pagamentos = { ...dados.pagamentos, [chave]: [...pagas].sort() };
  if (pagas.size === 0) delete pagamentos[chave];
  return { ...dados, pagamentos };
}

export function definirVencimento(dados, id, dia) {
  if (!Number.isInteger(dia) || dia < 1 || dia > 31) {
    throw new RangeError('O dia de vencimento deve estar entre 1 e 31.');
  }
  const contas = dados.contas.map((conta) => (conta.id === id ? { ...conta, vencimento: dia } : conta));
  return { ...dados, contas };
}

const inicioDoDia = (data) => new Date(data.getFullYear(), data.getMonth(), data.getDate());

const diasEntre = (de, ate) => Math.round((ate - de) / MILISSEGUNDOS_POR_DIA);

export function situacaoDaConta(dados, conta, ano, mes, hoje) {
  if (estaPaga(dados, chaveDoMes(ano, mes), conta.id)) return { tipo: 'paga' };

  const dias = diasEntre(inicioDoDia(hoje), dataDeVencimento(conta.vencimento, ano, mes));
  if (dias < 0) return { tipo: 'atrasada', dias };
  if (dias <= dados.antecedenciaDias) return { tipo: 'proxima', dias };
  return { tipo: 'aberta', dias };
}
