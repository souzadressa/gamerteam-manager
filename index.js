// GamerTeam Manager
// Projeto final do curso "Lógica de Programação com Javascript"
// Programa Trilhas Inova - Trilha Desenvolvimento Frontend
//
// Sistema de console para gerenciar jogadores de um time de e-sports:
// cadastrar, listar, buscar, atualizar, remover e gerar estatísticas.
// Conceitos aplicados: variáveis, condicionais, laços, arrays, objetos,
// funções e métodos de array (push, forEach, find, filter, findIndex,
// splice, reduce).

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Array principal de jogadores
const jogadores = [];

// Contador para gerar ids únicos, mesmo após remoções
let proximoId = 1;

// Função auxiliar para ler a entrada do usuário no terminal
function perguntar(pergunta) {
  return new Promise((resolve) => {
    rl.question(pergunta, (resposta) => resolve(resposta.trim()));
  });
}

// 1. Cadastrar jogador
async function cadastrarJogador() {
  console.log("\n--- Cadastrar jogador ---");

  const nome = await perguntar("Nome: ");
  if (nome === "") {
    console.log("Nome não pode ser vazio. Cadastro cancelado.");
    return;
  }

  const idadeTexto = await perguntar("Idade: ");
  const idade = Number(idadeTexto);
  if (isNaN(idade) || idade <= 0) {
    console.log("Idade inválida. Cadastro cancelado.");
    return;
  }

  const jogo = await perguntar("Jogo (ex.: Valorant, League of Legends, CS2): ");
  if (jogo === "") {
    console.log("Jogo não pode ser vazio. Cadastro cancelado.");
    return;
  }

  const nivel = await perguntar("Nível (iniciante/intermediário/avançado): ");
  if (nivel === "") {
    console.log("Nível não pode ser vazio. Cadastro cancelado.");
    return;
  }

  const pontuacaoTexto = await perguntar("Pontuação: ");
  const pontuacao = Number(pontuacaoTexto);
  if (isNaN(pontuacao) || pontuacao < 0) {
    console.log("Pontuação inválida. Cadastro cancelado.");
    return;
  }

  const jogador = {
    id: proximoId,
    nome: nome,
    idade: idade,
    jogo: jogo,
    nivel: nivel,
    pontuacao: pontuacao,
  };

  jogadores.push(jogador);
  proximoId++;

  console.log(`Jogador ${jogador.nome} cadastrado com sucesso! ID: ${jogador.id}`);
}

// Função auxiliar para exibir um jogador formatado
function exibirJogador(jogador) {
  console.log(
    `ID: ${jogador.id} | Nome: ${jogador.nome} | Idade: ${jogador.idade} | ` +
      `Jogo: ${jogador.jogo} | Nível: ${jogador.nivel} | Pontuação: ${jogador.pontuacao}`
  );
}

// 2. Listar jogadores
function listarJogadores() {
  console.log("\n--- Lista de jogadores ---");

  if (jogadores.length === 0) {
    console.log("Não há jogadores cadastrados.");
    return;
  }

  jogadores.forEach((jogador) => {
    exibirJogador(jogador);
  });
}

// 3. Buscar jogador
async function buscarJogador() {
  console.log("\n--- Buscar jogador ---");

  if (jogadores.length === 0) {
    console.log("Não há jogadores cadastrados.");
    return;
  }

  const termo = await perguntar("Digite o nome ou o ID do jogador: ");

  const encontrados = jogadores.filter((jogador) => {
    const nomeCorresponde = jogador.nome
      .toLowerCase()
      .includes(termo.toLowerCase());
    const idCorresponde = jogador.id === Number(termo);
    return nomeCorresponde || idCorresponde;
  });

  if (encontrados.length === 0) {
    console.log("Nenhum jogador encontrado.");
    return;
  }

  encontrados.forEach((jogador) => {
    exibirJogador(jogador);
  });
}

