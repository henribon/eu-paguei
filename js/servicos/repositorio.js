import { ConflitoDeVersao } from '../dominio/erros.js';

const TENTATIVAS = 3;

export class RepositorioDeContas {
  #arquivo;
  #dados;
  #sha;

  constructor(arquivo) {
    this.#arquivo = arquivo;
  }

  async carregar() {
    const { conteudo, sha } = await this.#arquivo.ler();
    this.#dados = conteudo;
    this.#sha = sha;
    return conteudo;
  }

  async alterar(transformar, mensagem) {
    for (let tentativa = 1; ; tentativa += 1) {
      try {
        return await this.#gravar(transformar(this.#dados), mensagem);
      } catch (erro) {
        if (!(erro instanceof ConflitoDeVersao) || tentativa === TENTATIVAS) throw erro;
        await this.carregar();
      }
    }
  }

  async #gravar(novosDados, mensagem) {
    this.#sha = await this.#arquivo.salvar(novosDados, this.#sha, mensagem);
    this.#dados = novosDados;
    return novosDados;
  }
}
