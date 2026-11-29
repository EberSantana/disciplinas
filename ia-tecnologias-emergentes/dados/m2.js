FSI.modulo({
 "n": 2,
 "unidade": "Unidade 1",
 "nome": "Aprendizado de máquina",
 "titulo": "Tipos de aprendizado, tarefas, dados de treino e teste, sobreajuste e métricas de avaliação",
 "duracao": "10 h",
 "resumoCurto": "Aprendizado supervisionado, não supervisionado e por reforço; classificação, regressão e agrupamento; o ciclo de um projeto de ML; divisão em treino, validação e teste; sobreajuste e subajuste; matriz de confusão, acurácia, precisão, revocação e F1; e alguns algoritmos clássicos (k-NN, regressão linear, árvores, k-means).",
 "analogia": {
  "titulo": "Estudar para a prova",
  "txt": "<p>Treinar um modelo é como estudar com uma lista de exercícios resolvidos (<b>dados de treino</b>). Se você decora as respostas, vai mal na prova com questões novas: isso é <b>sobreajuste</b>. Se você mal olha a lista, também vai mal: <b>subajuste</b>.</p><p>Por isso a prova (<b>dados de teste</b>) tem que ter questões que você nunca viu. E a nota não é só “quantas acertou”: errar uma questão de 1 ponto é diferente de errar uma de 5. As <b>métricas</b> certas dependem do que custa mais caro errar.</p>"
 },
 "chave": [
  "<b>Supervisionado</b>: aprende com exemplos rotulados (entrada → resposta). <b>Não supervisionado</b>: encontra estruturas em dados sem rótulo. <b>Por reforço</b>: aprende por tentativa, com recompensas e punições.",
  "Tarefas: <b>classificação</b> (categoria: spam ou não), <b>regressão</b> (número: preço da casa), <b>agrupamento</b> (clusters de clientes), redução de dimensionalidade, detecção de anomalias.",
  "Ciclo: entender o problema → coletar e limpar dados → separar treino, validação e teste → treinar → avaliar → implantar → monitorar (os dados mudam: <b>drift</b>).",
  "<b>Sobreajuste</b> (overfitting): ótimo no treino, ruim no teste. <b>Subajuste</b> (underfitting): ruim nos dois. Remédios: mais dados, regularização, validação cruzada, modelos mais simples (ou mais complexos, no subajuste).",
  "Matriz de confusão: <b>VP</b>, <b>FP</b>, <b>FN</b>, <b>VN</b>. <b>Acurácia</b> = (VP + VN) ÷ total.",
  "<b>Precisão</b> = VP ÷ (VP + FP): dos que o modelo disse “sim”, quantos eram? <b>Revocação</b> (recall, sensibilidade) = VP ÷ (VP + FN): dos “sim” reais, quantos achou?",
  "<b>F1</b> = média harmônica de precisão e revocação. Em dados desbalanceados, acurácia engana.",
  "Algoritmos: <b>k-NN</b> (vizinhos mais próximos), <b>regressão linear</b> e <b>logística</b>, <b>árvores de decisão</b> e florestas aleatórias, <b>k-means</b> (agrupamento), SVM, redes neurais."
 ],
 "objetivos": [
  "Diferenciar os <b>tipos de aprendizado</b> e as tarefas.",
  "Separar dados de <b>treino e teste</b> e reconhecer sobreajuste.",
  "Calcular <b>acurácia, precisão, revocação e F1</b>.",
  "Programar em Python um <b>k-NN</b> e uma <b>regressão linear</b> simples."
 ],
 "licoes": [
  {
   "t": "Três formas de aprender",
   "txt": "<ul><li><b>Supervisionado:</b> damos muitos pares (entrada, resposta certa). O modelo aprende a prever a resposta para entradas novas. Exemplos: detectar spam (classificação), prever a nota final a partir das notas parciais (regressão), diagnosticar pneumonia em radiografias.</li><li><b>Não supervisionado:</b> só as entradas, sem resposta. O modelo encontra grupos ou padrões: segmentar alunos por perfil de uso da plataforma, detectar acessos anômalos, reduzir 100 variáveis a 2 para visualizar.</li><li><b>Por reforço:</b> um agente age num ambiente, recebe recompensas e aprende a política que maximiza a recompensa: robôs, jogos (AlphaGo), controle de semáforos. Também é usado para ajustar LLMs com feedback humano (RLHF).</li></ul><p>Há ainda o <b>semissupervisionado</b> (poucos rótulos e muitos dados sem rótulo) e o <b>autossupervisionado</b>, em que o próprio dado gera o rótulo (prever a próxima palavra de um texto: é assim que os LLMs são pré-treinados).</p>",
   "pense": "agrupar notícias por assunto sem saber os assuntos antes é que tipo de aprendizado?"
  },
  {
   "t": "Treino, teste e sobreajuste",
   "txt": "<p>Nunca avalie o modelo nos mesmos dados em que ele treinou. A divisão típica é <b>treino</b> (aprender), <b>validação</b> (ajustar hiperparâmetros e escolher o modelo) e <b>teste</b> (avaliação final, usada uma vez). A <b>validação cruzada</b> (k-fold) alterna os pedaços para aproveitar melhor dados pequenos.</p><p>O <b>sobreajuste</b> aparece quando o modelo “decora” o ruído: 99% de acerto no treino e 70% no teste. O <b>subajuste</b> aparece quando o modelo é simples demais: 65% no treino e 64% no teste. É o dilema <b>viés × variância</b>.</p><p>Cuidados com os dados: <b>vazamento de dados</b> (informação do teste ou do futuro escapa para o treino, dando resultados bons demais para ser verdade), classes <b>desbalanceadas</b>, dados <b>enviesados</b> (que reproduzem discriminação) e <b>drift</b> (o mundo muda e o modelo envelhece).</p>"
  },
  {
   "t": "Matriz de confusão e métricas",
   "txt": "<p>Para um classificador de “aluno em risco de evasão”:</p><table class=\"tbl\"><thead><tr><th></th><th>Previu risco</th><th>Previu sem risco</th></tr></thead><tbody><tr><td><b>Em risco de verdade</b></td><td>VP (acertou)</td><td>FN (deixou passar)</td></tr><tr><td><b>Sem risco de verdade</b></td><td>FP (alarme falso)</td><td>VN (acertou)</td></tr></tbody></table><ul><li><b>Acurácia</b> = (VP + VN) ÷ total.</li><li><b>Precisão</b> = VP ÷ (VP + FP). Importa quando o alarme falso é caro (bloquear um cartão de crédito à toa).</li><li><b>Revocação</b> = VP ÷ (VP + FN). Importa quando deixar passar é caro (não detectar câncer, não apoiar um aluno que vai evadir).</li><li><b>F1</b> = 2 × P × R ÷ (P + R).</li></ul><p>Armadilha clássica: se só 2% dos alunos evadem, um modelo que diz sempre “não evade” tem 98% de acurácia e revocação zero. Para regressão, usam-se erros como o <b>MAE</b> (erro absoluto médio) e o <b>RMSE</b>.</p>"
  },
  {
   "t": "Alguns algoritmos clássicos",
   "txt": "<ul><li><b>k-NN</b>: para classificar um caso novo, olha os k exemplos mais parecidos e vota. Simples e intuitivo; lento com muitos dados.</li><li><b>Regressão linear</b>: ajusta a reta y = a·x + b que minimiza o erro quadrático (mínimos quadrados). <b>Regressão logística</b>: apesar do nome, classifica (dá uma probabilidade entre 0 e 1).</li><li><b>Árvore de decisão</b>: perguntas em sequência (“frequência &lt; 75%?”); fácil de explicar. <b>Floresta aleatória</b> e <b>boosting</b> combinam muitas árvores e costumam ser muito precisos em dados de tabela.</li><li><b>k-means</b>: escolhe k centros, atribui cada ponto ao centro mais próximo, recalcula os centros e repete. Não supervisionado.</li><li><b>Naive Bayes</b>: usa probabilidades; clássico em filtros de spam.</li></ul><p>No laboratório você implementa um k-NN e uma regressão linear em Python puro, para ver que não há mágica: são contas.</p>"
  }
 ],
 "termos": [
  ["Rótulo", "A resposta correta de um exemplo de treino."],
  ["Hiperparâmetro", "Configuração escolhida antes do treino (ex.: k do k-NN)."],
  ["Sobreajuste", "Modelo que decora o treino e generaliza mal."],
  ["Vazamento de dados", "Informação indevida do teste ou do futuro chegando ao treino."],
  ["Revocação", "Proporção dos positivos reais que o modelo encontrou."],
  ["Drift", "Mudança nos dados ao longo do tempo que degrada o modelo."]
 ],
 "ler": [
  ["Google: curso intensivo de machine learning (em português)", "https://developers.google.com/machine-learning/crash-course?hl=pt-br"],
  ["scikit-learn: guia do usuário", "https://scikit-learn.org/stable/user_guide.html"],
  ["Kaggle Learn: introdução ao ML", "https://www.kaggle.com/learn/intro-to-machine-learning"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "ciclo-ml",
   "titulo": "O ciclo de um projeto de aprendizado de máquina",
   "ordenar": true,
   "passos": [
    {"t": "Definir o problema", "d": "O que prever, para quê, e qual erro custa mais."},
    {"t": "Coletar e limpar dados", "d": "Tratar faltantes, duplicados, vieses."},
    {"t": "Separar treino, validação e teste", "d": "Evitar vazamento de dados."},
    {"t": "Treinar modelos", "d": "Ajustar parâmetros e hiperparâmetros."},
    {"t": "Avaliar no teste", "d": "Métricas adequadas ao problema."},
    {"t": "Implantar", "d": "Colocar em uso real, com explicações e revisão humana quando preciso."},
    {"t": "Monitorar", "d": "Acompanhar desempenho e drift; retreinar."}
   ]
  }
 ],
 "lab": {
  "intro": "Calcule métricas, programe um k-NN e uma regressão linear em Python no navegador e diagnostique sobreajuste.",
  "sims": [
   {
    "tipo": "python",
    "titulo": "Console Python: métricas e algoritmos",
    "instr": "Escreva o código, execute (Ctrl+Enter) e veja a saída. Cada desafio é conferido sozinho comparando com uma solução de referência.",
    "cfg": {
     "id": "ml",
     "inicial": "reais     = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0]\nprevistos = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0]\n\nacertos = 0\nfor r, p in zip(reais, previstos):\n    if r == p:\n        acertos += 1\nprint(acertos)",
     "entrada": "",
     "desafios": [
      {"p": "Com as listas do editor, imprima a <b>acurácia</b> (acertos ÷ total): deve sair <code>0.8</code>.", "ref": "reais     = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0]\nprevistos = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0]\nacertos = sum(1 for r, p in zip(reais, previstos) if r == p)\nprint(acertos / len(reais))", "dica": "divida acertos por len(reais).", "expl": "8 acertos em 10: acurácia 0,8."},
      {"p": "Conte e imprima, numa linha, <b>VP FP FN VN</b> (ex.: <code>print(vp, fp, fn, vn)</code>).", "ref": "reais     = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0]\nprevistos = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0]\nvp = fp = fn = vn = 0\nfor r, p in zip(reais, previstos):\n    if r == 1 and p == 1: vp += 1\n    elif r == 0 and p == 1: fp += 1\n    elif r == 1 and p == 0: fn += 1\n    else: vn += 1\nprint(vp, fp, fn, vn)", "dica": "VP: real 1 e previsto 1; FP: real 0 e previsto 1; FN: real 1 e previsto 0.", "expl": "4 1 1 4."},
      {"p": "Imprima a <b>precisão</b> e a <b>revocação</b> arredondadas em 2 casas: <code>print(round(prec, 2), round(rev, 2))</code>.", "ref": "reais     = [1, 0, 1, 1, 0, 1, 0, 0, 1, 0]\nprevistos = [1, 0, 0, 1, 0, 1, 1, 0, 1, 0]\nvp = sum(1 for r, p in zip(reais, previstos) if r == 1 and p == 1)\nfp = sum(1 for r, p in zip(reais, previstos) if r == 0 and p == 1)\nfn = sum(1 for r, p in zip(reais, previstos) if r == 1 and p == 0)\nprec = vp / (vp + fp)\nrev = vp / (vp + fn)\nprint(round(prec, 2), round(rev, 2))", "dica": "precisão = vp/(vp+fp); revocação = vp/(vp+fn).", "expl": "0.8 0.8."},
      {"p": "<b>k-NN</b>: com <code>dados = [(1,0),(2,0),(3,0),(4,1),(5,0),(7,1),(8,1),(9,1)]</code> (horas de estudo, aprovado?), classifique um aluno com <b>6 horas</b> usando os <b>3</b> vizinhos mais próximos e imprima <code>aprovado</code> ou <code>reprovado</code>.", "ref": "dados = [(1,0),(2,0),(3,0),(4,1),(5,0),(7,1),(8,1),(9,1)]\nviz = sorted(dados, key=lambda d: abs(d[0] - 6))[:3]\nvotos = sum(d[1] for d in viz)\nprint('aprovado' if votos >= 2 else 'reprovado')", "dica": "sorted(dados, key=lambda d: abs(d[0] - 6))[:3] e conte os votos.", "expl": "Vizinhos: 5 (0), 7 (1) e 4 (1): maioria aprovado."},
      {"p": "<b>Regressão linear</b> por mínimos quadrados com <code>x = [1,2,3,4,5]</code> e <code>y = [2,4,5,4,5]</code>: imprima a inclinação, o intercepto e a previsão para x = 6, arredondados em 2 casas, numa linha.", "ref": "x = [1, 2, 3, 4, 5]\ny = [2, 4, 5, 4, 5]\nmx = sum(x) / len(x)\nmy = sum(y) / len(y)\na = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)\nb = my - a * mx\nprint(round(a, 2), round(b, 2), round(a * 6 + b, 2))", "dica": "a = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)²; b = ȳ − a·x̄.", "expl": "0.6 2.2 5.8."}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-tipo",
    "titulo": "Que tipo de aprendizado e tarefa?",
    "cats": ["Supervisionado: classificação", "Supervisionado: regressão", "Não supervisionado", "Por reforço"],
    "itens": [
     ["Detectar e-mails de phishing a partir de exemplos marcados", 0],
     ["Dizer se uma radiografia indica pneumonia", 0],
     ["Prever o consumo de energia do campus no próximo mês", 1],
     ["Estimar o preço de um notebook usado", 1],
     ["Agrupar alunos por padrão de uso da plataforma, sem categorias prévias", 2],
     ["Detectar acessos fora do padrão na rede", 2],
     ["Robô que aprende a andar caindo e levantando", 3],
     ["Programa que aprende a jogar damas jogando contra si mesmo", 3]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Diagnóstico do modelo",
    "cfg": {
     "id": "dg",
     "rotulo": "Resultado",
     "medidor": {"nome": "Confiança no modelo", "ini": 50},
     "itens": [
      {"t": "Acurácia de 99% no treino e 71% no teste.", "ops": [["Sobreajuste", true, "Decorou o treino; regularize, simplifique ou use mais dados."], ["Subajuste", false, "No subajuste o treino também é ruim."], ["Modelo perfeito", false, "A queda no teste mostra o problema."]]},
      {"t": "Acurácia de 62% no treino e 61% no teste, num problema em que humanos acertam 95%.", "ops": [["Subajuste", true, "O modelo é simples demais ou faltam boas variáveis."], ["Sobreajuste", false, "Treino e teste estão igualmente ruins."], ["Vazamento de dados", false, "Vazamento costuma dar resultados bons demais."]]},
      {"t": "Um modelo de previsão de evasão acerta 100% no teste. Descobre-se que uma das variáveis era “data de cancelamento da matrícula”.", "ops": [["Vazamento de dados", true, "A variável só existe depois do evento que se quer prever."], ["Ótimo modelo", false, "Não funcionaria na vida real."], ["Subajuste", false, "Não é o caso."]]},
      {"t": "Só 2% das transações são fraude e o modelo tem 98% de acurácia dizendo sempre “não é fraude”.", "ops": [["Acurácia engana em dados desbalanceados: olhe revocação e precisão", true, "A revocação dessa estratégia é zero."], ["O modelo é excelente", false, "Ele nunca encontra uma fraude."], ["Aumentar a acurácia para 99%", false, "O problema é a métrica escolhida."]]},
      {"t": "Um modelo de crédito treinado com dados antigos aprova muito menos pessoas de um bairro específico, sem relação com a capacidade de pagar.", "ops": [["Viés nos dados de treino: auditar e corrigir", true, "Dados históricos podem carregar discriminação; a LGPD veda tratamento discriminatório ilícito."], ["É só estatística, não há problema", false, "Há impacto discriminatório."], ["Aumentar o número de épocas", false, "Não corrige viés."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Rode o primeiro código Python", "ev": "ml:rodou"},
   {"id": "m2", "t": "Cumpra os 5 desafios de ML em Python", "ev": "ml:todos"},
   {"id": "m3", "t": "Classifique os tipos de aprendizado", "ev": "vis:cl-tipo"},
   {"id": "m4", "t": "Diagnostique os modelos", "ev": "dg:fim"},
   {"id": "m5", "t": "Ordene o ciclo de ML", "ev": "ord:ciclo-ml"}
  ],
  "guiados": [
   {
    "titulo": "Métricas na mão",
    "txt": "<p>Um classificador de evasão avaliou 200 alunos: VP = 30, FN = 10, FP = 20, VN = 140.</p>",
    "passos": [
     {"p": "Qual a acurácia, em %?", "r": 85, "dica": "(30 + 140) ÷ 200.", "expl": "85%."},
     {"p": "Qual a revocação, em %?", "r": 75, "dica": "30 ÷ (30 + 10).", "expl": "75% dos alunos em risco foram encontrados."},
     {"p": "Qual a precisão, em %?", "r": 60, "dica": "30 ÷ (30 + 20).", "expl": "60% dos alertas eram de fato alunos em risco."}
    ]
   }
  ]
 },
 "fc": [
  ["Supervisionado × não supervisionado?", "Supervisionado usa exemplos rotulados; não supervisionado busca padrões em dados sem rótulo."],
  ["Aprendizado por reforço?", "Um agente aprende por tentativa e erro, com recompensas."],
  ["Classificação × regressão?", "Classificação prevê categoria; regressão prevê número."],
  ["Para que servem os dados de teste?", "Avaliar o modelo em dados nunca vistos, uma única vez, no final."],
  ["Sobreajuste?", "Modelo ótimo no treino e ruim em dados novos: decorou o ruído."],
  ["Vazamento de dados?", "Informação do teste ou do futuro que entra indevidamente no treino."],
  ["Fórmula da acurácia?", "(VP + VN) ÷ total."],
  ["Fórmula da precisão?", "VP ÷ (VP + FP)."],
  ["Fórmula da revocação?", "VP ÷ (VP + FN)."],
  ["O que é F1?", "Média harmônica entre precisão e revocação."],
  ["Como funciona o k-NN?", "Classifica pelo voto dos k exemplos mais próximos."],
  ["k-means é supervisionado?", "Não: agrupa dados sem rótulo em k grupos."]
 ],
 "vf": [
  ["Detectar spam com e-mails já marcados é aprendizado supervisionado.", true, "Há rótulos (spam ou não)."],
  ["Agrupar clientes sem categorias prévias é aprendizado supervisionado.", false, "É não supervisionado (agrupamento)."],
  ["Prever a temperatura de amanhã é uma tarefa de regressão.", true, "A saída é um número."],
  ["Avaliar o modelo nos dados de treino mede bem a generalização.", false, "É preciso usar dados não vistos."],
  ["Sobreajuste ocorre quando o modelo vai bem no treino e mal no teste.", true, "Decorou em vez de generalizar."],
  ["Em dados muito desbalanceados, a acurácia pode enganar.", true, "Prever sempre a classe maior dá acurácia alta."],
  ["Revocação mede quantos dos positivos reais o modelo encontrou.", true, "VP ÷ (VP + FN)."],
  ["Precisão alta garante revocação alta.", false, "Podem ser conflitantes."],
  ["A regressão logística é usada para classificação.", true, "Dá a probabilidade de uma classe."],
  ["Árvores de decisão são modelos relativamente fáceis de explicar.", true, "Seguem perguntas em sequência."],
  ["O drift faz o modelo melhorar com o tempo sozinho.", false, "Degrada o modelo; é preciso monitorar e retreinar."],
  ["Os LLMs são pré-treinados prevendo a próxima palavra, de forma autossupervisionada.", true, "O próprio texto gera os rótulos."]
 ],
 "caderno": [
  ["Dê dois exemplos de cada tipo de aprendizado.", "Ver lição 1."],
  ["Explique sobreajuste com a analogia da prova.", "Decorar as respostas da lista e errar questões novas."],
  ["Por que separar treino, validação e teste?", "Treinar, escolher o modelo e avaliar de forma honesta, sem contaminar a avaliação."],
  ["Monte uma matriz de confusão com VP 40, FP 10, FN 20, VN 130 e calcule as métricas.", "Acurácia 85%; precisão 80%; revocação ≈ 66,7%; F1 ≈ 72,7%."],
  ["Quando priorizar revocação? E precisão?", "Revocação: quando deixar passar é caro (doença, evasão). Precisão: quando alarme falso é caro (bloquear cartão)."],
  ["Explique o k-NN em três frases.", "Guarda os exemplos; para um caso novo, encontra os k mais parecidos; decide pela maioria (ou média)."],
  ["Calcule à mão a reta de regressão para x = 1, 2, 3 e y = 2, 4, 6.", "a = 2, b = 0: y = 2x."],
  ["O que é vazamento de dados? Dê um exemplo.", "Usar “data de cancelamento” para prever evasão."],
  ["Como o viés nos dados pode gerar discriminação?", "Dados históricos com decisões injustas ensinam o modelo a repeti-las."],
  ["Por que monitorar um modelo depois de implantado?", "Os dados mudam (drift) e o desempenho cai; é preciso retreinar."]
 ],
 "pbl": [
  {
   "titulo": "Alerta de evasão",
   "cenario": "<p>A coordenação quer um modelo que avise quais alunos estão em risco de abandonar o curso, para oferecer apoio. Há dados de frequência, notas, uso do ambiente virtual e auxílios dos últimos 5 anos.</p>",
   "passos": [
    ["Que tipo de tarefa é?", "Classificação supervisionada (evade ou não), com dados históricos rotulados."],
    ["Que métrica priorizar?", "Revocação (não deixar passar quem vai evadir), sem deixar a precisão cair demais para não sobrecarregar a equipe."],
    ["Que cuidados éticos e legais?", "Base legal e transparência (LGPD), evitar variáveis discriminatórias, decisão final humana e direito de revisão."]
   ]
  },
  {
   "titulo": "Bom demais para ser verdade",
   "cenario": "<p>Um aluno apresenta um modelo que prevê a nota final com erro quase zero. Entre as variáveis está a “média do 4º bimestre”.</p>",
   "passos": [
    ["Qual o problema?", "Vazamento: a média do 4º bimestre praticamente determina a nota final e não existe no momento da previsão."],
    ["Como corrigir?", "Usar só variáveis disponíveis no momento em que a previsão será feita (ex.: até o 2º bimestre)."],
    ["Como avaliar de forma honesta?", "Separar o teste por tempo (treinar com anos anteriores, testar no ano mais recente)."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Supervisionado (classificação, regressão), não supervisionado (agrupamento), reforço.", "Treino/validação/teste; sobreajuste × subajuste; vazamento; drift.", "Acurácia, precisão = VP/(VP+FP), revocação = VP/(VP+FN), F1.", "k-NN, regressões, árvores, k-means: contas, não mágica."]}
 ],
 "glossario": [
  ["Validação cruzada", "Técnica que alterna partes dos dados entre treino e validação."],
  ["RLHF", "Aprendizado por reforço com feedback humano, usado no ajuste de LLMs."]
 ]
});
