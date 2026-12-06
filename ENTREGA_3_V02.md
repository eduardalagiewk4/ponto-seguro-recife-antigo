# Ponto Seguro Recife Antigo
## Documentação final da AV2 — versão v0.2

**Disciplina:** Fundamentos de Programação • ADM Tech — CESAR School
**Etapa de referência:** 01/12 — documentação final da v0.2 e apresentação (4,0 pontos)
**Squad:** Vaga-lumes Figitais (Grupo 6) · Lente 6 — Noite Segura, Cidade Viva
**Documentos anteriores (preservados):** [Entrega 1 — Definições](ENTREGA_1_DEFINICOES.md) · [Entrega 2 — v0.1](ENTREGA_2_V01.md)

> As linhas, os horários e as baias continuam sendo **dados simulados**, criados pela equipe (arquivo `dados.js`). Não são horários oficiais.

**Resumo da v0.2.** A v0.2 tem três mudanças:

1. **Tempo de espera (RN08, nova).** O resultado mostra quantos minutos faltam para o ônibus e, quando a espera passa de 30 minutos, sugere também o aplicativo.
2. **Novo horário do ponto (RN01, alterada).** O ponto funciona **todos os dias, das 22h00 até 01h30**, e não só na sexta e no sábado das 22h às 00h. Como a janela agora passa da meia-noite, uma consulta às 00h40 conta como parte da mesma noite.
3. **Interface de aplicativo.** Abas fixas embaixo (Consultar, Saídas, Mapa e Sobre), bairros em botões de toque e botão "Agora". O campo Dia saiu, porque o dia não muda mais o resultado.

Para verificar, atualizamos os testes que já existiam e criamos 7 casos novos: **18 de 18 testes passaram**.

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

1. **Pelo link:** abrir o endereço da aplicação em qualquer navegador. Ela abre na aba **Consultar**.
2. **Sem internet:** no repositório, clicar em **Code → Download ZIP**, descompactar e abrir `index.html` no navegador.
3. **Testes automáticos:** abrir `testes.html` (pelo link ou na pasta baixada). A página roda todos os casos e mostra o placar no topo.
4. **Para testar outro horário:** na aba Consultar, mudar o campo **Horário da consulta**. Ele vem do relógio do aparelho; o botão **Agora** volta para o horário atual.
5. **Se o site parecer antigo** depois de uma atualização, recarregar a página (no computador, Ctrl+F5).

## 2 Histórico de alterações e referência da v0.1

| Versão | Data | O que mudou | Referência |
|---|---|---|---|
| Definições | 16/11/2026 | Usuário, recorte, RF01–RF08, RN01–RN07, CA01–CA10 e plano da v0.1. | [ENTREGA_1_DEFINICOES.md](ENTREGA_1_DEFINICOES.md) |
| v0.1 | 23/11/2026 | Primeira versão: consulta por bairro, janela do ponto (sexta e sábado, 22h às 00h), próximo horário, app, rota luminosa e 11 testes. | Tag [`v0.1`](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/tree/v0.1) · [ENTREGA_2_V01.md](ENTREGA_2_V01.md) |
| v0.2, 1ª parte | 30/11/2026 | RN08: tempo de espera e sugestão de app acima de 30 min. 14 testes. | Commits `dfe36da`, `7b2b0eb`, `9acd314` |
| **v0.2, 2ª parte** | **30/11/2026** | **RN01 nova (todos os dias, 22h00 até 01h30), saídas da madrugada, consulta sem o dia e interface de aplicativo. 18 testes.** | **Tag `v0.2` · este documento** |
| v0.2, ajuste | 06/12/2026 | Nome das linhas noturnas: "corujão" passou a ser **"Bacurau"** no site, no código e neste documento (M21). Regras e resultados não mudaram: 18 de 18 testes. | Este documento, seção 4.2 |

**Como ver a v0.1 preservada.** O código da v0.1 continua no repositório, na tag `v0.1`: abrir o link da tag acima, clicar em **Code → Download ZIP** e abrir o `index.html` dessa pasta. O documento da v0.1 ([ENTREGA_2_V01.md](ENTREGA_2_V01.md)) **não foi alterado**: os resultados registrados lá são os da v0.1. O GitHub Pages publica só a versão mais recente (v0.2).

## 3 Escopo da v0.2

| Incluído na v0.2 | Continua fora |
|---|---|
| Tudo o que a v0.1 já fazia: lista de bairros, status do ponto, próximo horário, alternativa por app, rota luminosa e aviso de entrada inválida (RF01 a RF07). | Modo orientador, com senha e registro do tipo de transporte (RF08, RN07). |
| **Novo:** tempo de espera e sugestão de app quando a espera passa de 30 minutos (RF09, RN08). | Horários reais, integração com a API do Grande Recife Consórcio ou GPS. |
| **Alterado:** o ponto funciona todos os dias, das 22h00 até 01h30 (RN01), com saídas de madrugada na base simulada. | Pedido de corrida dentro do sistema. |
| **Alterado:** a consulta usa só bairro e horário (RF02); o campo Dia saiu. | Mapa interativo com GPS e mais de um ponto seguro. |
| **Novo:** interface de aplicativo com 4 abas, bairros em botões e botão "Agora". | Cadastro de usuários e coleta de dados pessoais (RNF06 continua valendo). |
| **Novo:** casos CA11 a CA16 e EX02; CA02 a CA05 e CA08 atualizados. | Instalação como aplicativo (PWA) e uso sem internet depois da primeira visita. |

