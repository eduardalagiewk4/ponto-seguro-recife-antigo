# Ponto Seguro Recife Antigo
## Documentação final da AV2 — versão v0.2

**Disciplina:** Fundamentos de Programação • ADM Tech — CESAR School
**Etapa de referência:** 01/12 — documentação final da v0.2 e apresentação (4,0 pontos)
**Squad:** Vaga-lumes Figitais (Grupo 6) · Lente 6 — Noite Segura, Cidade Viva
**Documentos anteriores (preservados):** [Entrega 1 — Definições](ENTREGA_1_DEFINICOES.md) · [Entrega 2 — v0.1](ENTREGA_2_V01.md)

> As linhas, os horários e as baias continuam sendo **dados simulados**, criados pela equipe (arquivo `dados.js`). Não são horários oficiais.

**Resumo da v0.2.** Além do próximo horário, o resultado agora mostra **quantos minutos faltam** para o ônibus. Quando a espera passa de **30 minutos**, a solução sugere também o embarque por aplicativo. A mudança vem da regra nova **RN08**, proposta na seção 9 da entrega da v0.1. Para verificar, atualizamos os testes que já existiam e criamos 3 casos novos: **14 de 14 testes passaram**.

---

## 1 Versão e acesso

| Campo | Preenchimento |
|---|---|
| Versão | **v0.2**, identificada pela tag `v0.2` no repositório |
| Data | 30/11/2026 |
| Repositório | https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo |
| Aplicação publicada | https://eduardalagiewk4.github.io/ponto-seguro-recife-antigo/ |
| Testes automáticos | https://eduardalagiewk4.github.io/ponto-seguro-recife-antigo/testes.html |
| Tecnologia | HTML, CSS e JavaScript, executados no navegador; publicação no GitHub Pages |
| Dependências | Nenhuma. Basta um navegador comum, no celular ou no computador. |

### Como acessar ou executar

1. **Pelo link:** abrir o endereço da aplicação em qualquer navegador.
2. **Sem internet:** no repositório, clicar em **Code → Download ZIP**, descompactar e abrir `index.html` no navegador.
3. **Testes automáticos:** abrir `testes.html` (pelo link ou na pasta baixada). A página roda todos os casos e mostra o placar no topo.
4. **Para testar outro dia ou horário:** na seção "Consulte sua volta", trocar os campos **Dia** e **Horário**. Eles vêm do relógio do aparelho, mas podem ser alterados à vontade.

## 2 Histórico de alterações e referência da v0.1

| Versão | Data | O que mudou | Referência |
|---|---|---|---|
| Definições | 16/11/2026 | Usuário, recorte, RF01–RF08, RN01–RN07, CA01–CA10 e plano da v0.1. | [ENTREGA_1_DEFINICOES.md](ENTREGA_1_DEFINICOES.md) |
| v0.1 | 23/11/2026 | Primeira versão funcionando: consulta por bairro, janela do ponto, próximo horário, app, rota luminosa e 11 testes automáticos. | Tag [`v0.1`](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/tree/v0.1) · [ENTREGA_2_V01.md](ENTREGA_2_V01.md) |
| **v0.2** | **30/11/2026** | **RN08:** tempo de espera e sugestão de app quando a espera passa de 30 min. Esperado dos CA02–CA05 atualizado, CA11, CA12 e EX02 novos. | Tag `v0.2` · este documento |

**Como ver a v0.1 preservada.** O código da v0.1 continua no repositório, na tag `v0.1`: abrir o link da tag acima, clicar em **Code → Download ZIP** e abrir o `index.html` dessa pasta. O documento da v0.1 ([ENTREGA_2_V01.md](ENTREGA_2_V01.md)) **não foi alterado**: os resultados registrados lá são os da v0.1. O GitHub Pages publica só a versão mais recente (v0.2).

## 3 Escopo da v0.2

