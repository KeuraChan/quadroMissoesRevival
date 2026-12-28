# Registro de Mudanças — Quadro de Missões

Todas as mudanças importantes do quadro ficam registradas aqui.
A versão atual também aparece no canto inferior direito do site (definida em `js/versao.js`).

## [1.2.12] — 2026-12-28

### Alterado
- Quadro com nova textura: tábuas de madeira com o dragão da guilda pintado no centro, moldura e plaqueta dourada "R. C.".
- Papéis das missões com nova textura de folha antiga, com bordas rasgadas e sombra que acompanha o rasgado.

### Removido
- Imagem de madeira antiga (`img/wooden-background-tile.jpg`), que não é mais usada.

## [1.2.11] — 2026-12-28

### Adicionado
- Botão "Quadro de Missões Oficiais" no topo do quadro, que leva às missões realizadas durante a campanha. Abre na mesma página.

## [1.2.10] — 2026-12-27

### Alterado
- Missões dentro e fora da cidade seguem a mesma regra: o prazo em dias é igual à dificuldade, e a recompensa acompanha. Só as missões de CD 6 duram 1 dia, em qualquer local.
- Os locais da cidade voltam a aparecer em todos os tiers.
- README com as fórmulas de CD, prazo e recompensa e uma tabela completa por CD.

### Removido
- Lista `locaisNaCidade` e o limite de tier para missões na cidade, criados para a regra antiga.

## [1.2.9] — 2026-12-27

### Alterado
- Missões dentro da cidade continuam com prazo de 1 dia, mas só aparecem no tier 1 (CD 6 a 9). Serviços mais difíceis acontecem sempre fora dos muros, com prazo maior.
- O dinheiro da recompensa segue o prazo em dias, e não mais a dificuldade. Fora da cidade nada muda, porque os dois valores são iguais; na cidade, a missão paga como serviço de 1 dia.

### Observação
- Nas missões do dia, tipo, alvo, CD e item extra continuam os mesmos; mudam alguns locais e, com eles, o prazo e o pagamento.

## [1.2.8] — 2026-12-26

### Removido
- Bad Romance saiu do sorteio da taverna, que fica com sete músicas.

## [1.2.7] — 2026-12-26

### Adicionado
- Seis músicas novas no sorteio da taverna, em versão medieval: Bad Romance, Creep, Nothing Else Matters, I'm Not Okay, Pumped Up Kicks e Toxicity. Agora são oito no total.

### Alterado
- Recompensas de caça: "Glândula de veneno" com nome mais curto.

### Removido
- Escamas (tier 3) e coração (tier 4) da criatura das recompensas de caça.

## [1.2.6] — 2026-12-26

### Alterado
- O som de arrancar o cartaz acompanha a barra de volume da música: abaixou a música, abaixa o efeito; no zero, os dois ficam mudos.

## [1.2.5] — 2026-12-12
### Alterado
- Itens que já existem no livro aparecem só pelo nome (ex.: "Fogo Alquímico"), sem descrição do efeito.
- O prazo das missões na cidade aparece só como "1 dia de tempo livre", sem "dentro dos muros".

## [1.2.4] — 2026-12-12

### Adicionado
- Recompensas extras por tier (`js/dados_loot.js`):
  - Caça: itens úteis do Livro do Jogador e do Guia do Mestre (Poção de Cura, Antitoxina, Frasco de Ácido, Fogo Alquímico, venenos, pergaminhos) e partes de monstro com valor de venda. Itens melhores nos tiers altos.
  - Resgate: 50% de chance de uma gema ou obra de arte do Guia do Mestre, de 10 po (tier 1) a 250 po (tier 4).

### Removido
- Lista antiga de partes de monstro (couro, sangue grosso, adaga de osso etc.).

### Observação
- Como o resgate passou a sortear item, as missões seguintes de cada dia mudam em relação à versão anterior.

## [1.2.3] — 2026-12-11

### Alterado
- Cada contrato tem uma única linha curta em itálico: quem pediu e por quê, mais uma dica ligada ao tipo e à dificuldade (ex.: "Foi colher ervas para Orin e não retornou, provavelmente só se perdeu.").

### Removido
- Citações e assinaturas nos cartazes, as frases de ambientação por local e o aviso separado de dificuldade, para os cartazes ficarem menores.

## [1.2.2] — 2026-12-11