**Por que essas mudanças.**
- **RN08:** responde a dúvida de quem está indo embora, entre esperar e pedir um carro. Na pesquisa de campo, a espera no escuro levava às estratégias defensivas.
- **RN01 nova:** a dispersão do público não acontece só na sexta e no sábado nem termina à meia-noite. Na observação de campo de 21/08, o grupo com chamada de vídeo estava na Rua da Moeda às 23h45, perto do fim da antiga janela. Estender até 01h30 cobre quem sai depois da meia-noite.
- **Interface de aplicativo:** o usuário consulta pelo celular na hora de ir embora. Abrir direto na consulta e tocar no bairro em vez de abrir uma lista deixa o caminho mais curto.

## 4 Mudanças entre v0.1 e v0.2

### 4.1 Regras e dados

| # | Item | Antes (v0.1) | Depois (v0.2) | Justificativa | Como foi verificado |
|---|---|---|---|---|---|
| M1 | Regra de espera | Não existia. | **RN08:** espera = próximo horário − horário da consulta, em minutos. Se for **maior que 30**, sugere também o app. Com exatamente 30, não sugere. | Ajudar a decidir entre esperar e pedir um carro. | CA02 (30 min, sem app), CA12 (31, com app), CA11 (39, com app). |
| M2 | Requisito de espera | RF01 a RF08. | **RF09** novo: exibir a espera e sugerir app quando ela é longa. | Registrar o comportamento novo como requisito. | CA11 e CA12. |
| M3 | **Janela do ponto (RN01)** | Sexta e sábado, das 22h00 às 23h59. 00h00 já era inativo. | **Todos os dias, das 22h00 até 01h29.** 01h30 já é inativo. | Atender a dispersão de todos os dias e de quem sai depois da meia-noite. | CA03 (22h00 ativo), CA09 (21h59 inativo), CA13 (00h00 agora ativo), CA15 (01h29 ativo), CA16 (01h30 inativo). |
| M4 | Função `pontoAtivo()` (`janela.js`) | `pontoAtivo(dia, minutos)`: dia 5 ou 6 **e** minutos ≥ 1320. | `pontoAtivo(minutos)`: minutos ≥ 1320 **ou** minutos < 90. | A janela atravessa a meia-noite, então são dois trechos ligados por "ou". | CA13 a CA16; troca proposital de `<` por `<=` fez o CA16 falhar (seção 9.3). |
| M5 | Consulta de madrugada (`horarios.js`) | O horário da consulta não passava da meia-noite (o ponto fechava às 00h). | Nova função `minutosDaNoite()`: horário antes do meio-dia ganha +24h, como já acontecia com as saídas. | Sem isso, às 00h40 o sistema mostraria 22h20 como "próximo" e uma espera negativa. | CA14 (00h40 → 01h00, 20 min); sem a função, CA13 a CA15 falham (seção 9.3). |
| M6 | Saídas simuladas (`dados.js`) | Última saída: 00h20 (CJ-01) e 00h30 (CJ-02). | **CJ-01 ganha 01h00 e CJ-02 ganha 01h20.** | Com o ponto até 01h30, era preciso haver Bacurau depois da meia-noite. | CA14 (01h00) e CA15 (depois de 01h20 → app). |
| M7 | Consulta sem o dia (`consulta.js`, RF02) | `consultar(bairro, dia, horario)`; o dia era validado. | `consultar(bairro, horario)`; o dia saiu da regra e da tela. | O dia não muda mais o resultado; manter o campo confundiria o usuário. | Todos os testes passaram a usar só bairro e horário (18 de 18). |
| M8 | **CA08** | Quinta, 23h00 → **Inativo**. | **15h00 → Inativo.** Quinta às 23h00 agora é **Ativo**. | Com a RN01 nova, o dia não deixa o ponto inativo; o caso "fora da janela" passou a ser um horário da tarde. | `testes.html`. |
| M9 | Mensagem do ponto inativo | "O Ponto Seguro funciona só na sexta e no sábado, das 22h às 00h." | "O Ponto Seguro funciona todos os dias, das 22h até 01h30." | Acompanhar a RN01 nova. | CA08, CA16, TM04. |
| M10 | Esperado do **CA05** | Ativo · CJ-01 · 00h20 · Baia 1 · com rota | Ativo · CJ-01 · 00h20 · Baia 1 · **espera 35 min · sugere app** · com rota | Consequência da RN08: 35 min passa do limite. | `testes.html`, TM02. |
| M11 | Esperado dos **CA02, CA03, CA04** | Sem a espera. | Com a espera: 30, 30 e 0 min, sem sugestão de app. | O resumo dos testes passou a conferir a espera. | `testes.html`. |
| M12 | Testes | 11 testes (CA01–CA10, EX01). | **18 testes**: + CA11, CA12, EX02 (RN08) e CA13 a CA16 (RN01 nova). | Cobrir as regras novas e os seus limites. | `testes.html`: 18 de 18. |

