FSI.modulo({
 "n": 5,
 "unidade": "Unidade 3",
 "nome": "Ética, riscos e regulação da IA",
 "titulo": "Princípios, vieses, explicabilidade, deepfakes, LGPD, AI Act europeu e o PL 2338/2023",
 "duracao": "8 h",
 "resumoCurto": "Os princípios internacionais de IA confiável (OCDE, UNESCO), vieses e discriminação algorítmica, explicabilidade e supervisão humana, deepfakes e desinformação, direitos autorais, impacto ambiental e no trabalho, a LGPD aplicada à IA, o AI Act da União Europeia (com o cronograma revisto em 2026) e a situação do marco legal brasileiro.",
 "analogia": {
  "titulo": "Remédio e bula",
  "txt": "<p>Um remédio pode curar, mas precisa de testes, bula, dose certa e médico acompanhando. Remédios de alto risco têm regras mais duras; alguns são proibidos.</p><p>A regulação de IA segue a mesma lógica de <b>risco</b>: um filtro de spam quase não precisa de regras; um sistema que decide quem entra numa universidade ou quem recebe crédito precisa de testes, documentação, transparência e supervisão humana; e alguns usos, como a pontuação social de cidadãos, são simplesmente proibidos.</p>"
 },
 "chave": [
  "Princípios de IA confiável (OCDE 2019, UNESCO 2021): respeito aos direitos humanos, <b>justiça e não discriminação</b>, <b>transparência e explicabilidade</b>, robustez e segurança, <b>privacidade</b>, <b>responsabilização</b>, <b>supervisão humana</b> e sustentabilidade.",
  "<b>Viés algorítmico</b>: dados históricos e escolhas de projeto podem gerar discriminação (ex.: reconhecimento facial com mais erros para mulheres negras).",
  "<b>Explicabilidade</b>: entender por que o sistema decidiu; essencial para contestar decisões. A <b>LGPD (art. 20)</b> garante revisão de decisões automatizadas e informações sobre critérios.",
  "<b>Deepfakes</b> e desinformação; questões de <b>direitos autorais</b> no treino e nas saídas; <b>consumo de energia e água</b> dos data centers; impacto no <b>trabalho</b>.",
  "<b>AI Act</b> (Regulamento UE 2024/1689): abordagem por risco: <b>inaceitável</b> (proibido), <b>alto</b> (obrigações fortes), <b>limitado</b> (transparência) e <b>mínimo</b>.",
  "Cronograma do AI Act: em vigor desde 01/08/2024; proibições desde 02/02/2025; modelos de uso geral desde 02/08/2025; alto risco do Anexo III adiado para <b>02/12/2027</b> e do Anexo I para <b>02/08/2028</b> (pacote “Digital Omnibus”, 2026).",
  "Brasil: o <b>PL 2338/2023</b> (marco legal da IA) foi aprovado no Senado em dezembro de 2024 e, em novembro de 2026, aguardava parecer na comissão especial da Câmara. Prevê classificação por risco e um sistema nacional de governança coordenado pela ANPD.",
  "<b>Plano Brasileiro de IA 2024–2028</b> (“IA para o Bem de Todos”): investimentos em infraestrutura, formação e aplicações em serviços públicos."
 ],
 "objetivos": [
  "Aplicar os <b>princípios</b> de IA confiável a casos reais.",
  "Reconhecer <b>vieses</b> e propor formas de mitigá-los.",
  "Classificar sistemas pelos <b>níveis de risco</b> do AI Act.",
  "Situar a <b>regulação brasileira</b> e a LGPD aplicada à IA."
 ],
 "licoes": [
  {
   "t": "Princípios de uma IA confiável",
   "txt": "<p>Organismos internacionais chegaram a princípios parecidos. A <b>OCDE</b> (2019, atualizados em 2024) e a <b>UNESCO</b> (Recomendação sobre a Ética da IA, 2021, adotada por quase 200 países) destacam:</p><ul><li><b>Direitos humanos e dignidade</b>;</li><li><b>Justiça e não discriminação</b>;</li><li><b>Transparência e explicabilidade</b>: saber que se está interagindo com IA e entender as decisões;</li><li><b>Robustez, segurança e proteção</b>;</li><li><b>Privacidade e proteção de dados</b>;</li><li><b>Responsabilização</b>: alguém responde pelos efeitos;</li><li><b>Supervisão e determinação humanas</b>: decisões importantes não ficam só com a máquina;</li><li><b>Sustentabilidade</b> ambiental e social.</li></ul><p>Na prática, isso vira processos: avaliação de impacto antes de implantar, documentação dos dados e do modelo, testes de viés, canal de contestação e monitoramento contínuo.</p>"
  },
  {
   "t": "Vieses, explicabilidade e outros riscos",
   "txt": "<p>Um modelo aprende com dados do passado; se o passado foi injusto, o modelo repete a injustiça em escala. Exemplos conhecidos: o estudo <i>Gender Shades</i> (2018) mostrou taxas de erro muito maiores em sistemas comerciais de análise facial para mulheres negras; uma ferramenta de recrutamento descartada por penalizar currículos de mulheres; casos de prisões injustas após reconhecimento facial errado.</p><p>Formas de mitigar: dados representativos, métricas de justiça por grupo, auditorias, equipes diversas, explicações e <b>revisão humana</b>. A <b>explicabilidade</b> pode vir de modelos interpretáveis (árvores) ou de técnicas que explicam modelos complexos.</p><p>Outros riscos: <b>deepfakes</b> (vídeos e áudios falsos para golpes e desinformação), <b>direitos autorais</b> (treino com obras protegidas e saídas que imitam autores), <b>consumo de energia e água</b> no treino e no uso, impacto em <b>empregos</b>, dependência e perda de habilidades, e uso para vigilância em massa.</p>",
   "pense": "um sistema que prevê evasão pode prejudicar justamente os alunos que mais precisam de apoio?"
  },
  {
   "t": "O AI Act da União Europeia",
   "txt": "<p>Primeira lei abrangente de IA do mundo, organizada por <b>risco</b>:</p><ul><li><b>Inaceitável (proibido):</b> pontuação social; manipulação que explora vulnerabilidades; reconhecimento de emoções em locais de trabalho e escolas; raspagem indiscriminada de imagens faciais para bancos de reconhecimento; identificação biométrica remota em tempo real em espaços públicos pela polícia, salvo exceções estritas.</li><li><b>Alto risco:</b> IA em infraestrutura crítica, <b>educação</b> (admissão, avaliação, detecção de cola), emprego (triagem de currículos), crédito, serviços públicos essenciais, segurança pública, migração, justiça. Exige gestão de riscos, qualidade dos dados, documentação, registro de logs, transparência, <b>supervisão humana</b> e robustez.</li><li><b>Risco limitado:</b> obrigações de <b>transparência</b>: avisar que é um chatbot, rotular conteúdo sintético (deepfakes).</li><li><b>Risco mínimo:</b> filtros de spam, IA em jogos: livre.</li></ul><p>Há regras próprias para <b>modelos de IA de uso geral</b> (como os LLMs), com mais exigências para os de risco sistêmico. As multas podem chegar a 35 milhões de euros ou 7% do faturamento mundial. Em 2026, o pacote <b>Digital Omnibus</b> adiou as obrigações de alto risco: 02/12/2027 (Anexo III) e 02/08/2028 (Anexo I).</p>"
  },
  {
   "t": "O Brasil: LGPD, PL 2338/2023 e o plano nacional",
   "txt": "<p>Mesmo sem lei específica de IA, a <b>LGPD</b> já se aplica a sistemas que tratam dados pessoais: base legal, finalidade, necessidade, não discriminação, segurança, e o <b>art. 20</b>, que garante a revisão de decisões tomadas unicamente por tratamento automatizado e informações claras sobre os critérios. O Código de Defesa do Consumidor, o Marco Civil e o ECA Digital também incidem.</p><p>O <b>PL 2338/2023</b>, de autoria do então presidente do Senado, Rodrigo Pacheco, foi aprovado pelo Senado em dezembro de 2024. O texto adota a classificação por risco (com usos de risco excessivo proibidos e sistemas de alto risco com obrigações), prevê direitos das pessoas afetadas, avaliação de impacto algorítmico e um <b>Sistema Nacional de Regulação e Governança de IA</b> coordenado pela ANPD. Na Câmara, uma comissão especial (relator: deputado Aguinaldo Ribeiro) discute o texto; em novembro de 2026 o parecer ainda não havia sido votado. Por isso, antes de uma prova, confira a situação atualizada.</p><p>O <b>Plano Brasileiro de Inteligência Artificial 2024–2028</b> prevê investimentos em supercomputação, formação de pessoas, IA em serviços públicos e apoio a empresas.</p>"
  }
 ],
 "termos": [
  ["Viés algorítmico", "Erro sistemático que prejudica grupos de pessoas."],
  ["Explicabilidade", "Capacidade de explicar por que um sistema tomou uma decisão."],
  ["Supervisão humana", "Possibilidade de uma pessoa acompanhar, corrigir e anular decisões da IA."],
  ["Deepfake", "Conteúdo sintético que imita realisticamente uma pessoa real."],
  ["AI Act", "Regulamento europeu de inteligência artificial (UE 2024/1689)."],
  ["Avaliação de impacto algorítmico", "Análise de riscos de um sistema de IA aos direitos das pessoas."]
 ],
 "ler": [
  ["UNESCO: Recomendação sobre a Ética da IA", "https://www.unesco.org/pt/artificial-intelligence/recommendation-ethics"],
  ["PL 2338/2023 no Congresso Nacional", "https://www.congressonacional.leg.br/materias/materias-bicamerais/-/ver/pl-2338-2023"],
  ["Comissão Europeia: AI Act", "https://digital-strategy.ec.europa.eu/pt/policies/regulatory-framework-ai"],
  ["Plano Brasileiro de IA (documento)", "https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/cct/documentacao/23072024.pdf"]
 ],
 "visuais": [
  {
   "tipo": "camadas",
   "id": "piramide",
   "titulo": "A pirâmide de risco do AI Act",
   "h": 360,
   "camadas": [
    {"t": "Inaceitável", "d": "Proibido: pontuação social, manipulação de vulneráveis, reconhecimento de emoções na escola e no trabalho."},
    {"t": "Alto risco", "d": "Obrigações fortes: educação, emprego, crédito, serviços essenciais, justiça."},
    {"t": "Risco limitado", "d": "Transparência: avisar que é IA e rotular conteúdo sintético."},
    {"t": "Risco mínimo", "d": "Sem obrigações específicas: filtros de spam, jogos."}
   ]
  }
 ],
 "lab": {
  "intro": "Classifique sistemas pelo nível de risco, avalie os riscos de um sistema de IA na escola e decida dilemas éticos.",
  "sims": [
   {
    "tipo": "classificar",
    "id": "cl-risco",
    "titulo": "Qual o nível de risco no AI Act?",
    "cats": ["Inaceitável", "Alto", "Limitado", "Mínimo"],
    "itens": [
     ["Pontuação social de cidadãos pelo governo", 0],
     ["Câmera que reconhece emoções dos alunos em sala para avaliar atenção", 0],
     ["Sistema que decide a admissão de candidatos num curso", 1],
     ["Triagem automática de currículos para vagas de emprego", 1],
     ["Avaliação de crédito para empréstimos", 1],
     ["Chatbot de atendimento de uma loja", 2],
     ["Gerador de imagens sintéticas de pessoas", 2],
     ["Filtro de spam do e-mail", 3],
     ["Inimigos controlados por IA num videogame", 3]
    ]
   },
   {
    "tipo": "risco",
    "titulo": "Avaliação de impacto: IA que sinaliza risco de evasão",
    "instr": "Para cada risco aos alunos, defina probabilidade e impacto (1 a 5) e o tratamento.",
    "cfg": {
     "id": "aia",
     "ameacas": [
      {"t": "O modelo sinaliza mais alunos de um bairro pobre por usar o CEP como variável", "p": 4, "i": 4, "trat": "Mitigar", "fb": "Retirar variáveis que funcionam como substitutas de grupos, testar justiça por grupo e revisar com humanos."},
      {"t": "Aluno sinalizado é rotulado publicamente e sofre estigma", "p": 3, "i": 5, "trat": "Evitar", "fb": "Uso restrito à equipe de apoio, sem exposição; finalidade exclusiva de oferecer ajuda."},
      {"t": "Decisão de cortar auxílio baseada só no modelo", "p": 2, "i": 5, "trat": "Evitar", "fb": "Decisões que afetam direitos exigem análise humana (LGPD, art. 20)."},
      {"t": "Pequenas variações na lista de sinalizados de uma semana para outra", "p": 3, "i": 1, "trat": "Aceitar", "fb": "Esperado em modelos estatísticos; baixo impacto se houver revisão humana."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Dilemas éticos",
    "cfg": {
     "id": "et",
     "rotulo": "Dilema",
     "medidor": {"nome": "IA confiável", "ini": 50},
     "itens": [
      {"t": "Um aplicativo de atendimento da prefeitura usa um chatbot e não informa isso ao cidadão.", "ops": [["Violação de transparência: é preciso informar que é IA", true, "Saber que interage com IA é direito básico."], ["Não há problema se as respostas forem boas", false, "A transparência não depende da qualidade."]]},
      {"t": "Um sistema de recrutamento rejeita automaticamente candidatos com lacunas no currículo, afetando mais mães.", "ops": [["Viés indireto: auditar, revisar o critério e garantir revisão humana", true, "Critério aparentemente neutro com efeito discriminatório."], ["É neutro, pois não usa a variável gênero", false, "Variáveis substitutas reproduzem discriminação."]]},
      {"t": "Circula um áudio do diretor pedindo PIX para os pais, mas a voz foi clonada.", "ops": [["Deepfake para golpe: alertar a comunidade e confirmar por canal oficial", true, "Conteúdo sintético usado para fraude."], ["Pagar, pois é a voz dele", false, "Vozes podem ser clonadas com poucos segundos de áudio."]]},
      {"t": "Uma escola quer usar IA para detectar cola na prova analisando o rosto dos alunos pela webcam.", "ops": [["Alto risco (e reconhecimento de emoções é proibido na UE): avaliar impacto, alternativas e supervisão humana", true, "Envolve biometria de menores e decisões sobre avaliação."], ["Pode usar à vontade: é para evitar fraude", false, "A finalidade não dispensa proporcionalidade e salvaguardas."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Classifique os sistemas pelo risco", "ev": "vis:cl-risco"},
   {"id": "m2", "t": "Avalie os riscos do sistema de evasão", "ev": "aia:avaliou"},
   {"id": "m3", "t": "Escolha os tratamentos certos", "ev": "aia:tratou-certo"},
   {"id": "m4", "t": "Resolva os dilemas éticos", "ev": "et:fim"},
   {"id": "m5", "t": "Explore a pirâmide de risco", "ev": "vis:piramide"}
  ],
  "guiados": [
   {
    "titulo": "Datas do AI Act",
    "txt": "<p>O AI Act entrou em vigor em 1º de agosto de 2024.</p>",
    "passos": [
     {"p": "Em que ano começaram a valer as proibições (fevereiro)?", "r": 2025, "dica": "Seis meses após a entrada em vigor.", "expl": "02/02/2025."},
     {"p": "Depois do Digital Omnibus, em que ano passam a valer as obrigações de alto risco do Anexo III (2 de dezembro)?", "r": 2027, "dica": "Adiamento de 2026 para…", "expl": "02/12/2027."}
    ]
   }
  ]
 },
 "fc": [
  ["Cite quatro princípios de IA confiável.", "Justiça e não discriminação, transparência e explicabilidade, privacidade, responsabilização, supervisão humana, segurança."],
  ["O que é viés algorítmico?", "Erro sistemático que prejudica grupos, muitas vezes herdado dos dados."],
  ["O que mostrou o estudo Gender Shades?", "Taxas de erro muito maiores em análise facial para mulheres negras."],
  ["Que artigo da LGPD trata de decisões automatizadas?", "O art. 20: revisão e informações sobre critérios."],
  ["Quatro níveis de risco do AI Act?", "Inaceitável, alto, limitado e mínimo."],
  ["Cite dois usos proibidos pelo AI Act.", "Pontuação social; reconhecimento de emoções em escolas e locais de trabalho (também manipulação de vulneráveis)."],
  ["Exemplo de IA de alto risco na educação?", "Sistema de admissão ou de avaliação de estudantes."],
  ["O que se exige do risco limitado?", "Transparência: informar que é IA e rotular conteúdo sintético."],
  ["Quando as obrigações de alto risco do Anexo III passam a valer?", "02/12/2027, após o Digital Omnibus."],
  ["Situação do PL 2338/2023 em novembro de 2026?", "Aprovado no Senado (dez/2024); na Câmara, aguardando parecer na comissão especial."],
  ["Quem coordenaria o sistema de governança de IA no PL 2338?", "A ANPD."],
  ["O que é deepfake?", "Conteúdo sintético que imita realisticamente pessoas reais."]
 ],
 "vf": [
  ["Uma IA treinada com dados históricos é automaticamente neutra.", false, "Pode reproduzir discriminações do passado."],
  ["Retirar a variável gênero garante que o modelo não discrimine por gênero.", false, "Variáveis substitutas podem carregar a mesma informação."],
  ["A LGPD garante o direito de pedir revisão de decisão tomada só por algoritmo.", true, "Art. 20."],
  ["No AI Act, a pontuação social pelo governo é de alto risco, mas permitida.", false, "É risco inaceitável: proibida."],
  ["Chatbots têm obrigação de transparência no AI Act.", true, "Risco limitado."],
  ["Sistemas de admissão em instituições de ensino são de risco mínimo.", false, "São de alto risco."],
  ["O AI Act entrou em vigor em agosto de 2024.", true, "01/08/2024."],
  ["Em 2026, as regras de alto risco do AI Act foram adiadas.", true, "Anexo III para 02/12/2027 e Anexo I para 02/08/2028."],
  ["O PL 2338/2023 já foi sancionado e está em vigor.", false, "Em novembro de 2026, ainda tramitava na Câmara."],
  ["Supervisão humana é um dos princípios centrais de IA confiável.", true, "Decisões importantes precisam de controle humano."],
  ["Deepfakes de voz podem ser usados em golpes.", true, "Clonagem de voz com poucos segundos de áudio."],
  ["O treino e o uso de grandes modelos consomem muita energia.", true, "Por isso a sustentabilidade é um princípio."]
 ],
 "caderno": [
  ["Liste e explique cinco princípios de IA confiável.", "Ver lição 1."],
  ["Dê um exemplo real de viés algorítmico e como mitigá-lo.", "Gender Shades; dados representativos, testes por grupo, auditoria, revisão humana."],
  ["Explique a pirâmide de risco do AI Act com um exemplo de cada nível.", "Pontuação social; admissão escolar; chatbot; filtro de spam."],
  ["Quais obrigações tem um sistema de alto risco?", "Gestão de riscos, qualidade dos dados, documentação, logs, transparência, supervisão humana, robustez."],
  ["Monte o cronograma do AI Act.", "Vigor 08/2024; proibições 02/2025; uso geral 08/2025; alto risco 12/2027 (Anexo III) e 08/2028 (Anexo I)."],
  ["Como a LGPD já se aplica à IA no Brasil?", "Bases legais, princípios (finalidade, necessidade, não discriminação), segurança e art. 20."],
  ["O que propõe o PL 2338/2023?", "Classificação por risco, direitos dos afetados, avaliação de impacto e sistema de governança coordenado pela ANPD."],
  ["Como se proteger de deepfakes?", "Desconfiar de pedidos urgentes, confirmar por canal oficial, combinar palavra-chave em família, checar a fonte."],
  ["Discuta um impacto da IA no trabalho e uma resposta possível.", "Automação de tarefas repetitivas; requalificação e uso da IA como apoio."],
  ["Por que a explicabilidade importa na escola?", "Alunos e famílias precisam entender e contestar decisões que os afetam."]
 ],
 "pbl": [
  {
   "titulo": "Política de IA do campus",
   "cenario": "<p>A direção quer uma política para o uso de IA por alunos e servidores: em trabalhos, no atendimento e em sistemas internos.</p>",
   "passos": [
    ["Que princípios incluir?", "Transparência sobre o uso, privacidade (LGPD), não discriminação, supervisão humana, integridade acadêmica e sustentabilidade."],
    ["O que pedir dos alunos?", "Declarar e citar o uso de IA, verificar informações, não entregar como próprio o que foi gerado sem contribuição crítica."],
    ["E para sistemas internos de alto impacto?", "Avaliação de impacto, testes de viés, documentação, canal de contestação e decisão final humana."]
   ]
  },
  {
   "titulo": "Reconhecimento facial na chamada",
   "cenario": "<p>Uma empresa oferece um sistema que faz a chamada por reconhecimento facial e ainda mede o “nível de atenção” dos alunos.</p>",
   "passos": [
    ["Como o AI Act classificaria a medição de atenção?", "Reconhecimento de emoções em escola: prática proibida na UE."],
    ["E pela LGPD?", "Biometria é dado sensível de menores: exige base legal, necessidade, RIPD e o melhor interesse."],
    ["Que alternativa propor?", "Chamada por QR code ou pelo professor, sem biometria e sem inferências de emoção."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["IA confiável: justiça, transparência, privacidade, segurança, responsabilização, supervisão humana, sustentabilidade.", "Vieses vêm dos dados e do projeto; mitigar com testes, auditoria e revisão humana.", "AI Act: inaceitável, alto, limitado, mínimo; alto risco adiado para 12/2027 e 08/2028.", "Brasil: LGPD (art. 20) já vale; PL 2338/2023 na Câmara; Plano Brasileiro de IA 2024–2028."]}
 ],
 "glossario": [
  ["Modelo de uso geral", "Modelo de IA treinado para muitas tarefas, como os LLMs."],
  ["Variável substituta", "Variável que indiretamente revela uma característica protegida (ex.: CEP e renda)."]
 ]
});
