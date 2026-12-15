# Plano de estudos: aprendendo JavaScript com o EU PAGUEI

O objetivo é aprender JavaScript **lendo, executando e consertando** o código deste projeto,
com foco especial em **tipos**: como o JS decide o que é número, texto, objeto, `null`,
`undefined`, e onde isso causa bugs silenciosos.

## Como vamos trabalhar

> **O EU PAGUEI não é só exemplo: você vai melhorar o app de verdade.** Cada fase termina
> com uma tarefa "🔨 Mão na massa", que você implementa e commita.

1. **Você lê primeiro, eu explico depois.** Em cada fase você abre os arquivos indicados e tenta
   responder às perguntas sozinho. Depois me traz as respostas (ou as dúvidas).
2. **Bugs são consertados por você, à mão.** Eu dou pistas, não a solução. Se travar, peça a
   próxima pista.
3. **Tudo se prova executando.** Antes de afirmar "isso vira string", rode no laboratório e veja.
4. **Um commit por conserto**, com mensagem explicando o *porquê*.

## Curso + projeto juntos

Acompanhe o curso "The Complete JavaScript Course" (Udemy): assista à seção e, logo depois,
faça a fase do plano que usa o mesmo assunto. Comece pelas seções 02 e 03 antes da Fase 0.

| Seção do curso | Fase do plano | No EU PAGUEI |
|---|---|---|
| 02 e 03: Fundamentals | antes da Fase 0, e Fase 1 | tipos, `typeof`, operadores |
| 05: Developer Skills | qualquer momento (cedo) | debugger, como pesquisar erros |
| 08: How JavaScript Works (primitivos x objetos) | Fases 2 e 3 | coerção, referência x valor |
| 09: Modern Operators (ES6+) | Fase 3 | `...`, desestruturação, `??`, `Set` |
| 10: Functions | Fases 3 e 7 | arrow functions, closures (`sessao.js`) |
| 11: Arrays | Fase 3 | `map`, `includes`, `sort` (bug 3) |
| 12: Numbers, Dates, Timers | Fase 4 | `Date`, `setTimeout` |
| Seção de OOP / classes | Fase 5 | `class`, campos `#` |
| Seção de async / Promises | Fase 6 | `async`/`await`, `fetch` |
| 07: DOM Manipulation | Fase 7 | `login.js`, `painel.js` |

O acompanhamento ("onde parei" e diário) fica no Notion, na página
"JavaScript com o EU PAGUEI (curso + projeto)".

## O laboratório (onde você vai experimentar)

O app de verdade precisa de senha e de um token do GitHub. Para estudar, não precisamos disso:
as regras do app ficam em `js/dominio/contas.js` e rodam direto no Node.

Crie um arquivo `lab/treino.mjs` (fora do app):

```js
import * as contas from '../js/dominio/contas.js';

const dados = {
  inicio: '2026-01',
  antecedenciaDias: 3,
  contas: [
    { id: 'luz', nome: 'Luz', vencimento: 10 },
    { id: 'agua', nome: 'Água', vencimento: 31 },
  ],
  pagamentos: {},
};

console.log(contas.chaveDoMes(2026, 3));
console.log(typeof contas.chaveDoMes(2026, 3));
```

E rode:

```bash
node lab/treino.mjs
```

Ferramentas que você vai usar o tempo todo: `console.log`, `typeof`, `Array.isArray`,
`instanceof`, `Number.isInteger`, `Object.is` e o REPL do Node (`node` sem argumentos).

## Mapa do projeto

```
index.html            → a página: telas de login e painel, e o <template> de cada conta
js/app.js             → ponto de partida: liga todas as peças
js/config.js          → configurações (repositório, tempo de sessão)
js/dominio/           → REGRAS do negócio (puras, sem tela, sem rede)  ← começamos aqui
js/servicos/          → repositório: carregar/alterar os dados com nova tentativa em caso de conflito
js/infra/             → conversa com o mundo de fora (GitHub, base64)
js/seguranca/         → cofre: criptografia da senha/token
js/ui/                → telas: login, painel, mensagens, sessão
```

A ordem das fases vai **de dentro para fora**: primeiro funções puras, depois classes,
depois assincronia, rede e tela.

---

## Fase 0: preparação (1 dia)

- Abra o projeto no editor e leia `index.html` de cima a baixo.
- Crie o laboratório acima e faça ele imprimir algo.
- **Pergunta:** o `<script>` no `index.html` tem `type="module"`. O que isso muda? (Pesquise
  "ES modules" e me explique com suas palavras.)

**Pronto quando:** `node lab/treino.mjs` roda sem erro.

## Fase 1: os tipos primitivos (3 a 4 dias)

**Arquivo:** `js/dominio/contas.js` (as primeiras funções) e `js/config.js`

Conceitos: `number`, `string`, `boolean`, `undefined`, `null`, `bigint`, `symbol`; `typeof`;
template strings; `const` x `let`; arrow functions; `export`/`import`.

Exercícios:
1. O que `chaveDoMes(2026, 3)` retorna? E `chaveDoMes('2026', '3')`? E `chaveDoMes(2026, 3.5)`?
   Rode e explique cada resultado.