### 4.2 Interface

| # | Item | Antes (v0.1) | Depois (v0.2) | Justificativa | Como foi verificado |
|---|---|---|---|---|---|
| M13 | Organização da página | Página longa: abertura, problema, como funciona, consulta, mapa e rodapé. A consulta ficava no meio. | **4 telas com abas fixas embaixo:** Consultar (abre primeiro), Saídas, Mapa e Sobre. | Cara de aplicativo: a tarefa principal fica na primeira tela, sem rolar. | TM08: trocar de aba mostra só a tela escolhida. |
| M14 | Escolha do bairro (RF01) | Lista suspensa (`select`). | **6 botões de toque**; Madalena e Várzea mostram "só app". | Um toque em vez de abrir uma lista; quem vai para bairro sem Bacurau já sabe antes de consultar. | CA01 (lista de bairros) e TM01. |
| M15 | Dia e horário (RF02) | Campos Dia e Horário. | Só **Horário**, com o botão **Agora**. | O dia saiu da regra (M7); o botão volta ao horário atual depois de um teste. | TM01 a TM07. |
| M16 | Status do ponto | Frase na abertura da página. | Pílula **Aberto/Fechado** no topo, visível em todas as abas, e cartão azul na tela Consultar. | Saber na hora se o ponto está funcionando. | Conferido abrindo o site fora da janela (mostra "Fechado" e "Abre às 22h"). |
| M17 | Rota luminosa na tela Mapa | Só aparecia depois de uma consulta. | Também fica na aba Mapa, abaixo do esquema. | Quem quer só saber o caminho não precisa consultar. | TM08. |
| M18 | Tempo de espera na tela | Não existia. | "Faltam X minutos" ou "Saindo agora", e o quadro "Espera longa" acima de 30 min. | RF09. | TM01, TM02, TM03. |
| M19 | Atualização dos arquivos | Arquivos chamados sem versão. | `?v=0.2` no fim dos arquivos `.js` e `.css` (`?v=0.2.1` no CSS e no símbolo depois da troca de cores). | Nos nossos testes, o navegador guardou o `janela.js` antigo e mostrou "Inativo" às 23h45. A versão no endereço obriga o navegador a baixar o arquivo novo. | Depois da mudança, TM02 mostrou "Ativo" com o cache limpo e sem limpar. |
| M20 | **Paleta de cores** | Azul-marinho de fundo, placas azuis com filete branco, âmbar forte e texto branco-azulado. | **Grafite quente** de fundo, placas escuras com filete creme, âmbar mais suave (cor de latão), texto creme e estados em sálvia (ativo) e terracota (inativo). O símbolo do logo segue as mesmas cores. | A equipe achou o azul genérico, com "cara de IA". A nova paleta mantém a ideia da noite iluminada pelo poste de sódio, com menos saturação e mais contraste confortável para ler à noite. | Conferido nas 4 abas em 390 px; textos continuam legíveis sobre o fundo escuro. |
| M21 | **Nome das linhas noturnas** | "Corujão" (ex.: "Linha corujão", painel "Corujões"). | **"Bacurau"** ("Linha Bacurau", painel "Linhas Bacurau"). No código, o tipo de resultado `"corujao"` virou `"bacurau"`. Os códigos das linhas simuladas (CJ-01, CJ-02, CJ-03) foram mantidos. | Bacurau é o nome usado no Recife para os ônibus da madrugada, então o usuário reconhece na hora. Os documentos anteriores (Entrega 1 e v0.1) continuam com "corujão", porque são registros preservados. | `testes.html`: 18 de 18. Conferido nas abas Consultar, Saídas e Sobre. Arquivos alterados com `?v=0.2.2` no endereço (M19). |

As fontes, o símbolo e a ideia visual (a noite iluminada pelo poste de sódio e a placa de rua com filete) **foram mantidos**. Mudaram a organização da tela e a paleta (M20), que saiu do azul para o grafite quente com âmbar suave.

## 5 Requisitos atualizados

### Funcionais

