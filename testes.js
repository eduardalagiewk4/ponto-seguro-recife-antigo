// =====================================================================
// testes.js — Testes reproduzíveis dos critérios de aceitação (T11)
//
// Cada caso tem: entrada (bairro, horário), resultado ESPERADO
// (escrito antes, na entrega 1, e atualizado na v0.2 pelas RN01 e RN08) e
// resultado OBSERVADO (o que a função consultar() devolve agora).
// Se forem iguais, o teste passa.
//
// v0.2: nos resultados com Bacurau, o esperado passou a incluir a
// espera em minutos e, quando ela passa de 30, "sugere app" (RN08).
//
// v0.2 (RN01 nova): o ponto funciona todos os dias, das 22h00 até
// 01h30. O dia saiu da consulta, então os casos só têm bairro e horário.
// =====================================================================

const CASOS = [
  { id: "CA02", descricao: "Fluxo principal", bairro: "Boa Viagem", horario: "23:10",
    esperado: "Ativo · CJ-01 · 23h40 · Baia 1 · espera 30 min · com rota" },
  { id: "CA03", descricao: "Início da janela (22h00)", bairro: "Casa Amarela", horario: "22:00",
    esperado: "Ativo · CJ-02 · 22h30 · Baia 2 · espera 30 min · com rota" },
  { id: "CA04", descricao: "Horário igual a uma saída", bairro: "Boa Viagem", horario: "23:00",
    esperado: "Ativo · CJ-01 · 23h00 · Baia 1 · espera 0 min · com rota" },
  { id: "CA05", descricao: "Saída depois da meia-noite", bairro: "Boa Viagem", horario: "23:45",
    esperado: "Ativo · CJ-01 · 00h20 · Baia 1 · espera 35 min · sugere app · com rota" },
  { id: "CA06", descricao: "Bairro sem Bacurau direto", bairro: "Madalena", horario: "23:00",
    esperado: "Ativo · aplicativo · com rota" },
  { id: "CA07", descricao: "Sem mais saídas na noite", bairro: "Olinda", horario: "23:55",
    esperado: "Ativo · aplicativo · com rota" },
  { id: "CA08", descricao: "Fora da janela (tarde)", bairro: "Boa Viagem", horario: "15:00",
    esperado: "Inativo · opções regulares" },
  { id: "CA09", descricao: "Um minuto antes da janela", bairro: "Boa Viagem", horario: "21:59",
    esperado: "Inativo · opções regulares" },
  { id: "CA10", descricao: "Consulta sem destino", bairro: "", horario: "23:00",
    esperado: "Erro: Escolha um bairro de destino." },
  { id: "EX01", descricao: "Exceção: horário inválido", bairro: "Boa Viagem", horario: "25:00",
    esperado: "Erro: Informe um horário válido, por exemplo 23:10." },
  // ----- Novos na v0.2 (RN08: tempo de espera e sugestão de app) -----
  { id: "CA11", descricao: "Espera longa (39 min)", bairro: "Boa Viagem", horario: "23:01",
    esperado: "Ativo · CJ-01 · 23h40 · Baia 1 · espera 39 min · sugere app · com rota" },
  { id: "CA12", descricao: "Limite da espera (31 min)", bairro: "Boa Viagem", horario: "23:09",
    esperado: "Ativo · CJ-01 · 23h40 · Baia 1 · espera 31 min · sugere app · com rota" },
  { id: "EX02", descricao: "Exceção: horário em branco", bairro: "Boa Viagem", horario: "",
    esperado: "Erro: Informe um horário válido, por exemplo 23:10." },
  // ----- Novos na v0.2 (RN01 nova: todos os dias, 22h00 até 01h30) -----
  { id: "CA13", descricao: "Meia-noite agora é ativo", bairro: "Afogados", horario: "00:00",
    esperado: "Ativo · CJ-03 · 00h15 · Baia 1 · espera 15 min · com rota" },
  { id: "CA14", descricao: "Madrugada: próxima saída", bairro: "Boa Viagem", horario: "00:40",
    esperado: "Ativo · CJ-01 · 01h00 · Baia 1 · espera 20 min · com rota" },
  { id: "CA15", descricao: "Último minuto da janela", bairro: "Casa Amarela", horario: "01:29",
    esperado: "Ativo · aplicativo · com rota" },
  { id: "CA16", descricao: "Fim da janela (01h30)", bairro: "Casa Amarela", horario: "01:30",
    esperado: "Inativo · opções regulares" },
];

// Transforma o resultado de consultar() num texto curto, para comparar
// com o esperado.
function resumir(r) {
  if (r.tipo === "erro") return `Erro: ${r.mensagem}`;
  if (r.tipo === "inativo") return "Inativo · opções regulares";
  const rota = r.rota ? " · com rota" : "";
  if (r.tipo === "app") return `Ativo · aplicativo${rota}`;
  const codigoDaLinha = r.linha.split(" ")[0];
  const app = r.sugestaoApp ? " · sugere app" : ""; // RN08 (v0.2)
  return `Ativo · ${codigoDaLinha} · ${r.proximaSaida} · ${r.baia} · espera ${r.espera} min${app}${rota}`;
}

// CA01 é diferente: confere a lista de bairros cadastrados.
function testarCA01() {
  const esperado = "Boa Viagem, Casa Amarela, Afogados, Olinda, Madalena, Várzea";
  const observado = BAIRROS.map((b) => b.nome).join(", ");
  return { id: "CA01", descricao: "Lista de bairros", entrada: "Abrir a lista de destinos",
    esperado, observado, passou: esperado === observado };
}

function rodarTestes() {
  const resultados = [testarCA01()];
  for (const caso of CASOS) {
    const observado = resumir(consultar(caso.bairro, caso.horario));
    resultados.push({
      id: caso.id,
      descricao: caso.descricao,
      entrada: `${caso.bairro || "(sem bairro)"} · ${caso.horario || "(sem horário)"}`,
      esperado: caso.esperado,
      observado,
      passou: observado === caso.esperado,
    });
  }
  return resultados;
}

// Mostra os resultados na página testes.html.
function mostrarTestes() {
  const resultados = rodarTestes();
  const corpo = document.getElementById("corpo-testes");
  for (const t of resultados) {
    const linha = document.createElement("tr");
    for (const valor of [t.id, t.descricao, t.entrada, t.esperado, t.observado, t.passou ? "✅ Passou" : "❌ Falhou"]) {
      const celula = document.createElement("td");
      celula.textContent = valor;
      linha.append(celula);
    }
    if (!t.passou) linha.className = "falhou";
    corpo.append(linha);
  }
  const passaram = resultados.filter((t) => t.passou).length;
  document.getElementById("placar").textContent =
    `${passaram} de ${resultados.length} testes passaram.`;
}

if (typeof document !== "undefined") mostrarTestes();