| Incluído na v0.2 | Continua fora |
|---|---|
| Tudo o que a v0.1 já fazia (RF01 a RF07, RN01 a RN06), sem mudança de comportamento, exceto o acréscimo da espera. | Modo orientador, com senha e registro do tipo de transporte (RF08, RN07): fica para uma próxima versão. |
| **Novo:** tempo de espera, em minutos, até o próximo corujão (RF09, RN08). | Horários reais, integração com API do Grande Recife Consórcio ou GPS. |
| **Novo:** sugestão de app quando a espera é maior que 30 minutos, mantendo a linha, o horário e a baia na tela (RN08). | Pedido de corrida dentro do sistema. |
| **Novo:** casos de teste CA11, CA12 e EX02; CA02 a CA05 atualizados com a espera. | Mapa interativo e mais de um ponto seguro. |
| Textos da tela atualizados (passo 2 da página, legenda do painel, link dos testes). | Cadastro de usuários e coleta de dados pessoais (RNF06 continua valendo). |

**Por que a RN08 e não o modo orientador.** A RN08 resolve uma dúvida do usuário principal na hora de ir embora (esperar ou pedir um carro). É uma mudança pequena, que reaproveita as funções da v0.1 e pode ser testada com entradas fixas. O modo orientador precisaria de senha e de registro de dados, mais trabalho do que cabia na semana.

## 4 Mudanças entre v0.1 e v0.2

| # | Item | Antes (v0.1) | Depois (v0.2) | Justificativa | Como foi verificado |
|---|---|---|---|---|---|
| M1 | Regra de espera | Não existia. | **RN08:** espera = próximo horário − horário da consulta, em minutos. Se for **maior que 30**, sugere também o app. Com exatamente 30, não sugere. | Na pesquisa de campo, a espera no escuro levava às estratégias defensivas. Saber "faltam 35 minutos" ajuda a decidir entre esperar e pedir um carro. | CA02 (30 min, sem app), CA12 (31 min, com app) e CA11 (39 min, com app). |
| M2 | Requisito | RF01 a RF08. | **RF09** novo: exibir o tempo de espera e sugerir app quando a espera é longa. | Registrar o comportamento novo como requisito, com regra e critério ligados a ele. | CA11 e CA12. |
| M3 | Resultado com corujão (`consulta.js`) | Devolvia linha, próximo horário, baia e rota. | Devolve também `espera` (minutos) e `sugestaoApp` (local do app, ou vazio quando a espera é curta). | A tela e os testes precisam da espera calculada num lugar só, junto das outras regras. | Testes automáticos (`testes.html`). |
| M4 | Cálculo (`horarios.js`) | Só encontrava o próximo horário. | Nova função `minutosDeEspera()`. Reaproveita a conversão da RN04, então 00h20 conta como 24h20. | Sem isso, uma consulta às 23h45 com saída às 00h20 daria espera negativa. | CA05: 23h45 → 00h20 dá **35 min**, não −1405. |
| M5 | Limite (`dados.js`) | Não existia. | Constante `LIMITE_DE_ESPERA = 30`. | O valor fica num lugar só e é fácil de mudar depois de validar com usuários. | CA02 e CA12 testam os dois lados do limite. |
| M6 | Tela (`app.js`, `estilo.css`) | Mostrava "Próximo ônibus", linha e baia. | Mostra também "Faltam X minutos" (ou "Saindo agora" com 0) e, acima de 30 min, o quadro **"Espera longa"** com o local do app. | RF09. A linha, o horário e a baia continuam na tela; o app é só uma opção a mais. | Teste manual TM02 em 390 px de largura, sem rolagem horizontal (RNF02). |
| M7 | Esperado do **CA05** | Ativo · CJ-01 · 00h20 · Baia 1 · com rota | Ativo · CJ-01 · 00h20 · Baia 1 · **espera 35 min · sugere app** · com rota | Com a RN08, uma espera de 35 min passa a sugerir app. É o único critério antigo cujo comportamento mudou. | `testes.html` e teste manual TM02. |
| M8 | Esperado dos **CA02, CA03, CA04** | Sem a espera. | Com a espera: 30, 30 e 0 min, **sem** sugestão de app. | O resumo dos testes passou a conferir também a espera. O resto do resultado não mudou. | `testes.html`. |
| M9 | Testes novos | 11 testes (CA01–CA10, EX01). | 14 testes: + **CA11**, **CA12** e **EX02** (horário em branco). | Cobrir a regra nova e o seu limite, e mais uma entrada inválida. | `testes.html`: 14 de 14. |

## 5 Requisitos atualizados

### Funcionais

