// =====================================================================
// janela.js — Janela operacional do Ponto Seguro (T07, RN01)
// =====================================================================

// v0.2: o ponto funciona TODOS OS DIAS (segunda a domingo), das 22h00
// até 01h30. Por isso o dia da semana não entra mais na regra.
const INICIO_DA_JANELA = 22 * 60;    // 22h00 = 1320 minutos desde 00h00
const FIM_DA_JANELA = 1 * 60 + 30;   // 01h30 = 90 minutos desde 00h00

// RN01 (v0.2): a janela atravessa a meia-noite, então tem dois trechos:
// - das 22h00 às 23h59 -> minutos >= 1320 (22h00 está dentro);
// - das 00h00 às 01h29 -> minutos < 90.
// Às 01h30 o ponto já fechou, do mesmo jeito que na v0.1 00h00 já
// ficava fora. Por isso usamos "<" e não "<=".
function pontoAtivo(minutos) {
  return minutos >= INICIO_DA_JANELA || minutos < FIM_DA_JANELA;
}
