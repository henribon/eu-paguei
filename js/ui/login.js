import { mensagemDeErro } from './mensagens.js';

export class TelaLogin {
  #secao;
  #formulario;
  #senha;
  #botao;
  #erro;
  #aoEntrar;

  constructor(documento, aoEntrar) {
    this.#secao = documento.getElementById('tela-login');
    this.#formulario = documento.getElementById('form-login');
    this.#senha = documento.getElementById('senha');
    this.#botao = this.#formulario.querySelector('button');
    this.#erro = documento.getElementById('erro-login');
    this.#aoEntrar = aoEntrar;
    this.#formulario.addEventListener('submit', (evento) => this.#enviar(evento));
  }

  mostrar(aviso = '') {
    this.#secao.hidden = false;
    this.#erro.textContent = aviso;
    this.#botao.disabled = Boolean(aviso);
    this.#senha.focus();
  }

  esconder() {
    this.#senha.value = '';
    this.#secao.hidden = true;
  }

  async #enviar(evento) {
    evento.preventDefault();
    this.#definirOcupado(true);
    try {
      await this.#aoEntrar(this.#senha.value);
      this.esconder();
    } catch (erro) {
      this.#erro.textContent = mensagemDeErro(erro);
      this.#senha.select();
    } finally {
      this.#definirOcupado(false);
    }
  }

  #definirOcupado(ocupado) {
    this.#botao.disabled = ocupado;
    this.#botao.textContent = ocupado ? 'Entrando…' : 'Entrar';
    if (ocupado) this.#erro.textContent = '';
  }
}