| ID | Comportamento esperado | Entrada e saída | Regras | Situação na v0.2 |
|---|---|---|---|---|
| RF01 | Exibir os bairros de destino disponíveis. | **Entrada:** abertura da consulta · **Saída:** lista dos 6 bairros | RN03 | Mantido |
| RF02 | Definir o dia e o horário da consulta: usa o relógio do aparelho e permite ajustar. | **Entrada:** dia e horário · **Saída:** dia e horário usados | RN01 | Mantido |
| RF03 | Exibir o status do Ponto Seguro. | **Entrada:** dia e horário · **Saída:** "Ativo" ou "Inativo" | RN01, RN02 | Mantido |
| RF04 | Consultar o transporte por bairro de destino. | **Entrada:** bairro, dia e horário · **Saída:** linha, próximo horário e baia | RN03, RN04 | Mantido |
| RF05 | Indicar a alternativa por app quando não houver corujão. | **Entrada:** bairro sem linha ou sem saída restante · **Saída:** embarque por app e local | RN05 | Mantido |
| RF06 | Exibir o guia de rota luminosa até o ponto. | **Entrada:** consulta com o ponto ativo · **Saída:** passos até o ponto | RN06 | Mantido |
| RF07 | Avisar quando a consulta é feita sem destino ou com horário inválido. | **Entrada:** consulta incompleta · **Saída:** mensagem; nenhum horário | RN03 | Mantido |
| RF08 | Modo orientador: registrar o tipo de transporte e mostrar a contagem. | **Entrada:** senha e tipo · **Saída:** registro ou acesso negado | RN07 | **Fora da v0.2** |
| **RF09** | **Exibir o tempo de espera até o próximo corujão e sugerir o app quando a espera é longa.** | **Entrada:** consulta com corujão · **Saída:** "Faltam X minutos" e, acima de 30, a sugestão de app com o local | **RN08** | **Novo na v0.2** |

### Não funcionais

Os RNF01 a RNF07 da entrega 1 continuam valendo e foram conferidos de novo na v0.2. O único com conteúdo ampliado é o RNF03.

| ID | Condição exigida | Como conferir | Situação |
|---|---|---|---|
| RNF01 | Textos em português. | Ler os textos do fluxo, inclusive "Faltam X minutos" e "Espera longa". | Mantido |
| RNF02 | Funciona no celular, sem rolagem horizontal. | Modo responsivo do navegador com 360–390 px. | Mantido; conferido com o quadro novo |
| RNF03 | Status, linha, próximo horário, **tempo de espera** e baia (ou a alternativa por app) aparecem juntos, na mesma tela. | Fazer uma consulta e localizar tudo sem mudar de página. | **Atualizado** |
| RNF04 | Horários no formato 24h (23h40, 00h20). | Conferir o resultado. | Mantido |
| RNF05 | Aviso "dados simulados" no resultado. | Localizar o aviso. | Mantido |
| RNF06 | Nenhum dado pessoal pedido ou guardado. | Verificar que não há campo de dado pessoal. | Mantido |
| RNF07 | Acesso gratuito pelo link ou pelo `index.html`. | Abrir o link do GitHub Pages. | Mantido |

## 6 Regras de negócio atualizadas

| ID | Regra | Situação |
|---|---|---|
| RN01 | O ponto está **ativo** somente na sexta e no sábado, das **22h00 às 23h59**, incluindo 22h00. A partir de 00h00 está **inativo**. | Mantida |
| RN02 | Fora da janela, informa que o ponto está inativo e mostra as opções regulares, **sem** baia nem horário de corujão. | Mantida |
| RN03 | A consulta só é feita para um bairro cadastrado e com horário válido. Sem destino ou com horário inválido, mostra uma mensagem e nenhum horário. | Mantida |
| RN04 | O **próximo horário** é a primeira saída igual ou posterior ao horário da consulta. Saídas entre 00h00 e 00h59 vêm depois das 23h59. | Mantida |
| RN05 | Sem corujão direto, ou sem mais saídas na noite, indica o embarque por app na área junto ao ponto. | Mantida |
| RN06 | Com o ponto ativo, mostra a rota luminosa até o ponto. | Mantida |
| RN07 | Registro de atendimento só depois da autenticação do orientador. | Fora da v0.2 |
| **RN08** | **Tempo de espera = próximo horário − horário da consulta, em minutos, contando 00h20 como 24h20 (RN04). Se a espera for maior que 30 minutos, a solução mostra também a sugestão de app com o local de embarque. Com 30 minutos ou menos, não sugere. A linha, o horário e a baia continuam na tela nos dois casos.** | **Nova na v0.2** |

