import {
  chaveDoMes,
  definirPagamento,
  definirVencimento,
  deslocarMes,
  estaPaga,
  situacaoDaConta,
} from '../dominio/contas.js';
import { descreverSituacao, mensagemDeErro } from './mensagens.js';

const formatoDoMes = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });

export class Painel {
  #documento;
  #repositorio;
  #elementos;
  #dados;
  #ano;
  #mes;

  constructor(documento, repositorio, aoSair) {
    this.#documento = documento;
    this.#repositorio = repositorio;
    this.#elementos = {
      secao: documento.getElementById('tela-painel'),
      titulo: documento.getElementById('titulo-mes'),
      lista: documento.getElementById('lista-contas'),
      status: documento.getElementById('status'),
      anterior: documento.getElementById('mes-anterior'),
      seguinte: documento.getElementById('mes-seguinte'),
      modelo: documento.getElementById('modelo-conta'),
    };
    this.#elementos.anterior.addEventListener('click', () => this.#navegar(-1));
    this.#elementos.seguinte.addEventListener('click', () => this.#navegar(1));
    documento.getElementById('sair').addEventListener('click', aoSair);
  }

  mostrar(dados) {
    const hoje = new Date();
    const chaveDeHoje = chaveDoMes(hoje.getFullYear(), hoje.getMonth() + 1);
    const [ano, mes] = (chaveDeHoje < dados.inicio ? dados.inicio : chaveDeHoje).split('-').map(Number);
    this.#dados = dados;
    this.#ano = ano;
    this.#mes = mes;
    this.#elementos.secao.hidden = false;
    this.#renderizar();
  }

  get #chave() {
    return chaveDoMes(this.#ano, this.#mes);
  }

  #navegar(delta) {
    ({ ano: this.#ano, mes: this.#mes } = deslocarMes(this.#ano, this.#mes, delta));
    this.#elementos.status.textContent = '';
    this.#renderizar();
  }

  #renderizar() {
    const { titulo, lista, anterior } = this.#elementos;
    titulo.textContent = formatoDoMes.format(new Date(this.#ano, this.#mes - 1, 1));
    anterior.disabled = this.#chave <= this.#dados.inicio;
    lista.replaceChildren(...this.#dados.contas.map((conta) => this.#criarItem(conta)));
  }

  #criarItem(conta) {
    const item = this.#elementos.modelo.content.firstElementChild.cloneNode(true);
    const caixa = item.querySelector('input[type="checkbox"]');
    const dia = item.querySelector('input[type="number"]');
    const situacao = item.querySelector('.situacao');
    const estado = situacaoDaConta(this.#dados, conta, this.#ano, this.#mes, new Date());

    item.querySelector('.nome').textContent = conta.nome;
    caixa.checked = estaPaga(this.#dados, this.#chave, conta.id);
    situacao.textContent = descreverSituacao(estado);
    situacao.dataset.tipo = estado.tipo;
    dia.value = conta.vencimento;
    dia.setAttribute('aria-label', `Dia de vencimento de ${conta.nome}`);

    caixa.addEventListener('change', () => this.#marcar(conta, caixa.checked));
    dia.addEventListener('change', () => this.#mudarVencimento(conta, Number(dia.value)));
    return item;
  }

  #marcar(conta, pago) {
    const chave = this.#chave;
    const acao = pago ? 'paga' : 'em aberto';
    return this.#salvar(
      (dados) => definirPagamento(dados, chave, conta.id, pago),
      `${conta.nome} ${acao} em ${chave}`,
    );
  }

  #mudarVencimento(conta, dia) {
    return this.#salvar(
      (dados) => definirVencimento(dados, conta.id, dia),
      `${conta.nome} vence no dia ${dia}`,
    );
  }

  async #salvar(transformar, mensagem) {
    const { lista, status } = this.#elementos;
    lista.inert = true;
    status.textContent = 'Salvando…';
    try {
      this.#dados = await this.#repositorio.alterar(transformar, mensagem);
      status.textContent = 'Salvo';
    } catch (erro) {
      status.textContent = mensagemDeErro(erro);
    } finally {
      lista.inert = false;
      this.#renderizar();
    }
  }
}
