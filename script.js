const equipe = [
  { nome: "Fallen", funcao: "Atirador", pontuacao: 2500 },
  { nome: "Taco", funcao: "Suporte", pontuacao: 1800 },
  { nome: "Fer", funcao: "Iniciador", pontuacao: 2100 }
];

// Mostra a mensagem no console (terminal) e na tela
function mostrar(mensagem) {
  console.log(mensagem);
  alert(mensagem);
}

function lerNumero(mensagem) {
  const texto = prompt(mensagem);
  if (texto === null || texto.trim() === "") return null;
  const numero = Number(texto.replace(",", "."));
  return Number.isFinite(numero) && numero >= 0 ? numero : null;
}

// Busca linear: olha jogador por jogador
function encontrarJogador(nome) {
  for (let i = 0; i < equipe.length; i++) {
    if (equipe[i].nome.toLowerCase() === nome.trim().toLowerCase()) {
      return equipe[i];
    }
  }
  return null;
}

function cadastrarJogador() {
  const nome = (prompt("Nome do jogador:") || "").trim();
  if (!nome) return alert("Nome inválido.");
  if (encontrarJogador(nome)) return alert("Esse jogador já está cadastrado.");

  const funcao = (prompt("Função do jogador:") || "").trim();
  if (!funcao) return alert("Função inválida.");

  const pontos = lerNumero("Pontuação:");
  if (pontos === null) return alert("Pontuação inválida.");

  equipe.push({ nome: nome, funcao: funcao, pontuacao: pontos });
  alert("Jogador cadastrado!");
}

function listarJogadores() {
  if (equipe.length === 0) return alert("Nenhum jogador cadastrado.");
  let lista = "";
  for (let i = 0; i < equipe.length; i++) {
    lista += `${equipe[i].nome}: ${equipe[i].pontuacao} pontos\n`;
  }
  alert(lista);
}

function exibirMedia() {
  if (equipe.length === 0) return alert("Nenhum jogador cadastrado.");
  let soma = 0;
  for (let i = 0; i < equipe.length; i++) {
    soma += equipe[i].pontuacao;
  }
  alert(`Média da equipe: ${(soma / equipe.length).toFixed(2)}`);
}

function buscarJogador() {
  const nome = prompt("Qual o nome do jogador?") || "";
  console.log("Buscando por: " + nome + "...");
  const jogador = encontrarJogador(nome);
  if (!jogador) return mostrar("O jogador " + nome + " não faz parte da nossa equipe.");
  mostrar("JOGADOR ENCONTRADO!\nNome: " + jogador.nome + " | Pontos: " + jogador.pontuacao);
}

function atualizarPontuacao() {
  console.log("--- ATUALIZAÇÃO DE RANKING ---");
  const nome = prompt("Qual o nome do jogador que você quer atualizar?") || "";
  const jogadorAtual = encontrarJogador(nome); // usa o loop for da busca
  if (!jogadorAtual) return mostrar("ERRO: jogador não encontrado.");

  const pontosNovos = lerNumero("Quantos pontos ele ganhou?");
  if (pontosNovos === null) return mostrar("ERRO: valor inválido.");

  jogadorAtual.pontuacao += pontosNovos;
  mostrar(`SUCESSO! A pontuação de ${jogadorAtual.nome} subiu para ${jogadorAtual.pontuacao} pontos!`);
}

function menu() {
  let opcao;
  do {
    opcao = prompt(
      "1 - Cadastrar jogador\n2 - Listar equipe\n3 - Média da equipe\n" +
      "4 - Buscar jogador\n5 - Atualizar pontos\n0 - Sair"
    );
    if (opcao === null || opcao === "0") break;

    switch (opcao) {
      case "1": cadastrarJogador(); break;
      case "2": listarJogadores(); break;
      case "3": exibirMedia(); break;
      case "4": buscarJogador(); break;
      case "5": atualizarPontuacao(); break;
      default: alert("Opção inválida.");
    }
  } while (true);
}