**Relação entre requisito, regra e critério.** O RF09 pede a espera e a sugestão de app. A RN08 define o cálculo e o limite: "maior que 30", então 30 fica fora e 31 fica dentro. O CA02 testa 30 min (sem app) e o CA12 testa 31 min (com app). Se alguém trocar `>` por `>=` no código, o CA02 e o CA03 falham: fizemos essa troca de propósito numa cópia e os dois testes acusaram o erro (seção 9.3).

## 7 Critérios de aceitação atualizados

Os CA01 a CA10 vêm da entrega 1. Na v0.2, os casos com corujão (CA02 a CA05) ganharam a espera no resultado esperado. Os CA11, CA12 e EX02 são novos.

| ID | Dado | Quando | Então | RF e RN |
|---|---|---|---|---|
| CA01 | A consulta aberta. | O usuário abre a lista de destinos. | Lista os 6 bairros. | RF01 · RN03 |
| CA02 | Sexta, 23h10. | Consulta Boa Viagem. | Ativo; CJ-01; **23h40**; Baia 1; **faltam 30 minutos, sem sugestão de app** (limite); rota. | RF02–RF04, RF06, RF09 · RN01, RN04, RN06, RN08 |
| CA03 | Sexta, 22h00. | Consulta Casa Amarela. | Ativo; CJ-02; **22h30**; Baia 2; faltam 30 minutos, sem app. | RF03, RF04, RF09 · RN01, RN04, RN08 |
| CA04 | Sábado, 23h00. | Consulta Boa Viagem. | Próximo horário **23h00**; espera 0 ("Saindo agora"); Baia 1. | RF04, RF09 · RN04, RN08 |
| CA05 | Sábado, 23h45. | Consulta Boa Viagem. | Próximo horário **00h20**; **faltam 35 minutos e sugere app**; Baia 1. | RF04, RF09 · RN04, RN08 |
| CA06 | Sexta, 23h00. | Consulta Madalena. | Ativo; sem corujão direto; embarque por app; rota. | RF05, RF06 · RN05, RN06 |
| CA07 | Sábado, 23h55. | Consulta Olinda. | Sem mais saídas da CJ-04 (última 23h50); embarque por app. | RF05 · RN04, RN05 |
| CA08 | Quinta, 23h00. | Consulta Boa Viagem. | Inativo; opções regulares; sem baia nem horário. | RF03 · RN01, RN02 |
| CA09 | Sexta, 21h59. | Consulta Boa Viagem. | Inativo, como no CA08. | RF03 · RN01, RN02 |
| CA10 | Sexta, 23h00. | Consulta sem bairro. | "Escolha um bairro de destino." e nenhum horário. | RF07 · RN03 |
| EX01 | Sexta. | Consulta Boa Viagem às 25:00. | "Informe um horário válido, por exemplo 23:10." | RF07 · RN03 |
| **CA11** | **Sábado, 23h01.** | **Consulta Boa Viagem.** | **Próximo 23h40; faltam 39 minutos; sugere app com o local; linha e baia continuam na tela.** | **RF09 · RN04, RN08** |
| **CA12** | **Sexta, 23h09.** | **Consulta Boa Viagem.** | **Próximo 23h40; faltam 31 minutos; sugere app** (um minuto acima do limite). | **RF09 · RN08** |
| **EX02** | **Sexta.** | **Consulta Boa Viagem com o horário em branco.** | **"Informe um horário válido, por exemplo 23:10." e nenhum horário.** | **RF07 · RN03** |

**Conferência à mão dos casos de espera** (saídas da CJ-01: 22h20, 23h00, 23h40, 00h20):
- CA02: 23h40 − 23h10 = **30** → não é maior que 30 → sem app.
- CA12: 23h40 − 23h09 = **31** → maior que 30 → sugere app.
- CA11: 23h40 − 23h01 = **39** → sugere app.
- CA05: 00h20 vale 24h20; 24h20 − 23h45 = **35** → sugere app.
- CA04: 23h00 − 23h00 = **0** → "Saindo agora", sem app.

