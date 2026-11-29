FSI.modulo({
 "n": 3,
 "unidade": "Unidade 2",
 "nome": "Redes neurais e deep learning",
 "titulo": "Neurônio artificial, perceptron, funções de ativação, treinamento, CNN, RNN e Transformer",
 "duracao": "10 h",
 "resumoCurto": "Como funciona um neurônio artificial, por que o perceptron não resolve o XOR, redes com camadas ocultas, funções de ativação, função de perda, gradiente descendente e retropropagação, e as arquiteturas mais usadas: convolucionais (imagens), recorrentes (sequências) e Transformers (linguagem e muito mais).",
 "analogia": {
  "titulo": "A votação ponderada",
  "txt": "<p>Imagine decidir se vai ao cinema. Você pondera: o filme é bom? (peso alto), está chovendo? (peso negativo), um amigo vai? (peso médio). Soma tudo e, se passar de um limite, vai. Isso é um <b>neurônio artificial</b>: entradas, pesos, uma soma e uma decisão.</p><p>Uma <b>rede neural</b> é uma enorme assembleia de neurônios em camadas, em que as decisões de uns viram entradas de outros. <b>Treinar</b> é ajustar milhões de pesos, um pouquinho de cada vez, para errar cada vez menos.</p>"
 },
 "chave": [
  "<b>Neurônio artificial</b>: saída = ativação(w1·x1 + w2·x2 + … + b). Pesos (w) dizem a importância de cada entrada; o viés (b) desloca o limite.",
  "<b>Perceptron</b> (Rosenblatt, 1958): um neurônio com ativação degrau. Só separa classes <b>linearmente separáveis</b>: resolve AND e OR, mas não XOR.",
  "<b>MLP</b> (perceptron multicamadas): camadas ocultas com ativação não linear resolvem problemas não lineares, como o XOR.",
  "Ativações: degrau, <b>sigmoide</b> (0 a 1), tanh (−1 a 1), <b>ReLU</b> (max(0, x), a mais usada nas camadas ocultas), <b>softmax</b> (probabilidades na saída).",
  "Treino: <b>função de perda</b> mede o erro; o <b>gradiente descendente</b> ajusta os pesos na direção que reduz a perda; a <b>retropropagação</b> calcula esses ajustes camada por camada. Taxa de aprendizado, épocas e lotes são hiperparâmetros.",
  "<b>CNN</b> (redes convolucionais): filtros que detectam bordas, texturas e formas; ideais para imagens.",
  "<b>RNN/LSTM</b>: processam sequências passo a passo, com memória; usadas em fala e séries temporais.",
  "<b>Transformer</b> (2017): mecanismo de <b>atenção</b> que relaciona todas as partes da entrada em paralelo; base dos LLMs. Deep learning depende de muitos dados e de GPUs."
 ],
 "objetivos": [
  "Calcular a saída de um <b>neurônio artificial</b>.",
  "Treinar um <b>perceptron</b> e explicar o limite do XOR.",
  "Explicar <b>função de perda, gradiente descendente e retropropagação</b>.",
  "Associar <b>CNN, RNN e Transformer</b> às aplicações."
 ],
 "licoes": [
  {
   "t": "O neurônio artificial",
   "txt": "<p>Um neurônio recebe entradas x1, x2…, multiplica cada uma por um <b>peso</b>, soma, acrescenta o <b>viés</b> e aplica uma <b>função de ativação</b>:</p><pre><code>soma  = w1*x1 + w2*x2 + b\nsaída = 1 se soma &gt; 0, senão 0      # ativação degrau</code></pre><p>Exemplo: decidir se o aluno está aprovado com x1 = nota (0 a 1) e x2 = frequência (0 a 1). Com w1 = 1, w2 = 1 e b = −1,4, um aluno com nota 0,8 e frequência 0,9 tem soma 0,3 &gt; 0: aprovado. Com nota 0,3 e frequência 0,9, a soma é −0,2: reprovado.</p><p>Geometricamente, a equação w1·x1 + w2·x2 + b = 0 é uma <b>reta</b> que divide o plano em dois lados. Treinar o perceptron é girar e mover essa reta até separar as classes.</p>",
   "pense": "o que acontece com a reta se você só aumentar o viés b?"
  },
  {
   "t": "Do perceptron às redes profundas",
   "txt": "<p>A regra de aprendizado do perceptron é simples: para cada exemplo, se errou, ajusta cada peso por <b>taxa × erro × entrada</b>. Se as classes são linearmente separáveis, ele converge.</p><p>Em 1969, Minsky e Papert mostraram que um perceptron sozinho <b>não resolve o XOR</b> (saída 1 quando só uma das entradas é 1): nenhuma reta separa os pontos. Isso contribuiu para o primeiro inverno da IA.</p><p>A saída foi empilhar neurônios em <b>camadas ocultas</b> com ativações não lineares (o <b>MLP</b>). Com a <b>retropropagação</b> (popularizada em 1986 por Rumelhart, Hinton e Williams), tornou-se possível treinar essas redes. “Profundo” (<b>deep</b>) quer dizer muitas camadas; cada camada aprende representações mais abstratas: na imagem, primeiro bordas, depois formas, depois objetos.</p>"
  },
  {
   "t": "Como uma rede aprende",
   "txt": "<ol><li><b>Propagação para a frente:</b> os dados passam pelas camadas e geram uma previsão.</li><li><b>Função de perda:</b> mede o erro (ex.: erro quadrático na regressão, entropia cruzada na classificação).</li><li><b>Retropropagação:</b> calcula, pela regra da cadeia, quanto cada peso contribuiu para o erro (o gradiente).</li><li><b>Gradiente descendente:</b> ajusta cada peso um passo na direção que reduz a perda. O tamanho do passo é a <b>taxa de aprendizado</b>: grande demais, oscila; pequena demais, demora.</li></ol><p>Os dados passam em <b>lotes</b> (mini-batches); uma <b>época</b> é uma passada completa pelos dados de treino. Para evitar sobreajuste: <b>dropout</b>, regularização, parada antecipada e aumento de dados.</p><p>Treinar redes grandes exige muitas multiplicações de matrizes, por isso as <b>GPUs</b> (e TPUs) foram decisivas. A <b>transferência de aprendizado</b> reaproveita uma rede já treinada e a ajusta (fine-tuning) para uma tarefa nova com poucos dados.</p>"
  },
  {
   "t": "CNN, RNN e Transformer",
   "txt": "<ul><li><b>CNN (convolucional):</b> pequenos filtros deslizam sobre a imagem detectando padrões locais; camadas de <b>pooling</b> reduzem o tamanho. Usos: classificar imagens, detectar objetos, diagnóstico por imagem, OCR.</li><li><b>RNN e LSTM (recorrentes):</b> leem a sequência elemento por elemento, carregando uma memória. A LSTM resolve parte do problema de esquecer o início de sequências longas. Usos clássicos: fala, tradução, séries temporais.</li><li><b>Transformer:</b> em vez de ler em ordem, usa <b>autoatenção</b>: cada palavra “olha” para todas as outras e decide quais importam. Processa em paralelo (treina rápido em GPU) e captura relações de longa distância. É a base dos LLMs (GPT, Claude, Gemini, Llama) e também é usado em imagens e áudio.</li><li><b>Modelos de difusão</b> geram imagens removendo ruído passo a passo; <b>GANs</b> colocam duas redes para competir (gerador × discriminador).</li></ul>"
  }
 ],
 "termos": [
  ["Peso", "Parâmetro que indica a importância de uma entrada para o neurônio."],
  ["Viés (bias)", "Parâmetro que desloca o limite de ativação."],
  ["ReLU", "Ativação max(0, x), muito usada em camadas ocultas."],
  ["Retropropagação", "Algoritmo que calcula os gradientes do erro em relação aos pesos."],
  ["Época", "Uma passada completa pelos dados de treino."],
  ["Atenção", "Mecanismo que pondera quais partes da entrada são relevantes para cada saída."]
 ],
 "ler": [
  ["TensorFlow Playground: brinque com uma rede neural", "https://playground.tensorflow.org/"],
  ["3Blue1Brown: o que é uma rede neural (vídeo)", "https://www.youtube.com/watch?v=aircAruvnKk"],
  ["Artigo “Attention Is All You Need” (2017)", "https://arxiv.org/abs/1706.03762"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "mlp",
   "titulo": "Uma rede pequena (clique em cada parte)",
   "h": 340,
   "nos": [
    {"id": "x1", "x": 100, "y": 110, "t": "x1: nota", "d": "Entrada. Não faz cálculo: só passa o valor adiante."},
    {"id": "x2", "x": 100, "y": 240, "t": "x2: frequência", "d": "Entrada."},
    {"id": "h1", "x": 340, "y": 80, "t": "Oculto 1", "d": "Soma ponderada das entradas + viés, depois ReLU."},
    {"id": "h2", "x": 340, "y": 175, "t": "Oculto 2", "d": "Cada neurônio oculto aprende um padrão diferente."},
    {"id": "h3", "x": 340, "y": 270, "t": "Oculto 3", "d": "Camadas ocultas permitem fronteiras não lineares (resolvem o XOR)."},
    {"id": "y", "x": 600, "y": 175, "t": "Saída\n(sigmoide)", "d": "Probabilidade de aprovação, entre 0 e 1."}
   ],
   "liga": [["x1", "h1"], ["x1", "h2"], ["x1", "h3"], ["x2", "h1"], ["x2", "h2"], ["x2", "h3"], ["h1", "y"], ["h2", "y"], ["h3", "y"]]
  }
 ],
 "lab": {
  "intro": "Mexa nos pesos de um perceptron até separar as classes, treine-o automaticamente, enfrente o XOR e programe um neurônio em Python.",
  "sims": [
   {
    "tipo": "perceptron",
    "titulo": "Perceptron interativo",
    "instr": "1) Com AND, ajuste w1, w2 e b nos controles até acertar os 4 pontos. 2) Troque para Aprovação e use “Treinar”. 3) Tente o XOR com 10 épocas e veja o que acontece.",
    "cfg": {"id": "pc"}
   },
   {
    "tipo": "python",
    "titulo": "Um neurônio em Python",
    "instr": "Use só Python puro (sem bibliotecas).",
    "cfg": {
     "id": "nr",
     "inicial": "import math\n\nx = [0.8, 0.9]      # nota e frequência\nw = [1.0, 1.0]\nb = -1.4\n\nsoma = w[0]*x[0] + w[1]*x[1] + b\nprint(round(soma, 2))",
     "entrada": "",
     "desafios": [
      {"p": "Rode o código e imprima a soma ponderada arredondada (deve dar <code>0.3</code>).", "ref": "x = [0.8, 0.9]\nw = [1.0, 1.0]\nb = -1.4\nprint(round(w[0]*x[0] + w[1]*x[1] + b, 2))", "dica": "o código inicial já faz isso.", "expl": "0,8 + 0,9 − 1,4 = 0,3."},
      {"p": "Aplique a ativação <b>degrau</b> e imprima <code>1</code> se a soma for maior que zero, senão <code>0</code>.", "ref": "x = [0.8, 0.9]\nw = [1.0, 1.0]\nb = -1.4\nsoma = w[0]*x[0] + w[1]*x[1] + b\nprint(1 if soma > 0 else 0)", "dica": "print(1 if soma > 0 else 0)", "expl": "Saída 1: aprovado."},
      {"p": "Aplique a <b>sigmoide</b> 1 / (1 + e<sup>−soma</sup>) e imprima arredondada em 3 casas.", "ref": "import math\nx = [0.8, 0.9]\nw = [1.0, 1.0]\nb = -1.4\nsoma = w[0]*x[0] + w[1]*x[1] + b\nprint(round(1 / (1 + math.exp(-soma)), 3))", "dica": "use math.exp(-soma).", "expl": "≈ 0,574: a sigmoide dá uma “probabilidade” em vez de 0 ou 1."},
      {"p": "Implemente a <b>ReLU</b> como função <code>relu(v)</code> e imprima <code>relu(-2)</code> e <code>relu(3)</code> na mesma linha.", "ref": "def relu(v):\n    return max(0, v)\nprint(relu(-2), relu(3))", "exige": ["def\\s+relu"], "dica": "def relu(v): return max(0, v)", "expl": "0 3: a ReLU zera os negativos."}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-arq",
    "titulo": "Que arquitetura é mais indicada?",
    "cats": ["CNN", "RNN/LSTM", "Transformer"],
    "itens": [
     ["Detectar placas de carro em fotos", 0],
     ["Identificar doenças em imagens de folhas de plantas", 0],
     ["Prever o próximo valor de uma série de temperatura com modelo leve e sequencial", 1],
     ["Reconhecimento de fala em sistemas clássicos", 1],
     ["Chatbot que responde perguntas em linguagem natural", 2],
     ["Tradução automática moderna", 2],
     ["Resumo de textos longos", 2]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Acerte o AND ajustando os pesos à mão", "ev": "pc:manual"},
   {"id": "m2", "t": "Treine o perceptron até acertar tudo", "ev": "pc:treinou"},
   {"id": "m3", "t": "Tente o XOR com 10 épocas", "ev": "pc:xor"},
   {"id": "m4", "t": "Cumpra os 4 desafios do neurônio em Python", "ev": "nr:todos"},
   {"id": "m5", "t": "Classifique as arquiteturas", "ev": "vis:cl-arq"}
  ],
  "guiados": [
   {
    "titulo": "Contando parâmetros",
    "txt": "<p>Uma rede tem 2 entradas, uma camada oculta com 3 neurônios e 1 neurônio de saída. Cada neurônio tem um peso por entrada e um viés.</p>",
    "passos": [
     {"p": "Quantos parâmetros tem a camada oculta?", "r": 9, "dica": "3 neurônios × (2 pesos + 1 viés).", "expl": "9 parâmetros."},
     {"p": "E a rede inteira?", "r": 13, "dica": "Saída: 3 pesos + 1 viés.", "expl": "13 parâmetros. Um LLM tem bilhões."}
    ]
   }
  ]
 },
 "fc": [
  ["Fórmula do neurônio artificial?", "saída = ativação(Σ wi·xi + b)."],
  ["Para que serve o viés?", "Deslocar o limite de ativação (mover a reta de decisão)."],
  ["Quem criou o perceptron e quando?", "Frank Rosenblatt, em 1958."],
  ["Por que o perceptron não resolve o XOR?", "Porque o XOR não é linearmente separável: nenhuma reta separa as classes."],
  ["O que resolve o XOR?", "Uma rede com camada oculta e ativação não linear (MLP)."],
  ["O que faz a ReLU?", "Devolve max(0, x)."],
  ["Para que serve a softmax?", "Transformar as saídas em probabilidades que somam 1."],
  ["O que é a função de perda?", "Medida do erro entre a previsão e o valor real."],
  ["Gradiente descendente?", "Ajustar os pesos passo a passo na direção que reduz a perda."],
  ["Retropropagação?", "Cálculo dos gradientes da perda em relação a cada peso, da saída para a entrada."],
  ["CNN é indicada para quê?", "Imagens (e dados com estrutura espacial)."],
  ["O que trouxe o Transformer?", "O mecanismo de atenção, processando a sequência em paralelo."]
 ],
 "vf": [
  ["Os pesos indicam a importância de cada entrada para o neurônio.", true, "Peso alto = entrada mais influente."],
  ["O perceptron simples resolve qualquer problema de classificação.", false, "Só os linearmente separáveis."],
  ["O XOR pode ser resolvido por uma rede com camada oculta.", true, "A não linearidade permite fronteiras curvas."],
  ["A sigmoide produz valores entre 0 e 1.", true, "Útil para probabilidades."],
  ["A ReLU devolve valores negativos sem alteração.", false, "Zera os negativos."],
  ["Taxa de aprendizado muito alta pode fazer o treino oscilar ou divergir.", true, "Passos grandes demais."],
  ["Uma época é a passagem de um único exemplo pela rede.", false, "É a passagem por todos os dados de treino."],
  ["Dropout ajuda a reduzir o sobreajuste.", true, "Desliga neurônios aleatoriamente no treino."],
  ["CNNs usam filtros que detectam padrões locais em imagens.", true, "Convolução."],
  ["O Transformer processa as palavras obrigatoriamente uma por vez, em ordem.", false, "A atenção permite processar em paralelo."],
  ["GPUs aceleram o treino porque fazem muitas operações de matriz em paralelo.", true, "Decisivas para o deep learning."],
  ["Transferência de aprendizado reaproveita uma rede já treinada para outra tarefa.", true, "Com fine-tuning."]
 ],
 "caderno": [
  ["Calcule a saída degrau de um neurônio com x = (0,5; 0,4), w = (2; 1) e b = −1,5.", "Soma = 1 + 0,4 − 1,5 = −0,1 → saída 0."],
  ["Explique, com um desenho, por que o XOR não é linearmente separável.", "Os pontos (0,1) e (1,0) são da classe 1 e (0,0) e (1,1) da classe 0: em diagonais opostas; nenhuma reta os separa."],
  ["Escreva a regra de atualização do perceptron.", "w ← w + taxa × (alvo − previsto) × x; b ← b + taxa × (alvo − previsto)."],
  ["Compare sigmoide, ReLU e softmax.", "Sigmoide: 0 a 1; ReLU: max(0, x), oculta; softmax: distribuição de probabilidades na saída."],
  ["Descreva os quatro passos do treino de uma rede.", "Propagação, perda, retropropagação, atualização por gradiente."],
  ["O que é uma época e um lote?", "Época: passada completa pelos dados; lote: subconjunto processado de uma vez."],
  ["Liste três técnicas contra o sobreajuste em redes.", "Dropout, regularização, parada antecipada, aumento de dados."],
  ["Associe CNN, RNN e Transformer a aplicações.", "Imagens; sequências e séries; linguagem e multimodal."],
  ["O que é autoatenção, em palavras simples?", "Cada parte da entrada decide quanto “prestar atenção” em cada outra parte."],
  ["Por que transferência de aprendizado é útil numa escola com poucos dados?", "Aproveita o que um modelo já aprendeu com milhões de exemplos e ajusta com poucos dados locais."]
 ],
 "pbl": [
  {
   "titulo": "Identificando pragas na horta",
   "cenario": "<p>O curso de agroecologia quer um aplicativo que identifique pragas em fotos das folhas da horta. Há só 300 fotos rotuladas.</p>",
   "passos": [
    ["Que arquitetura usar?", "Uma CNN (ou um Transformer de visão)."],
    ["Como lidar com poucas fotos?", "Transferência de aprendizado a partir de uma rede pré-treinada e aumento de dados (girar, recortar, mudar o brilho)."],
    ["Como avaliar?", "Separar fotos de teste (de outros dias e plantas) e olhar a revocação de cada praga."]
   ]
  },
  {
   "titulo": "Por que a rede não aprende?",
   "cenario": "<p>Um aluno treina uma rede e a perda oscila de um lado para o outro, sem cair.</p>",
   "passos": [
    ["Qual o suspeito número 1?", "Taxa de aprendizado alta demais."],
    ["E se a perda cair muito devagar?", "Taxa baixa demais ou modelo simples demais."],
    ["E se a perda no treino cair mas a de validação subir?", "Sobreajuste: parada antecipada, dropout, mais dados."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Neurônio = ativação(Σ w·x + b); a reta de decisão.", "Perceptron só separa o linearmente separável; MLP com camadas ocultas resolve o XOR.", "Treino: perda → retropropagação → gradiente descendente; taxa, épocas, lotes.", "CNN (imagens), RNN/LSTM (sequências), Transformer (atenção, LLMs)."]}
 ],
 "glossario": [
  ["MLP", "Perceptron multicamadas."],
  ["Fine-tuning", "Ajuste de um modelo pré-treinado para uma tarefa específica."]
 ]
});
