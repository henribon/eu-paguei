import { AcessoNegado, ConflitoDeVersao, FalhaDeRede } from '../dominio/erros.js';
import { base64ParaTexto, textoParaBase64 } from './base64.js';

const API = 'https://api.github.com';
const STATUS_SEM_ACESSO = new Set([401, 403, 404]);
const STATUS_DE_CONFLITO = new Set([409, 422]);

const caminhoCodificado = (caminho) => caminho.split('/').map(encodeURIComponent).join('/');

export class ArquivoNoGitHub {
  #endereco;
  #ramo;
  #token;

  constructor({ dono, nome, ramo, arquivo }, token) {
    this.#endereco = `${API}/repos/${encodeURIComponent(dono)}/${encodeURIComponent(nome)}/contents/${caminhoCodificado(arquivo)}`;
    this.#ramo = ramo;
    this.#token = token;
  }

  async ler() {
    const resposta = await this.#requisitar(`${this.#endereco}?ref=${encodeURIComponent(this.#ramo)}`);
    const corpo = await resposta.json();
    return { conteudo: JSON.parse(base64ParaTexto(corpo.content)), sha: corpo.sha };
  }

  async salvar(conteudo, sha, mensagem) {
    const resposta = await this.#requisitar(this.#endereco, {
      method: 'PUT',
      body: JSON.stringify({
        message: mensagem,
        content: textoParaBase64(`${JSON.stringify(conteudo, null, 2)}\n`),
        sha,
        branch: this.#ramo,
      }),
    });
    const corpo = await resposta.json();
    return corpo.content.sha;
  }

  async #requisitar(url, opcoes = {}) {
    const resposta = await this.#buscar(url, opcoes);
    if (resposta.ok) return resposta;
    if (STATUS_SEM_ACESSO.has(resposta.status)) throw new AcessoNegado();
    if (STATUS_DE_CONFLITO.has(resposta.status)) throw new ConflitoDeVersao();
    throw new FalhaDeRede();
  }

  async #buscar(url, opcoes) {
    try {
      return await fetch(url, {
        ...opcoes,
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        headers: {
          Accept: 'application/vnd.github+json',
          Authorization: `Bearer ${this.#token}`,
          'X-GitHub-Api-Version': '2022-11-28',
        },
      });
    } catch {
      throw new FalhaDeRede();
    }
  }
}