| ID | Comportamento esperado | Entrada e saída | Regras | Situação na v0.2 |
|---|---|---|---|---|
| RF01 | Exibir os bairros de destino disponíveis. | **Entrada:** abertura da consulta · **Saída:** 6 botões de bairro | RN03 | Mantido (agora em botões) |
| RF02 | Definir o horário da consulta: usa o relógio do aparelho e permite ajustar. | **Entrada:** horário · **Saída:** horário usado na consulta | RN01 | **Alterado:** o dia saiu |
| RF03 | Exibir o status do Ponto Seguro. | **Entrada:** horário · **Saída:** "Ativo" ou "Inativo" | RN01, RN02 | Mantido |
| RF04 | Consultar o transporte por bairro de destino. | **Entrada:** bairro e horário · **Saída:** linha, próximo horário e baia | RN03, RN04 | Mantido |
| RF05 | Indicar a alternativa por app quando não houver Bacurau. | **Entrada:** bairro sem linha ou sem saída restante · **Saída:** embarque por app e local | RN05 | Mantido |
| RF06 | Exibir o guia de rota luminosa até o ponto. | **Entrada:** consulta com o ponto ativo, ou aba Mapa · **Saída:** passos até o ponto | RN06 | Mantido |
| RF07 | Avisar quando a consulta é feita sem destino ou com horário inválido. | **Entrada:** consulta incompleta · **Saída:** mensagem; nenhum horário | RN03 | Mantido |
| RF08 | Modo orientador: registrar o tipo de transporte e mostrar a contagem. | **Entrada:** senha e tipo · **Saída:** registro ou acesso negado | RN07 | **Fora da v0.2** |
| **RF09** | **Exibir o tempo de espera até o próximo Bacurau e sugerir o app quando a espera é longa.** | **Entrada:** consulta com Bacurau · **Saída:** "Faltam X minutos" e, acima de 30, a sugestão de app | **RN08** | **Novo** |

### Não funcionais

| ID | Condição exigida | Como conferir | Situação |
|---|---|---|---|
| RNF01 | Textos em português. | Ler as quatro abas e os resultados. | Mantido |
| RNF02 | Funciona no celular, sem rolagem horizontal. | Modo responsivo do navegador com 360–390 px. | Mantido; conferido nas 4 abas |
| RNF03 | Status, linha, próximo horário, **tempo de espera** e baia (ou a alternativa por app) aparecem juntos, na mesma tela. | Fazer uma consulta e localizar tudo sem trocar de aba. | **Atualizado** |
| RNF04 | Horários no formato 24h (23h40, 00h20, 01h00). | Conferir o resultado e a aba Saídas. | Mantido |
| RNF05 | Aviso "dados simulados" no resultado. | Localizar o aviso. | Mantido |
| RNF06 | Nenhum dado pessoal pedido ou guardado. | Verificar que não há campo de dado pessoal. | Mantido |
| RNF07 | Acesso gratuito pelo link ou pelo `index.html`. | Abrir o link do GitHub Pages. | Mantido |

## 6 Regras de negócio atualizadas

| ID | Regra | Situação |
|---|---|---|
| **RN01** | **O ponto está ativo todos os dias, das 22h00 até 01h29, incluindo 22h00. Às 01h30 já está inativo. A janela atravessa a meia-noite: de 22h00 a 23h59 e de 00h00 a 01h29.** | **Alterada** (antes: só sexta e sábado, das 22h00 às 23h59) |
| RN02 | Fora da janela, informa que o ponto está inativo e mostra as opções regulares, **sem** baia nem horário de Bacurau. | Mantida |
| RN03 | A consulta só é feita para um bairro cadastrado e com horário válido. Sem destino ou com horário inválido, mostra uma mensagem e nenhum horário. | Mantida |
| RN04 | O **próximo horário** é a primeira saída igual ou posterior ao horário da consulta. Saídas **e consultas** entre 00h00 e 01h29 pertencem à mesma noite e vêm depois das 23h59. | **Ampliada:** a consulta de madrugada também conta como mesma noite |
| RN05 | Sem Bacurau direto, ou sem mais saídas na noite, indica o embarque por app na área junto ao ponto. | Mantida |
| RN06 | Com o ponto ativo, mostra a rota luminosa até o ponto. | Mantida |
| RN07 | Registro de atendimento só depois da autenticação do orientador. | Fora da v0.2 |
| **RN08** | **Tempo de espera = próximo horário − horário da consulta, em minutos, contando 00h20 como 24h20. Se for maior que 30, mostra também a sugestão de app com o local. Com 30 ou menos, não sugere. A linha, o horário e a baia continuam na tela.** | **Nova** |

### Base de transporte (DADOS SIMULADOS) na v0.2

| Bairro | Linha | Saídas | Baia |
|---|---|---|---|
| Boa Viagem | CJ-01 | 22h20, 23h00, 23h40, 00h20, **01h00** | Baia 1 |
| Casa Amarela | CJ-02 | 22h30, 23h30, 00h30, **01h20** | Baia 2 |
| Afogados | CJ-03 | 22h15, 23h15, 00h15 | Baia 1 |
| Olinda | CJ-04 | 22h40, 23h50 | Baia 3 |
| Madalena | Sem Bacurau direto | — | Embarque por app |
| Várzea | Sem Bacurau direto | — | Embarque por app |

**Relação entre requisito, regra e critério.**
- **Limite da espera:** o RF09 pede a espera, e a RN08 define o limite "maior que 30". Por isso o CA02 (30 min) não sugere app e o CA12 (31 min) sugere.
- **Fim da janela:** a RN01 diz que o ponto fecha às 01h30. Por isso o CA15 (01h29) é ativo e o CA16 (01h30) é inativo.
- **Madrugada:** a RN04 ampliada faz uma consulta às 00h40 procurar saídas depois de 00h40. Ela não volta para 22h20 (CA14).

## 7 Critérios de aceitação atualizados

Os CA01 a CA10 vêm da entrega 1. Na v0.2, CA02 a CA05 ganharam a espera, o CA08 mudou de entrada e o dia saiu de todos os casos.

