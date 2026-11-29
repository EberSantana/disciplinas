FSI.modulo({
 "n": 5,
 "unidade": "Unidade 3",
 "nome": "Custos, riscos e qualidade",
 "titulo": "Orçamento, gerenciamento do valor agregado (EVM), riscos e qualidade",
 "duracao": "10 h",
 "resumoCurto": "Como estimar e controlar custos, medir o desempenho com valor agregado (VP, VA, CR, IDC, IDP, EPT), gerenciar riscos (análise qualitativa e quantitativa, estratégias para ameaças e oportunidades, reservas) e cuidar da qualidade (custo da qualidade, PDCA e as sete ferramentas).",
 "analogia": {
  "titulo": "A reforma da casa",
  "txt": "<p>Você planejou gastar R$ 10 mil numa reforma de 10 semanas. Na 5ª semana, já gastou R$ 6 mil. Está ruim? Depende: se metade da obra já está pronta, você gastou mais do que devia; se 70% está pronta, você está adiantado e dentro do custo.</p><p>O <b>valor agregado</b> responde a isso comparando três números: o que você planejou fazer até agora, o que realmente fez (em dinheiro do plano) e o que gastou. Já os <b>riscos</b> são as goteiras que você ainda não viu, e a <b>qualidade</b> é fazer certo para não ter que quebrar e refazer.</p>"
 },
 "chave": [
  "<b>VP</b> (valor planejado, PV): custo orçado do trabalho planejado até a data. <b>VA</b> (valor agregado, EV): custo orçado do trabalho realmente feito. <b>CR</b> (custo real, AC): o que foi gasto.",
  "<b>VC</b> (variação de custo) = VA − CR. <b>VPR</b> (variação de prazo) = VA − VP. Negativo = ruim.",
  "<b>IDC</b> (CPI) = VA ÷ CR; <b>IDP</b> (SPI) = VA ÷ VP. Menor que 1 = acima do custo / atrasado.",
  "<b>ONT</b> (BAC): orçamento total. <b>EPT</b> (EAC) = ONT ÷ IDC (se o desempenho continuar igual). <b>VNT</b> (VAC) = ONT − EPT.",
  "Risco = evento incerto que, se ocorrer, afeta um objetivo, para o bem (oportunidade) ou para o mal (ameaça). Análise <b>qualitativa</b> (probabilidade × impacto) e <b>quantitativa</b> (valor monetário esperado, simulação).",
  "Ameaças: <b>escalar, prevenir (evitar), transferir, mitigar, aceitar</b>. Oportunidades: <b>escalar, explorar, compartilhar, melhorar, aceitar</b>.",
  "<b>Reserva de contingência</b>: para riscos identificados (incógnitas conhecidas). <b>Reserva gerencial</b>: para o imprevisto (incógnitas desconhecidas).",
  "<b>Custo da qualidade</b>: conformidade (prevenção e avaliação) e não conformidade (falhas internas e externas). <b>PDCA</b>: planejar, fazer, checar, agir."
 ],
 "objetivos": [
  "Calcular e interpretar os indicadores de <b>valor agregado</b>.",
  "Priorizar riscos e escolher <b>estratégias de resposta</b>.",
  "Diferenciar <b>reservas</b> de contingência e gerencial.",
  "Aplicar o <b>custo da qualidade</b> e as ferramentas de qualidade."
 ],
 "licoes": [
  {
   "t": "Orçamento e valor agregado",
   "txt": "<p>O orçamento é montado somando as estimativas dos pacotes de trabalho, mais as reservas de contingência: isso forma a <b>linha de base dos custos</b>. A reserva gerencial fica fora da linha de base e depende de autorização.</p><p>No meio do projeto, o <b>EVM</b> compara três números. Exemplo: um projeto de R$ 100 mil (ONT) previa ter feito R$ 50 mil de trabalho até hoje (VP). Foram feitos R$ 40 mil do trabalho planejado (VA) e gastos R$ 50 mil (CR).</p><ul><li>VC = 40 − 50 = −10 mil → acima do custo;</li><li>VPR = 40 − 50 = −10 mil → atrasado;</li><li>IDC = 40 ÷ 50 = 0,8 → cada real gasto rende 80 centavos de trabalho;</li><li>IDP = 40 ÷ 50 = 0,8 → o ritmo é 80% do planejado;</li><li>EPT = 100 ÷ 0,8 = R$ 125 mil → se nada mudar, o projeto vai custar 25 mil a mais.</li></ul><p>Truque para lembrar: <b>sempre comece pelo VA</b> (VA − …, VA ÷ …).</p>",
   "pense": "um IDP de 1,2 significa o quê?"
  },
  {
   "t": "Identificar e analisar riscos",
   "txt": "<p>O processo: <b>planejar</b> o gerenciamento → <b>identificar</b> (brainstorming, listas de verificação, entrevistas, SWOT) → <b>análise qualitativa</b> (probabilidade × impacto, matriz de riscos) → <b>análise quantitativa</b> (para os mais importantes) → <b>planejar respostas</b> → <b>implementar</b> → <b>monitorar</b>.</p><p>Escreva o risco com causa, evento e efeito: “<i>Como</i> o fornecedor é único (causa), <i>pode</i> atrasar a entrega dos computadores (evento), <i>o que</i> adiaria a abertura do laboratório (efeito)”.</p><p>Na análise quantitativa, o <b>valor monetário esperado</b> (VME) é probabilidade × impacto em dinheiro. Um risco com 30% de chance de custar R$ 20 mil tem VME de R$ 6 mil. Somando os VMEs, chega-se a uma base para a reserva de contingência. Técnicas avançadas incluem árvore de decisão e simulação de Monte Carlo.</p>"
  },
  {
   "t": "Respostas aos riscos e reservas",
   "txt": "<table class=\"tbl\"><thead><tr><th>Ameaças</th><th>Oportunidades</th></tr></thead><tbody><tr><td><b>Escalar</b>: está fora da alçada do projeto; passa para quem pode decidir.</td><td><b>Escalar</b>: idem.</td></tr><tr><td><b>Prevenir (evitar)</b>: eliminar a causa ou mudar o plano.</td><td><b>Explorar</b>: garantir que aconteça.</td></tr><tr><td><b>Transferir</b>: passar o impacto a terceiro (seguro, contrato, garantia).</td><td><b>Compartilhar</b>: dividir com um parceiro mais capaz de aproveitar.</td></tr><tr><td><b>Mitigar</b>: reduzir probabilidade ou impacto.</td><td><b>Melhorar</b>: aumentar probabilidade ou impacto.</td></tr><tr><td><b>Aceitar</b>: ativamente (reserva) ou passivamente.</td><td><b>Aceitar</b>: aproveitar se vier.</td></tr></tbody></table><p>Termos de prova: <b>risco residual</b> (o que sobra depois da resposta), <b>risco secundário</b> (criado pela própria resposta), <b>gatilho</b> (sinal de que o risco vai acontecer), <b>plano de contingência</b> (o que fazer se acontecer) e <b>solução de contorno</b> (resposta a um risco não previsto que já aconteceu).</p>"
  },
  {
   "t": "Qualidade",
   "txt": "<p>Qualidade é o grau em que as características atendem aos requisitos. <b>Garantia da qualidade</b> olha o processo (estamos fazendo do jeito certo?); <b>controle da qualidade</b> inspeciona as entregas (o resultado está certo?).</p><p>O <b>custo da qualidade</b> divide-se em:</p><ul><li><b>conformidade</b>: prevenção (treinamento, padrões) e avaliação (testes, inspeções);</li><li><b>não conformidade</b>: falhas internas (retrabalho antes da entrega) e externas (defeito que chega ao usuário: o mais caro, inclusive em reputação).</li></ul><p>As <b>sete ferramentas básicas</b>: diagrama de causa e efeito (<b>Ishikawa</b>, espinha de peixe, com os 6M), <b>Pareto</b> (80% dos efeitos vêm de 20% das causas), histograma, folha de verificação, diagrama de dispersão, gráfico de controle e fluxograma. O ciclo <b>PDCA</b> (Deming) organiza a melhoria contínua.</p>"
  }
 ],
 "termos": [
  ["VA (EV)", "Valor agregado: quanto do orçamento corresponde ao trabalho realmente feito."],
  ["IDC (CPI)", "Índice de desempenho de custos: VA ÷ CR."],
  ["IDP (SPI)", "Índice de desempenho de prazo: VA ÷ VP."],
  ["EPT (EAC)", "Estimativa no término: quanto o projeto deve custar ao final."],
  ["VME", "Valor monetário esperado: probabilidade × impacto."],
  ["Risco residual", "Risco que permanece depois da resposta."]
 ],
 "ler": [
  ["PMI: valor agregado (artigo)", "https://www.pmi.org/learning/library/earned-value-management-systems-analysis-8026"],
  ["TCU: referencial de gestão de riscos", "https://portal.tcu.gov.br/gestao-de-riscos/"],
  ["ISO 31000: gestão de riscos (visão geral)", "https://www.iso.org/iso-31000-risk-management.html"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "proc-risco",
   "titulo": "O processo de gerenciamento de riscos",
   "ordenar": true,
   "passos": [
    {"t": "Planejar", "d": "Como os riscos serão gerenciados, escalas e papéis."},
    {"t": "Identificar", "d": "Levantar e registrar os riscos."},
    {"t": "Análise qualitativa", "d": "Probabilidade × impacto e prioridade."},
    {"t": "Análise quantitativa", "d": "Efeito numérico nos objetivos (VME, simulação)."},
    {"t": "Planejar respostas", "d": "Escolher estratégias e responsáveis."},
    {"t": "Implementar respostas", "d": "Executar o que foi planejado."},
    {"t": "Monitorar", "d": "Acompanhar gatilhos, novos riscos e a eficácia das respostas."}
   ]
  }
 ],
 "lab": {
  "intro": "Calcule o valor agregado do projeto, monte a matriz de riscos e decida as respostas.",
  "sims": [
   {
    "tipo": "planilha",
    "titulo": "Valor agregado do projeto “Novo sistema da biblioteca”",
    "instr": "Valores em milhares de reais, no fim do 4º mês.",
    "cfg": {
     "id": "evm",
     "colunas": 3,
     "linhas": 10,
     "dados": [["Indicador", "Valor", "Leitura"], ["ONT (orçamento total)", "200", ""], ["VP (planejado até agora)", "80", ""], ["VA (trabalho feito)", "60", ""], ["CR (custo real)", "75", ""], ["VC = VA − CR", "", ""], ["VPR = VA − VP", "", ""], ["IDC = VA ÷ CR", "", ""], ["IDP = VA ÷ VP", "", ""], ["EPT = ONT ÷ IDC", "", ""]],
     "desafios": [
      {"p": "Em <b>B6</b>, a variação de custo: <code>=B4-B5</code>.", "cel": "B6", "valor": -15, "dica": "VA − CR."},
      {"p": "Em <b>B7</b>, a variação de prazo.", "cel": "B7", "valor": -20, "dica": "=B4-B3"},
      {"p": "Em <b>B8</b>, o IDC.", "cel": "B8", "valor": 0.8, "dica": "=B4/B5"},
      {"p": "Em <b>B9</b>, o IDP.", "cel": "B9", "valor": 0.75, "dica": "=B4/B3"},
      {"p": "Em <b>B10</b>, a estimativa no término.", "cel": "B10", "valor": 250, "dica": "=B2/B8"},
      {"p": "Em <b>C8</b>, use SE: “ACIMA DO CUSTO” se o IDC for menor que 1, senão “OK”.", "cel": "C8", "valor": "ACIMA DO CUSTO", "func": "SE", "dica": "=SE(B8<1;\"ACIMA DO CUSTO\";\"OK\")"}
     ]
    }
   },
   {
    "tipo": "risco",
    "titulo": "Matriz de riscos do projeto do laboratório",
    "instr": "Dê probabilidade e impacto (1 a 5) a cada ameaça, compare com a avaliação do professor e escolha a resposta.",
    "cfg": {
     "id": "rp",
     "ameacas": [
      {"t": "Único fornecedor dos computadores pode atrasar a entrega", "p": 3, "i": 4, "trat": "Mitigar", "fb": "Buscar um segundo fornecedor e antecipar o pedido reduz a probabilidade e o impacto."},
      {"t": "Furto de equipamentos durante a obra", "p": 2, "i": 4, "trat": "Transferir", "fb": "Seguro ou cláusula de responsabilidade da empresa contratada transferem o impacto."},
      {"t": "Instalar em sala com infiltração conhecida, que molharia os equipamentos", "p": 4, "i": 5, "trat": "Evitar", "fb": "Mudar a sala elimina a causa (prevenir/evitar)."},
      {"t": "Pequeno atraso na entrega das cadeiras", "p": 2, "i": 1, "trat": "Aceitar", "fb": "Impacto baixo: aceitar, sem gastar com resposta."}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-resp",
    "titulo": "Que estratégia de resposta?",
    "cats": ["Prevenir (evitar)", "Transferir", "Mitigar", "Explorar", "Compartilhar", "Escalar"],
    "itens": [
     ["Trocar a tecnologia instável por outra já testada", 0],
     ["Contratar seguro para os servidores", 1],
     ["Fazer testes de carga antes da semana de matrículas", 2],
     ["Designar o melhor programador para terminar antes e ganhar o bônus do edital", 3],
     ["Fazer parceria com uma empresa para concorrer a um edital maior", 4],
     ["Risco de mudança na lei, fora da alçada do projeto, levado à reitoria", 5]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Calcule todo o valor agregado", "ev": "evm:todos"},
   {"id": "m2", "t": "Avalie probabilidade e impacto das ameaças", "ev": "rp:avaliou"},
   {"id": "m3", "t": "Escolha as respostas certas para todas", "ev": "rp:tratou-certo"},
   {"id": "m4", "t": "Classifique as estratégias de resposta", "ev": "vis:cl-resp"},
   {"id": "m5", "t": "Ordene o processo de riscos", "ev": "ord:proc-risco"}
  ],
  "guiados": [
   {
    "titulo": "Reserva de contingência pelo VME",
    "txt": "<p>Riscos identificados: (1) 30% de chance de custar R$ 20 mil; (2) 10% de chance de custar R$ 50 mil; (3) 50% de chance de custar R$ 4 mil.</p>",
    "passos": [
     {"p": "Qual o VME do risco 1, em reais?", "r": 6000, "dica": "0,3 × 20.000.", "expl": "R$ 6.000."},
     {"p": "Qual a soma dos VMEs (base para a reserva de contingência)?", "r": 13000, "dica": "6.000 + 5.000 + 2.000.", "expl": "R$ 13.000."}
    ]
   }
  ]
 },
 "fc": [
  ["VP, VA e CR?", "Planejado até a data; trabalho feito (em valor do orçamento); custo real gasto."],
  ["Fórmula da variação de custo?", "VC = VA − CR."],
  ["Fórmula da variação de prazo?", "VPR = VA − VP."],
  ["IDC e IDP?", "IDC = VA ÷ CR; IDP = VA ÷ VP."],
  ["IDC de 0,9 significa?", "O projeto está acima do custo: cada real gasto gera 90 centavos de trabalho."],
  ["EPT pela fórmula típica?", "EPT = ONT ÷ IDC."],
  ["Estratégias para ameaças?", "Escalar, prevenir (evitar), transferir, mitigar, aceitar."],
  ["Estratégias para oportunidades?", "Escalar, explorar, compartilhar, melhorar, aceitar."],
  ["Reserva de contingência × gerencial?", "Contingência: riscos identificados, na linha de base. Gerencial: imprevistos, fora da linha de base."],
  ["O que é VME?", "Valor monetário esperado: probabilidade × impacto."],
  ["Categorias do custo da qualidade?", "Prevenção e avaliação (conformidade); falhas internas e externas (não conformidade)."],
  ["Para que serve o diagrama de Pareto?", "Mostrar as poucas causas responsáveis pela maior parte dos efeitos (80/20)."]
 ],
 "vf": [
  ["IDP maior que 1 indica projeto adiantado.", true, "Fez-se mais trabalho do que o planejado."],
  ["VC positivo indica projeto acima do custo.", false, "VC positivo = abaixo do custo (bom)."],
  ["O VA é o dinheiro efetivamente gasto no projeto.", false, "Esse é o CR; VA é o valor orçado do trabalho feito."],
  ["Se o IDC é 0,8 e o ONT é R$ 100 mil, a EPT típica é R$ 125 mil.", true, "100 ÷ 0,8."],
  ["Contratar um seguro é uma forma de transferir o risco.", true, "O impacto financeiro passa a um terceiro."],
  ["Mitigar elimina totalmente o risco.", false, "Reduz probabilidade ou impacto; eliminar a causa é prevenir."],
  ["Riscos podem ser positivos (oportunidades).", true, "Risco é incerteza que afeta objetivos, para o bem ou para o mal."],
  ["A reserva gerencial faz parte da linha de base dos custos.", false, "Fica fora; a de contingência faz parte."],
  ["Risco secundário é o que surge em consequência de uma resposta a risco.", true, "Ex.: o seguro pode exigir novas obrigações."],
  ["Falhas externas costumam ser o custo da qualidade mais caro.", true, "Afetam o cliente e a reputação."],
  ["O diagrama de Ishikawa organiza possíveis causas de um efeito.", true, "Espinha de peixe."],
  ["Garantia da qualidade e controle da qualidade são a mesma coisa.", false, "Garantia olha o processo; controle inspeciona as entregas."]
 ],
 "caderno": [
  ["Calcule: ONT 300, VP 120, VA 150, CR 140. Interprete.", "VC = +10 (abaixo do custo); VPR = +30 (adiantado); IDC ≈ 1,07; IDP = 1,25."],
  ["Por que “comece pelo VA”?", "Porque todas as variações e índices têm VA no início: VA − CR, VA − VP, VA ÷ CR, VA ÷ VP."],
  ["Escreva um risco do seu TCC no formato causa-evento-efeito.", "Ex.: Como dependo de dados da escola, a autorização pode demorar, o que atrasaria a coleta."],
  ["Dê um exemplo de cada estratégia para ameaças.", "Escalar à direção; trocar a tecnologia; seguro; testes de carga; aceitar com reserva."],
  ["Dê um exemplo de cada estratégia para oportunidades.", "Escalar; alocar o melhor recurso; parceria; antecipar; aproveitar se vier."],
  ["Diferencie risco residual, secundário e gatilho.", "Residual: o que sobra; secundário: criado pela resposta; gatilho: sinal de ocorrência."],
  ["Classifique no custo da qualidade: treinamento, teste, retrabalho antes da entrega, recall.", "Prevenção, avaliação, falha interna, falha externa."],
  ["Explique o PDCA com um exemplo do suporte de TI.", "Planejar meta de tempo de atendimento; fazer com novo fluxo; checar os números; agir padronizando ou corrigindo."],
  ["Como usar o Pareto nos chamados?", "Ordenar as causas por frequência e atacar as poucas que geram a maioria dos chamados."],
  ["Calcule o VME de 20% de chance de multa de R$ 15 mil.", "R$ 3.000."]
 ],
 "pbl": [
  {
   "titulo": "O relatório otimista",
   "cenario": "<p>O fornecedor do sistema da biblioteca diz que “está tudo bem, já gastamos só 37% do orçamento”. Você levanta: ONT R$ 200 mil, VP R$ 80 mil, VA R$ 60 mil, CR R$ 75 mil.</p>",
   "passos": [
    ["Está mesmo tudo bem?", "Não: IDC 0,8 (acima do custo) e IDP 0,75 (atrasado)."],
    ["Quanto deve custar no fim, se nada mudar?", "EPT = 200 ÷ 0,8 = R$ 250 mil."],
    ["Qual o erro do argumento do fornecedor?", "Comparar o gasto com o orçamento total sem olhar quanto trabalho foi feito."]
   ]
  },
  {
   "titulo": "Defeitos no sistema novo",
   "cenario": "<p>Depois da implantação, chegam dezenas de reclamações por semana sobre o sistema novo: erros de cálculo, telas lentas, campos confusos.</p>",
   "passos": [
    ["Que tipo de custo da qualidade é este?", "Falha externa: o defeito chegou ao usuário."],
    ["Que ferramenta usar para priorizar?", "Pareto: contar as reclamações por causa e atacar as mais frequentes."],
    ["Como evitar no próximo projeto?", "Investir em prevenção (padrões, treinamento) e avaliação (testes, homologação com usuários)."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["EVM: VC = VA − CR; VPR = VA − VP; IDC = VA ÷ CR; IDP = VA ÷ VP; EPT = ONT ÷ IDC.", "Riscos: qualitativa (P × I), quantitativa (VME); respostas a ameaças e a oportunidades.", "Contingência (riscos conhecidos) × gerencial (imprevistos).", "Qualidade: custo de conformidade e não conformidade; PDCA; sete ferramentas."]}
 ],
 "glossario": [
  ["Monte Carlo", "Simulação que sorteia milhares de cenários para estimar a distribuição de prazo ou custo."],
  ["6M", "Método, máquina, mão de obra, material, medida e meio ambiente: categorias do Ishikawa."]
 ]
});
