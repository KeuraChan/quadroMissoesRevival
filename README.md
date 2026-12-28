# Quadro de Missões — Taverna do Dragão Dormente

Quadro de contratos da Guilda para a campanha **Revival Chronicles**. Todo dia o quadro mostra 9 missões novas (resgate, caça e coleta), cada uma com local, dificuldade, prazo e recompensa.

**Acesse o site:** https://keurachan.github.io/quadroMissoesRevival/

## Como usar

1. Abra o site e clique em **Adentrar a Taverna**. As portas se abrem, começa a música e o quadro aparece.
2. Leia os cartazes. Clique em um deles para arrancá-lo do quadro e ver o contrato de perto. Clique em **Devolver ao quadro** (ou clique fora do cartaz, ou aperte Esc) para colocá-lo de volta.
3. Ajuste ou silencie a música e os efeitos sonoros no controle do canto inferior esquerdo. O volume fica salvo no navegador.
4. A versão atual aparece no canto inferior direito e leva ao [registro de mudanças](CHANGELOG.md).
5. O botão **Quadro de Missões Oficiais**, no topo, leva às [missões realizadas durante a campanha](https://keurachan.github.io/quadro-missoes-aedrim/), na mesma página.

As missões mudam à meia-noite e são **as mesmas para todos os jogadores** no mesmo dia, então o mestre e o grupo veem o mesmo quadro.

## Os cartazes

Cada cartaz mostra:

- **Tipo e alvo:** Contrato de Resgate, Caça ou Coleta, e quem/o que deve ser resgatado, caçado ou colhido.
- **Descrição:** uma linha curta com quem pediu (um morador da cidade) e uma dica da dificuldade.
- **Local, recompensa e prazo.**
- **Prova:** o teste que resolve a missão fora do jogo.
- **Selo de CD** no canto: verde (tier 1), azul (tier 2), vermelho (tier 3) ou roxo (tier 4).

### Testes fora do jogo

| Tipo | Teste |
|---|---|
| Coleta | 1 teste de Inteligência (Natureza) ou Sabedoria (Sobrevivência) |
| Caça | 1 teste de Sabedoria (Sobrevivência) e 1 teste de ataque, armado ou com magia |
| Resgate | 5 testes de perícia, um de cada atributo (For, Des, Int, Sab, Car), e 1 salvaguarda de Constituição. Com 4 sucessos ou mais, o resgate é concluído |

## Como as coisas são calculadas

### Sorteio do dia
A data vira uma semente (DDMMAAAA, ex.: 12122026). Essa semente alimenta um sorteador fixo (mulberry32), que gera sempre a mesma sequência de missões para aquele dia. Detalhes visuais (texto, inclinação, tamanho do cartaz) usam um sorteador separado, então mexer neles não muda as missões.

### Dificuldade e CD
Cada missão sorteia uma **dificuldade** de 1 a 15. Tudo o mais sai dela:

- **CD = dificuldade + 5** (CD 6 a 20)
- **Prazo em dias = dificuldade** (1 a 15 dias de tempo livre)
- **Recompensa** cresce com o prazo e com o tier

Dificuldades baixas têm peso maior no sorteio, então aparecem mais. A chance de cada uma é o peso dela dividido pela soma dos pesos (61). Os pesos ficam em `PESO_DIFICULDADE`, em `js/gerador.js`.

### Tiers

| Tier | CD | Chance aproximada | Bônus no dinheiro |
|---|---|---|---|
| 1 | 6–9 | 46% | nenhum |
| 2 | 10–13 | 30% | nenhum |
| 3 | 14–17 | 16% | +15% |
| 4 | 18–20 | 8% | +30% |

O tier também define os alvos possíveis (inimigos, plantas e pessoas mais perigosos ou raros nos tiers altos) e os itens extras de caça e resgate.

### Prazo
O prazo é igual à dificuldade, em qualquer local: missões dentro e fora da cidade seguem a mesma regra. Só as missões de CD 6 duram 1 dia.

### Recompensa em moedas
A conta é feita em peças de prata (10 pp = 1 po) e arredondada para baixo:

**valor = base do tipo × multiplicador do prazo × bônus do tier**

- **Base do tipo** (sorteada): resgate 20 a 39 pp, caça 10 a 19 pp, coleta 5 a 9 pp. No mesmo prazo, o resgate sempre paga mais que a caça, e a caça mais que a coleta.
- **Multiplicador do prazo:** dias × 0,9. Com prazo de 1 dia, o multiplicador é 1.
- **Bônus do tier:** × 1 nos tiers 1 e 2, × 1,15 no tier 3 e × 1,3 no tier 4.

Exemplo: um resgate de CD 17 tem dificuldade 12, prazo de 12 dias e tier 3. Com base 20, paga 20 × (12 × 0,9) × 1,15 = 248 pp, ou seja, **24 po, 8 pp**.

### Tabela completa
Menor e maior pagamento em moedas para cada CD, sem contar o item extra:

| CD | Tier | Prazo | Chance | Resgate | Caça | Coleta |
|---|---|---|---|---|---|---|
| 6 | 1 | 1 dia | 13,1% | 2 po a 3 po, 9 pp | 1 po a 1 po, 9 pp | 5 pp a 9 pp |
| 7 | 1 | 2 dias | 13,1% | 3 po, 6 pp a 7 po | 1 po, 8 pp a 3 po, 4 pp | 9 pp a 1 po, 6 pp |
| 8 | 1 | 3 dias | 9,8% | 5 po, 4 pp a 10 po, 5 pp | 2 po, 7 pp a 5 po, 1 pp | 1 po, 3 pp a 2 po, 4 pp |
| 9 | 1 | 4 dias | 9,8% | 7 po, 2 pp a 14 po | 3 po, 6 pp a 6 po, 8 pp | 1 po, 8 pp a 3 po, 2 pp |
| 10 | 2 | 5 dias | 8,2% | 9 po a 17 po, 5 pp | 4 po, 5 pp a 8 po, 5 pp | 2 po, 2 pp a 4 po |
| 11 | 2 | 6 dias | 8,2% | 10 po, 8 pp a 21 po | 5 po, 4 pp a 10 po, 2 pp | 2 po, 7 pp a 4 po, 8 pp |
| 12 | 2 | 7 dias | 6,6% | 12 po, 6 pp a 24 po, 5 pp | 6 po, 3 pp a 11 po, 9 pp | 3 po, 1 pp a 5 po, 6 pp |
| 13 | 2 | 8 dias | 6,6% | 14 po, 4 pp a 28 po | 7 po, 2 pp a 13 po, 6 pp | 3 po, 6 pp a 6 po, 4 pp |
| 14 | 3 | 9 dias | 4,9% | 18 po, 6 pp a 36 po, 3 pp | 9 po, 3 pp a 17 po, 6 pp | 4 po, 6 pp a 8 po, 3 pp |
| 15 | 3 | 10 dias | 4,9% | 20 po, 7 pp a 40 po, 3 pp | 10 po, 3 pp a 19 po, 6 pp | 5 po, 1 pp a 9 po, 3 pp |
| 16 | 3 | 11 dias | 3,3% | 22 po, 7 pp a 44 po, 4 pp | 11 po, 3 pp a 21 po, 6 pp | 5 po, 6 pp a 10 po, 2 pp |
| 17 | 3 | 12 dias | 3,3% | 24 po, 8 pp a 48 po, 4 pp | 12 po, 4 pp a 23 po, 5 pp | 6 po, 2 pp a 11 po, 1 pp |
| 18 | 4 | 13 dias | 3,3% | 30 po, 4 pp a 59 po, 3 pp | 15 po, 2 pp a 28 po, 8 pp | 7 po, 6 pp a 13 po, 6 pp |
| 19 | 4 | 14 dias | 3,3% | 32 po, 7 pp a 63 po, 8 pp | 16 po, 3 pp a 31 po, 1 pp | 8 po, 1 pp a 14 po, 7 pp |
| 20 | 4 | 15 dias | 1,6% | 35 po, 1 pp a 68 po, 4 pp | 17 po, 5 pp a 33 po, 3 pp | 8 po, 7 pp a 15 po, 7 pp |

Para mudar os valores, edite `RECOMPENSA_BASE`, `ESCALA_POR_DIA` e `BONUS_TIER` em `js/recompensas.js` (e atualize esta tabela).

### Itens extras
- **Caça:** sempre traz um item útil do livro (Poção de Cura, Antitoxina, Fogo Alquímico, venenos, pergaminhos...) ou uma parte de monstro com valor de venda. Itens melhores nos tiers altos.
- **Resgate:** 50% de chance de uma gema ou obra de arte do Guia do Mestre, de 10 po (tier 1) a 250 po (tier 4).
- **Coleta:** sempre traz um ingrediente de alquimia.