// 4. Atualizar jogador
async function atualizarJogador() {
  console.log("\n--- Atualizar jogador ---");

  if (jogadores.length === 0) {
    console.log("Não há jogadores cadastrados.");
    return;
  }

  const idTexto = await perguntar("Digite o ID do jogador que deseja atualizar: ");
  const id = Number(idTexto);

  const jogador = jogadores.find((item) => item.id === id);

  if (!jogador) {
    console.log("Jogador não encontrado.");
    return;
  }

  console.log("Dados atuais:");
  exibirJogador(jogador);
  console.log("Digite os novos dados (pressione Enter para manter o atual):");

  const nome = await perguntar(`Nome (${jogador.nome}): `);
  if (nome !== "") {
    jogador.nome = nome;
  }

  const idadeTexto = await perguntar(`Idade (${jogador.idade}): `);
  if (idadeTexto !== "") {
    const idade = Number(idadeTexto);
    if (!isNaN(idade) && idade > 0) {
      jogador.idade = idade;
    } else {
      console.log("Idade inválida, valor mantido.");
    }
  }

  const jogo = await perguntar(`Jogo (${jogador.jogo}): `);
  if (jogo !== "") {
    jogador.jogo = jogo;
  }

  const nivel = await perguntar(`Nível (${jogador.nivel}): `);
  if (nivel !== "") {
    jogador.nivel = nivel;
  }

  const pontuacaoTexto = await perguntar(`Pontuação (${jogador.pontuacao}): `);
  if (pontuacaoTexto !== "") {
    const pontuacao = Number(pontuacaoTexto);
    if (!isNaN(pontuacao) && pontuacao >= 0) {
      jogador.pontuacao = pontuacao;
    } else {
      console.log("Pontuação inválida, valor mantido.");
    }
  }

  console.log("Jogador atualizado com sucesso!");
  exibirJogador(jogador);
}

// 5. Remover jogador
async function removerJogador() {
  console.log("\n--- Remover jogador ---");

  if (jogadores.length === 0) {
    console.log("Não há jogadores cadastrados.");
    return;
  }

  const idTexto = await perguntar("Digite o ID do jogador que deseja remover: ");
  const id = Number(idTexto);

  const indice = jogadores.findIndex((jogador) => jogador.id === id);

  if (indice === -1) {
    console.log("Jogador não encontrado.");
    return;
  }

  const removido = jogadores.splice(indice, 1)[0];
  console.log(`Jogador ${removido.nome} removido com sucesso!`);
}

// 6. Estatísticas
function estatisticas() {
  console.log("\n--- Estatísticas ---");

  if (jogadores.length === 0) {
    console.log("Não há jogadores cadastrados.");
    return;
  }

  const total = jogadores.length;

  const somaIdades = jogadores.reduce((soma, jogador) => soma + jogador.idade, 0);
  const mediaIdade = somaIdades / total;

  const somaPontuacoes = jogadores.reduce(
    (soma, jogador) => soma + jogador.pontuacao,
    0
  );
  const mediaPontuacao = somaPontuacoes / total;

  const maiorPontuacao = jogadores.reduce((maior, jogador) => {
    return jogador.pontuacao > maior.pontuacao ? jogador : maior;
  });

  console.log(`Total de jogadores: ${total}`);
  console.log(`Média de idade: ${mediaIdade.toFixed(1)} anos`);
  console.log(`Média de pontuação: ${mediaPontuacao.toFixed(1)}`);
  console.log(
    `Jogador com maior pontuação: ${maiorPontuacao.nome} (${maiorPontuacao.pontuacao} pontos)`
  );

  // Distribuição por jogo
  const porJogo = jogadores.reduce((contagem, jogador) => {
    contagem[jogador.jogo] = (contagem[jogador.jogo] || 0) + 1;
    return contagem;
  }, {});

  console.log("Jogadores por jogo:");
  for (const jogo in porJogo) {
    console.log(`- ${jogo}: ${porJogo[jogo]}`);
  }

  // Distribuição por nível
  const porNivel = jogadores.reduce((contagem, jogador) => {
    contagem[jogador.nivel] = (contagem[jogador.nivel] || 0) + 1;
    return contagem;
  }, {});

  console.log("Jogadores por nível:");
  for (const nivel in porNivel) {
    console.log(`- ${nivel}: ${porNivel[nivel]}`);
  }
}

// Menu principal
async function menu() {
  let opcao = "";

  while (opcao !== "0") {
    console.log("\n=== GamerTeam Manager ===");
    console.log("1. Cadastrar jogador");
    console.log("2. Listar jogadores");
    console.log("3. Buscar jogador");
    console.log("4. Atualizar jogador");
    console.log("5. Remover jogador");
    console.log("6. Estatísticas");
    console.log("0. Sair");

    opcao = await perguntar("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await cadastrarJogador();
        break;
      case "2":
        listarJogadores();
        break;
      case "3":
        await buscarJogador();
        break;
      case "4":
        await atualizarJogador();
        break;
      case "5":
        await removerJogador();
        break;
      case "6":
        estatisticas();
        break;
      case "0":
        console.log("Encerrando o GamerTeam Manager. Até logo!");
        break;
      default:
        console.log("Opção inválida. Tente novamente.");
        break;
    }
  }

  rl.close();
}

menu();
