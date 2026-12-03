FSI.modulo({
 "n": 2,
 "unidade": "Unidade 2",
 "duracao": "20 h",
 "nome": "Construindo soluções digitais",
 "titulo": "Ágil, requisitos, interface e tech stack: como um software nasce",
 "resumoCurto": "Cascata × ágil, Scrum e Kanban, requisitos funcionais e não funcionais, entrevista, interface homem-computador, prototipação e a escolha da tech stack.",
 "analogia": {
  "titulo": "O prédio e a obra por cômodos",
  "txt": "<p>No modelo <b>cascata</b>, o software era feito como um prédio: tudo planejado no começo e entregue só no final. Se o cliente mudasse de ideia, era um desastre.</p><p>No modelo <b>ágil</b>, é como reformar uma casa cômodo por cômodo: a cada poucas semanas um cômodo fica pronto, o dono usa, dá opinião e a obra ajusta o próximo. Na HQ, a equipe da Sofia usa um quadro <b>Kanban</b> e faz o protótipo em papel antes de programar o app do Jardineiro Automático.</p>"
 },
 "chave": [
  "<b>Cascata:</b> etapas em sequência rígida, entrega só no fim. Lento e arriscado se algo muda.",
  "<b>Ágil:</b> entregas pequenas e funcionais (incrementos) a cada ciclo de 2 a 4 semanas, com feedback do cliente.",
  "<b>Scrum:</b> ciclos fixos chamados <b>sprints</b>. <b>Kanban:</b> quadro com colunas A fazer, Fazendo e Feito.",
  "<b>Requisito funcional:</b> o que o sistema faz. <b>Não funcional:</b> como ele deve ser (desempenho, compatibilidade, segurança).",
  "Boa interface é <b>intuitiva, eficiente, consistente e agradável</b>. Protótipo de <b>baixa</b> (papel) ou <b>alta fidelidade</b> (Figma).",
  "<b>Tech stack:</b> front-end, back-end, banco de dados e nuvem, escolhidos pelo tipo de projeto, requisitos e conhecimento da equipe."
 ],
 "objetivos": [
  "Comparar o modelo <b>cascata</b> com as <b>metodologias ágeis</b>.",
  "Organizar tarefas num quadro <b>Kanban</b> e entender a <b>sprint</b> do Scrum.",
  "Levantar e classificar <b>requisitos funcionais e não funcionais</b> com uma entrevista.",
  "Desenhar um <b>protótipo</b> e propor uma <b>tech stack</b> justificada."
 ],
 "licoes": [
  {
   "t": "Adeus, cascata! Olá, agilidade!",
   "txt": "<p>No modelo <b>cascata</b> definia-se tudo o que o software faria, depois projetava-se, construía-se e só no final testava-se e entregava-se. Se o cliente não gostasse, o trabalho de meses ia fora.</p><p>As <b>metodologias ágeis</b> constroem o software em <b>incrementos</b>: a cada ciclo de 2 a 4 semanas a equipe entrega uma parte funcionando, o cliente testa, dá <b>feedback</b> e a equipe ajusta o rumo.</p><blockquote>Agilidade é a capacidade de criar e responder a mudanças.</blockquote>",
   "pense": "por que é mais barato descobrir um erro na 2ª semana do que no 6º mês?"
  },
  {
   "t": "Scrum e Kanban",
   "txt": "",
   "pontos": [
    "<b>Scrum</b> organiza o trabalho em <b>sprints</b> de duração fixa, com uma meta clara para cada ciclo. Ótimo para equipes dedicadas.",
    "Papéis do Scrum: <b>Product Owner</b> (prioriza o que o cliente quer), <b>Scrum Master</b> (remove obstáculos) e <b>Desenvolvedores</b>.",
    "<b>Kanban</b> foca em <b>visualizar o fluxo</b>: cada tarefa é um cartão que anda pelas colunas <b>A fazer → Fazendo → Feito</b>.",
    "Kanban é ideal para demandas contínuas (como o suporte de TI). Limitar quantas tarefas ficam em “Fazendo” evita começar tudo e não terminar nada.",
    "Ferramentas: papel e post-its, Trello, Miro, GitHub Projects."
   ]
  },
  {
   "t": "O que o usuário realmente quer? Requisitos",
   "txt": "<p>Um software tecnicamente perfeito que não resolve o problema do usuário é inútil. A <b>engenharia de requisitos</b> é o trabalho de detetive de descobrir, documentar e gerenciar as necessidades do cliente.</p><ul><li><b>Funcionais:</b> o que o sistema deve <b>fazer</b>. Ex.: “permitir login com e-mail e senha”.</li><li><b>Não funcionais:</b> como o sistema deve <b>ser</b>. Ex.: “responder em menos de 2 segundos” (desempenho), “funcionar no Chrome e no Firefox” (compatibilidade).</li></ul><p>A <b>entrevista</b> é a técnica mais comum: perguntas abertas (“Como você se organiza hoje?”), entender o <b>porquê</b> de cada pedido e não sugerir soluções antes de entender o problema.</p>"
  },
  {
   "t": "A primeira impressão é a que fica: IHC e protótipos",
   "txt": "<p>A <b>Interface Homem-Computador (IHC)</b>, ou UI/UX, estuda como tornar a interação fácil, eficiente e agradável. Uma boa interface é:</p><ul><li><b>Intuitiva:</b> dá para usar sem manual.</li><li><b>Eficiente:</b> poucas etapas e cliques para cada tarefa.</li><li><b>Consistente:</b> botões e menus se comportam igual em todas as telas.</li><li><b>Agradável:</b> cores, fontes e imagens com a personalidade do produto.</li></ul><p>Antes do código vem o <b>protótipo</b>: de <b>baixa fidelidade</b> (desenho no papel) ou de <b>alta fidelidade</b> (Figma, Adobe XD). Corrigir um desenho é muito mais barato do que corrigir software pronto. Na HQ: “o usuário consegue regar a planta em apenas 3 toques”.</p>"
  },
  {
   "t": "A caixa de ferramentas: tech stack",
   "txt": "<p>A <b>pilha tecnológica</b> influencia a velocidade de desenvolvimento, o desempenho e a manutenção. Depende do <b>tipo de projeto</b> (site, app, servidor), dos <b>requisitos</b> (velocidade, volume de dados) e do <b>conhecimento da equipe</b>.</p>",
   "pontos": [
    "<b>Front-end (cliente):</b> HTML, CSS e JavaScript; frameworks como React, Angular ou Vue.js.",
    "<b>Back-end (servidor):</b> Node.js, Python (Django/Flask), Java (Spring): a lógica do negócio.",
    "<b>Banco de dados:</b> MySQL, PostgreSQL (relacionais) ou MongoDB (documentos).",
    "<b>Nuvem:</b> AWS, Google Cloud, Azure para hospedar e executar a aplicação."
   ]
  }
 ],
 "termos": [
  [
   "Cascata",
   "Etapas sequenciais com entrega no fim."
  ],
  [
   "Incremento",
   "Parte funcional entregue a cada ciclo."
  ],
  [
   "Sprint",
   "Ciclo fixo de trabalho no Scrum."
  ],
  [
   "Kanban",
   "Quadro que visualiza o fluxo de tarefas."
  ],
  [
   "Requisito funcional",
   "O que o sistema faz."
  ],
  [
   "Requisito não funcional",
   "Qualidade: como o sistema deve ser."
  ],
  [
   "Protótipo",
   "Rascunho da interface para testar ideias."
  ],
  [
   "Tech stack",
   "Conjunto de tecnologias do projeto."
  ]
 ],
 "ler": [
  [
   "E-book Projeto Integrador II (Módulo 2)",
   "ebook-projeto-integrador-ii.pdf"
  ],
  [
   "HQ: A Aventura do Conhecimento",
   "hq.html"
  ],
  [
   "Storyline: o Jardineiro Automático",
   "storyline.html"
  ]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "kanban",
   "titulo": "O caminho de um cartão no Kanban (ordene)",
   "ordenar": true,
   "passos": [
    {
     "t": "A fazer: “Programar a leitura do sensor”",
     "d": "O cartão entra no quadro com a tarefa bem descrita."
    },
    {
     "t": "Fazendo: um membro puxa o cartão",
     "d": "Só puxa se o limite de tarefas em andamento permitir."
    },
    {
     "t": "Fazendo: teste com a planta seca e molhada",
     "d": "A tarefa só está pronta quando funciona."
    },
    {
     "t": "Feito: cartão movido",
     "d": "Todos veem o progresso no quadro."
    },
    {
     "t": "Reflexão da equipe",
     "d": "O que travou? O que dá para melhorar no fluxo?"
    }
   ]
  },
  {
   "tipo": "camadas",
   "id": "stack",
   "titulo": "A tech stack do app do Jardineiro Automático",
   "forma": "pilha",
   "h": 320,
   "camadas": [
    {
     "t": "Front-end",
     "d": "Tela do app em HTML, CSS e JavaScript (ou React): mostra a umidade e o botão “Regar agora”."
    },
    {
     "t": "Back-end",
     "d": "Node.js ou Python recebe os dados do Arduino e aplica as regras."
    },
    {
     "t": "Banco de dados",
     "d": "Guarda o histórico de umidade e de regas (MySQL, PostgreSQL ou MongoDB)."
    },
    {
     "t": "Nuvem",
     "d": "Hospeda tudo para funcionar de qualquer lugar (AWS, Google Cloud, Azure)."
    }
   ]
  }
 ],
 "lab": {
  "intro": "Escolha entre cascata e ágil, separe requisitos, encontre falhas de interface e monte a tech stack do projeto.",
  "sims": [
   {
    "tipo": "cenarios",
    "titulo": "Cascata ou ágil?",
    "cfg": {
     "id": "ag",
     "rotulo": "Situação",
     "medidor": {
      "nome": "Agilidade da equipe",
      "ini": 40
     },
     "itens": [
      {
       "t": "O cliente só vai ver o app no último dia do semestre.",
       "ops": [
        [
         "Isso é cascata: risco alto",
         true,
         "Sem feedback no caminho, erros só aparecem no fim."
        ],
        [
         "Isso é ágil",
         false,
         "No ágil há entregas e feedback a cada ciclo."
        ]
       ]
      },
      {
       "t": "A cada duas semanas a equipe mostra uma parte funcionando para o professor.",
       "ops": [
        [
         "Ágil: entrega por incrementos",
         true,
         "Ciclos curtos com feedback."
        ],
        [
         "Cascata",
         false,
         "A cascata entrega tudo no fim."
        ]
       ]
      },
      {
       "t": "No meio do projeto a escola pede para incluir um alerta por WhatsApp.",
       "ops": [
        [
         "Ágil: entra no próximo ciclo",
         true,
         "Responder a mudanças é o centro da agilidade."
        ],
        [
         "Cascata: recomeçar todo o planejamento",
         false,
         "Seria lento e caro."
        ]
       ]
      },
      {
       "t": "Toda a documentação foi escrita antes de qualquer linha de código e não pode mudar.",
       "ops": [
        [
         "Cascata",
         true,
         "Plano rígido e sequencial."
        ],
        [
         "Ágil",
         false,
         "Ágil aceita ajustes ao longo do caminho."
        ]
       ]
      },
      {
       "t": "A equipe faz uma reunião rápida diária: o que fiz, o que vou fazer, o que me trava.",
       "ops": [
        [
         "Prática ágil (Scrum)",
         true,
         "É a reunião diária da sprint."
        ],
        [
         "Prática da cascata",
         false,
         "A cascata não tem esse acompanhamento curto."
        ]
       ]
      },
      {
       "t": "O suporte de TI recebe pedidos o tempo todo e quer ver o que está parado.",
       "ops": [
        [
         "Kanban",
         true,
         "Fluxo contínuo e visual."
        ],
        [
         "Sprint fixa de um mês",
         false,
         "Pedidos contínuos combinam mais com Kanban."
        ]
       ]
      }
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-req",
    "titulo": "Funcional ou não funcional? (app do Jardineiro Automático)",
    "cats": [
     "Funcional (o que faz)",
     "Não funcional (como é)"
    ],
    "itens": [
     [
      "Mostrar a umidade atual do solo",
      0
     ],
     [
      "Ter o botão “Regar agora”",
      0
     ],
     [
      "Enviar alerta quando o reservatório estiver vazio",
      0
     ],
     [
      "Mostrar o histórico de regas da semana",
      0
     ],
     [
      "Permitir login do professor responsável",
      0
     ],
     [
      "Atualizar a umidade em menos de 2 segundos",
      1
     ],
     [
      "Funcionar no Chrome e no Firefox do celular",
      1
     ],
     [
      "Ter letras grandes e alto contraste",
      1
     ],
     [
      "Proteger a senha com criptografia",
      1
     ],
     [
      "Ficar disponível 24 horas por dia",
      1
     ]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Qual princípio da boa interface foi quebrado?",
    "cfg": {
     "id": "ihc",
     "rotulo": "Tela",
     "itens": [
      {
       "t": "Para regar a planta, o usuário precisa passar por 7 telas.",
       "ops": [
        [
         "Eficiência",
         true,
         "Muitos passos para uma tarefa simples."
        ],
        [
         "Agradável",
         false,
         "O problema é o esforço."
        ],
        [
         "Consistência",
         false,
         "Não é sobre telas diferentes se comportarem diferente."
        ]
       ]
      },
      {
       "t": "Em uma tela o botão de salvar é verde à direita; na outra, vermelho à esquerda.",
       "ops": [
        [
         "Consistência",
         true,
         "Os elementos devem se comportar igual em todas as telas."
        ],
        [
         "Eficiência",
         false,
         "O problema é a falta de padrão."
        ],
        [
         "Intuitiva",
         false,
         "Pode confundir, mas o princípio quebrado é a consistência."
        ]
       ]
      },
      {
       "t": "Ninguém da turma entendeu o ícone de engrenagem com um raio sem ler o manual.",
       "ops": [
        [
         "Intuitiva",
         true,
         "Deveria dar para usar sem manual."
        ],
        [
         "Agradável",
         false,
         "O ícone pode ser bonito e ainda assim confuso."
        ],
        [
         "Consistência",
         false,
         "Não é sobre padrão entre telas."
        ]
       ]
      },
      {
       "t": "Texto cinza-claro sobre fundo branco, fonte minúscula e sem imagens.",
       "ops": [
        [
         "Agradável (e acessível)",
         true,
         "Design ruim afasta o usuário e dificulta a leitura."
        ],
        [
         "Eficiência",
         false,
         "Não é quantidade de passos."
        ],
        [
         "Intuitiva",
         false,
         "O problema principal é visual."
        ]
       ]
      }
     ]
    }
   },
   {
    "tipo": "fluxo",
    "titulo": "Monte a tech stack",
    "instr": "Toque numa tecnologia e depois na camada a que ela pertence.",
    "cfg": {
     "id": "ts",
     "etapas": [
      {
       "t": "Front-end"
      },
      {
       "t": "Back-end"
      },
      {
       "t": "Banco de dados"
      },
      {
       "t": "Nuvem"
      }
     ],
     "pecas": [
      [
       "React",
       0
      ],
      [
       "Vue.js",
       0
      ],
      [
       "HTML e CSS",
       0
      ],
      [
       "Node.js",
       1
      ],
      [
       "Python com Django",
       1
      ],
      [
       "Java com Spring",
       1
      ],
      [
       "MySQL",
       2
      ],
      [
       "PostgreSQL",
       2
      ],
      [
       "MongoDB",
       2
      ],
      [
       "AWS",
       3
      ],
      [
       "Google Cloud",
       3
      ],
      [
       "Azure",
       3
      ]
     ]
    }
   }
  ],
  "missoes": [
   {
    "id": "m1",
    "t": "Acerte 4 situações de cascata ou ágil",
    "ev": "ag:acertos:4"
   },
   {
    "id": "m2",
    "t": "Agilidade da equipe em 80% ou mais",
    "ev": "ag:medidor80"
   },
   {
    "id": "m3",
    "t": "Separe os requisitos do app",
    "ev": "vis:cl-req"
   },
   {
    "id": "m4",
    "t": "Encontre todas as falhas de interface",
    "ev": "ihc:perfeito"
   },
   {
    "id": "m5",
    "t": "Monte a tech stack completa",
    "ev": "ts:montou"
   },
   {
    "id": "m6",
    "t": "Ordene o caminho do cartão no Kanban",
    "ev": "ord:kanban"
   }
  ],
  "guiados": [
   {
    "titulo": "Quantas sprints?",
    "txt": "<p>O backlog do app tem <b>120 pontos</b> de trabalho. A equipe entrega <b>24 pontos por sprint</b>, e cada sprint dura <b>2 semanas</b>.</p>",
    "passos": [
     {
      "p": "Quantas sprints serão necessárias?",
      "r": 5,
      "dica": "120 ÷ 24.",
      "expl": "5 sprints."
     },
     {
      "p": "Quantas semanas isso leva?",
      "r": 10,
      "dica": "5 sprints × 2 semanas.",
      "expl": "10 semanas."
     },
     {
      "p": "Se o professor pedir mais 24 pontos, quantas semanas no total?",
      "r": 12,
      "dica": "Mais uma sprint de 2 semanas.",
      "expl": "12 semanas: por isso o escopo precisa ser negociado."
     }
    ]
   },
   {
    "titulo": "Quantos toques para regar?",
    "txt": "<p>Na primeira versão, regar exigia: abrir o app (1), menu (2), “Minhas hortas” (3), escolher a horta (4), “Ações” (5) e “Regar” (6).</p>",
    "passos": [
     {
      "p": "Quantos toques no total?",
      "r": 6,
      "dica": "Conte os números.",
      "expl": "6 toques."
     },
     {
      "p": "Com o botão “Regar agora” na tela inicial, quantos toques sobram (abrir + regar)?",
      "r": 2,
      "dica": "Abrir o app e tocar no botão.",
      "expl": "2 toques."
     },
     {
      "p": "Qual foi a redução percentual de toques?",
      "r": 67,
      "un": "%",
      "dica": "(6 − 2) ÷ 6, arredonde.",
      "expl": "Cerca de 67% menos esforço: ganho de eficiência."
     }
    ]
   }
  ]
 },
 "fc": [
  [
   "Como funciona o modelo cascata?",
   "Etapas sequenciais e rígidas: define tudo, projeta, constrói, testa e só então entrega."
  ],
  [
   "Qual o principal risco da cascata?",
   "Se algo muda ou o cliente não gosta, isso só aparece no fim, quando corrigir é caro."
  ],
  [
   "O que é um incremento?",
   "Uma parte funcional do software entregue a cada ciclo de trabalho."
  ],
  [
   "Qual a definição de agilidade vista no módulo?",
   "Capacidade de criar e responder a mudanças, tendo sucesso num ambiente incerto."
  ],
  [
   "O que é uma sprint?",
   "Um ciclo de trabalho de duração fixa no Scrum (geralmente 2 a 4 semanas) com meta clara."
  ],
  [
   "Quais são as colunas básicas do Kanban?",
   "A fazer, Fazendo e Feito."
  ],
  [
   "Quando o Kanban é mais indicado?",
   "Para equipes que recebem demandas contínuas, como suporte de TI."
  ],
  [
   "O que é engenharia de requisitos?",
   "A disciplina de entender, documentar e gerenciar as necessidades dos usuários e clientes."
  ],
  [
   "Dê um exemplo de requisito funcional.",
   "“O sistema deve permitir login com e-mail e senha.”"
  ],
  [
   "Dê um exemplo de requisito não funcional.",
   "“O sistema deve responder em menos de 2 segundos” ou “funcionar no Chrome e no Firefox”."
  ],
  [
   "Quais são as quatro qualidades de uma boa interface?",
   "Intuitiva, eficiente, consistente e agradável."
  ],
  [
   "Quais são as quatro camadas de uma tech stack web?",
   "Front-end, back-end, banco de dados e infraestrutura em nuvem."
  ]
 ],
 "vf": [
  [
   "No modelo cascata, o cliente vê o software funcionando a cada duas semanas.",
   false,
   "Na cascata a entrega é só no fim."
  ],
  [
   "Nas metodologias ágeis, o feedback do cliente ajusta o próximo ciclo.",
   true,
   "É o ciclo entregar, ouvir e ajustar."
  ],
  [
   "Scrum e Kanban são as duas técnicas ágeis mais conhecidas.",
   true,
   "Citadas no e-book como as mais famosas."
  ],
  [
   "No Kanban, a tarefa anda pelas colunas A fazer, Fazendo e Feito.",
   true,
   "Visualizar o fluxo é o foco do Kanban."
  ],
  [
   "Um software tecnicamente perfeito é sempre um sucesso.",
   false,
   "Se não resolve o problema do usuário, é inútil."
  ],
  [
   "“O app deve funcionar no Firefox” é um requisito funcional.",
   false,
   "É não funcional (compatibilidade)."
  ],
  [
   "“O app deve mostrar o histórico de regas” é um requisito funcional.",
   true,
   "Descreve o que o sistema faz."
  ],
  [
   "Na entrevista de requisitos, o analista deve sugerir a solução logo na primeira pergunta.",
   false,
   "Primeiro entende-se o problema; perguntas abertas."
  ],
  [
   "Um protótipo de papel já é útil para testar a interface com usuários.",
   true,
   "É o protótipo de baixa fidelidade: rápido e barato."
  ],
  [
   "Corrigir um protótipo custa mais do que corrigir o software pronto.",
   false,
   "É o contrário: o desenho é muito mais barato de mudar."
  ],
  [
   "Interface consistente significa que botões e menus se comportam igual em todas as telas.",
   true,
   "Esse é o princípio da consistência."
  ],
  [
   "A tech stack deve ser escolhida só pela tecnologia mais famosa do momento.",
   false,
   "Depende do tipo de projeto, dos requisitos e do conhecimento da equipe."
  ]
 ],
 "caderno": [
  [
   "Desenhe uma linha do tempo comparando um projeto em cascata com um projeto ágil de 12 semanas.",
   "Cascata: requisitos, projeto, construção, testes, entrega na 12ª semana. Ágil: entregas nas semanas 2, 4, 6, 8, 10 e 12, cada uma com feedback."
  ],
  [
   "Monte no caderno um quadro Kanban para organizar uma festa surpresa com as cinco tarefas do e-book.",
   "Colunas A fazer, Fazendo, Feito com: lista de convidados, bolo e salgados, decoração, ligar para os convidados, buscar o presente; movidas conforme a execução."
  ],
  [
   "Como a visualização do quadro Kanban ajudou a organizar as tarefas?",
   "Mostra o que está parado, quem faz o quê e o que já terminou; evita esquecer tarefas e começar tudo ao mesmo tempo."
  ],
  [
   "Escreva três requisitos funcionais e dois não funcionais para um “app para controlar as tarefas da escola”.",
   "Ex. RF: cadastrar tarefa com data; marcar como concluída; avisar 1 dia antes do prazo. RNF: funcionar offline; abrir em menos de 3 segundos."
  ],
  [
   "Escreva cinco perguntas abertas que você faria numa entrevista com a coordenadora sobre a horta.",
   "Ex.: Como a horta é cuidada hoje? O que acontece nas férias? Quem precisa ver as informações? O que mais atrapalha? Como você saberia que a solução deu certo?"
  ],
  [
   "Desenhe o protótipo em papel da tela principal do app de tarefas: lista, adicionar, concluir e menu.",
   "Desenho com a lista ao centro, botão “+” visível, caixa de marcar ou deslizar para concluir e menu em local fixo (superior ou inferior)."
  ],
  [
   "Explique os quatro princípios da boa interface com um exemplo de app que você usa.",
   "Resposta pessoal citando intuitiva, eficiente, consistente e agradável com exemplos concretos."
  ],
  [
   "Proponha uma tech stack para o app de tarefas e justifique cada escolha.",
   "Ex.: front-end HTML/CSS/JS (a turma já conhece), back-end Python com Flask (simples), PostgreSQL (dados estruturados), hospedagem gratuita na nuvem."
  ],
  [
   "Qual a diferença entre protótipo de baixa e de alta fidelidade? Quando usar cada um?",
   "Baixa: papel, rápido, para testar a organização no começo. Alta: Figma, parece o produto final, para validar detalhes visuais antes de programar."
  ],
  [
   "Por que requisitos mal entendidos são a causa de tantos projetos fracassados?",
   "Porque a equipe constrói algo que não resolve o problema real; corrigir depois custa tempo e dinheiro."
  ]
 ],
 "pbl": [
  {
   "titulo": "O app que ninguém usa",
   "cenario": "<p>Uma equipe passou o semestre inteiro fazendo um app de agendamento do laboratório e só mostrou aos professores no último dia. Eles disseram que preferem marcar pelo WhatsApp e que o app pede dados demais.</p>",
   "passos": [
    [
     "Que modelo de trabalho a equipe usou e qual foi o erro?",
     "Cascata: sem feedback no caminho, só descobriram no fim que o app não atendia aos usuários."
    ],
    [
     "Como o projeto seria se fosse ágil?",
     "Entregas a cada 2 semanas (primeiro só o agendamento simples), mostrando aos professores e ajustando a cada ciclo."
    ],
    [
     "Que falha de requisitos e de interface aparece?",
     "Não entrevistaram os usuários (requisitos errados) e o app não é eficiente (dados demais)."
    ]
   ]
  },
  {
   "titulo": "Detetive de requisitos",
   "cenario": "<p>A bibliotecária diz: “Quero um sistema moderno para a biblioteca.” Só isso.</p>",
   "passos": [
    [
     "Por que esse pedido ainda não é um requisito?",
     "É vago: não diz o que o sistema deve fazer nem como deve ser."
    ],
    [
     "Que perguntas abertas você faria?",
     "Como funciona o empréstimo hoje? O que mais dá trabalho? Quem vai usar? O que acontece quando o livro atrasa?"
    ],
    [
     "Escreva dois RF e um RNF prováveis.",
     "RF: registrar empréstimo e devolução; avisar atrasos. RNF: funcionar no computador antigo da biblioteca."
    ]
   ]
  },
  {
   "titulo": "Escolhendo as ferramentas",
   "cenario": "<p>A equipe do Jardineiro Automático quer usar uma linguagem que ninguém conhece porque “está na moda”. Faltam 6 semanas.</p>",
   "passos": [
    [
     "Que fatores devem guiar a escolha da tech stack?",
     "Tipo de projeto, requisitos (tempo real, volume de dados) e conhecimento da equipe."
    ],
    [
     "Qual o risco da escolha da moda?",
     "A curva de aprendizado pode consumir o prazo e o projeto não ficar pronto."
    ],
    [
     "Proponha uma stack viável.",
     "HTML/CSS/JS no front, Node.js ou Python no back, banco simples (ex.: PostgreSQL) e hospedagem gratuita na nuvem."
    ]
   ]
  }
 ],
 "resumo": [
  {
   "t": "Processo",
   "itens": [
    "Cascata: sequencial, entrega no fim.",
    "Ágil: incrementos e feedback.",
    "Scrum (sprints) e Kanban (fluxo visual)."
   ]
  },
  {
   "t": "Requisitos e interface",
   "itens": [
    "Funcional = o que faz; não funcional = como é.",
    "Entrevista com perguntas abertas.",
    "Interface intuitiva, eficiente, consistente e agradável.",
    "Protótipo antes do código."
   ]
  },
  {
   "t": "Ferramentas",
   "itens": [
    "Front-end, back-end, banco e nuvem.",
    "Escolha pelo projeto, requisitos e equipe."
   ]
  }
 ],
 "glossario": [
  [
   "Backlog",
   "Lista priorizada de tudo o que falta fazer."
  ],
  [
   "Feedback",
   "Retorno do cliente sobre o que foi entregue."
  ],
  [
   "UX",
   "Experiência do usuário ao usar o sistema."
  ],
  [
   "UI",
   "A interface visual: telas, botões, cores."
  ]
 ]
});
