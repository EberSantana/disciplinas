FSI.modulo({
 "n": 3,
 "unidade": "Unidade 3",
 "duracao": "24 h",
 "nome": "Dando vida aos objetos",
 "titulo": "Robótica, Internet das Coisas e Arduino: do sensor ao protótipo",
 "resumoCurto": "Sensores, atuadores e controlador; as quatro camadas da IoT; a plataforma Arduino e seus modelos; prototipação com protoboard, Tinkercad e o primeiro sketch.",
 "analogia": {
  "titulo": "O corpo do robô",
  "txt": "<p>Um robô funciona como o nosso corpo: os <b>sensores</b> são os sentidos (olhos, pele), os <b>atuadores</b> são os músculos e o <b>controlador</b> é o cérebro que decide o que fazer.</p><p>Na HQ, o Jardineiro Automático “sente” o solo seco com o sensor de umidade, o Arduino “pensa” e a bomba d'água “age”. Com a Internet das Coisas, ele ainda conta tudo para o app em tempo real.</p>"
 },
 "chave": [
  "<b>Robótica</b> junta mecânica, eletrônica e computação. Todo robô tem <b>sensores, atuadores e controlador</b>.",
  "<b>IoT</b> conecta objetos do dia a dia à internet para coletar e trocar dados e ser controlados à distância.",
  "Arquitetura IoT em 4 camadas: <b>dispositivos, gateway, plataforma em nuvem e aplicação</b>.",
  "<b>Arduino</b>: plataforma de prototipagem, <b>hardware livre</b>, com microcontrolador e linguagem baseada em C/C++.",
  "Prototipação: <b>requisitos e materiais → montagem (Tinkercad ou protoboard) → sketch → teste e depuração</b>.",
  "Todo sketch tem <code>setup()</code> (roda uma vez) e <code>loop()</code> (roda para sempre)."
 ],
 "objetivos": [
  "Identificar <b>sensores, atuadores e controlador</b> em robôs reais e da ficção.",
  "Explicar as <b>quatro camadas</b> de um sistema IoT com um exemplo.",
  "Comparar <b>Arduino UNO, Nano e Mega</b>.",
  "Montar e entender o <b>sketch do LED piscando</b> e depurar falhas simples."
 ],
 "licoes": [
  {
   "t": "Os robôs estão entre nós",
   "txt": "<p>Do braço mecânico que monta carros ao aspirador que limpa a casa sozinho, robôs já são realidade. <b>Robótica</b> é o ramo que cuida da concepção, construção, operação e aplicação de robôs, juntando <b>mecânica, eletrônica e computação</b>.</p><ol><li><b>Sensores</b> (os sentidos): luz, temperatura, distância, umidade, câmera.</li><li><b>Atuadores</b> (os músculos): motores, garras, bombas, LEDs, buzzer.</li><li><b>Controlador</b> (o cérebro): um microcontrolador, como o Arduino, que lê os sensores, decide e comanda os atuadores.</li></ol>",
   "pense": "num semáforo inteligente, quais seriam os sensores e os atuadores?"
  },
  {
   "t": "A Internet de todas as coisas",
   "txt": "<p>E se a geladeira avisasse que o leite acabou? A <b>Internet das Coisas (IoT)</b> conecta objetos comuns à internet, com sensores, processamento e comunicação. Ela já está na agricultura (umidade do solo), na saúde (relógios que medem batimentos) e nas cidades (iluminação que se ajusta).</p>",
   "pontos": [
    "<b>1. Dispositivos (coisas):</b> objetos com sensores e atuadores (lâmpada, fechadura, o Jardineiro).",
    "<b>2. Gateway:</b> junta os dados dos dispositivos e envia para a internet (roteador ou hub).",
    "<b>3. Plataforma em nuvem:</b> servidores que recebem, processam e guardam os dados (AWS IoT, Google Cloud, Azure IoT).",
    "<b>4. Aplicação:</b> o app ou site onde o usuário acompanha e controla."
   ]
  },
  {
   "t": "A placa que democratizou a invenção",
   "txt": "<p>O <b>Arduino</b> é uma plataforma de prototipagem eletrônica de <b>hardware livre</b> e placa única, com um microcontrolador e uma linguagem baseada em <b>C/C++</b>.</p><ul><li><b>Prototipagem:</b> criar e testar circuitos rápido, sem ser engenheiro eletrônico.</li><li><b>Hardware livre:</b> o projeto da placa é aberto; qualquer um pode estudar, modificar e fabricar.</li><li><b>Microcontrolador:</b> um pequeno computador num chip que lê sensores e controla atuadores.</li><li><b>IDE do Arduino:</b> ambiente simples para escrever e enviar o programa.</li></ul><table><tr><th>Modelo</th><th>Destaque</th><th>Pinos digitais / analógicos</th><th>Flash</th></tr><tr><td>UNO</td><td>O mais usado para aprender</td><td>14 / 6</td><td>32 KB</td></tr><tr><td>Nano</td><td>Pequeno, cabe na protoboard</td><td>14 / 8</td><td>32 KB</td></tr><tr><td>Mega</td><td>Muitos pinos para projetos grandes</td><td>54 / 16</td><td>256 KB</td></tr></table>"
  },
  {
   "t": "Da ideia ao protótipo",
   "txt": "<p>Antes do circuito físico, vale fazer um <b>protótipo virtual</b> no <b>Tinkercad Circuits</b>, que simula o Arduino no navegador sem risco de queimar peças.</p><ol><li><b>Requisitos e materiais:</b> o que o projeto faz e a lista de peças (placa, sensores, atuadores, resistores, LEDs, <b>protoboard</b>).</li><li><b>Montagem:</b> ligar tudo na protoboard seguindo o diagrama; atenção ao <b>GND</b> e ao <b>5V</b>.</li><li><b>Sketch:</b> o programa, com <code>setup()</code> e <code>loop()</code>.</li><li><b>Teste e depuração:</b> enviar, observar e investigar se é erro no código ou na ligação.</li></ol>"
  },
  {
   "t": "Meu primeiro sketch: o LED que pisca",
   "txt": "<p>É o “Olá, mundo!” do Arduino. Circuito: LED no <b>pino 13</b> com um <b>resistor de 220 Ω</b> até o GND.</p><pre>void setup() {\n  pinMode(13, OUTPUT);     // pino 13 como saída\n}\nvoid loop() {\n  digitalWrite(13, HIGH);  // liga o LED\n  delay(1000);             // espera 1 segundo\n  digitalWrite(13, LOW);   // desliga o LED\n  delay(1000);\n}</pre><p><code>pinMode</code> configura o pino, <code>digitalWrite</code> liga (HIGH) ou desliga (LOW) e <code>delay</code> espera em <b>milissegundos</b>. No Jardineiro, a lógica é parecida: <code>if (umidade &lt; 40) liga a bomba; else desliga</code>.</p>"
  }
 ],
 "termos": [
  [
   "Sensor",
   "Percebe o ambiente."
  ],
  [
   "Atuador",
   "Age no mundo físico."
  ],
  [
   "Controlador",
   "Cérebro que decide."
  ],
  [
   "IoT",
   "Objetos conectados à internet."
  ],
  [
   "Gateway",
   "Leva os dados dos dispositivos à internet."
  ],
  [
   "Hardware livre",
   "Projeto aberto da placa."
  ],
  [
   "Protoboard",
   "Placa para montar circuito sem solda."
  ],
  [
   "Sketch",
   "Programa do Arduino."
  ]
 ],
 "ler": [
  [
   "E-book Projeto Integrador II (Módulo 3)",
   "ebook-projeto-integrador-ii.pdf"
  ],
  [
   "ArduNet Lab: projetos com Arduino passo a passo",
   "../../ArduNet-Lab/"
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
   "tipo": "camadas",
   "id": "iot",
   "titulo": "As 4 camadas da IoT no Jardineiro Automático",
   "forma": "pilha",
   "h": 330,
   "camadas": [
    {
     "t": "4. Aplicação",
     "d": "App no celular mostra a umidade e tem o botão “Regar agora”."
    },
    {
     "t": "3. Plataforma em nuvem",
     "d": "Servidor recebe, processa e guarda o histórico de umidade."
    },
    {
     "t": "2. Gateway",
     "d": "Roteador Wi-Fi da escola leva os dados para a internet."
    },
    {
     "t": "1. Dispositivos",
     "d": "Arduino com sensor de umidade e bomba d'água na horta."
    }
   ]
  },
  {
   "tipo": "sequencia",
   "id": "rega",
   "titulo": "O que acontece quando o solo seca",
   "atores": [
    "Sensor",
    "Arduino",
    "Bomba",
    "App"
   ],
   "passos": [
    {
     "de": 0,
     "para": 1,
     "t": "umidade = 32%",
     "d": "O sensor mede o solo e envia o valor."
    },
    {
     "de": 1,
     "para": 1,
     "t": "32 < 40? sim",
     "d": "O controlador compara com o limite."
    },
    {
     "de": 1,
     "para": 2,
     "t": "digitalWrite(BOMBA, HIGH)",
     "d": "Liga o relé e a bomba começa a regar."
    },
    {
     "de": 1,
     "para": 3,
     "t": "envia “regando”",
     "d": "Pela internet, o app mostra a rega em tempo real."
    },
    {
     "de": 0,
     "para": 1,
     "t": "umidade = 58%",
     "d": "Solo molhado de novo."
    },
    {
     "de": 1,
     "para": 2,
     "t": "digitalWrite(BOMBA, LOW)",
     "d": "Desliga a bomba e economiza água."
    }
   ]
  },
  {
   "tipo": "linha",
   "id": "proto",
   "titulo": "Etapas da prototipação (ordene)",
   "ordenar": true,
   "passos": [
    {
     "t": "Levantar requisitos e materiais",
     "d": "O que faz e quais peças são necessárias."
    },
    {
     "t": "Montar o circuito (Tinkercad ou protoboard)",
     "d": "Atenção ao GND, ao 5V e aos pinos."
    },
    {
     "t": "Escrever o sketch",
     "d": "setup() e loop()."
    },
    {
     "t": "Enviar e testar",
     "d": "Upload para a placa ou simulação."
    },
    {
     "t": "Depurar",
     "d": "Erro no código ou na ligação? Investigar e corrigir."
    }
   ]
  }
 ],
 "lab": {
  "intro": "Monte a anatomia de robôs, conecte o Jardineiro à internet, faça o teste de mesa do sketch e resolva defeitos de protótipo.",
  "sims": [
   {
    "tipo": "classificar",
    "id": "cl-rob",
    "titulo": "Sensor, atuador ou controlador?",
    "cats": [
     "Sensor (sentidos)",
     "Atuador (músculos)",
     "Controlador (cérebro)"
    ],
    "itens": [
     [
      "Sensor de umidade do solo",
      0
     ],
     [
      "Sensor ultrassônico de distância",
      0
     ],
     [
      "LDR (sensor de luz)",
      0
     ],
     [
      "Câmera do robô",
      0
     ],
     [
      "Bomba d'água",
      1
     ],
     [
      "Motor das rodas",
      1
     ],
     [
      "LED",
      1
     ],
     [
      "Buzzer (som)",
      1
     ],
     [
      "Servo motor da garra",
      1
     ],
     [
      "Placa Arduino UNO",
      2
     ],
     [
      "Microcontrolador ESP32",
      2
     ]
    ]
   },
   {
    "tipo": "fluxo",
    "titulo": "Conecte o Jardineiro à internet",
    "instr": "Toque numa peça e depois na camada da IoT a que ela pertence.",
    "cfg": {
     "id": "iotm",
     "etapas": [
      {
       "t": "Dispositivos"
      },
      {
       "t": "Gateway"
      },
      {
       "t": "Plataforma em nuvem"
      },
      {
       "t": "Aplicação"
      }
     ],
     "pecas": [
      [
       "Sensor de umidade na horta",
       0
      ],
      [
       "Arduino com módulo Wi-Fi",
       0
      ],
      [
       "Bomba d'água com relé",
       0
      ],
      [
       "Roteador Wi-Fi da escola",
       1
      ],
      [
       "Hub da casa inteligente",
       1
      ],
      [
       "Servidor que guarda o histórico",
       2
      ],
      [
       "Serviço AWS IoT",
       2
      ],
      [
       "App no celular do professor",
       3
      ],
      [
       "Painel web da coordenação",
       3
      ]
     ]
    }
   },
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: o Jardineiro decide",
    "cfg": {
     "id": "tmj",
     "codigo": "int limite = 40;\nint umidade = 55;\nbool bomba = false;\numidade = umidade - 20;\nif (umidade < limite) bomba = true;\numidade = umidade + 30;\nif (umidade >= limite) bomba = false;",
     "vars": [
      "limite",
      "umidade",
      "bomba"
     ],
     "passos": [
      {
       "l": 1,
       "v": {
        "limite": "40"
       }
      },
      {
       "l": 2,
       "v": {
        "limite": "40",
        "umidade": "55"
       }
      },
      {
       "l": 3,
       "v": {
        "limite": "40",
        "umidade": "55",
        "bomba": "false"
       }
      },
      {
       "l": 4,
       "v": {
        "limite": "40",
        "umidade": "35",
        "bomba": "false"
       },
       "dica": "O sol secou o solo: 55 − 20."
      },
      {
       "l": 5,
       "v": {
        "limite": "40",
        "umidade": "35",
        "bomba": "true"
       },
       "dica": "35 é menor que 40: liga a bomba."
      },
      {
       "l": 6,
       "v": {
        "limite": "40",
        "umidade": "65",
        "bomba": "true"
       },
       "dica": "A rega subiu a umidade: 35 + 30."
      },
      {
       "l": 7,
       "v": {
        "limite": "40",
        "umidade": "65",
        "bomba": "false"
       },
       "dica": "65 ≥ 40: desliga a bomba."
      }
     ],
     "fim": "A bomba só ligou enquanto o solo estava abaixo do limite."
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Depuração: o que está errado?",
    "cfg": {
     "id": "dep",
     "rotulo": "Defeito",
     "medidor": {
      "nome": "Protótipo funcionando",
      "ini": 30
     },
     "itens": [
      {
       "t": "O LED não acende. O código está certo e o LED foi ligado ao pino 13, mas a perna curta está no pino e a longa no GND.",
       "ops": [
        [
         "LED invertido: a perna longa (ânodo) vai no pino",
         true,
         "LED tem polaridade."
        ],
        [
         "Falta delay no código",
         false,
         "O código está certo."
        ],
        [
         "O Arduino queimou",
         false,
         "Antes, confira a polaridade."
        ]
       ]
      },
      {
       "t": "O LED pisca tão rápido que parece sempre aceso.",
       "ops": [
        [
         "delay muito pequeno, ex.: delay(10)",
         true,
         "Aumente para 500 ou 1000 ms."
        ],
        [
         "Resistor errado",
         false,
         "O resistor não muda a velocidade."
        ],
        [
         "Falta pinMode",
         false,
         "Sem pinMode, nem acenderia direito."
        ]
       ]
      },
      {
       "t": "Nada funciona e o circuito tem o 5V ligado, mas nenhum fio volta ao GND.",
       "ops": [
        [
         "Falta fechar o circuito no GND",
         true,
         "Sem o caminho de volta, a corrente não passa."
        ],
        [
         "Precisa de mais um LED",
         false,
         "O circuito está aberto."
        ],
        [
         "O delay está errado",
         false,
         "É problema de ligação, não de código."
        ]
       ]
      },
      {
       "t": "O código não compila: “expected ';' before 'delay'”.",
       "ops": [
        [
         "Faltou ponto e vírgula na linha anterior",
         true,
         "Em C/C++ cada instrução termina com ;"
        ],
        [
         "O pino 13 não existe",
         false,
         "O erro é de sintaxe."
        ],
        [
         "Falta o resistor",
         false,
         "Ligação errada não impede a compilação."
        ]
       ]
      },
      {
       "t": "O LED acendeu forte e queimou em segundos.",
       "ops": [
        [
         "Faltou o resistor de 220 Ω",
         true,
         "O resistor limita a corrente."
        ],
        [
         "delay muito grande",
         false,
         "O tempo não queima o LED."
        ],
        [
         "LED invertido",
         false,
         "Invertido ele apenas não acende."
        ]
       ]
      },
      {
       "t": "A bomba liga e nunca desliga, mesmo com o solo encharcado.",
       "ops": [
        [
         "Falta o else / a condição para desligar",
         true,
         "Precisa de if (umidade >= limite) desliga."
        ],
        [
         "O sensor está ótimo",
         false,
         "Confira também a lógica."
        ],
        [
         "Precisa de outro gateway",
         false,
         "O problema é a lógica do loop."
        ]
       ]
      }
     ]
    }
   }
  ],
  "missoes": [
   {
    "id": "m1",
    "t": "Classifique a anatomia dos robôs",
    "ev": "vis:cl-rob"
   },
   {
    "id": "m2",
    "t": "Conecte as 4 camadas da IoT",
    "ev": "iotm:montou"
   },
   {
    "id": "m3",
    "t": "Faça o teste de mesa do Jardineiro",
    "ev": "tmj:ok"
   },
   {
    "id": "m4",
    "t": "Protótipo funcionando em 80% ou mais",
    "ev": "dep:medidor80"
   },
   {
    "id": "m5",
    "t": "Resolva todos os defeitos sem erro",
    "ev": "dep:perfeito"
   },
   {
    "id": "m6",
    "t": "Ordene as etapas da prototipação",
    "ev": "ord:proto"
   }
  ],
  "guiados": [
   {
    "titulo": "O resistor do LED",
    "txt": "<p>A placa fornece <b>5 V</b>. O LED vermelho usa cerca de <b>2 V</b> e trabalha bem com <b>0,015 A</b> (15 mA). Lei de Ohm: <b>R = V ÷ I</b>.</p>",
    "passos": [
     {
      "p": "Quantos volts sobram para o resistor?",
      "r": 3,
      "un": "V",
      "dica": "5 − 2.",
      "expl": "3 V."
     },
     {
      "p": "Qual a resistência ideal (Ω)?",
      "r": 200,
      "un": "Ω",
      "dica": "3 ÷ 0,015.",
      "expl": "200 Ω: usamos o valor comercial mais próximo acima, 220 Ω."
     }
    ]
   },
   {
    "titulo": "Quantas piscadas?",
    "txt": "<p>No sketch o LED fica <b>500 ms</b> aceso e <b>500 ms</b> apagado.</p>",
    "passos": [
     {
      "p": "Quantos milissegundos dura uma piscada completa?",
      "r": 1000,
      "un": "ms",
      "dica": "500 + 500.",
      "expl": "1000 ms = 1 segundo."
     },
     {
      "p": "Quantas piscadas em 1 minuto?",
      "r": 60,
      "dica": "60 segundos ÷ 1 segundo.",
      "expl": "60 piscadas."
     },
     {
      "p": "Com delay(250) nos dois, quantas piscadas por minuto?",
      "r": 120,
      "dica": "Cada piscada passa a durar 500 ms.",
      "expl": "120 piscadas."
     }
    ]
   }
  ]
 },
 "fc": [
  [
   "O que é robótica?",
   "Ramo da tecnologia que cuida da concepção, construção, operação e aplicação de robôs, unindo mecânica, eletrônica e computação."
  ],
  [
   "Quais são os três componentes essenciais de um robô?",
   "Sensores (sentidos), atuadores (músculos) e controlador (cérebro)."
  ],
  [
   "Dê dois exemplos de sensores e dois de atuadores.",
   "Sensores: umidade, distância. Atuadores: motor, bomba d'água (ou LED, garra)."
  ],
  [
   "O que é a Internet das Coisas (IoT)?",
   "Conectar objetos do dia a dia à internet para coletar e trocar dados e serem controlados remotamente."
  ],
  [
   "Quais são as quatro camadas da arquitetura IoT?",
   "Dispositivos, gateway, plataforma em nuvem e aplicação."
  ],
  [
   "Qual a função do gateway na IoT?",
   "Concentrar os dados dos dispositivos e enviá-los para a internet."
  ],
  [
   "O que significa o Arduino ser hardware livre?",
   "O projeto da placa é aberto: qualquer pessoa pode ver, modificar e fabricar sua versão."
  ],
  [
   "Em que linguagem se programa o Arduino?",
   "Numa versão simplificada de C/C++ (originada do Wiring), pela IDE do Arduino."
  ],
  [
   "Qual a diferença entre o UNO, o Nano e o Mega?",
   "UNO: padrão para aprender; Nano: pequeno, para protoboard; Mega: muitos mais pinos e memória para projetos grandes."
  ],
  [
   "Para que serve a protoboard?",
   "Montar circuitos sem solda, encaixando os componentes nos furos."
  ],
  [
   "Qual a diferença entre setup() e loop()?",
   "setup() roda uma vez ao ligar (configura os pinos); loop() repete para sempre (lógica principal)."
  ],
  [
   "O que fazem pinMode, digitalWrite e delay?",
   "Configuram o pino como entrada/saída, ligam (HIGH) ou desligam (LOW) e esperam um tempo em milissegundos."
  ]
 ],
 "vf": [
  [
   "Robôs só existem em fábricas e filmes de ficção.",
   false,
   "Aspiradores, drones e o Jardineiro Automático também são robôs."
  ],
  [
   "O controlador é o “cérebro” do robô.",
   true,
   "Ele processa os sensores e comanda os atuadores."
  ],
  [
   "Um LED é um sensor.",
   false,
   "É um atuador: age emitindo luz."
  ],
  [
   "Na IoT, a aplicação é a camada que o usuário vê e usa.",
   true,
   "App ou site para monitorar e controlar."
  ],
  [
   "O roteador da casa pode fazer o papel de gateway.",
   true,
   "Leva os dados dos dispositivos para a internet."
  ],
  [
   "Sensores de umidade no solo são um exemplo de IoT na agricultura.",
   true,
   "Exemplo citado no e-book."
  ],
  [
   "Só a empresa criadora pode fabricar placas compatíveis com Arduino.",
   false,
   "Como é hardware livre, qualquer um pode."
  ],
  [
   "O Arduino Mega tem mais pinos que o UNO.",
   true,
   "54 digitais contra 14."
  ],
  [
   "O Tinkercad permite simular o Arduino no navegador antes de montar o circuito real.",
   true,
   "Protótipo virtual, sem risco para as peças."
  ],
  [
   "O código dentro de setup() se repete continuamente.",
   false,
   "Quem repete é o loop(); o setup() roda uma vez."
  ],
  [
   "delay(1000) espera 1 segundo.",
   true,
   "O valor é em milissegundos."
  ],
  [
   "Se o protótipo não funciona, o erro sempre está no código.",
   false,
   "Pode ser ligação errada, polaridade, falta de GND ou resistor."
  ]
 ],
 "caderno": [
  [
   "Faça a anatomia de um robô que você conhece (real ou da ficção): sensores, atuadores e função do controlador.",
   "Ex.: aspirador robô: sensores de colisão e de queda; atuadores: motores das rodas e escovas; controlador: decide a rota e desvia de obstáculos."
  ],
  [
   "Escolha um objeto comum da escola e transforme em IoT: sensores, dados coletados e benefícios.",
   "Ex.: lixeira inteligente: sensor de nível; envia % de ocupação; benefício: coleta só quando cheia."
  ],
  [
   "Desenhe as quatro camadas da IoT para uma casa inteligente.",
   "Dispositivos (lâmpadas, fechaduras) → gateway (hub/roteador) → nuvem (AWS/Google/Azure IoT) → aplicação (app no celular)."
  ],
  [
   "Monte a tabela comparativa UNO, Nano e Mega: tamanho, pinos digitais, analógicos e memória flash.",
   "UNO: ~6,9×5,3 cm, 14/6, 32 KB; Nano: ~4,5×1,8 cm, 14/8, 32 KB; Mega: ~10,2×5,3 cm, 54/16, 256 KB."
  ],
  [
   "Copie o sketch do LED piscando e explique cada linha com suas palavras.",
   "pinMode(13, OUTPUT) prepara o pino; digitalWrite HIGH liga; delay(1000) espera 1 s; LOW desliga; delay espera; o loop repete."
  ],
  [
   "Modifique o sketch para o LED ficar 2 s aceso e 0,5 s apagado.",
   "digitalWrite(13, HIGH); delay(2000); digitalWrite(13, LOW); delay(500);"
  ],
  [
   "Escreva o pseudocódigo do Jardineiro Automático: ler o sensor e decidir a bomba.",
   "loop: ler umidade; se umidade < 40, ligar bomba; senão, desligar bomba; esperar alguns segundos."
  ],
  [
   "Liste os materiais do protótipo do Jardineiro Automático.",
   "Arduino, sensor de umidade do solo, módulo relé, mini bomba d'água, mangueira, fonte, protoboard, jumpers, LED e resistor de 220 Ω."
  ],
  [
   "Por que fazer o protótipo virtual antes do físico?",
   "Testa ligações e código sem risco de queimar componentes, sem gastar peças e mais rápido de corrigir."
  ],
  [
   "Cite três erros comuns de montagem e como identificá-los.",
   "LED invertido (não acende), falta de GND (nada funciona), sem resistor (LED queima); conferir com o diagrama e testar parte por parte."
  ]
 ],
 "pbl": [
  {
   "titulo": "A horta nas férias",
   "cenario": "<p>O Jardineiro Automático funcionou no laboratório. Agora a coordenação quer acompanhar a horta pelo celular durante as férias.</p>",
   "passos": [
    [
     "Que conceito precisa ser acrescentado ao protótipo?",
     "Internet das Coisas: conectar o dispositivo à internet."
    ],
    [
     "Descreva as quatro camadas nesse caso.",
     "Dispositivo (Arduino com sensor e bomba), gateway (Wi-Fi da escola), nuvem (servidor com histórico) e aplicação (app da coordenação)."
    ],
    [
     "Que dado o app deve mostrar e que alerta ele deveria enviar?",
     "Umidade atual e histórico de regas; alerta quando o reservatório esvaziar ou a umidade ficar baixa por muito tempo."
    ]
   ]
  },
  {
   "titulo": "O robô que bate na parede",
   "cenario": "<p>O robô seguidor da turma anda bem, mas bate em tudo que aparece na frente.</p>",
   "passos": [
    [
     "Que componente está faltando?",
     "Um sensor de distância (ex.: ultrassônico) para perceber obstáculos."
    ],
    [
     "Como o controlador deve agir com esse sensor?",
     "Ler a distância no loop; se menor que um limite (ex.: 20 cm), parar ou girar os motores para desviar."
    ],
    [
     "Quais os atuadores envolvidos?",
     "Os motores das rodas (e, opcionalmente, um buzzer de aviso)."
    ]
   ]
  },
  {
   "titulo": "Placa certa para o projeto",
   "cenario": "<p>Um grupo quer um robô vestível pequeno; outro quer uma estufa com 30 sensores e atuadores.</p>",
   "passos": [
    [
     "Qual placa indicar para o robô vestível?",
     "Arduino Nano: pequeno e leve."
    ],
    [
     "E para a estufa?",
     "Arduino Mega: 54 pinos digitais, 16 analógicos e mais memória."
    ],
    [
     "Qual a vantagem de começar ambos no Tinkercad?",
     "Testar ligações e código antes de comprar e montar, sem risco de queimar peças."
    ]
   ]
  }
 ],
 "resumo": [
  {
   "t": "Robótica",
   "itens": [
    "Sensores, atuadores, controlador.",
    "Mecânica + eletrônica + computação."
   ]
  },
  {
   "t": "IoT",
   "itens": [
    "Dispositivos, gateway, nuvem, aplicação.",
    "Agricultura, saúde, casas e cidades."
   ]
  },
  {
   "t": "Arduino",
   "itens": [
    "Hardware livre, C/C++.",
    "UNO, Nano, Mega.",
    "Requisitos → montagem → sketch → teste.",
    "setup() uma vez, loop() sempre."
   ]
  }
 ],
 "glossario": [
  [
   "GND",
   "Terra: o caminho de volta da corrente."
  ],
  [
   "Relé",
   "Interruptor eletrônico que liga cargas maiores, como a bomba."
  ],
  [
   "Polaridade",
   "Lado positivo e negativo de um componente."
  ],
  [
   "Depurar",
   "Encontrar e corrigir o erro."
  ]
 ]
});