## 8 Lógica: entrada → regra → saída

A função `consultar(bairro, dia, horario)`, em `consulta.js`, aplica as regras nesta ordem. O passo 6 é novo.

| Passo | Pergunta | Regra | Arquivo | Se sim → saída |
|---|---|---|---|---|
| 1 | Falta o bairro, ou o horário é inválido ou está em branco? | RN03 | `consulta.js`, `horarios.js` | Mensagem de erro |
| 2 | Está fora da janela de sexta e sábado, 22h00 às 23h59? | RN01, RN02 | `janela.js` | "Inativo" e opções regulares |
| 3 | O bairro não tem corujão direto? | RN05 | `consulta.js` | Aplicativo e rota |
| 4 | Não há mais saídas na noite? | RN04, RN05 | `horarios.js` | Aplicativo e rota |
| 5 | Caso contrário, qual é a próxima saída? | RN04 | `horarios.js` | Linha, próximo horário e baia |
| **6** | **A espera até essa saída é maior que 30 minutos?** | **RN08** | **`horarios.js`, `dados.js`, `consulta.js`** | **Mostra também a sugestão de app. Em todos os casos, mostra a espera.** |

**Trecho novo em `consulta.js`:**
```js
const espera = minutosDeEspera(proxima, minutos);   // horarios.js
const sugerirApp = espera > LIMITE_DE_ESPERA;       // dados.js: 30
// no resultado: espera e sugestaoApp (AREA_APP ou null)
```

## 9 Casos de teste

### 9.1 Testes automáticos

**Como executar:** abrir `testes.html` (link na seção 1). Cada linha roda `consultar()` com uma entrada fixa e compara o esperado com o observado. Para conferir o mesmo resultado na tela, fazer a consulta em `index.html` com a mesma entrada.

Execução registrada em **30/11/2026**, no navegador (Chromium) e no Node.js, com o código da v0.2: **14 de 14 passaram**.

| ID | Passos (bairro · dia · horário → Consultar) | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| CA01 | Abrir a lista de destinos | Boa Viagem, Casa Amarela, Afogados, Olinda, Madalena, Várzea | Boa Viagem, Casa Amarela, Afogados, Olinda, Madalena, Várzea | ✅ Passou |
| CA02 | Boa Viagem · sexta · 23:10 | Ativo · CJ-01 · 23h40 · Baia 1 · espera 30 min · com rota | Ativo · CJ-01 · 23h40 · Baia 1 · espera 30 min · com rota | ✅ Passou |
| CA03 | Casa Amarela · sexta · 22:00 | Ativo · CJ-02 · 22h30 · Baia 2 · espera 30 min · com rota | Ativo · CJ-02 · 22h30 · Baia 2 · espera 30 min · com rota | ✅ Passou |
| CA04 | Boa Viagem · sábado · 23:00 | Ativo · CJ-01 · 23h00 · Baia 1 · espera 0 min · com rota | Ativo · CJ-01 · 23h00 · Baia 1 · espera 0 min · com rota | ✅ Passou |
| CA05 | Boa Viagem · sábado · 23:45 | Ativo · CJ-01 · 00h20 · Baia 1 · espera 35 min · sugere app · com rota | Ativo · CJ-01 · 00h20 · Baia 1 · espera 35 min · sugere app · com rota | ✅ Passou |
| CA06 | Madalena · sexta · 23:00 | Ativo · aplicativo · com rota | Ativo · aplicativo · com rota | ✅ Passou |
| CA07 | Olinda · sábado · 23:55 | Ativo · aplicativo · com rota | Ativo · aplicativo · com rota | ✅ Passou |
| CA08 | Boa Viagem · quinta · 23:00 | Inativo · opções regulares | Inativo · opções regulares | ✅ Passou |
| CA09 | Boa Viagem · sexta · 21:59 | Inativo · opções regulares | Inativo · opções regulares | ✅ Passou |
| CA10 | (sem bairro) · sexta · 23:00 | Erro: Escolha um bairro de destino. | Erro: Escolha um bairro de destino. | ✅ Passou |
| EX01 | Boa Viagem · sexta · 25:00 | Erro: Informe um horário válido, por exemplo 23:10. | Erro: Informe um horário válido, por exemplo 23:10. | ✅ Passou |
| **CA11** | Boa Viagem · sábado · 23:01 | Ativo · CJ-01 · 23h40 · Baia 1 · espera 39 min · sugere app · com rota | Ativo · CJ-01 · 23h40 · Baia 1 · espera 39 min · sugere app · com rota | ✅ Passou |
| **CA12** | Boa Viagem · sexta · 23:09 | Ativo · CJ-01 · 23h40 · Baia 1 · espera 31 min · sugere app · com rota | Ativo · CJ-01 · 23h40 · Baia 1 · espera 31 min · sugere app · com rota | ✅ Passou |
| **EX02** | Boa Viagem · sexta · (horário em branco) | Erro: Informe um horário válido, por exemplo 23:10. | Erro: Informe um horário válido, por exemplo 23:10. | ✅ Passou |

