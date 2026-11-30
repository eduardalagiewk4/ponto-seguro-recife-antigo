// =====================================================================
// app.js — Liga a tela às regras (T10)
// Não tem regra de negócio própria: usa BAIRROS e ROTA_LUMINOSA
// (dados.js), pontoAtivo() (janela.js), proximaSaida() (horarios.js)
// e consultar() (consulta.js) e só mostra os resultados na tela.
//
// v0.2: a página virou um "aplicativo" com 4 telas (abas embaixo),
// os bairros viraram botões de toque e o campo Dia saiu (RN01 nova:
// o ponto funciona todos os dias).
// =====================================================================

const formulario = document.getElementById("formulario");
const campoHorario = document.getElementById("horario");
const areaResultado = document.getElementById("resultado");

// Cria um elemento com classe e texto (evita repetir código).
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Minutos desde 00h00 no relógio do aparelho.
function minutosAgora() {
  const data = new Date();
  return data.getHours() * 60 + data.getMinutes();
}

// ---------------------------------------------------------------------
// Abas: mostra uma tela e esconde as outras
// ---------------------------------------------------------------------
const abas = document.querySelectorAll(".aba");

function mostrarTela(nome) {
  for (const tela of document.querySelectorAll(".tela")) {
    tela.hidden = tela.id !== `tela-${nome}`;
  }
  for (const aba of abas) {
    if (aba.dataset.tela === nome) aba.setAttribute("aria-current", "page");
    else aba.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}

for (const aba of abas) {
  aba.addEventListener("click", () => mostrarTela(aba.dataset.tela));
}

// ---------------------------------------------------------------------
// Status do ponto agora (usa a RN01 de janela.js)
// ---------------------------------------------------------------------
function mostrarStatusDoPonto() {
  const ativo = pontoAtivo(minutosAgora());
  const classe = ativo ? "ativo" : "inativo";
  document.getElementById("status-ponto").classList.add(classe);
  document.getElementById("cartao-status").classList.add(classe);
  document.getElementById("status-curto").textContent = ativo ? "Aberto" : "Fechado";
  document.getElementById("status-titulo").textContent = ativo
    ? "Ponto aberto agora"
    : "Ponto fechado agora";
  document.getElementById("status-detalhe").textContent = ativo
    ? "Aberto até 01h30."
    : "Abre às 22h.";
}

// ---------------------------------------------------------------------
// Tela Saídas: com o ponto aberto, a próxima saída de cada linha (RN04).
// Com o ponto fechado, a primeira saída da noite.
// ---------------------------------------------------------------------
function mostrarPainel() {
  const minutos = minutosAgora();
  const ativo = pontoAtivo(minutos);
  document.getElementById("painel-quando").textContent = ativo
    ? "Próximas saídas, agora"
    : "Primeiras saídas, a partir das 22h";

  const corpo = document.getElementById("painel-linhas");
  for (const bairro of BAIRROS) {
    if (!bairro.linha) continue; // sem corujão: aparece na legenda do painel
    const saida = ativo ? proximaSaida(bairro.saidas, minutos) : bairro.saidas[0];
    const linha = document.createElement("tr");

    const celulaLinha = criar("td");
    celulaLinha.append(criar("span", "p-linha", bairro.linha.split(" ")[0]));
    linha.append(
      celulaLinha,
      criar("td", "p-destino", bairro.nome),
      criar("td", saida ? "p-hora" : "p-hora encerrada", saida || "Encerrada"),
      criar("td", "p-baia", bairro.baia.replace("Baia ", "")),
    );
    corpo.append(linha);
  }
}

// ---------------------------------------------------------------------
// Formulário de consulta
// ---------------------------------------------------------------------

// RF01: um botão para cada bairro de dados.js (por dentro é um "radio":
// só dá para escolher um).
function preencherBairros() {
  const lista = document.getElementById("lista-bairros");
  for (const bairro of BAIRROS) {
    const opcao = criar("label", "chip");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "bairro";
    radio.value = bairro.nome;
    const texto = criar("span", "chip-texto", bairro.nome);
    if (!bairro.linha) texto.append(criar("small", null, "só app"));
    opcao.append(radio, texto);
    lista.append(opcao);
  }
}

// RF02: o horário vem do relógio do aparelho, mas pode ser mudado.
function preencherHorario() {
  const data = new Date();
  const hh = String(data.getHours()).padStart(2, "0");
  const mm = String(data.getMinutes()).padStart(2, "0");
  campoHorario.value = `${hh}:${mm}`;
}

document.getElementById("botao-agora").addEventListener("click", preencherHorario);

// Um bloco "rótulo + valor" (ex.: Linha corujão / CJ-01 ...).
function bloco(rotulo, valor) {
  const item = criar("div");
  const dd = criar("dd");
  if (valor instanceof Node) dd.append(valor);
  else dd.textContent = valor;
  item.append(criar("dt", null, rotulo), dd);
  return item;
}

function cartaoDaRota(passos) {
  const cartao = criar("div", "rota");
  cartao.append(criar("h3", null, "Rota luminosa até o ponto"));
  const lista = criar("ol");
  for (const passo of passos) lista.append(criar("li", null, passo));
  cartao.append(lista);
  return cartao;
}

// RN08 (v0.2): texto do tempo de espera.
function textoDaEspera(minutos) {
  if (minutos === 0) return "Saindo agora";
  if (minutos === 1) return "Falta 1 minuto";
  return `Faltam ${minutos} minutos`;
}

function mostrarResultado(r, nomeDoBairro) {
  areaResultado.replaceChildren();

  // Entrada inválida (RN03).
  if (r.tipo === "erro") {
    const cartao = criar("div", "erro entrando");
    cartao.append(criar("p", null, r.mensagem));
    areaResultado.append(cartao);
    return;
  }

  const bilhete = criar("article", "bilhete entrando");
  const topo = criar("div", "bilhete-topo");
  const ativo = r.status === "Ativo";
  topo.append(
    criar("span", ativo ? "selo-status ativo" : "selo-status inativo", `Ponto Seguro: ${r.status}`),
    criar("p", "bilhete-destino", `Destino: ${nomeDoBairro}`),
  );
  const corpo = criar("div", "bilhete-corpo");

  if (r.tipo === "inativo") {
    // RN02: sem baia e sem horário de corujão.
    corpo.append(criar("p", "bilhete-mensagem", r.mensagem));
    corpo.append(criar("p", "bilhete-texto", r.opcoes));
  }

  if (r.tipo === "corujao") {
    // RN04: próximo horário, linha e baia. RN08: tempo de espera.
    corpo.append(criar("p", "bilhete-rotulo", "Próximo ônibus"));
    corpo.append(criar("p", "bilhete-hora", r.proximaSaida));
    corpo.append(criar("p", "bilhete-espera", textoDaEspera(r.espera)));
    const dados = criar("dl", "bilhete-dados");
    dados.append(
      bloco("Linha corujão", r.linha),
      bloco("Onde embarcar", criar("span", "placa-baia", r.baia)),
    );
    corpo.append(dados);

    // RN08: espera maior que 30 minutos -> sugere também o aplicativo.
    if (r.sugestaoApp) {
      const sugestao = criar("div", "sugestao-app");
      sugestao.append(
        criar("p", "sugestao-titulo", `Espera longa: mais de ${LIMITE_DE_ESPERA} minutos`),
        criar("p", null, `Se preferir não esperar, peça um carro por aplicativo. ${r.sugestaoApp}`),
      );
      corpo.append(sugestao);
    }
  }

  if (r.tipo === "app") {
    // RN05: alternativa por aplicativo.
    corpo.append(criar("p", "bilhete-mensagem", r.motivo));
    const dados = criar("dl", "bilhete-dados");
    dados.append(bloco("Alternativa", "Pedir carro por aplicativo"), bloco("Onde embarcar", r.local));
    corpo.append(dados);
  }

  // RNF05: aviso de dados simulados em todo resultado.
  bilhete.append(topo, corpo, criar("p", "aviso-simulado", "Dados simulados: confirme os horários na fonte oficial."));
  areaResultado.append(bilhete);

  // RN06: rota luminosa quando o ponto está ativo.
  if (r.rota) areaResultado.append(cartaoDaRota(r.rota));
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  // Sem bairro marcado, o valor é "" e a consulta mostra o aviso (RN03).
  const bairro = formulario.elements.bairro.value;
  const resultado = consultar(bairro, campoHorario.value);
  mostrarResultado(resultado, bairro);
  // Leva a pessoa até o resultado.
  const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  areaResultado.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "start" });
});

mostrarStatusDoPonto();
mostrarPainel();
preencherBairros();
preencherHorario();
document.getElementById("rota-do-mapa").append(cartaoDaRota(ROTA_LUMINOSA));