2. Por que `String(mes).padStart(2, '0')` precisa do `String(...)`? Tente sem ele.
3. Em `contas.js` aparece `86_400_000`. O que significa o `_`? É um tipo diferente?
4. Rode no REPL e explique: `'5' + 1`, `'5' - 1`, `'5' * '2'`, `[] + []`, `1 + null`, `1 + undefined`.
5. `typeof null` dá o quê? Por que isso é considerado um erro histórico da linguagem?

**Pronto quando:** você consegue prever o resultado do exercício 4 **antes** de rodar.

## Fase 2: comparação e coerção (3 a 4 dias)

**Arquivos:** `js/dominio/contas.js` (`estaPaga`, `situacaoDaConta`) e `js/ui/painel.js` (`mostrar`)

Conceitos: `==` x `===`; valores *truthy* e *falsy*; `NaN`; comparação de strings com `<`;
`??` x `||`; `Number()` x `parseInt()`.

Exercícios:
1. `painel.js` compara `chaveDeHoje < dados.inicio`: são duas **strings**. Como o JS compara
   strings com `<`? Por que funciona com `'2026-03' < '2026-11'`? Em que formato de `inicio`
   isso quebraria?
2. Qual a diferença entre `dados.pagamentos[chave] ?? []` e `dados.pagamentos[chave] || []`?
   Existe algum valor em que os dois se comportam diferente?
3. Rode `NaN === NaN`, `Number('')`, `Number(' 12 ')`, `Number('12abc')`, `parseInt('12abc')`.
4. Quais destes são falsy: `0`, `'0'`, `''`, `' '`, `[]`, `{}`, `null`, `NaN`?

🐞 **Caça ao bug 1 (tipos que não batem):**
Rode `estaPaga({ pagamentos: { '2026-12': ['10'] } }, '2026-12', 10)`. Qual o resultado e por
quê? Em que situação real do app isso poderia acontecer?
*Pista 1:* que comparação o `includes` usa?

🐞 **Caça ao bug 2 (o dado que não existe):**
Chame `situacaoDaConta` com um `dados` **sem** o campo `antecedenciaDias`, para uma conta que
vence amanhã. Qual o resultado? Qual deveria ser?
*Pista 1:* quanto vale `1 <= undefined`? Por quê?
*Desafio:* decida você onde o conserto deve ficar (validar ao carregar? valor padrão?) e justifique.

## Fase 3: objetos e arrays (4 a 5 dias)

**Arquivo:** `js/dominio/contas.js` (`definirPagamento`, `definirVencimento`)

Conceitos: objetos x primitivos (referência x valor); *spread* (`...`); desestruturação;
`map`, `filter`, `includes`, `sort`; `Set`; imutabilidade.

Exercícios:
1. `definirPagamento` **não altera** o `dados` recebido, ele devolve um novo. Prove isso no
   laboratório comparando o objeto antes e depois. Por que o projeto escolheu fazer assim?
2. O spread `{ ...dados }` copia tudo? Altere `copia.contas[0].nome` e veja o que acontece com
   o original. Explique "cópia rasa" (*shallow copy*).
3. Por que usar um `Set` em vez de um array em `definirPagamento`?
4. O que `[...pagas]` faz com um `Set`?

🐞 **Caça ao bug 3 (ordenação):**
Rode `[2, 10, 1].sort()`. Agora olhe o `.sort()` dentro de `definirPagamento`. Hoje os ids são
textos (`'luz'`, `'agua'`), então está tudo bem... mas e se algum dia forem números?
*Pista 1:* o que o `sort()` sem argumento faz com cada elemento antes de comparar?
*Desafio:* escreva uma ordenação que funcione para os dois casos.

## Fase 4: datas (3 dias)

**Arquivo:** `js/dominio/contas.js` (`deslocarMes`, `dataDeVencimento`, `diasEntre`)

Conceitos: o objeto `Date`; meses começando em **0**; *overflow* de datas; `valueOf()`;
subtração de datas.

Exercícios:
1. Por que `new Date(ano, mes - 1 + delta, 1)` funciona até quando `mes - 1 + delta` vale 12 ou -1?
2. `new Date(ano, mes, 0)` é um truque. O que ele devolve e por quê?
3. Em `diasEntre`, `ate - de` subtrai dois **objetos**. Por que isso dá um número? O que dá
   `ate + de`? (Relacione com a Fase 1.)
4. Por que existe o `Math.round` ali? Pesquise "horário de verão" e o que acontece com um dia que
   tem 23 horas.
5. Teste: uma conta com vencimento no dia 31 em fevereiro. O que acontece? Está certo?

## Fase 5: classes, privacidade e erros (4 dias)

**Arquivos:** `js/dominio/erros.js`, `js/servicos/repositorio.js`, `js/ui/mensagens.js`

Conceitos: `class`, `constructor`, campos privados (`#`), getters (`get`), herança (`extends`),
`throw`/`try`/`catch`/`finally`, `instanceof`.

