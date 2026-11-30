# Ponto Seguro Recife Antigo

Sistema de consulta de mobilidade noturna para quem sai da vida noturna do Bairro do Recife: a partir do bairro de destino, mostra se o Ponto Seguro está ativo, a linha corujão, o próximo horário, quanto tempo falta e a baia de embarque, ou a alternativa por aplicativo (também sugerida quando a espera passa de 30 minutos), e como chegar ao ponto pela rota iluminada.

**Fundamentos de Programação — AV2 · Projeto Lentes · ADM Tech, CESAR School**
**Lente 6 — Noite Segura, Cidade Viva · Squad Vaga-lumes Figitais (Grupo 6)**

## Acesso

- **Aplicação:** https://eduardalagiewk4.github.io/ponto-seguro-recife-antigo/
- **Testes automáticos:** https://eduardalagiewk4.github.io/ponto-seguro-recife-antigo/testes.html

## Como executar

**Pelo link:** abrir o endereço acima em qualquer navegador, no celular ou no computador.

**Sem internet:** clicar em **Code → Download ZIP**, descompactar e abrir `index.html` no navegador. Os testes ficam em `testes.html`.

**Dependências:** nenhuma. É HTML, CSS e JavaScript puro, sem instalação.

**Dados necessários:** já vêm no arquivo `dados.js`. São **dados simulados**: linhas, horários e baias criados pela equipe, que não são oficiais.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html`, `estilo.css`, `app.js` | Tela em forma de aplicativo: abas Consultar, Saídas, Mapa e Sobre |
| `consulta.js` | Fluxo da consulta (entrada → regras → resultado) |
| `janela.js` | Horário do ponto: todos os dias, 22h00 até 01h30 (RN01) |
| `horarios.js` | Próximo horário, consulta de madrugada e tempo de espera (RN04, RN08) |
| `dados.js` | Base simulada |
| `testes.html`, `testes.js` | Testes dos critérios de aceitação |

## Documentação

- [Entrega 1 — Definições e planejamento](ENTREGA_1_DEFINICOES.md) (17/11)
- [Entrega 2 — Versão v0.1](ENTREGA_2_V01.md) (24/11)
- [Entrega final — Versão v0.2](ENTREGA_3_V02.md) (01/12)

## Versões

| Versão | Data | Situação |
|---|---|---|
| Definições | 17/11 | Entregue |
| v0.1 | 24/11 | Tag `v0.1` |
| v0.2 | 01/12 | Tag `v0.2`: tempo de espera (RN08), ponto todos os dias das 22h até 01h30 (RN01) e interface de aplicativo |

## Recorte

Av. Alfredo Lisboa, entre o Paço do Frevo e o Terminal de Passageiros · todos os dias, das 22h até 01h30 (v0.2; na v0.1 era sexta e sábado, das 22h às 00h).

## Integrantes

| Nome | GitHub |
|---|---|
| Ana Luísa Mendonça dos Anjos Raposo | @almar-sys |
| Eduarda Stalliviere Lagiewka Martins | @eduardalagiewk4 |
| Guilherme Monteiro Saldanha | @usuario |
| João Pedro Bandeira de Souza | @usuario |
| Maria Luísa Ramos Gomes Barros | @marialuisaram0s |
