FSI.modulo({
 "n": 2,
 "unidade": "Unidade 1",
 "nome": "Tipos, operadores e entrada",
 "titulo": "Nomes, números, valores lógicos, strings, rastreamento e entrada de dados",
 "duracao": "8 h",
 "resumoCurto": "Regras para nomes de variáveis, os tipos int, float, bool e str, operadores relacionais e lógicos com a tabela-verdade, operações com strings, o teste de mesa como ferramenta de raciocínio e a leitura de dados com input(), incluindo conversões e os erros mais comuns.",
 "analogia": {
  "titulo": "Caixas com etiquetas de tipo",
  "txt": "<p>Toda caixa (variável) guarda um tipo de coisa: números inteiros, números com vírgula, textos ou um simples sim/não. Somar duas caixas de números faz conta; “somar” duas caixas de texto cola um texto no outro: <code>\"12\" + \"3\"</code> vira <code>\"123\"</code>.</p><p>Tudo o que o usuário digita chega numa caixa de <b>texto</b>. Se você quer fazer conta, precisa primeiro trocar a etiqueta: converter com <code>int()</code> ou <code>float()</code>. Esquecer isso é o erro número um de quem começa.</p>"
 },
 "chave": [
  "Nomes: letras, dígitos e <code>_</code>; não começam com dígito; sem espaços; não podem ser palavras reservadas (<code>if</code>, <code>for</code>, <code>class</code>…). Prefira nomes que expliquem: <code>media_final</code>.",
  "<b>int</b>: inteiros (<code>42</code>). <b>float</b>: com ponto (<code>3.14</code>), com precisão limitada (<code>0.1 + 0.2</code> dá 0.30000000000000004). <b>bool</b>: <code>True</code> ou <code>False</code>. <b>str</b>: texto entre aspas.",
  "Relacionais: <code>== != &lt; &gt; &lt;= &gt;=</code> produzem <code>True</code> ou <code>False</code>. Cuidado: <code>=</code> atribui, <code>==</code> compara.",
  "Lógicos: <code>not</code> inverte; <code>and</code> só é verdadeiro se os dois forem; <code>or</code> é verdadeiro se pelo menos um for. Precedência: <code>not</code>, depois <code>and</code>, depois <code>or</code>.",
  "Strings: <code>+</code> concatena, <code>*</code> repete, <code>len()</code> conta caracteres, <code>s[0]</code> é o primeiro caractere, <code>s[-1]</code> o último, <code>s[1:4]</code> é uma fatia.",
  "<code>input()</code> sempre devolve <b>str</b>. Converta: <code>int(input())</code>, <code>float(input())</code>.",
  "Erros comuns: somar texto com número (<code>TypeError</code>), converter texto que não é número (<code>ValueError</code>), usar vírgula decimal na entrada.",
  "<b>Rastreamento (teste de mesa)</b>: executar o programa no papel, linha por linha, anotando cada variável. É a melhor forma de achar erros de lógica."
 ],
 "objetivos": [
  "Escolher <b>nomes</b> válidos e expressivos.",
  "Distinguir <b>int, float, bool e str</b>.",
  "Avaliar expressões <b>relacionais e lógicas</b>.",
  "Ler dados com <b>input</b> e converter corretamente."
 ],
 "licoes": [
  {
   "t": "Nomes e tipos numéricos",
   "txt": "<p>Nomes válidos: <code>idade</code>, <code>nota1</code>, <code>valor_total</code>. Inválidos: <code>1nota</code> (começa com dígito), <code>valor total</code> (espaço), <code>for</code> (palavra reservada). Python 3 aceita acentos em nomes, mas muitos programadores evitam por compatibilidade.</p><p>Os números inteiros (<b>int</b>) não têm limite prático de tamanho: <code>2 ** 100</code> funciona. Os de ponto flutuante (<b>float</b>) são aproximações binárias: <code>0.1 + 0.2</code> mostra <code>0.30000000000000004</code>. Para comparar floats, prefira verificar se a diferença é pequena, e para dinheiro, arredonde (<code>round(x, 2)</code>).</p><p>Use <code>type(x)</code> para descobrir o tipo: <code>type(3)</code> é <code>int</code>, <code>type(3.0)</code> é <code>float</code>.</p>"
  },
  {
   "t": "Verdadeiro ou falso: operadores relacionais e lógicos",
   "txt": "<p>Comparações produzem valores lógicos: <code>5 &gt; 3</code> é <code>True</code>; <code>\"a\" == \"A\"</code> é <code>False</code>.</p><table class=\"tbl\"><thead><tr><th>A</th><th>B</th><th>A and B</th><th>A or B</th><th>not A</th></tr></thead><tbody><tr><td>True</td><td>True</td><td>True</td><td>True</td><td>False</td></tr><tr><td>True</td><td>False</td><td>False</td><td>True</td><td>False</td></tr><tr><td>False</td><td>True</td><td>False</td><td>True</td><td>True</td></tr><tr><td>False</td><td>False</td><td>False</td><td>False</td><td>True</td></tr></tbody></table><p>Exemplos: <code>idade &gt;= 16 and idade &lt; 18</code> (entre 16 e 17); <code>dia == \"sábado\" or dia == \"domingo\"</code> (fim de semana). Python permite comparações encadeadas: <code>16 &lt;= idade &lt; 18</code>.</p><p>Precedência: <code>not</code> antes de <code>and</code>, que vem antes de <code>or</code>. <code>True or False and False</code> é <code>True</code>, porque o <code>and</code> é calculado primeiro.</p>",
   "pense": "quanto vale not (3 > 2) or 5 == 5?"
  },
  {
   "t": "Strings: texto também é dado",
   "txt": "<pre><code>nome = \"Python\"\nprint(len(nome))      # 6\nprint(nome[0])        # P\nprint(nome[-1])       # n\nprint(nome[0:3])      # Pyt  (do 0 até antes do 3)\nprint(nome + \"!\")     # Python!\nprint(\"-\" * 10)       # ----------\nprint(\"th\" in nome)   # True</code></pre><p>Os índices começam em <b>0</b>. Na fatia <code>s[a:b]</code>, o índice <code>b</code> não entra. Strings são <b>imutáveis</b>: <code>nome[0] = \"J\"</code> dá erro; para “mudar”, crie uma string nova.</p><p>Para juntar texto e número, converta: <code>\"Idade: \" + str(17)</code>, ou use o print com vírgula: <code>print(\"Idade:\", 17)</code>.</p>"
  },
  {
   "t": "Entrada de dados e conversões",
   "txt": "<pre><code>nome = input(\"Seu nome: \")          # str\nidade = int(input(\"Sua idade: \"))   # int\naltura = float(input(\"Altura: \"))   # float\nprint(nome, \"terá\", idade + 1, \"anos no ano que vem\")</code></pre><p>Sem a conversão, <code>input()</code> devolve texto, e <code>idade + 1</code> daria <code>TypeError</code> (não dá para somar str com int). Se o usuário digitar <code>dezessete</code> ou <code>1,75</code>, a conversão dá <code>ValueError</code>; mais adiante você vai aprender a validar.</p><p>Uma boa rotina para cada programa: <b>entrada</b> (ler e converter) → <b>processamento</b> (calcular) → <b>saída</b> (mostrar). E, antes de culpar o computador, faça o <b>teste de mesa</b>.</p>"
  }
 ],
 "termos": [
  ["int", "Tipo dos números inteiros."],
  ["float", "Tipo dos números de ponto flutuante (com casas decimais)."],
  ["bool", "Tipo lógico: True ou False."],
  ["str", "Tipo de texto (string)."],
  ["Tabela-verdade", "Tabela com o resultado de operações lógicas para todas as combinações."],
  ["Conversão de tipo", "Transformar um valor de um tipo em outro, como int(\"5\")."]
 ],
 "ler": [
  ["Tutorial oficial: uma introdução informal ao Python", "https://docs.python.org/pt-br/3/tutorial/introduction.html"],
  ["Documentação: tipos embutidos", "https://docs.python.org/pt-br/3/library/stdtypes.html"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "classificar",
   "id": "tipos",
   "titulo": "Jogo: qual o tipo deste valor?",
   "cats": ["int", "float", "str", "bool"],
   "itens": [
    ["42", 0],
    ["7 // 2", 0],
    ["7 / 2", 1],
    ["3.0", 1],
    ["\"42\"", 2],
    ["input()", 2],
    ["5 > 3", 3],
    ["not False", 3]
   ]
  }
 ],
 "lab": {
  "intro": "Rastreie um programa com strings e lógica, resolva desafios com entrada de dados e avalie expressões lógicas.",
  "sims": [
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: strings e lógica",
    "cfg": {
     "id": "tm2",
     "codigo": "nome = \"Ana\"\nidade = 15\nmaior = idade >= 18\nsaudacao = \"Oi, \" + nome\nidade = idade + 3\nmaior = idade >= 18",
     "vars": ["nome", "idade", "maior", "saudacao"],
     "passos": [
      {"l": 1, "v": {"nome": "Ana"}},
      {"l": 2, "v": {"nome": "Ana", "idade": "15"}},
      {"l": 3, "v": {"nome": "Ana", "idade": "15", "maior": "False"}},
      {"l": 4, "v": {"nome": "Ana", "idade": "15", "maior": "False", "saudacao": "Oi, Ana"}},
      {"l": 5, "v": {"nome": "Ana", "idade": "18", "maior": "False", "saudacao": "Oi, Ana"}, "dica": "maior só muda quando é atribuída de novo."},
      {"l": 6, "v": {"nome": "Ana", "idade": "18", "maior": "True", "saudacao": "Oi, Ana"}}
     ],
     "fim": "Valores lógicos (True/False) também são guardados em variáveis."
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: entrada e conversão",
    "instr": "A caixa de entrada simula o que o usuário digita (uma linha por input). Os desafios são testados com várias entradas.",
    "cfg": {
     "id": "py2",
     "inicial": "nome = input()\nidade = int(input())\nprint(nome, \"terá\", idade + 1, \"anos no ano que vem\")",
     "entrada": "Ana\n16",
     "desafios": [
      {"p": "Leia dois números inteiros e mostre a soma.", "ref": "a = int(input())\nb = int(input())\nprint(a + b)", "testes": ["3\n4", "10\n-2", "0\n0"], "exige": ["int\\("], "dica": "converta cada input com int().", "expl": "Sem int(), \"3\" + \"4\" daria \"34\"."},
      {"p": "Leia a temperatura em °C (pode ter decimais) e mostre em °F: F = C × 9 / 5 + 32.", "ref": "c = float(input())\nprint(c * 9 / 5 + 32)", "testes": ["0", "100", "36.5", "-40"], "exige": ["float\\("], "dica": "use float() para aceitar decimais.", "expl": "36.5 °C = 97.7 °F."},
      {"p": "Leia um nome e mostre quantas letras ele tem e a primeira letra, numa linha (ex.: <code>5 B</code> para Bruna).", "ref": "n = input()\nprint(len(n), n[0])", "testes": ["Bruna", "Ana", "Zé"], "dica": "len(n) e n[0].", "expl": "len conta caracteres; o índice 0 é o primeiro."},
      {"p": "Leia a idade e mostre <code>True</code> se a pessoa pode votar facultativamente (16 ou 17 anos, ou 70 ou mais) e <code>False</code> caso contrário. Não use if: só expressões lógicas.", "ref": "i = int(input())\nprint((i >= 16 and i < 18) or i >= 70)", "testes": ["15", "16", "17", "18", "69", "70", "85"], "exige": ["and", "or"], "dica": "(i >= 16 and i < 18) or i >= 70", "expl": "Combina and e or com parênteses para deixar claro."},
      {"p": "Leia um texto e mostre-o repetido 3 vezes, separado por um traço (ex.: <code>oi-oi-oi</code>).", "ref": "t = input()\nprint(t + \"-\" + t + \"-\" + t)", "testes": ["oi", "Python", "a b"], "dica": "concatene com +.", "expl": "Também dá para usar \"-\".join([t] * 3), que você verá mais adiante."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Quanto vale esta expressão?",
    "cfg": {
     "id": "lg2",
     "rotulo": "Expressão",
     "medidor": {"nome": "Raciocínio lógico", "ini": 50},
     "itens": [
      {"t": "3 > 2 and 2 > 5", "ops": [["False", true, "and exige as duas verdadeiras; 2 > 5 é falsa."], ["True", false, "Basta uma falsa para o and ser falso."]]},
      {"t": "3 > 2 or 2 > 5", "ops": [["True", true, "or basta uma verdadeira."], ["False", false, "3 > 2 é verdadeira."]]},
      {"t": "not 4 == 4", "ops": [["False", true, "4 == 4 é True; not inverte para False."], ["True", false, "O not inverte o resultado da comparação."]]},
      {"t": "True or False and False", "ops": [["True", true, "O and vem primeiro: False and False = False; True or False = True."], ["False", false, "Lembre: and tem precedência sobre or."]]},
      {"t": "\"10\" == 10", "ops": [["False", true, "Texto e número são tipos diferentes."], ["True", false, "\"10\" é str; 10 é int."]]},
      {"t": "\"py\" * 2 + \"!\"", "ops": [["\"pypy!\"", true, "* repete, + concatena."], ["\"py2!\"", false, "* com string repete o texto."], ["Erro", false, "É válido em Python."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Complete o teste de mesa com strings e lógica", "ev": "tm2:ok"},
   {"id": "m2", "t": "Use input() no console", "ev": "py2:input"},
   {"id": "m3", "t": "Cumpra os 5 desafios de entrada e conversão", "ev": "py2:todos"},
   {"id": "m4", "t": "Avalie as expressões lógicas", "ev": "lg2:fim"},
   {"id": "m5", "t": "Classifique os tipos (Explorar)", "ev": "vis:tipos"}
  ],
  "guiados": [
   {
    "titulo": "Fatias de string",
    "txt": "<p>s = \"PROGRAMAR\" (índices de 0 a 8).</p>",
    "passos": [
     {"p": "Quantos caracteres tem s[2:6]?", "r": 4, "dica": "6 − 2.", "expl": "4 caracteres: \"OGRA\"."},
     {"p": "Qual o índice positivo equivalente a s[-1]?", "r": 8, "dica": "len(s) − 1.", "expl": "8: o último caractere, R."}
    ]
   }
  ]
 },
 "fc": [
  ["Regras para nomes de variáveis?", "Letras, dígitos e _, sem começar com dígito, sem espaços, e não pode ser palavra reservada."],
  ["Diferença entre int e float?", "int é inteiro; float tem parte decimal (com ponto)."],
  ["Por que 0.1 + 0.2 não dá exatamente 0.3?", "Porque floats são aproximações binárias."],
  ["Quais os valores do tipo bool?", "True e False."],
  ["Diferença entre = e ==?", "= atribui; == compara."],
  ["Quando A and B é verdadeiro?", "Só quando A e B são verdadeiros."],
  ["Quando A or B é falso?", "Só quando A e B são falsos."],
  ["Precedência dos operadores lógicos?", "not, depois and, depois or."],
  ["O que devolve input()?", "Sempre uma string (str)."],
  ["Como ler um número inteiro?", "int(input())."],
  ["Que erro dá somar \"5\" + 3?", "TypeError."],
  ["O que é s[1:4]?", "A fatia do índice 1 até o 3 (o 4 não entra)."]
 ],
 "vf": [
  ["nota1 é um nome de variável válido.", true, "Letras e dígito, sem começar com dígito."],
  ["2nota é um nome de variável válido.", false, "Não pode começar com dígito."],
  ["type(7 / 7) é float.", true, "A divisão / sempre devolve float."],
  ["\"5\" + \"5\" resulta em 10.", false, "Concatena: \"55\"."],
  ["input() devolve um número quando o usuário digita só dígitos.", false, "Devolve sempre str; é preciso converter."],
  ["int(\"3.5\") converte para 3.", false, "Dá ValueError; use float(\"3.5\") e depois int()."],
  ["True and False resulta em False.", true, "and exige as duas verdadeiras."],
  ["not True or True resulta em True.", true, "not True = False; False or True = True."],
  ["Os índices de uma string começam em 1.", false, "Começam em 0."],
  ["s[-1] é o último caractere da string s.", true, "Índices negativos contam do fim."],
  ["Strings em Python podem ser alteradas posição por posição, como s[0] = \"x\".", false, "Strings são imutáveis."],
  ["16 <= idade < 18 é uma comparação encadeada válida em Python.", true, "Equivale a 16 <= idade and idade < 18."]
 ],
 "caderno": [
  ["Classifique como válido ou inválido: media_final, 3lugar, valor total, _contador, while.", "Válido, inválido, inválido, válido, inválido (reservada)."],
  ["Monte a tabela-verdade de A and (not B).", "TT→F, TF→T, FT→F, FF→F."],
  ["Avalie: 10 > 5 and 3 == 3 or not True.", "True and True = True; True or False = True."],
  ["Escreva a expressão: x está entre 1 e 10 (inclusive).", "1 <= x <= 10 (ou x >= 1 and x <= 10)."],
  ["Para s = \"INFORMATICA\", calcule len(s), s[0], s[-2], s[2:7].", "11, I, C, FORMA."],
  ["Por que int(input()) falha se o usuário digita 3,5?", "Porque \"3,5\" não é um inteiro válido: ValueError."],
  ["Escreva um programa que leia o preço e a quantidade e mostre o total.", "p = float(input()); q = int(input()); print(p * q)"],
  ["Faça o teste de mesa de: a = \"2\"; b = a * 3; c = int(b) + 1. Valores finais?", "a = \"2\", b = \"222\", c = 223."],
  ["Explique a diferença entre print(\"1\" + \"2\") e print(1 + 2).", "O primeiro concatena (12); o segundo soma (3)."],
  ["Quais as três partes de um programa simples?", "Entrada, processamento e saída."]
 ],
 "pbl": [
  {
   "titulo": "Calculadora de IMC",
   "cenario": "<p>A professora de Educação Física quer um programa que leia o peso (kg) e a altura (m) de cada aluno e mostre o IMC (peso ÷ altura²).</p>",
   "passos": [
    ["Que tipos usar na entrada?", "float para peso e altura (têm decimais)."],
    ["Escreva o programa.", "peso = float(input()); altura = float(input()); print(peso / altura ** 2)"],
    ["Que erro aparece se o aluno digitar 1,70?", "ValueError: é preciso usar ponto (ou tratar a vírgula com replace, que você verá depois)."]
   ]
  },
  {
   "titulo": "Quem pode entrar no show?",
   "cenario": "<p>Um show permite a entrada de quem tem 18 anos ou mais, ou de quem tem 16 ou 17 e está acompanhado de um responsável.</p>",
   "passos": [
    ["Que variáveis você precisa?", "idade (int) e acompanhado (bool)."],
    ["Escreva a expressão lógica.", "idade >= 18 or (16 <= idade <= 17 and acompanhado)"],
    ["Teste para (17, True), (17, False), (15, True), (20, False).", "True, False, False, True."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Nomes válidos e expressivos; type() mostra o tipo.", "int, float (aproximado), bool, str.", "Relacionais dão True/False; not > and > or.", "input() devolve str: converta com int()/float(); TypeError e ValueError; teste de mesa sempre."]}
 ],
 "glossario": [
  ["Palavra reservada", "Palavra com significado especial na linguagem, como if e for."],
  ["Concatenação", "Juntar strings com +."]
 ]
});
