// =====================================================================
//  DICAS POR DIFICULDADE
// =====================================================================
//  Cada contrato mostra UMA linha em itálico: o pedido (quem pediu e
//  por quê, em js/dados_contratantes.js) + uma dica curta daqui.
//  Ex.: "Foi colher ervas para Orin e não retornou, provavelmente só se perdeu."
//
//  As dicas dependem do tipo de missão e do tier:
//    tier 1 = CD 6–9 | tier 2 = CD 10–13 | tier 3 = CD 14–17 | tier 4 = CD 18–20
//  Escreva em minúsculas e sem ponto final (elas vêm depois de uma vírgula).
//  Seja curto e direto.
// =====================================================================

export const dicas = {
  resgatar: {
    1: ["provavelmente só se perdeu", "caso simples", "deve estar por perto"],
    2: ["o caminho tem perigos", "não demore", "vá preparado"],
    3: ["há captores armados", "cada hora conta", "exige experiência"],
    4: ["só para heróis de renome", "missão de altíssimo risco", "levem o melhor equipamento"],
  },
  matar: {
    1: ["ameaça pequena", "bom para iniciantes", "serviço rápido"],
    2: ["já feriu caçadores", "vá preparado", "não subestime"],
    3: ["criatura perigosa", "levem reforços", "exige experiência"],
    4: ["só para veteranos", "ameaça mortal", "levem o melhor equipamento"],
  },
  coletar: {
    1: ["fácil de achar", "serviço tranquilo", "bom para iniciantes"],
    2: ["material escasso", "exige atenção", "há animais na área"],
    3: ["lugar perigoso", "material delicado", "exige experiência"],
    4: ["só para especialistas", "material raríssimo", "área muito perigosa"],
  },
};