| ID | Dado | Quando | Então | RF e RN |
|---|---|---|---|---|
| CA01 | A consulta aberta. | O usuário vê os bairros. | Mostra os 6 bairros. | RF01 · RN03 |
| CA02 | 23h10. | Consulta Boa Viagem. | Ativo; CJ-01; **23h40**; Baia 1; **faltam 30 minutos, sem sugestão de app**; rota. | RF02–RF04, RF06, RF09 · RN01, RN04, RN06, RN08 |
| CA03 | **22h00** (início da janela). | Consulta Casa Amarela. | Ativo; CJ-02; **22h30**; Baia 2; faltam 30 minutos, sem app. | RF03, RF04, RF09 · RN01, RN04, RN08 |
| CA04 | 23h00. | Consulta Boa Viagem. | Próximo **23h00**; "Saindo agora"; Baia 1. | RF04, RF09 · RN04, RN08 |
| CA05 | 23h45. | Consulta Boa Viagem. | Próximo **00h20**; **faltam 35 minutos e sugere app**; Baia 1. | RF04, RF09 · RN04, RN08 |
| CA06 | 23h00. | Consulta Madalena. | Ativo; sem Bacurau direto; embarque por app; rota. | RF05, RF06 · RN05, RN06 |
| CA07 | 23h55. | Consulta Olinda. | Sem mais saídas da CJ-04 (última 23h50); embarque por app. | RF05 · RN04, RN05 |
| **CA08** | **15h00 (fora da janela).** | Consulta Boa Viagem. | Inativo; opções regulares; sem baia nem horário. | RF03 · RN01, RN02 |
| CA09 | **21h59** (um minuto antes). | Consulta Boa Viagem. | Inativo, como no CA08. | RF03 · RN01, RN02 |
| CA10 | 23h00. | Consulta sem bairro. | "Escolha um bairro de destino." e nenhum horário. | RF07 · RN03 |
| EX01 | — | Consulta Boa Viagem às 25:00. | "Informe um horário válido, por exemplo 23:10." | RF07 · RN03 |
| **CA11** | 23h01. | Consulta Boa Viagem. | Próximo 23h40; faltam 39 minutos; sugere app. | RF09 · RN08 |
| **CA12** | 23h09. | Consulta Boa Viagem. | Próximo 23h40; faltam 31 minutos; sugere app (um minuto acima do limite). | RF09 · RN08 |
| **EX02** | — | Consulta Boa Viagem com o horário em branco. | "Informe um horário válido, por exemplo 23:10." | RF07 · RN03 |
| **CA13** | **00h00** (meia-noite). | Consulta Afogados. | **Ativo** (na v0.1 era inativo); próximo 00h15; faltam 15 minutos. | RF03, RF04 · RN01, RN04 |
| **CA14** | **00h40** (madrugada). | Consulta Boa Viagem. | Próximo **01h00**, não 22h20; faltam 20 minutos. | RF04, RF09 · RN04, RN08 |
| **CA15** | **01h29** (último minuto). | Consulta Casa Amarela. | Ativo; a última saída (01h20) já passou → embarque por app. | RF05 · RN01, RN05 |
| **CA16** | **01h30** (fim da janela). | Consulta Casa Amarela. | **Inativo**; opções regulares. | RF03 · RN01, RN02 |

**Conferência à mão:**
- **Espera** (saídas da CJ-01: 22h20, 23h00, 23h40, 00h20, 01h00):
  - CA02: 23h40 − 23h10 = **30**, sem app.
  - CA12: 23h40 − 23h09 = **31**, com app.
  - CA11: 23h40 − 23h01 = **39**, com app.
  - CA05: 24h20 − 23h45 = **35**, com app.
  - CA04: 23h00 − 23h00 = **0**, "Saindo agora".
- **Madrugada:**
  - CA14: 00h40 vale 24h40; a primeira saída igual ou depois disso é 01h00 (25h00), então a espera é **20**.
  - CA13: 00h00 vale 24h00; a primeira saída da CJ-03 igual ou depois disso é 00h15 (24h15), então a espera é **15**.
- **Limites da janela:**
  - 21h59 (1319 min): não é ≥ 1320 nem < 90, então **inativo**.
  - 22h00 (1320 min): ≥ 1320, então **ativo**.
  - 01h29 (89 min): < 90, então **ativo**.
  - 01h30 (90 min): não é < 90, então **inativo**.

## 8 Lógica: entrada → regra → saída

A função `consultar(bairro, horario)`, em `consulta.js`, aplica as regras nesta ordem:

| Passo | Pergunta | Regra | Arquivo | Se sim → saída |
|---|---|---|---|---|
| 1 | Falta o bairro, ou o horário é inválido ou está em branco? | RN03 | `consulta.js`, `horarios.js` | Mensagem de erro |
| 2 | O horário está fora da janela, que vai das 22h00 até 01h29? | RN01, RN02 | `janela.js` | "Inativo" e opções regulares |
| 3 | O bairro não tem Bacurau direto? | RN05 | `consulta.js` | Aplicativo e rota |
| 4 | Não há mais saídas na noite? (consulta de madrugada conta +24h) | RN04, RN05 | `horarios.js` | Aplicativo e rota |
| 5 | Caso contrário, qual é a próxima saída? | RN04 | `horarios.js` | Linha, próximo horário e baia |
| 6 | A espera até essa saída é maior que 30 minutos? | RN08 | `horarios.js`, `dados.js`, `consulta.js` | Mostra também a sugestão de app. Em todos os casos, mostra a espera. |