**Placar:** 14 de 14 testes passaram (v0.1: 11 de 11).

### 9.2 Testes manuais na tela (para a apresentação)

Qualquer integrante consegue fazer sozinho, pelo link da aplicação, na seção **"Consulte sua volta"**.

| ID | Passos | Resultado esperado | Resultado observado (30/11) | Situação |
|---|---|---|---|---|
| TM01 | 1. Bairro: **Boa Viagem**. 2. Dia: **Sexta-feira**. 3. Horário: **23:10**. 4. Tocar em **Consultar**. | "Ponto Seguro: Ativo", próximo ônibus **23h40**, "**Faltam 30 minutos**", CJ-01, Baia 1, rota luminosa. **Sem** o quadro "Espera longa". | Como esperado. | ✅ Passou |
| TM02 | 1. Boa Viagem. 2. **Sábado**. 3. **23:45**. 4. Consultar. | Próximo ônibus **00h20**, "**Faltam 35 minutos**", Baia 1 e o quadro **"Espera longa: mais de 30 minutos"** com o local do app. Sem rolagem horizontal no celular. | Como esperado, em 390 px de largura e sem rolagem horizontal. | ✅ Passou |
| TM03 | 1. Boa Viagem. 2. Sábado. 3. **23:00**. 4. Consultar. | Próximo ônibus **23h00**, "**Saindo agora**", sem quadro de app. | Como esperado. | ✅ Passou |
| TM04 | 1. Boa Viagem. 2. **Quinta-feira**. 3. 23:00. 4. Consultar. | "Ponto Seguro: Inativo" e opções regulares, sem horário, baia nem espera. | Como esperado. | ✅ Passou |
| TM05 | 1. Deixar o bairro em "Escolha o bairro". 2. Sexta-feira, 23:00. 3. Consultar. | Mensagem "Escolha um bairro de destino." e nenhum horário. | Como esperado. | ✅ Passou |

### 9.3 Como confirmamos que os testes pegam erro

Para garantir que os testes do limite não passam por acaso, trocamos de propósito, numa **cópia** do código, `espera > LIMITE_DE_ESPERA` por `espera >= LIMITE_DE_ESPERA`. Resultado: **12 de 14**, com **CA02 e CA03 falhando** (espera de 30 min passou a sugerir app). Depois voltamos ao código correto, e o placar voltou para 14 de 14. O repositório não foi alterado nesse teste.

## 10 Organização do código e responsáveis na v0.2

Guilherme e João Pedro não participaram das entregas. As tarefas da v0.2 foram divididas entre as três integrantes.

| Tarefa | Arquivo | O que mudou na v0.2 | Regras | Responsável |
|---|---|---|---|---|
| T12 | `horarios.js` | Função `minutosDeEspera()` | RN04, RN08 | Maria Luísa |
| T13 | `testes.js`, `testes.html` | Esperado dos CA02–CA05 atualizado; CA11, CA12 e EX02 novos | Todas | Maria Luísa |
| T14 | `dados.js` | Constante `LIMITE_DE_ESPERA = 30` | RN08 | Ana Luísa |
| T15 | `consulta.js` | Passo 6: espera e `sugestaoApp` no resultado | RN05, RN08 | Ana Luísa |
| T16 | `app.js`, `estilo.css`, `index.html` | "Faltam X minutos", quadro "Espera longa" e textos da página | RF09, RNF01–RNF03 | Eduarda |
| T17 | `ENTREGA_3_V02.md`, `README.md`, tag `v0.2` | Documentação final, histórico e versão | — | Eduarda (revisão de todas) |

