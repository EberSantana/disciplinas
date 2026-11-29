FSI.modulo({
 "n": 1,
 "unidade": "Unidade 1",
 "nome": "Primeiros programas",
 "titulo": "Por que programar, o ambiente Python, o interpretador, operações e variáveis",
 "duracao": "6 h",
 "resumoCurto": "O que é programar e por que começar pelo Python; instalar e usar o interpretador e um editor; cuidados ao digitar; os primeiros programas com print e operações aritméticas; precedência; e o conceito central de variável e atribuição.",
 "analogia": {
  "titulo": "A calculadora que aprende nomes",
  "txt": "<p>No começo, o Python parece uma calculadora: você digita <code>2 + 3</code> e ele responde <code>5</code>. A diferença aparece quando você dá <b>nomes</b> aos valores: <code>preco = 12</code>. É como colar uma etiqueta numa caixa e guardar o número dentro.</p><p>Depois, basta usar o nome: <code>preco * 3</code>. Se trocar o conteúdo da caixa, tudo o que usa aquele nome passa a usar o valor novo. Essa ideia simples, a <b>variável</b>, é a base de todos os programas.</p>"
 },
 "chave": [
  "<b>Programar</b> é escrever instruções precisas para o computador executar. Um <b>algoritmo</b> é a sequência de passos que resolve um problema.",
  "<b>Python</b> é uma linguagem gratuita, de código aberto, com sintaxe limpa, muito usada em ensino, ciência de dados, automação e web.",
  "O <b>interpretador</b> executa os comandos. No modo interativo (prompt <code>&gt;&gt;&gt;</code>) a resposta aparece na hora; num <b>arquivo .py</b> o programa inteiro é executado do início ao fim.",
  "Python diferencia <b>maiúsculas e minúsculas</b> (<code>print</code> ≠ <code>Print</code>), exige aspas e parênteses fechados e usa a <b>indentação</b> como parte da sintaxe.",
  "Operadores: <code>+ - * /</code>, <code>//</code> (divisão inteira), <code>%</code> (resto), <code>**</code> (potência). A <code>/</code> sempre dá número decimal.",
  "<b>Precedência</b>: parênteses, depois <code>**</code>, depois <code>* / // %</code>, depois <code>+ -</code>; empate da esquerda para a direita.",
  "<b>Variável</b>: um nome que aponta para um valor. <b>Atribuição</b> (<code>=</code>) calcula o lado direito e guarda no nome da esquerda. Não é igualdade matemática: <code>x = x + 1</code> é válido.",
  "<code>print()</code> mostra valores na tela; vários valores separados por vírgula saem separados por espaço."
 ],
 "objetivos": [
  "Usar o <b>interpretador</b> e escrever um programa num arquivo.",
  "Calcular expressões respeitando a <b>precedência</b>.",
  "Criar e atualizar <b>variáveis</b> com atribuição.",
  "Reconhecer os <b>erros</b> mais comuns de digitação."
 ],
 "licoes": [
  {
   "t": "Por que programar e por que Python",
   "txt": "<p>Programar é uma forma de pensar: dividir um problema grande em passos pequenos e precisos. Isso ajuda a automatizar tarefas chatas, criar sites e jogos, analisar dados, controlar robôs e entender como o computador funciona por dentro. Aprender exige <b>paciência</b> e <b>prática regular</b>: um pouco todo dia rende mais que muitas horas de uma vez.</p><p>O <b>Python</b> é uma boa primeira linguagem porque o código é limpo e parecido com inglês, há muito material gratuito, ele roda em Windows, Linux e Mac, e serve tanto para aprender quanto para trabalhar (é usado em ciência, IA, automação e na web). É <b>software livre</b>: qualquer um pode usar, estudar e distribuir.</p><p>Para instalar, baixe em <b>python.org</b> (no Windows, marque “Add Python to PATH”). Ele vem com o <b>IDLE</b>, um editor simples. Muita gente usa também o VS Code.</p>"
  },
  {
   "t": "O interpretador e os primeiros programas",
   "txt": "<p>No modo interativo, o Python mostra o prompt <code>&gt;&gt;&gt;</code> e responde a cada linha:</p><pre><code>&gt;&gt;&gt; 2 + 3\n5\n&gt;&gt;&gt; 10 / 4\n2.5\n&gt;&gt;&gt; 10 // 4\n2\n&gt;&gt;&gt; 10 % 4\n2\n&gt;&gt;&gt; 2 ** 10\n1024</code></pre><p>Para guardar o programa, escreva num arquivo (<code>ola.py</code>) e execute (no IDLE, tecla F5):</p><pre><code>print(\"Olá, mundo!\")\nprint(\"Soma:\", 2 + 3)</code></pre><p>A ordem das operações segue a matemática: <code>2 + 3 * 4</code> dá 14, e <code>(2 + 3) * 4</code> dá 20. Na dúvida, use parênteses: eles deixam a intenção clara.</p>",
   "pense": "quanto dá 7 // 2 e 7 % 2? E por que esses dois juntos “reconstroem” o 7?"
  },
  {
   "t": "Cuidados ao digitar",
   "txt": "<p>O computador não adivinha o que você quis dizer. Os tropeços mais comuns:</p><ul><li><b>Maiúsculas:</b> <code>Print(\"oi\")</code> dá <code>NameError</code>: o nome certo é <code>print</code>.</li><li><b>Aspas e parênteses abertos:</b> <code>print(\"oi)</code> dá <code>SyntaxError</code>.</li><li><b>Espaços no início da linha:</b> uma linha indentada sem motivo dá <code>IndentationError</code>.</li><li><b>Vírgula decimal:</b> em Python, decimais usam ponto: <code>3.5</code>, não <code>3,5</code>.</li><li><b>Nome usado antes de existir:</b> <code>print(total)</code> sem ter criado <code>total</code> dá <code>NameError</code>.</li></ul><p>Leia a mensagem de erro de baixo para cima: a última linha diz o <b>tipo</b> do erro e a anterior aponta a <b>linha</b> do problema. Erro não é fracasso: é o Python dizendo exatamente onde olhar.</p>"
  },
  {
   "t": "Variáveis e atribuição",
   "txt": "<pre><code>preco = 12.5\nquantidade = 3\ntotal = preco * quantidade\nprint(\"Total:\", total)     # Total: 37.5\nquantidade = quantidade + 1  # agora vale 4\nprint(quantidade)</code></pre><p>A atribuição acontece em dois tempos: primeiro o Python <b>calcula</b> o lado direito; depois <b>guarda</b> o resultado no nome à esquerda. Por isso <code>quantidade = quantidade + 1</code> funciona: pega o valor antigo (3), soma 1 e guarda 4.</p><p>Repare: <code>total</code> foi calculado com a quantidade antiga e <b>não muda sozinho</b> quando <code>quantidade</code> muda. Uma variável guarda um valor, não uma fórmula. Acompanhar esses valores passo a passo é o <b>teste de mesa</b>, que você vai praticar no laboratório.</p>"
  }
 ],
 "termos": [
  ["Algoritmo", "Sequência finita de passos para resolver um problema."],
  ["Interpretador", "Programa que lê e executa o código Python."],
  ["Prompt", "O sinal >>> que indica que o interpretador espera um comando."],
  ["Variável", "Nome associado a um valor guardado na memória."],
  ["Atribuição", "Comando que guarda um valor numa variável (=)."],
  ["Precedência", "Ordem em que as operações de uma expressão são calculadas."]
 ],
 "ler": [
  ["Livros de Python em português (inclui o livro de referência, de Nilo Menezes)", "https://wiki.python.org/moin/PortuguesePythonBooks"],
  ["Python.org: download", "https://www.python.org/downloads/"],
  ["Tutorial oficial do Python em português", "https://docs.python.org/pt-br/3/tutorial/"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "prec",
   "titulo": "Ordem de cálculo de 2 + 3 * 2 ** 2 - (4 - 1)",
   "ordenar": true,
   "passos": [
    {"t": "Parênteses: (4 - 1) = 3", "d": "O que está entre parênteses vem primeiro."},
    {"t": "Potência: 2 ** 2 = 4", "d": "Depois a potência."},
    {"t": "Multiplicação: 3 * 4 = 12", "d": "Depois *, /, // e %."},
    {"t": "Soma: 2 + 12 = 14", "d": "Soma e subtração, da esquerda para a direita."},
    {"t": "Subtração: 14 - 3 = 11", "d": "Resultado final: 11."}
   ]
  }
 ],
 "lab": {
  "intro": "Faça o teste de mesa de um programa curto, escreva seus primeiros programas no console e descubra qual erro cada linha produz.",
  "sims": [
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: o carrinho de compras",
    "cfg": {
     "id": "tm1",
     "codigo": "preco = 10\nqtd = 2\ntotal = preco * qtd\nqtd = qtd + 3\npreco = preco - 1\ntotal = total + preco",
     "vars": ["preco", "qtd", "total"],
     "passos": [
      {"l": 1, "v": {"preco": "10"}},
      {"l": 2, "v": {"preco": "10", "qtd": "2"}},
      {"l": 3, "v": {"preco": "10", "qtd": "2", "total": "20"}},
      {"l": 4, "v": {"preco": "10", "qtd": "5", "total": "20"}, "dica": "total não muda sozinho quando qtd muda."},
      {"l": 5, "v": {"preco": "9", "qtd": "5", "total": "20"}},
      {"l": 6, "v": {"preco": "9", "qtd": "5", "total": "29"}}
     ],
     "fim": "Repare que total só mudou quando foi atribuído de novo."
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: primeiros programas",
    "instr": "Escreva o código, execute (Ctrl+Enter) e veja a saída. Cada desafio é conferido sozinho.",
    "cfg": {
     "id": "py1",
     "inicial": "print(\"Olá, mundo!\")\nprint(\"2 + 3 =\", 2 + 3)",
     "entrada": "",
     "desafios": [
      {"p": "Mostre exatamente <code>Bem-vindo ao Python!</code>.", "ref": "print(\"Bem-vindo ao Python!\")", "dica": "print(\"...\") com o texto entre aspas.", "expl": "print mostra o texto entre aspas."},
      {"p": "Calcule e mostre o resultado de <code>(15 + 9) * 3 / 4</code>.", "ref": "print((15 + 9) * 3 / 4)", "dica": "copie a expressão dentro do print.", "expl": "24 * 3 = 72; 72 / 4 = 18.0 (a / dá decimal)."},
      {"p": "Mostre, numa linha, o quociente inteiro e o resto de 47 dividido por 5 (use <code>//</code> e <code>%</code>).", "ref": "print(47 // 5, 47 % 5)", "dica": "print(47 // 5, 47 % 5)", "expl": "9 e 2: 5 × 9 + 2 = 47."},
      {"p": "Crie as variáveis <code>base = 8</code> e <code>altura = 5</code> e mostre a área do triângulo (base × altura ÷ 2).", "ref": "base = 8\naltura = 5\nprint(base * altura / 2)", "exige": ["base\\s*=", "altura\\s*="], "dica": "area = base * altura / 2", "expl": "20.0."},
      {"p": "Uma conta de R$ 87,00 foi dividida entre 4 amigos com 10% de gorjeta sobre o total. Mostre quanto cada um paga.", "ref": "conta = 87\ntotal = conta * 1.10\nprint(total / 4)", "dica": "total = conta * 1.10; cada = total / 4", "expl": "≈ 23.925 (depois você vai aprender a formatar com duas casas)."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Que erro esta linha produz?",
    "cfg": {
     "id": "er1",
     "rotulo": "Linha",
     "medidor": {"nome": "Olho de depurador", "ini": 50},
     "itens": [
      {"t": "Print(\"Olá\")", "ops": [["NameError: o nome é print, com p minúsculo", true, "Python diferencia maiúsculas de minúsculas."], ["SyntaxError", false, "A sintaxe está correta; o nome é que não existe."], ["Nenhum erro", false, "Print não existe."]]},
      {"t": "print(\"Olá)", "ops": [["SyntaxError: aspas abertas", true, "Falta fechar a aspa."], ["NameError", false, "Não é um nome desconhecido."], ["Nenhum erro", false, "A string não termina."]]},
      {"t": "    print(\"Olá\")   (com espaços no início, sendo a primeira linha do programa)", "ops": [["IndentationError", true, "Indentação sem motivo é erro em Python."], ["Nenhum erro", false, "A indentação faz parte da sintaxe."], ["TypeError", false, "Não há operação entre tipos."]]},
      {"t": "print(total)   (total nunca foi criado)", "ops": [["NameError: total não está definido", true, "Uma variável precisa existir antes de ser usada."], ["Mostra 0", false, "Python não cria a variável sozinho."], ["SyntaxError", false, "A sintaxe está certa."]]},
      {"t": "print(7 / 0)", "ops": [["ZeroDivisionError", true, "Não existe divisão por zero."], ["Mostra infinito", false, "Python levanta um erro."], ["Mostra 0", false, "Não."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Complete o teste de mesa do carrinho", "ev": "tm1:ok"},
   {"id": "m2", "t": "Rode seu primeiro programa", "ev": "py1:rodou"},
   {"id": "m3", "t": "Cumpra os 5 desafios do console", "ev": "py1:todos"},
   {"id": "m4", "t": "Identifique os erros das linhas", "ev": "er1:fim"},
   {"id": "m5", "t": "Ordene a precedência (Explorar)", "ev": "ord:prec"}
  ],
  "guiados": [
   {
    "titulo": "Divisão inteira e resto",
    "txt": "<p>Você tem 125 minutos de vídeo para assistir.</p>",
    "passos": [
     {"p": "Quantas horas completas há em 125 minutos (125 // 60)?", "r": 2, "dica": "Quantas vezes 60 cabe em 125.", "expl": "2 horas."},
     {"p": "Quantos minutos sobram (125 % 60)?", "r": 5, "dica": "125 − 120.", "expl": "5 minutos: 2 h 05 min."}
    ]
   }
  ]
 },
 "fc": [
  ["O que é um algoritmo?", "Uma sequência finita e precisa de passos que resolve um problema."],
  ["O que significa o prompt >>>?", "Que o interpretador interativo está esperando um comando."],
  ["Diferença entre / e //?", "/ é a divisão comum (resultado decimal); // é a divisão inteira."],
  ["O que faz o operador %?", "Dá o resto da divisão inteira."],
  ["O que faz **?", "Potência: 2 ** 3 = 8."],
  ["Qual a ordem de precedência?", "Parênteses, potência, * / // %, + −; empate da esquerda para a direita."],
  ["Quanto vale 2 + 3 * 4?", "14 (a multiplicação vem antes)."],
  ["O que é uma variável?", "Um nome que aponta para um valor guardado na memória."],
  ["Como funciona x = x + 1?", "Calcula x + 1 com o valor antigo e guarda o resultado de volta em x."],
  ["Python diferencia maiúsculas de minúsculas?", "Sim: print e Print são nomes diferentes."],
  ["Que erro aparece ao usar uma variável que não existe?", "NameError."],
  ["Qual o separador decimal em Python?", "O ponto (3.5)."]
 ],
 "vf": [
  ["Em Python, 10 / 2 resulta em 5.0.", true, "A divisão / sempre produz um número decimal (float)."],
  ["7 // 2 resulta em 3.5.", false, "// é a divisão inteira: 3."],
  ["2 ** 3 resulta em 6.", false, "É potência: 8."],
  ["(2 + 3) * 4 vale 20.", true, "Os parênteses são calculados primeiro."],
  ["Print(\"oi\") funciona igual a print(\"oi\").", false, "Python diferencia maiúsculas e minúsculas."],
  ["Na atribuição, o lado direito é calculado antes de o valor ser guardado.", true, "Por isso x = x + 1 funciona."],
  ["Se total = preco * qtd e depois qtd muda, total é recalculado automaticamente.", false, "Uma variável guarda um valor, não uma fórmula."],
  ["Um arquivo .py permite executar o programa inteiro de uma vez.", true, "Diferente do modo interativo, linha por linha."],
  ["3,5 é a forma correta de escrever três e meio em Python.", false, "Use 3.5; a vírgula separa valores."],
  ["O resto de 10 dividido por 3 é 1.", true, "10 = 3 × 3 + 1."],
  ["Espaços no início de uma linha não fazem diferença em Python.", false, "A indentação é parte da sintaxe."],
  ["print(\"A\", \"B\") mostra A B, separados por espaço.", true, "Valores separados por vírgula saem com um espaço."]
 ],
 "caderno": [
  ["Escreva com suas palavras o que é um algoritmo e dê um exemplo do dia a dia.", "Ex.: a receita de um bolo, o caminho de casa até a escola."],
  ["Calcule à mão: 18 // 4, 18 % 4, 2 ** 5, 18 / 4.", "4, 2, 32, 4.5."],
  ["Calcule respeitando a precedência: 10 - 2 * 3 + 8 / 4.", "10 − 6 + 2.0 = 6.0."],
  ["Faça o teste de mesa: a = 5; b = a * 2; a = b - 1; b = a + b. Quais os valores finais?", "a = 9, b = 19."],
  ["Explique por que x = x + 1 não é uma equação impossível em Python.", "Porque = é atribuição: calcula com o valor antigo e guarda o novo."],
  ["Escreva um programa que calcule o total de 3 itens de R$ 4,50 e 2 itens de R$ 7,00.", "print(3 * 4.5 + 2 * 7)  # 27.5"],
  ["Liste três erros comuns de digitação e a mensagem de cada.", "Print (NameError), aspas abertas (SyntaxError), espaço no início (IndentationError)."],
  ["Como descobrir se um número é par usando %?", "Se n % 2 der 0, é par."],
  ["Converta 200 segundos em minutos e segundos usando // e %.", "200 // 60 = 3 min; 200 % 60 = 20 s."],
  ["Por que é importante estudar programação um pouco todo dia?", "A prática regular fixa o raciocínio e a sintaxe melhor que maratonas ocasionais."]
 ],
 "pbl": [
  {
   "titulo": "A cantina da escola",
   "cenario": "<p>A cantina vende salgado a R$ 6,00 e suco a R$ 4,50. A dona quer um programa simples para calcular o total de cada pedido e o troco.</p>",
   "passos": [
    ["Que variáveis você criaria?", "preco_salgado, preco_suco, qtd_salgado, qtd_suco, total, pago, troco."],
    ["Escreva o cálculo do total.", "total = qtd_salgado * 6.0 + qtd_suco * 4.5"],
    ["Faça o teste de mesa para 2 salgados, 1 suco e R$ 20,00 pagos.", "total = 16.5; troco = 3.5."]
   ]
  },
  {
   "titulo": "Quanto tempo de jogo?",
   "cenario": "<p>Um aluno registrou que jogou 487 minutos no fim de semana e quer saber quantas horas e minutos isso dá.</p>",
   "passos": [
    ["Que operadores resolvem?", "// para as horas e % para os minutos restantes."],
    ["Escreva o programa.", "minutos = 487; print(minutos // 60, \"h\", minutos % 60, \"min\")"],
    ["Qual o resultado?", "8 h 7 min."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Algoritmo = passos precisos; Python executa exatamente o que está escrito.", "Interpretador (>>>) e arquivo .py; IDLE ou VS Code.", "+ − * / // % **; precedência com parênteses primeiro.", "Variável = nome → valor; atribuição calcula a direita e guarda à esquerda; teste de mesa acompanha os valores."]}
 ],
 "glossario": [
  ["IDLE", "Editor e ambiente simples que vem com o Python."],
  ["Teste de mesa", "Simulação manual da execução, anotando o valor das variáveis a cada passo."]
 ]
});