**Trechos principais:**
```js
// janela.js — RN01 (v0.2)
function pontoAtivo(minutos) {
  return minutos >= INICIO_DA_JANELA || minutos < FIM_DA_JANELA; // 1320 e 90
}

// horarios.js — consulta de madrugada pertence à noite anterior
function minutosDaNoite(minutos) {
  return minutos < 12 * 60 ? minutos + 24 * 60 : minutos;
}

// consulta.js — RN08
const espera = minutosDeEspera(proxima, minutos);
const sugerirApp = espera > LIMITE_DE_ESPERA; // 30
```

## 9 Casos de teste

### 9.1 Testes automáticos

**Como executar:** abrir `testes.html` (link na seção 1). Cada linha roda `consultar()` com uma entrada fixa e compara o esperado com o observado. Para ver o mesmo resultado na tela, fazer a consulta na aba Consultar com o mesmo bairro e horário.

Execução registrada em **30/11/2026**, no navegador (Chromium) e no Node.js, com o código final da v0.2: **18 de 18 passaram**.

| ID | Passos (bairro · horário → Ver minha volta) | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| CA01 | Abrir a aba Consultar | Boa Viagem, Casa Amarela, Afogados, Olinda, Madalena, Várzea | Boa Viagem, Casa Amarela, Afogados, Olinda, Madalena, Várzea | ✅ Passou |
| CA02 | Boa Viagem · 23:10 | Ativo · CJ-01 · 23h40 · Baia 1 · espera 30 min · com rota | Ativo · CJ-01 · 23h40 · Baia 1 · espera 30 min · com rota | ✅ Passou |
| CA03 | Casa Amarela · 22:00 | Ativo · CJ-02 · 22h30 · Baia 2 · espera 30 min · com rota | Ativo · CJ-02 · 22h30 · Baia 2 · espera 30 min · com rota | ✅ Passou |
| CA04 | Boa Viagem · 23:00 | Ativo · CJ-01 · 23h00 · Baia 1 · espera 0 min · com rota | Ativo · CJ-01 · 23h00 · Baia 1 · espera 0 min · com rota | ✅ Passou |
| CA05 | Boa Viagem · 23:45 | Ativo · CJ-01 · 00h20 · Baia 1 · espera 35 min · sugere app · com rota | Ativo · CJ-01 · 00h20 · Baia 1 · espera 35 min · sugere app · com rota | ✅ Passou |
| CA06 | Madalena · 23:00 | Ativo · aplicativo · com rota | Ativo · aplicativo · com rota | ✅ Passou |
| CA07 | Olinda · 23:55 | Ativo · aplicativo · com rota | Ativo · aplicativo · com rota | ✅ Passou |
| CA08 | Boa Viagem · 15:00 | Inativo · opções regulares | Inativo · opções regulares | ✅ Passou |
| CA09 | Boa Viagem · 21:59 | Inativo · opções regulares | Inativo · opções regulares | ✅ Passou |
| CA10 | (sem bairro) · 23:00 | Erro: Escolha um bairro de destino. | Erro: Escolha um bairro de destino. | ✅ Passou |
| EX01 | Boa Viagem · 25:00 | Erro: Informe um horário válido, por exemplo 23:10. | Erro: Informe um horário válido, por exemplo 23:10. | ✅ Passou |
| CA11 | Boa Viagem · 23:01 | Ativo · CJ-01 · 23h40 · Baia 1 · espera 39 min · sugere app · com rota | Ativo · CJ-01 · 23h40 · Baia 1 · espera 39 min · sugere app · com rota | ✅ Passou |
| CA12 | Boa Viagem · 23:09 | Ativo · CJ-01 · 23h40 · Baia 1 · espera 31 min · sugere app · com rota | Ativo · CJ-01 · 23h40 · Baia 1 · espera 31 min · sugere app · com rota | ✅ Passou |
| EX02 | Boa Viagem · (horário em branco) | Erro: Informe um horário válido, por exemplo 23:10. | Erro: Informe um horário válido, por exemplo 23:10. | ✅ Passou |
| CA13 | Afogados · 00:00 | Ativo · CJ-03 · 00h15 · Baia 1 · espera 15 min · com rota | Ativo · CJ-03 · 00h15 · Baia 1 · espera 15 min · com rota | ✅ Passou |
| CA14 | Boa Viagem · 00:40 | Ativo · CJ-01 · 01h00 · Baia 1 · espera 20 min · com rota | Ativo · CJ-01 · 01h00 · Baia 1 · espera 20 min · com rota | ✅ Passou |
| CA15 | Casa Amarela · 01:29 | Ativo · aplicativo · com rota | Ativo · aplicativo · com rota | ✅ Passou |
| CA16 | Casa Amarela · 01:30 | Inativo · opções regulares | Inativo · opções regulares | ✅ Passou |