Arquivos sem mudança na v0.2: `janela.js` (RN01) e as imagens da pasta `logo/`.

## 11 Registro individual de contribuição técnica

Cada integrante cola aqui o link do próprio commit da v0.2 e envia o mesmo link no Classroom.

| Integrante | Contribuição técnica na v0.2 | Requisitos e regras | Como testou ou conferiu | Commit |
|---|---|---|---|---|
| Ana Luísa Raposo<br>@almar-sys | Alterou `dados.js` (limite de 30 min) e `consulta.js` (cálculo da espera e sugestão de app no resultado). | RF09 · RN05, RN08 | Conferiu à mão as esperas dos CA02 (30), CA12 (31) e CA11 (39) e testou no site o TM01 e o TM02. | [7b2b0eb](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/7b2b0eb) |
| Eduarda Stalliviere<br>@eduardalagiewk4 | Alterou a tela (`app.js`, `estilo.css`, `index.html`) para mostrar a espera e o quadro "Espera longa"; escreveu esta documentação e o README; criou a tag `v0.2`. | RF09 · RN08 · RNF01–RNF03 | Testou no celular o TM02 (sem rolagem horizontal) e o TM03 ("Saindo agora"); conferiu `testes.html` com 14 de 14. | [9acd314](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/9acd314) |
| Maria Luísa Barros<br>@marialuisaram0s | Alterou `horarios.js` (função `minutosDeEspera()`) e os testes (`testes.js`, `testes.html`): CA02–CA05 atualizados e CA11, CA12 e EX02 novos. | RF07, RF09 · RN03, RN04, RN08 | Rodou `testes.html` (14 de 14) e conferiu o CA05: 00h20 conta como 24h20, então a espera é 35 min, não negativa. | [dfe36da](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/dfe36da) |

## 12 Registro de uso de IA

O código da v0.2 foi feito com o apoio do Claude, a partir da proposta da seção 9 da entrega da v0.1 (RN08).

- **O que a equipe aceitou:** a regra ficar num passo só de `consultar()`, o limite numa constante em `dados.js` e a reutilização de `saidaParaMinutosDaNoite()` para a espera passar da meia-noite.
- **O que a equipe revisou e conferiu:**
  - o limite é "**maior que** 30", como escrito na proposta da v0.1. Por isso o CA02 (30 min) **não** sugere app; conferimos o operador `>` no código;
  - a espera do CA05 foi recalculada à mão (00h20 → 24h20 − 23h45 = 35 min);
  - o **CA05 mudou de comportamento** (passou a sugerir app). Conferimos que isso é consequência da RN08, e não um erro, e registramos a mudança no quadro da seção 4;
  - a sugestão de app aparece **junto** da linha, do horário e da baia, sem tirar essas informações da tela (RNF03).
- **Texto da espera zero:** quando a consulta é no horário exato da saída (CA04), a tela mostra "Saindo agora" em vez de "Faltam 0 minutos". Conferimos isso no teste manual TM03.
- **Como testamos:** `testes.html` (14 de 14), os testes manuais TM01 a TM05 no celular e a troca proposital de `>` por `>=` numa cópia, que fez CA02 e CA03 falharem (seção 9.3).

## 13 Checklist antes de enviar (30/11, até 23h59)

- [x] Os commits de cada integrante estão no repositório e os links foram colados na seção 11.
- [x] A tag `v0.2` foi criada no GitHub.
- [ ] O site publicado mostra "Faltam X minutos" (fazer o TM01 pelo link).
- [ ] `testes.html` publicado mostra **14 de 14**.
- [ ] O repositório é público, ou o professor tem acesso de leitura.
- [ ] Os slides da apresentação estão com link de visualização aberto.
- [ ] Cada integrante enviou no Classroom: este documento, o link do próprio commit, a descrição do que fez, o que revisou na IA e os links do repositório, da aplicação e dos slides.
- [ ] Todas sabem fazer sozinhas os testes TM01 a TM05 e abrir `testes.html`.
