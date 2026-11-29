import { COFRE } from './cofre.js';
import { CONFIG } from './config.js';
import { ArquivoNoGitHub } from './infra/github.js';
import { abrirCofre } from './seguranca/cofre.js';
import { RepositorioDeContas } from './servicos/repositorio.js';
import { TelaLogin } from './ui/login.js';
import { Painel } from './ui/painel.js';
import { encerrarPorInatividade } from './ui/sessao.js';

const sair = () => window.location.replace(window.location.pathname);

async function entrar(senha) {
  const token = await abrirCofre(senha, COFRE);
  const repositorio = new RepositorioDeContas(new ArquivoNoGitHub(CONFIG.repositorio, token));
  const dados = await repositorio.carregar();
  new Painel(document, repositorio, sair).mostrar(dados);
  encerrarPorInatividade(CONFIG.minutosDeSessao, sair);
}

function iniciar() {
  if (window.top !== window.self) return;
  new TelaLogin(document, entrar).mostrar(COFRE ? '' : 'App ainda não configurado.');
}

iniciar();