**Placar:** 18 de 18 testes passaram (v0.1: 11 de 11).

### 9.2 Testes manuais na tela (para a apresentação)

Qualquer integrante consegue fazer sozinha pelo link da aplicação. Em todos: na aba **Consultar**, tocar no bairro, digitar o horário e tocar em **Ver minha volta**.

| ID | Passos | Resultado esperado | Resultado observado (30/11) | Situação |
|---|---|---|---|---|
| TM01 | **Boa Viagem**, **23:10**. | "Ponto Seguro: Ativo", próximo ônibus **23h40**, "**Faltam 30 minutos**", CJ-01, Baia 1, rota. **Sem** o quadro "Espera longa". | Como esperado. | ✅ Passou |
| TM02 | **Boa Viagem**, **23:45**. | **00h20**, "**Faltam 35 minutos**", Baia 1 e o quadro **"Espera longa: mais de 30 minutos"**. Sem rolagem horizontal. | Como esperado, em 390 px. | ✅ Passou |
| TM03 | **Boa Viagem**, **23:00**. | **23h00**, "**Saindo agora**", sem quadro de app. | Como esperado. | ✅ Passou |
| TM04 | **Boa Viagem**, **15:00**. | "Ponto Seguro: Inativo", "funciona todos os dias, das 22h até 01h30" e opções regulares. | Como esperado. | ✅ Passou |
| TM05 | Nenhum bairro, **23:00**. | "Escolha um bairro de destino." e nenhum horário. | Como esperado. | ✅ Passou |
| TM06 | **Boa Viagem**, **00:40**. | Ativo, **01h00**, "**Faltam 20 minutos**". | Como esperado. | ✅ Passou |
| TM07 | **Casa Amarela**, **01:30**. | "Ponto Seguro: Inativo". | Como esperado. | ✅ Passou |
| TM08 | Tocar nas abas **Saídas**, **Mapa** e **Sobre** e voltar para **Consultar**. | Cada aba mostra só a sua tela e fica destacada em âmbar. O Mapa mostra o esquema e a rota luminosa. | Como esperado, sem erros no console. | ✅ Passou |

### 9.3 Como confirmamos que os testes pegam erro

Fizemos três trocas de propósito numa **cópia** do código, sem mexer no repositório:

| Troca proposital | Placar | Testes que falharam | O que isso prova |
|---|---|---|---|
| `espera > LIMITE_DE_ESPERA` → `>=` | 16 de 18* | CA02 e CA03 | O limite de 30 min está testado. |
| `minutos < FIM_DA_JANELA` → `<=` | 17 de 18 | CA16 | O fechamento às 01h30 está testado. |
| Tirar `minutosDaNoite()` de `proximaSaida()` | 15 de 18 | CA13, CA14 e CA15 (mostravam 22h15, 22h20 e 22h30, com espera negativa) | A consulta de madrugada está testada. |

\* A primeira troca foi feita quando havia 14 testes (12 de 14); com 18 testes, as mesmas duas falhas dão 16 de 18.

Depois de cada troca, o código voltou ao correto e o placar voltou para 18 de 18.

## 10 Organização do código e responsáveis na v0.2

Guilherme e João Pedro não participaram das entregas. As tarefas da v0.2 foram divididas entre as três integrantes; cada uma ficou com uma parte das regras e uma parte da interface.

| Tarefa | Arquivo | O que mudou | Regras | Responsável |
|---|---|---|---|---|
| T12 | `horarios.js` | `minutosDeEspera()` (RN08) e `minutosDaNoite()` (consulta de madrugada) | RN04, RN08 | Maria Luísa |
| T13 | `testes.js`, `testes.html` | CA02–CA05 e CA08 atualizados; CA11 a CA16 e EX02 novos; casos sem o dia | Todas | Maria Luísa |
| T14 | `dados.js` | `LIMITE_DE_ESPERA = 30` (1ª parte) · saídas 01h00 e 01h20 (2ª parte) | RN01, RN08 | Ana Luísa (limite) · Eduarda (saídas) |
| T15 | `consulta.js` | Espera e sugestão de app (1ª parte) · consulta sem o dia (2ª parte) | RN05, RN08 | Ana Luísa |
| T16 | `janela.js` | RN01 nova: todos os dias, 22h00 até 01h30 | RN01 | Ana Luísa |
| T17 | `index.html` | Estrutura de aplicativo: 4 telas, abas, botões de bairro e botão Agora | RF01, RF02, RNF01–RNF03 | Maria Luísa (2ª parte) · Eduarda (1ª parte) |
| T18 | `app.js` | Abas, botões de bairro, botão Agora, status no topo e rota na aba Mapa | RF01–RF06, RF09 | Ana Luísa (2ª parte) · Eduarda (1ª parte) |
| T19 | `estilo.css`, `logo/*.svg` | Visual de aplicativo e paleta nova (grafite quente e âmbar suave) | RNF02, RNF03 | Eduarda |
| T20 | `ENTREGA_3_V02.md`, `README.md`, tag `v0.2` | Documentação final, histórico e versão | — | Eduarda (revisão de todas) |

