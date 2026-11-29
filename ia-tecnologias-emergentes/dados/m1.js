FSI.modulo({
 "n": 1,
 "unidade": "Unidade 1",
 "nome": "Fundamentos da IA",
 "titulo": "O que é IA, história, abordagens, agentes inteligentes e áreas de aplicação",
 "duracao": "8 h",
 "resumoCurto": "Definições de inteligência artificial, IA estreita e geral, o teste de Turing, a linha do tempo (de Dartmouth ao ChatGPT, passando pelos invernos), as abordagens simbólica e conexionista, os agentes inteligentes e as grandes áreas: PLN, visão computacional, robótica e recomendação.",
 "analogia": {
  "titulo": "O manual de receitas e o cozinheiro experiente",
  "txt": "<p>Uma forma de fazer uma máquina “inteligente” é escrever um <b>manual</b> com todas as regras: se o ovo está mole, cozinhe mais 2 minutos. Essa é a IA <b>simbólica</b>: funciona bem quando as regras são claras.</p><p>Outra forma é deixar a máquina cozinhar milhares de vezes e aprender com os acertos e erros, como um cozinheiro experiente que já não pensa nas regras. Essa é a IA <b>conexionista</b> (redes neurais), base do sucesso atual.</p>"
 },
 "chave": [
  "<b>IA</b>: campo que cria sistemas capazes de realizar tarefas que exigiriam inteligência humana: perceber, raciocinar, aprender, decidir, usar linguagem.",
  "<b>IA estreita (fraca)</b>: resolve tarefas específicas (todas as IAs atuais). <b>IA geral (AGI)</b>: hipotética, com capacidade ampla como a humana.",
  "<b>Teste de Turing</b> (Alan Turing, 1950): uma máquina “pensa” se um avaliador não consegue distingui-la de um humano numa conversa.",
  "<b>Conferência de Dartmouth</b> (1956): nasce o termo “inteligência artificial” (John McCarthy e outros).",
  "<b>Invernos da IA</b>: períodos de cortes e desilusão (anos 1970 e fim dos anos 1980) após promessas exageradas.",
  "Marcos: sistemas especialistas (anos 80), Deep Blue vence Kasparov (1997), AlexNet e o deep learning (2012), AlphaGo (2016), Transformer (2017), ChatGPT (2022).",
  "Abordagens: <b>simbólica</b> (regras, lógica, conhecimento explícito) × <b>conexionista</b> (redes neurais que aprendem com dados); hoje também híbridas.",
  "<b>Agente inteligente</b>: percebe o ambiente por sensores e age por atuadores para atingir objetivos. Tipos: reativo simples, baseado em modelo, em objetivos, em utilidade e com aprendizado."
 ],
 "objetivos": [
  "Definir <b>IA</b> e diferenciar IA estreita e geral.",
  "Ordenar os <b>marcos históricos</b> da área.",
  "Comparar as abordagens <b>simbólica e conexionista</b>.",
  "Descrever <b>agentes inteligentes</b> e as áreas de aplicação."
 ],
 "licoes": [
  {
   "t": "O que conta como inteligência artificial",
   "txt": "<p>Não há uma definição única. Russell e Norvig, no livro clássico da área, organizam as definições em quatro visões: sistemas que <b>pensam como humanos</b>, que <b>agem como humanos</b> (o teste de Turing), que <b>pensam racionalmente</b> (lógica) e que <b>agem racionalmente</b> (agentes que buscam o melhor resultado). A visão mais usada hoje é a do <b>agente racional</b>.</p><p>Toda IA em uso hoje é <b>estreita</b>: o sistema que recomenda filmes não sabe dirigir, e o que joga xadrez não entende piadas. Mesmo os grandes modelos de linguagem, que fazem muitas coisas, ainda têm limites claros. A <b>IA geral</b> continua sendo objetivo de pesquisa e de debate.</p><p>Também é útil distinguir: <b>IA</b> (o campo amplo) ⊃ <b>aprendizado de máquina</b> (aprender com dados) ⊃ <b>aprendizado profundo</b> (redes neurais com muitas camadas) ⊃ <b>IA generativa</b> (modelos que criam conteúdo).</p>",
   "pense": "um programa de calculadora é inteligência artificial?"
  },
  {
   "t": "Uma história de verões e invernos",
   "txt": "<ul><li><b>1943:</b> McCulloch e Pitts propõem o neurônio artificial.</li><li><b>1950:</b> Turing publica “Computing Machinery and Intelligence” e propõe o jogo da imitação.</li><li><b>1956:</b> conferência de Dartmouth: nasce o nome “inteligência artificial”.</li><li><b>1958:</b> Rosenblatt cria o perceptron.</li><li><b>1966:</b> ELIZA, o primeiro chatbot, imita um terapeuta com regras simples.</li><li><b>1969–1980:</b> críticas aos limites do perceptron e promessas não cumpridas levam ao <b>primeiro inverno</b>.</li><li><b>Anos 80:</b> <b>sistemas especialistas</b> (regras de especialistas) fazem sucesso comercial; depois, o <b>segundo inverno</b>.</li><li><b>1997:</b> Deep Blue (IBM) vence Kasparov no xadrez.</li><li><b>2012:</b> AlexNet vence a competição ImageNet com uma rede neural profunda em GPU: começa a era do deep learning.</li><li><b>2016:</b> AlphaGo vence Lee Sedol no Go.</li><li><b>2017:</b> o artigo “Attention Is All You Need” apresenta o <b>Transformer</b>.</li><li><b>2022:</b> o ChatGPT populariza a IA generativa.</li></ul><p>O ciclo se repete: entusiasmo, promessas exageradas, frustração. Por isso vale olhar a IA com curiosidade e senso crítico.</p>"
  },
  {
   "t": "Simbólica × conexionista",
   "txt": "<p>Na abordagem <b>simbólica</b> (ou GOFAI, “a boa e velha IA”), o conhecimento é escrito explicitamente: regras SE-ENTÃO, lógica, ontologias, árvores de busca. Vantagens: <b>explicável</b> (dá para seguir o raciocínio), precisa de poucos dados. Desvantagens: difícil de escrever regras para tudo; frágil fora do previsto. Exemplos: sistemas especialistas, motores de regras, planejadores, o próprio Deep Blue (busca com regras de avaliação).</p><p>Na abordagem <b>conexionista</b>, redes neurais aprendem padrões a partir de muitos exemplos. Vantagens: lida bem com dados “bagunçados” (imagens, voz, texto). Desvantagens: precisa de muitos dados e computação, e é difícil explicar por que decidiu algo (<b>caixa-preta</b>).</p><p>A <b>busca</b> é ferramenta clássica da IA simbólica: busca em largura e em profundidade (sem informação) e busca heurística como o <b>A*</b>, que usa uma estimativa da distância até o objetivo (como o GPS).</p>"
  },
  {
   "t": "Agentes e áreas de aplicação",
   "txt": "<p>Um <b>agente</b> percebe e age. Para descrevê-lo, use o <b>PEAS</b>: medida de desempenho, ambiente, atuadores e sensores. Um robô aspirador: desempenho = área limpa e bateria; ambiente = a casa; atuadores = rodas e escovas; sensores = câmera, para-choque, sensor de sujeira.</p><p>Tipos, do mais simples ao mais sofisticado: <b>reativo simples</b> (regra condição-ação: termostato), <b>baseado em modelo</b> (mantém um estado interno do mundo), <b>baseado em objetivos</b> (planeja para chegar a uma meta), <b>baseado em utilidade</b> (escolhe a melhor entre várias opções) e <b>com aprendizado</b> (melhora com a experiência).</p><p>Grandes áreas: <b>processamento de linguagem natural</b> (tradução, chatbots, análise de sentimentos), <b>visão computacional</b> (reconhecimento de objetos, OCR, diagnóstico por imagem), <b>reconhecimento de fala</b>, <b>robótica</b>, <b>sistemas de recomendação</b> e <b>planejamento</b>. Hoje, os <b>agentes de IA</b> baseados em LLMs combinam linguagem com ferramentas (busca, código) para executar tarefas de várias etapas.</p>"
  }
 ],
 "termos": [
  ["IA estreita", "IA especializada em tarefas específicas."],
  ["AGI", "Inteligência artificial geral, ainda hipotética."],
  ["Teste de Turing", "Avaliação em que um juiz tenta distinguir máquina de humano numa conversa."],
  ["Sistema especialista", "Programa que usa regras extraídas de especialistas humanos."],
  ["Inverno da IA", "Período de desilusão e corte de investimentos em IA."],
  ["PEAS", "Desempenho, ambiente, atuadores e sensores: descrição de um agente."]
 ],
 "ler": [
  ["Elements of AI: curso gratuito (em português)", "https://www.elementsofai.com/pt"],
  ["IBM: o que é inteligência artificial", "https://www.ibm.com/br-pt/think/topics/artificial-intelligence"],
  ["Plano Brasileiro de IA 2024–2028 “IA para o Bem de Todos” (documento)", "https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/cct/documentacao/23072024.pdf"]
 ],
 "visuais": [
  {
   "tipo": "camadas",
   "id": "bonecas",
   "titulo": "IA, aprendizado de máquina, deep learning e IA generativa",
   "forma": "pilha",
   "h": 330,
   "camadas": [
    {"t": "Inteligência artificial", "d": "O campo inteiro: regras, busca, lógica, aprendizado…"},
    {"t": "Aprendizado de máquina", "d": "Sistemas que aprendem padrões a partir de dados."},
    {"t": "Aprendizado profundo", "d": "Redes neurais com muitas camadas."},
    {"t": "IA generativa", "d": "Modelos que criam texto, imagem, áudio e código."}
   ]
  }
 ],
 "lab": {
  "intro": "Monte a linha do tempo da IA, classifique abordagens e agentes e descreva um agente pelo PEAS.",
  "sims": [
   {
    "tipo": "linha",
    "id": "hist",
    "titulo": "Ordene os marcos da IA",
    "ordenar": true,
    "passos": [
     {"t": "Turing propõe o jogo da imitação (1950)", "d": "Pergunta se máquinas podem pensar."},
     {"t": "Conferência de Dartmouth (1956)", "d": "Nasce o termo inteligência artificial."},
     {"t": "ELIZA, o primeiro chatbot (1966)", "d": "Regras simples imitando um terapeuta."},
     {"t": "Sistemas especialistas em alta (anos 1980)", "d": "Regras de especialistas no mercado."},
     {"t": "Deep Blue vence Kasparov (1997)", "d": "Busca e avaliação no xadrez."},
     {"t": "AlexNet no ImageNet (2012)", "d": "Deep learning em GPUs."},
     {"t": "Transformer (2017)", "d": "Mecanismo de atenção, base dos LLMs."},
     {"t": "ChatGPT (2022)", "d": "IA generativa chega ao grande público."}
    ]
   },
   {
    "tipo": "classificar",
    "id": "cl-abord",
    "titulo": "Simbólica ou conexionista?",
    "cats": ["Simbólica", "Conexionista"],
    "itens": [
     ["Sistema especialista com 2.000 regras SE-ENTÃO", 0],
     ["Planejador de rotas com algoritmo A*", 0],
     ["Ontologia de doenças com relações lógicas", 0],
     ["Rede neural que reconhece letras manuscritas", 1],
     ["Modelo que aprendeu a transcrever fala a partir de milhares de horas de áudio", 1],
     ["Grande modelo de linguagem treinado em textos", 1]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Que tipo de agente?",
    "cfg": {
     "id": "ag",
     "rotulo": "Agente",
     "itens": [
      {"t": "Termostato: se a temperatura passa de 25 °C, liga o ar.", "ops": [["Reativo simples", true, "Regra condição-ação, sem memória."], ["Baseado em utilidade", false, "Não compara opções."], ["Com aprendizado", false, "Não melhora com a experiência."]]},
      {"t": "Robô aspirador que mantém um mapa dos cômodos já limpos.", "ops": [["Baseado em modelo", true, "Guarda um estado interno do mundo."], ["Reativo simples", false, "Ele tem memória do ambiente."], ["Nenhum: não é agente", false, "Percebe e age: é agente."]]},
      {"t": "GPS que escolhe a rota mais rápida considerando trânsito, pedágio e combustível.", "ops": [["Baseado em utilidade", true, "Compara opções por uma medida de “quão bom”."], ["Reativo simples", false, "Não é uma regra fixa."], ["Baseado só em objetivo", false, "Não basta chegar: escolhe o melhor jeito."]]},
      {"t": "Filtro de spam que melhora a cada e-mail marcado pelo usuário.", "ops": [["Com aprendizado", true, "Melhora com a experiência."], ["Reativo simples", false, "As regras mudam com o tempo."], ["Baseado em modelo", false, "O destaque é aprender."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Ordene a linha do tempo da IA", "ev": "ord:hist"},
   {"id": "m2", "t": "Classifique simbólica × conexionista", "ev": "vis:cl-abord"},
   {"id": "m3", "t": "Identifique os tipos de agente", "ev": "ag:fim"},
   {"id": "m4", "t": "Explore as camadas IA ⊃ ML ⊃ DL ⊃ GenAI", "ev": "vis:bonecas"}
  ],
  "guiados": [
   {
    "titulo": "Anos de IA",
    "txt": "<p>Faça as contas com as datas dos marcos.</p>",
    "passos": [
     {"p": "Quantos anos separam a conferência de Dartmouth (1956) do lançamento do ChatGPT (2022)?", "r": 66, "dica": "2022 − 1956.", "expl": "66 anos de pesquisa, com altos e baixos."},
     {"p": "Em que ano Turing publicou o artigo do jogo da imitação?", "r": 1950, "dica": "Seis anos antes de Dartmouth.", "expl": "1950."}
    ]
   }
  ]
 },
 "fc": [
  ["O que é IA estreita?", "IA especializada em uma tarefa ou domínio; todas as IAs atuais são estreitas."],
  ["O que é AGI?", "Inteligência artificial geral, com capacidade ampla como a humana; ainda hipotética."],
  ["O que propõe o teste de Turing?", "Se um juiz não distingue a máquina de um humano numa conversa, a máquina passa no teste."],
  ["Onde e quando nasceu o termo IA?", "Na conferência de Dartmouth, em 1956."],
  ["O que foram os invernos da IA?", "Períodos de desilusão e corte de investimentos após promessas exageradas."],
  ["O que foi o ELIZA?", "Primeiro chatbot (1966), baseado em regras simples."],
  ["Qual marco iniciou a era do deep learning?", "A AlexNet no ImageNet, em 2012."],
  ["Que artigo introduziu o Transformer?", "“Attention Is All You Need” (2017)."],
  ["Simbólica × conexionista?", "Simbólica: regras e lógica explícitas. Conexionista: redes neurais que aprendem com dados."],
  ["O que é um agente inteligente?", "Algo que percebe o ambiente por sensores e age por atuadores para atingir objetivos."],
  ["O que significa PEAS?", "Medida de desempenho, ambiente, atuadores e sensores."],
  ["Cite três áreas da IA.", "Processamento de linguagem natural, visão computacional, robótica (também fala, recomendação, planejamento)."]
 ],
 "vf": [
  ["Os assistentes de IA atuais são exemplos de IA geral (AGI).", false, "Ainda são IA estreita, mesmo os mais versáteis."],
  ["O termo inteligência artificial surgiu em Dartmouth, em 1956.", true, "Proposto por John McCarthy e colegas."],
  ["O teste de Turing avalia se a máquina tem consciência.", false, "Avalia o comportamento na conversa, não a consciência."],
  ["Sistemas especialistas são exemplos de IA simbólica.", true, "Usam regras explícitas."],
  ["Redes neurais costumam ser mais explicáveis que sistemas de regras.", false, "Costumam ser mais “caixa-preta”."],
  ["O Deep Blue venceu Kasparov em 1997.", true, "Marco do xadrez por computador."],
  ["Aprendizado profundo é um subconjunto do aprendizado de máquina.", true, "IA ⊃ ML ⊃ DL."],
  ["Um termostato com regra fixa é um agente reativo simples.", true, "Condição-ação, sem memória."],
  ["O A* é um algoritmo de busca heurística.", true, "Usa uma estimativa da distância ao objetivo."],
  ["Os invernos da IA ocorreram por excesso de financiamento.", false, "Ocorreram por cortes após promessas não cumpridas."],
  ["O Transformer foi apresentado em 2017.", true, "Base dos grandes modelos de linguagem."],
  ["Visão computacional é a área que permite a máquinas interpretar imagens.", true, "Ex.: reconhecimento de objetos e OCR."]
 ],
 "caderno": [
  ["Escreva sua própria definição de IA e dê três exemplos do cotidiano.", "Ex.: recomendação de vídeos, reconhecimento facial do celular, tradutor automático."],
  ["Explique as quatro visões de IA de Russell e Norvig.", "Pensar como humanos, agir como humanos, pensar racionalmente, agir racionalmente."],
  ["Monte uma linha do tempo com 8 marcos da IA.", "Ver lição 2."],
  ["Por que houve invernos da IA?", "Promessas exageradas, limites técnicos e de computação, cortes de financiamento."],
  ["Compare IA simbólica e conexionista (vantagens e desvantagens).", "Ver lição 3."],
  ["Descreva um carro autônomo pelo PEAS.", "Desempenho: segurança, tempo, conforto. Ambiente: ruas, trânsito. Atuadores: volante, freio, acelerador. Sensores: câmeras, radar, lidar, GPS."],
  ["Classifique: termostato, aspirador com mapa, GPS por menor custo, filtro de spam.", "Reativo simples; baseado em modelo; utilidade; aprendizado."],
  ["O que diferencia IA, ML, DL e IA generativa?", "São subconjuntos sucessivos: campo amplo → aprender com dados → redes profundas → criar conteúdo."],
  ["Por que a explicabilidade importa em decisões sobre pessoas?", "Para contestar decisões, detectar erros e vieses e cumprir leis como a LGPD (art. 20)."],
  ["Um programa de calculadora é IA? Justifique.", "Não: executa operações fixas, sem perceber, aprender ou decidir em ambiente incerto."]
 ],
 "pbl": [
  {
   "titulo": "Chatbot da secretaria",
   "cenario": "<p>A secretaria quer um chatbot para tirar dúvidas sobre matrícula, calendário e documentos. Há duas propostas: um bot de regras com perguntas e respostas cadastradas, ou um assistente com modelo de linguagem.</p>",
   "passos": [
    ["Vantagens do bot de regras?", "Previsível, explicável, barato e sem inventar respostas; bom para perguntas frequentes fixas."],
    ["Vantagens e riscos do assistente com LLM?", "Entende perguntas variadas, mas pode inventar (alucinar) e exige cuidado com dados pessoais."],
    ["Como unir os dois?", "Abordagem híbrida: o LLM entende a pergunta e responde só com base nos documentos oficiais da secretaria (RAG), com encaminhamento a humano."]
   ]
  },
  {
   "titulo": "Projeto de robótica na feira",
   "cenario": "<p>Uma equipe quer construir um robô seguidor de linha que também desvie de obstáculos e lembre por onde já passou.</p>",
   "passos": [
    ["Descreva o robô pelo PEAS.", "Desempenho: completar a pista sem colidir; ambiente: pista e obstáculos; atuadores: motores; sensores: infravermelho, ultrassom."],
    ["Que tipo de agente ele é?", "Baseado em modelo (guarda por onde passou); com regras reativas para a linha."],
    ["Como ele poderia aprender?", "Ajustando parâmetros (velocidade nas curvas) com base em tentativas: aprendizado por reforço."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["IA = sistemas que realizam tarefas inteligentes; hoje, sempre estreita.", "Turing (1950), Dartmouth (1956), invernos, especialistas, Deep Blue, AlexNet, Transformer, ChatGPT.", "Simbólica (regras, explicável) × conexionista (dados, caixa-preta).", "Agentes (PEAS; reativo, modelo, objetivo, utilidade, aprendizado) e áreas de aplicação."]}
 ],
 "glossario": [
  ["GOFAI", "Good Old-Fashioned AI: a IA simbólica clássica."],
  ["Heurística", "Regra prática que orienta a busca de soluções."]
 ]
});