Exercícios:
1. `erros.js` tem 4 classes vazias. Para que servem, se não têm nada dentro?
2. Tente acessar `repositorio.#dados` de fora da classe. O que acontece? É erro de execução ou
   de sintaxe?
3. Em `mensagens.js`, por que a ordem dos `if (erro instanceof ...)` importa? (Dica: `RangeError`
   e `Error`.)
4. Em `definirVencimento`, a validação usa `Number.isInteger(dia)`. Teste com `10`, `10.0`,
   `'10'`, `NaN` e `Infinity`.

🐞 **Caça ao bug 4 (entrada do usuário):**
No painel, o campo do dia faz `Number(dia.value)`. O que acontece se o usuário **apagar** o
número e sair do campo? Siga o caminho do valor até a mensagem que aparece na tela.
É um bug ou o comportamento correto? Defenda sua resposta.

## Fase 6: assincronia (5 dias)

**Arquivos:** `js/servicos/repositorio.js`, `js/infra/github.js`, `js/app.js`

Conceitos: `Promise`; `async`/`await`; `fetch`; o tipo `Response`; JSON (`JSON.parse`/
`JSON.stringify`); laço com nova tentativa.

Exercícios:
1. O que uma função `async` **sempre** retorna, mesmo quando você escreve `return 5`?
2. Leia `alterar()` no repositório e desenhe num papel o que acontece em 1, 2 e 3 conflitos.
3. Por que `alterar` recebe uma **função** (`transformar`) e não os dados prontos?
4. `JSON.parse` devolve objetos sem nenhuma garantia de tipo. Que campos o app *supõe* que
   existem em `dados.json`? Liste todos (procure por `dados.` no código).
5. No laboratório, simule um "arquivo falso" com `ler()` e `salvar()` e use o
   `RepositorioDeContas` de verdade com ele. Faça o `salvar` lançar `ConflitoDeVersao` uma vez.

**Desafio da fase:** escreva uma função `validarDados(dados)` que confere os tipos de tudo o que
você listou no exercício 4 e lança um erro claro se algo estiver errado.

## Fase 7: navegador e DOM (4 dias)

**Arquivos:** `index.html`, `js/ui/login.js`, `js/ui/painel.js`, `js/ui/sessao.js`

Conceitos: `document`, `getElementById`, `querySelector`, `<template>` e `cloneNode`, eventos
(`addEventListener`), `textContent` x `innerHTML` (segurança!), `dataset`, `hidden`, `inert`;
`setTimeout`/`clearTimeout`; *closures*.

Exercícios:
1. Por que o código usa `textContent` e nunca `innerHTML` para o nome da conta?
2. Em `sessao.js`, a variável `temporizador` é compartilhada por quem? Explique *closure* com
   esse exemplo.
3. O valor de `input.value` é sempre de que tipo, mesmo num `<input type="number">`?
4. O `index.html` tem uma `Content-Security-Policy`. Leia linha por linha e explique o que cada
   parte bloqueia.

## Fase 8: projeto final (aberto)

Escolha uma melhoria e implemente do começo ao fim, com commit:
- adicionar/remover contas pela tela;
- mostrar o total de contas pagas no mês;
- um "modo demonstração" com dados falsos, sem precisar de senha;
- testes automáticos para `js/dominio/contas.js` usando `node --test`.

Depois disso, o próximo passo natural é ver o mesmo código com **JSDoc** (`// @ts-check`) e
depois **TypeScript**, para que os bugs das fases 2 e 3 sejam pegos *antes* de rodar.

---

## 🔨 Mão na massa: melhorias reais no app

Cada fase termina com uma melhoria que você implementa no EU PAGUEI. O tutor orienta e
revisa, mas quem escreve o código é você.

| Fase | Melhoria no app |
|------|-----------------|
| 1 | Criar o laboratório (`lab/treino.mjs`) e um arquivo de dados de exemplo (`lab/dados-exemplo.json`) |
| 2 | Consertar os bugs 1 e 2 |
| 3 | Consertar o bug 3 e criar a função `adicionarConta(dados, conta)` no domínio |
| 4 | Criar `resumoDoMes(dados, ano, mes)`: quantas contas pagas, abertas e atrasadas |
| 5 | Decidir e implementar o comportamento do bug 4 (dia vazio), com mensagem clara ao usuário |
| 6 | Escrever `validarDados` e usá-la ao carregar o arquivo do GitHub |
| 7 | Na tela: mostrar o resumo do mês e permitir adicionar uma conta nova |
| 8 | Testes automáticos com `node --test` e um modo demonstração sem senha |

---

## Ritmo sugerido

| Semana | Fases | Entrega |
|--------|-------|---------|
| 1 | 0, 1 | laboratório rodando + respostas da Fase 1 |
| 2 | 2 | bugs 1 e 2 consertados por você |
| 3 | 3, 4 | bug 3 consertado + perguntas de datas |
| 4 | 5 | bug 4 analisado |
| 5 | 6 | `validarDados` funcionando |
| 6 | 7 | respostas sobre DOM e segurança |
| 7+ | 8 | projeto final |

## Diário de bordo

O diário fica no Notion, na página "JavaScript com o EU PAGUEI (curso + projeto)".