## 11 Registro individual de contribuição técnica

| Integrante | Contribuição técnica na v0.2 | Requisitos e regras | Como testou ou conferiu | Commits |
|---|---|---|---|---|
| Ana Luísa Raposo<br>@almar-sys | **1ª parte:** `dados.js` (limite de 30 min) e `consulta.js` (espera e sugestão de app). **2ª parte:** `janela.js` (RN01 nova, todos os dias, 22h00 até 01h30), `consulta.js` (consulta sem o dia) e `app.js` (abas, botões de bairro, botão Agora). | RF01, RF02, RF09 · RN01, RN05, RN08 | Conferiu à mão os limites da janela (21h59, 22h00, 01h29, 01h30) e testou no site o TM02, o TM07 e o TM08 (troca de abas). | [7b2b0eb](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/7b2b0eb) · [50a8361](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/50a8361) · [3c49f85](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/3c49f85) |
| Eduarda Stalliviere<br>@eduardalagiewk4 | **1ª parte:** tela da espera e quadro "Espera longa". **2ª parte:** saídas de madrugada em `dados.js`, visual de aplicativo e paleta nova em `estilo.css` e no logo, esta documentação, o README e a tag `v0.2`. | RF09 · RN01, RN08 · RNF01–RNF03 | Testou no celular o TM02 (sem rolagem horizontal), o TM03 e o TM06 (00h40 → 01h00) e conferiu `testes.html` com 18 de 18. | [9acd314](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/9acd314) · [da3f805](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/da3f805) · [4c33f6d](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/4c33f6d) · [d1f76c5](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/d1f76c5) |
| Maria Luísa Barros<br>@marialuisaram0s | **1ª parte:** `minutosDeEspera()` e testes CA11, CA12 e EX02. **2ª parte:** `minutosDaNoite()` em `horarios.js`, testes CA13 a CA16 e casos sem o dia, e a estrutura de aplicativo em `index.html`. | RF01, RF07, RF09 · RN03, RN04, RN08 | Rodou `testes.html` (18 de 18), conferiu à mão o CA14 (00h40 = 24h40 → 01h00, 20 min) e testou no site o TM01 e o TM05. | [dfe36da](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/dfe36da) · [364e654](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/364e654) · [f81e463](https://github.com/eduardalagiewk4/ponto-seguro-recife-antigo/commit/f81e463) |

## 12 Registro de uso de IA

O código da v0.2 foi feito com o apoio do Claude, a partir da proposta da seção 9 da entrega da v0.1 (RN08) e do pedido da equipe de mudar o horário do ponto e deixar o site com cara de aplicativo.

- **O que a equipe aceitou:**
  - cada regra num lugar só: janela em `janela.js`, limite em `dados.js` e cálculo em `horarios.js`;
  - a função `minutosDaNoite()`, que trata a consulta de madrugada do mesmo jeito que as saídas;
  - as 4 abas, mantendo as fontes e o símbolo do projeto;
  - a troca do azul por grafite quente e âmbar suave, depois que a equipe achou o azul com "cara de IA" (M20).
- **O que a equipe revisou e conferiu:**
  - o limite da espera é "**maior que** 30" (`>`), então o CA02 (30 min) não sugere app;
  - o fechamento às 01h30 usa "**menor que** 90" (`<`), então 01h30 é inativo, do mesmo jeito que 00h00 era inativo na v0.1;
  - a mudança do **CA05** (passou a sugerir app) e a do **CA08** (quinta às 23h agora é ativo) são consequências das regras novas, e não erros. As duas estão no quadro da seção 4;
  - as saídas de madrugada (01h00 e 01h20) são **simuladas**, como as outras, e continuam com o aviso;
  - o código continua em HTML, CSS e JavaScript simples, sem biblioteca, para todas conseguirem explicar.
- **Problema encontrado no teste:** ao testar a tela, o navegador usou o `janela.js` antigo guardado em cache e mostrou "Inativo" às 23h45. A correção foi o `?v=0.2` nos arquivos (M19).
- **Como testamos:** `testes.html` (18 de 18), os testes manuais TM01 a TM08 em 390 px e as três trocas propositais da seção 9.3.

## 13 Checklist antes de enviar (30/11, até 23h59)

- [x] Os commits da 2ª parte estão no repositório e os links foram colados na seção 11.
- [x] A tag `v0.2` aponta para o commit final.
- [ ] O site publicado abre na aba Consultar, com os bairros em botões (fazer o TM01 pelo link).
- [ ] `testes.html` publicado mostra **18 de 18**.
- [ ] O repositório é público, ou o professor tem acesso de leitura.
- [ ] Os slides da apresentação estão com link de visualização aberto.
- [ ] Cada integrante enviou no Classroom: este documento, os links dos próprios commits, a descrição do que fez, o que revisou na IA e os links do repositório, da aplicação e dos slides.
- [ ] Todas sabem fazer sozinhas os testes TM01 a TM08 e abrir `testes.html`.