### Adicionado
- Habitantes comuns também pedem serviços (Bram, o padeiro; Hilda, a lavadeira; Petra, a parteira; e outros). Nos tiers 1 a 3, cerca de metade dos contratos vem deles.
- Missões dentro da cidade (subterrâneos da taverna, catacumbas, mansão esquecida, Poço dos Sussurros, becos da Pata do Dragão, armazéns da Espada Alta, esgotos e Praça Central) têm prazo de apenas 1 dia de tempo livre, mas pagam de acordo com a dificuldade.

### Observação
- A recompensa agora é calculada pela dificuldade (antes era pelo prazo, que tinha o mesmo valor), em `js/recompensas.js`.

## [1.2.1] — 2026-12-11

### Adicionado
- Contratantes da Cidade Taverna do Dragão Dormente (NPCs do material da campanha), cada um só nos tipos de missão e tiers que combinam com ele (`js/dados_contratantes.js`).
- Novos locais na cidade e arredores: subterrâneos da taverna, catacumbas sob a cidade, mansão esquecida da Pata do Dragão, Poço dos Sussurros, além do Portão Verde, rotas do Portão da Espada e Montanhas dos Sussurros.

### Observação
- Com os locais novos, o local de algumas missões do dia muda; tipo, alvo, CD e recompensa continuam os mesmos.

## [1.2] — 2026-12

### Adicionado
- Menu principal da Taverna do Dragão Dormente: ao abrir o site, as portas se abrem com um clique e a visão aproxima até o quadro.
- Cada contrato tem um lacre de cera vermelha com o símbolo da guilda e o mesmo símbolo como marca d'água no fundo do papel.
- Na abertura, o quadro aparece pequeno, numa moldura de madeira escura, com o salão da taverna desfocado ao fundo (`img/bg tavern.jpg`), e a visão aproxima até ele.
- Selo da Guilda entalhado nas portas (ele se divide quando elas abrem), no topo do quadro e como ícone da aba.
- Selo de versão no canto inferior direito, com link para este registro.
- Cada contrato mostra o teste exigido pelas regras off-game (Coleta, Caça e Resgate).
- Selo de cera com a CD em cada contrato, com cor por faixa de dificuldade (6–9, 10–13, 14–17, 18–20).
- Data do dia no topo do quadro.
- Frases de ambientação para cada local e avisos que mudam com o tipo de missão e a faixa de dificuldade (`js/dados_frases.js`).
- Ao clicar em um contrato, ele é arrancado do quadro (com som de papel) e trazido para a frente; "Devolver ao quadro", clique fora ou Esc o colocam de volta.
- Música de taverna: ao adentrar a taverna, toca uma das músicas instrumentais da pasta `music/` a partir de um ponto aleatório; ao terminar, entra outra. No canto inferior esquerdo, botão para ligar/desligar o som e controle de volume da música (o volume escolhido fica salvo no navegador).

### Alterado
- Fontes e textos com estilo medieval (MedievalSharp e IM Fell English).
- Contratos com nomes por tipo: Resgate, Caça e Coleta.
- Contratos com tamanhos naturais: cada um tem sua largura e a altura do próprio texto, levemente desalinhados como cartazes pregados à mão; o selo de CD fica no canto, como lacre.
- O contrato não muda de tamanho ao ser arrancado ou devolvido ao quadro.
- Layout responsivo: os contratos se reorganizam no celular, em uma coluna.
- O papel dos contratos é feito só com CSS (antes vinha de uma imagem em outro site, que podia sair do ar).
- Removido o texto de instruções do topo do quadro.
- CSS movido para `css/style.css`.
- Recompensas separadas em `js/recompensas.js` (valor base por tipo, escala por dia, bônus por tier e item extra), com tabela de referência.
- Comentários explicando o código em todos os arquivos, para facilitar edições futuras.
- Fundo de madeira agora rola junto com a página, como se descesse pelo quadro; a madeira se repete para baixo, unida por juntas de tábua (`img/wooden-background-tile.jpg`).
- Arquivos com versão no endereço (`?v=1.2`), para o navegador buscar a versão nova sem precisar limpar o cache.

### Balanceamento
- Missões divididas em 4 tiers de dificuldade (as mesmas faixas de cor do selo de CD): tier 1 = CD 6–9, tier 2 = CD 10–13, tier 3 = CD 14–17, tier 4 = CD 18–20.
- Pessoas a resgatar, criaturas a caçar e materiais a coletar agora dependem do tier: de ratos e ervas comuns no tier 1 até jovem dragão, emissário real e raiz de mandrágora no tier 4 (`js/dados_alvos.js`).
- Recompensas em moedas maiores nas missões difíceis: +15% no tier 3 e +30% no tier 4.
- Por causa do novo sorteio, as missões de cada dia são diferentes das da versão anterior.
