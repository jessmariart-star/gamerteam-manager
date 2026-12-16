const equipe = [
  { nome: "Fallen", funcao: "Atirador", pontuacao: 2500 },
  { nome: "Taco", funcao: "Suporte", pontuacao: 1800 },
  { nome: "Fer", funcao: "Iniciador", pontuacao: 2100 }
];

// Mostra a mensagem no console e na tela, e atualiza o ranking
function mostrar(mensagem) {
  console.log(mensagem);
  document.getElementById("aviso").textContent = mensagem;
  desenharRanking();
}

function desenharRanking() {
  const lista = document.getElementById("ranking");
  lista.innerHTML = "";
  const ordenada = [...equipe].sort((x, y) => y.pontuacao - x.pontuacao);
  for (let i = 0; i < ordenada.length; i++) {
    const item = document.createElement("li");
    item.textContent = `${ordenada[i].nome} (${ordenada[i].funcao}): ${ordenada[i].pontuacao} pontos`;
    lista.appendChild(item);
  }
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
  if (!nome) return mostrar("Nome inválido.");
  if (encontrarJogador(nome)) return mostrar("Esse jogador já está cadastrado.");

  const funcao = (prompt("Função do jogador:") || "").trim();
  if (!funcao) return mostrar("Função inválida.");

  const pontos = lerNumero("Pontuação:");
  if (pontos === null) return mostrar("Pontuação inválida.");

  equipe.push({ nome: nome, funcao: funcao, pontuacao: pontos });
  mostrar("Jogador cadastrado!");
}

function listarJogadores() {
  if (equipe.length === 0) return mostrar("Nenhum jogador cadastrado.");
  let lista = "";
  for (let i = 0; i < equipe.length; i++) {
    lista += `${equipe[i].nome}: ${equipe[i].pontuacao} pontos\n`;
  }
  mostrar(lista);
}

function exibirMedia() {
  if (equipe.length === 0) return mostrar("Nenhum jogador cadastrado.");
  let soma = 0;
  for (let i = 0; i < equipe.length; i++) {
    soma += equipe[i].pontuacao;
  }
  mostrar(`Média da equipe: ${(soma / equipe.length).toFixed(2)}`);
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

desenharRanking();
