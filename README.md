# Quadro de Missões — Taverna do Dragão Dormente

Quadro de contratos da Guilda para a campanha **Revival Chronicles**. Todo dia o quadro mostra 9 missões novas (resgate, caça e coleta), cada uma com local, dificuldade, prazo e recompensa.

**Acesse o site:** https://keurachan.github.io/quadroMissoesRevival/

## Como usar

1. Abra o site e clique em **Adentrar a Taverna**. As portas se abrem, começa a música e o quadro aparece.
2. Leia os cartazes. Clique em um deles para arrancá-lo do quadro e ver o contrato de perto. Clique em **Devolver ao quadro** (ou clique fora do cartaz, ou aperte Esc) para colocá-lo de volta.
3. Ajuste ou silencie a música no controle do canto inferior esquerdo. O volume fica salvo no navegador.
4. A versão atual aparece no canto inferior direito e leva ao [registro de mudanças](CHANGELOG.md).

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

### Dificuldade, CD e tiers
A dificuldade vai de 1 a 15 e a **CD é dificuldade + 5** (CD 6 a 20). Dificuldades baixas aparecem mais (pesos em `js/gerador.js`).

| Tier | CD | Chance aproximada |
|---|---|---|
| 1 | 6–9 | 46% |
| 2 | 10–13 | 30% |
| 3 | 14–17 | 16% |
| 4 | 18–20 | 8% |

O tier define os alvos possíveis (inimigos, plantas e pessoas mais perigosos ou raros nos tiers altos), os itens extras e um bônus na recompensa.

### Prazo
O prazo é contado em dias de tempo livre e é igual à dificuldade. Missões dentro da cidade (esgotos, catacumbas, becos, Praça Central etc.) duram sempre **1 dia**.

### Recompensa em moedas
Valores em peças de prata (10 pp = 1 po):

1. Sorteia um valor base pelo tipo: resgate 20–39 pp, caça 10–19 pp, coleta 5–9 pp.
2. Multiplica por dificuldade × 0,9 (dificuldade 1 não multiplica).
3. Multiplica pelo bônus do tier: tier 3 +15%, tier 4 +30%.
4. Arredonda para baixo.

Exemplos: uma caça de CD 6 paga de 1 po a 1 po 9 pp; um resgate de CD 20 paga de 35 a 68 po. A tabela completa está no topo de `js/recompensas.js`.

### Itens extras
- **Caça:** sempre traz um item útil do livro (Poção de Cura, Antitoxina, Fogo Alquímico, venenos, pergaminhos...) ou uma parte de monstro com valor de venda. Itens melhores nos tiers altos.
- **Resgate:** 50% de chance de uma gema ou obra de arte do Guia do Mestre, de 10 po (tier 1) a 250 po (tier 4).
- **Coleta:** sempre traz um ingrediente de alquimia.

## Onde mudar cada coisa

| Quero mudar... | Arquivo |
|---|---|
| Valores de recompensa e bônus por tier | `js/recompensas.js` |
| Itens extras e suas chances | `js/dados_loot.js` |
| Alvos por tipo e tier | `js/dados_alvos.js` |
| Locais (e quais são dentro da cidade) | `js/dados_locais.js` |
| Moradores que pedem serviços | `js/dados_contratantes.js` |
| Dicas de dificuldade | `js/dados_frases.js` |
| Chance de cada dificuldade | `js/gerador.js` |
| Visual | `css/style.css` |
| Músicas e sons | `js/audio.js` e a pasta `music/` |

Nas listas, a chance de um item é o número de vezes que ele aparece: repetir uma linha deixa o item mais comum.

Mudar valores (como min/max de recompensa) não muda quais missões aparecem. Adicionar ou remover itens de uma lista muda o sorteio das missões seguintes do dia.

## Rodar no computador

O site usa módulos JavaScript, então precisa de um servidor local (abrir o `index.html` direto não funciona). Na pasta do projeto:

```
python -m http.server 8000
```

Depois abra http://localhost:8000.

## Versões

Cada atualização segue a numeração 1.2.n (versão atual: 1.2.5) e fica registrada no [CHANGELOG](CHANGELOG.md). Ao lançar uma versão, atualize `js/versao.js`, os `?v=` dos imports e o CHANGELOG.

As mudanças são feitas primeiro em uma branch de desenvolvimento e só vão para a `main` (o site no ar) depois de aprovadas.
