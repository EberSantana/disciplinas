FSI.modulo({
 "n": 7,
 "unidade": "Unidade 3",
 "nome": "Funções e módulos",
 "titulo": "def e return, variáveis locais e globais, recursão, parâmetros, lambda, módulos e números aleatórios",
 "duracao": "12 h",
 "resumoCurto": "Organizar o programa em funções: definir e chamar, parâmetros e retorno, escopo local e global, recursão, funções de validação, parâmetros opcionais e nomeados, funções como parâmetro, empacotamento com *args, lambda, criar e importar módulos, sortear com random e descobrir tipos com type.",
 "analogia": {
  "titulo": "A máquina de suco",
  "txt": "<p>Uma <b>função</b> é como uma máquina de suco: você coloca as frutas (os <b>parâmetros</b>), ela faz o trabalho lá dentro e devolve o suco (o <b>retorno</b>). Você não precisa saber como ela funciona por dentro para usá-la, e pode usá-la quantas vezes quiser.</p><p>O que acontece dentro da máquina fica dentro dela: as variáveis internas (<b>locais</b>) não bagunçam a cozinha. E uma caixa com várias máquinas prontas, que você traz de outro lugar, é um <b>módulo</b>.</p>"
 },
 "chave": [
  "<code>def nome(parametros):</code> define; o bloco indentado é o corpo. Chamar: <code>nome(argumentos)</code>.",
  "<code>return valor</code> devolve um resultado e encerra a função. Sem return, a função devolve <code>None</code>. Prefira devolver a imprimir dentro da função.",
  "Variáveis criadas dentro da função são <b>locais</b>: só existem durante a chamada. Variáveis <b>globais</b> são lidas de fora; para alterá-las, seria preciso <code>global</code> (evite).",
  "<b>Recursão</b>: a função chama a si mesma. Precisa de um <b>caso base</b> que pare as chamadas (fatorial de 0 é 1).",
  "Parâmetros <b>opcionais</b> têm valor padrão: <code>def saudar(nome, msg=\"Olá\")</code>. Argumentos <b>nomeados</b>: <code>saudar(msg=\"Oi\", nome=\"Ana\")</code>.",
  "Funções são valores: podem ser passadas como parâmetro (<code>sorted(l, key=len)</code>). <code>lambda x: x * 2</code> cria uma função pequena sem nome.",
  "<code>*args</code> empacota vários argumentos numa tupla; <code>f(*lista)</code> desempacota uma lista nos parâmetros.",
  "<b>Módulos</b>: <code>import math</code>, <code>from random import randint</code>. Qualquer arquivo .py pode ser um módulo. <code>random.randint(1, 6)</code>, <code>random.choice(lista)</code>, <code>random.shuffle(lista)</code>; <code>type(x)</code> mostra o tipo."
 ],
 "objetivos": [
  "Definir funções com <b>parâmetros e retorno</b>.",
  "Explicar o <b>escopo</b> local e global.",
  "Escrever funções <b>recursivas</b> com caso base.",
  "Usar <b>parâmetros opcionais, lambda e módulos</b>."
 ],
 "licoes": [
  {
   "t": "Definindo e chamando funções",
   "txt": "<pre><code>def media(a, b):\n    return (a + b) / 2\n\nm = media(7, 9)          # 8.0\nprint(media(5, 6))       # 5.5</code></pre><p>Os <b>parâmetros</b> (<code>a</code>, <code>b</code>) são variáveis que recebem os <b>argumentos</b> passados na chamada. O <code>return</code> devolve o valor para quem chamou e encerra a função na hora.</p><p>Por que usar funções? Para <b>não repetir</b> código, dar <b>nome</b> a uma ideia (o código fica mais legível), <b>testar</b> partes isoladas e dividir um problema grande em partes pequenas. Uma boa função faz <b>uma coisa só</b> e tem um nome que diz o que ela faz.</p><p>Diferença importante: uma função que faz <code>print</code> mostra na tela, mas devolve <code>None</code>. Uma que faz <code>return</code> entrega o valor para ser usado em contas, comparações e outras funções.</p>"
  },
  {
   "t": "Escopo e recursão",
   "txt": "<pre><code>taxa = 0.1                # global\n\ndef com_taxa(valor):\n    total = valor * (1 + taxa)   # total é local; taxa é lida do global\n    return total\n\nprint(com_taxa(100))      # 110.0\nprint(total)              # NameError: total só existe dentro da função</code></pre><p>Cada chamada cria suas próprias variáveis locais, que somem quando a função termina. Funções que dependem de globais ficam difíceis de entender e testar: prefira passar tudo por parâmetro.</p><p>Na <b>recursão</b>, a função resolve um problema chamando a si mesma para um problema menor:</p><pre><code>def fatorial(n):\n    if n == 0:          # caso base\n        return 1\n    return n * fatorial(n - 1)</code></pre><p><code>fatorial(3)</code> = 3 × fatorial(2) = 3 × 2 × fatorial(1) = 3 × 2 × 1 × fatorial(0) = 6. Sem o caso base, as chamadas não acabariam (<code>RecursionError</code>).</p>",
   "pense": "o que acontece com fatorial(-1) nessa função?"
  },
  {
   "t": "Parâmetros opcionais, nomeados e funções como valor",
   "txt": "<pre><code>def preco_final(valor, desconto=0, frete=10):\n    return valor - desconto + frete\n\nprint(preco_final(100))                 # 110\nprint(preco_final(100, 20))             # 90\nprint(preco_final(100, frete=0))        # 100</code></pre><p>Parâmetros com valor padrão vêm <b>depois</b> dos obrigatórios. Argumentos nomeados deixam a chamada clara e permitem pular opcionais.</p><p>Funções são valores como quaisquer outros:</p><pre><code>alunos = [(\"Ana\", 9), (\"Bia\", 7), (\"Caio\", 8)]\nalunos.sort(key=lambda a: a[1], reverse=True)   # ordena pela nota\n\ndef soma_tudo(*numeros):        # empacota numa tupla\n    return sum(numeros)\nprint(soma_tudo(1, 2, 3))       # 6\nvalores = [4, 5]\nprint(preco_final(*valores))    # desempacota: preco_final(4, 5)</code></pre><p>A <b>lambda</b> é útil para funções curtinhas usadas uma vez, como a chave de ordenação.</p>"
  },
  {
   "t": "Validação, módulos e números aleatórios",
   "txt": "<p>Funções são ótimas para <b>validar</b> entradas sem repetir código:</p><pre><code>def ler_inteiro(msg, minimo, maximo):\n    while True:\n        txt = input(msg)\n        if txt.isdigit() and minimo &lt;= int(txt) &lt;= maximo:\n            return int(txt)\n        print(\"Valor inválido!\")</code></pre><p>Um <b>módulo</b> é um arquivo .py com funções reutilizáveis. Salve <code>ler_inteiro</code> em <code>entrada.py</code> e use em outro programa: <code>from entrada import ler_inteiro</code>. A biblioteca padrão traz muitos módulos prontos: <code>math</code> (sqrt, pi), <code>random</code>, <code>datetime</code>, <code>os</code>.</p><pre><code>import random\ndado = random.randint(1, 6)\ncarta = random.choice([\"ás\", \"rei\", \"dama\"])\nrandom.shuffle(baralho)\nprint(type(dado))          # &lt;class 'int'&gt;</code></pre><p>Para testar programas com sorteio, fixe a semente: <code>random.seed(42)</code> faz a sequência se repetir.</p>"
  }
 ],
 "termos": [
  ["Função", "Bloco de código com nome, que pode receber parâmetros e devolver um valor."],
  ["Parâmetro", "Variável que recebe um valor na chamada da função."],
  ["Retorno", "Valor devolvido pela função com return."],
  ["Escopo", "Região do programa onde uma variável existe."],
  ["Recursão", "Função que chama a si mesma, com um caso base para parar."],
  ["Módulo", "Arquivo .py com funções e variáveis reutilizáveis."]
 ],
 "ler": [
  ["Tutorial oficial: definindo funções", "https://docs.python.org/pt-br/3/tutorial/controlflow.html#defining-functions"],
  ["Tutorial oficial: módulos", "https://docs.python.org/pt-br/3/tutorial/modules.html"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "sequencia",
   "id": "pilha-rec",
   "titulo": "As chamadas de fatorial(3)",
   "atores": ["programa", "fatorial(3)", "fatorial(2)", "fatorial(1)", "fatorial(0)"],
   "passos": [
    {"de": 0, "para": 1, "t": "fatorial(3)", "d": "O programa chama a função com n = 3."},
    {"de": 1, "para": 2, "t": "3 * fatorial(2)", "d": "Ainda não sabe o resultado: precisa de fatorial(2)."},
    {"de": 2, "para": 3, "t": "2 * fatorial(1)", "d": "Cada chamada tem seu próprio n (variável local)."},
    {"de": 3, "para": 4, "t": "1 * fatorial(0)", "d": "Chegamos ao caso base."},
    {"de": 4, "para": 3, "t": "return 1", "d": "O caso base devolve sem chamar ninguém."},
    {"de": 3, "para": 2, "t": "return 1", "d": "1 × 1 = 1."},
    {"de": 2, "para": 1, "t": "return 2", "d": "2 × 1 = 2."},
    {"de": 1, "para": 0, "t": "return 6", "d": "3 × 2 = 6: as chamadas se desfazem na ordem inversa."}
   ]
  }
 ],
 "lab": {
  "intro": "Rastreie uma chamada de função, escreva funções testadas automaticamente e diga o que cada trecho com funções produz.",
  "sims": [
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: uma função com desconto",
    "cfg": {
     "id": "tm7",
     "codigo": "def desconto(valor, pct=10):\n    corte = valor * pct / 100\n    return valor - corte\n\na = desconto(200)\nb = desconto(200, 25)\nprint(a, b)",
     "vars": ["valor", "pct", "corte", "a", "b"],
     "saida": true,
     "passos": [
      {"l": 5, "v": {"valor": "200", "pct": "10"}, "dica": "Na chamada desconto(200), pct usa o padrão 10."},
      {"l": 2, "v": {"valor": "200", "pct": "10", "corte": "20.0"}},
      {"l": 5, "v": {"a": "180.0"}, "dica": "Ao voltar, as variáveis locais (valor, pct, corte) deixam de existir: deixe-as em branco."},
      {"l": 6, "v": {"a": "180.0", "valor": "200", "pct": "25"}},
      {"l": 2, "v": {"a": "180.0", "valor": "200", "pct": "25", "corte": "50.0"}},
      {"l": 6, "v": {"a": "180.0", "b": "150.0"}},
      {"l": 7, "v": {"a": "180.0", "b": "150.0"}, "out": "180.0 150.0"}
     ],
     "fim": "Cada chamada criou e destruiu suas próprias variáveis locais."
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: funções",
    "instr": "Todos os desafios exigem que você defina pelo menos uma função com def.",
    "cfg": {
     "id": "py7",
     "inicial": "def dobro(x):\n    return x * 2\n\nprint(dobro(21))",
     "entrada": "",
     "desafios": [
      {"p": "Escreva <code>eh_par(n)</code> que devolve True ou False. Leia um número e mostre o resultado da função.", "ref": "def eh_par(n):\n    return n % 2 == 0\nprint(eh_par(int(input())))", "testes": ["4", "7", "0"], "exige": ["def\\s+eh_par", "return"], "dica": "return n % 2 == 0", "expl": "A própria comparação já é True ou False."},
      {"p": "Escreva <code>maior(a, b, c)</code> que devolve o maior dos três (sem usar max). Leia três números e mostre.", "ref": "def maior(a, b, c):\n    m = a\n    if b > m:\n        m = b\n    if c > m:\n        m = c\n    return m\nprint(maior(float(input()), float(input()), float(input())))", "testes": ["1\n5\n3", "9\n2\n2", "-1\n-5\n-3", "4\n4\n4"], "exige": ["def\\s+maior"], "dica": "comece supondo que a é o maior e compare com os outros.", "expl": "Padrão do “maior até agora”."},
      {"p": "Escreva a função <b>recursiva</b> <code>fib(n)</code> (fib(0) = 0, fib(1) = 1, fib(n) = fib(n−1) + fib(n−2)). Leia n e mostre fib(n).", "ref": "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\nprint(fib(int(input())))", "testes": ["0", "1", "7", "15"], "exige": ["def\\s+fib", "fib\\(n\\s*-\\s*1\\)"], "dica": "caso base: n < 2 devolve n.", "expl": "fib(7) = 13; fib(15) = 610."},
      {"p": "Escreva <code>formatar(valor, moeda=\"R$\")</code> que devolve o texto da moeda, um espaço e o valor com 2 casas. Leia um valor e mostre <code>formatar(v)</code> e <code>formatar(v, \"US$\")</code>, um por linha.", "ref": "def formatar(valor, moeda=\"R$\"):\n    return f\"{moeda} {valor:.2f}\"\nv = float(input())\nprint(formatar(v))\nprint(formatar(v, \"US$\"))", "testes": ["10", "3.456"], "exige": ["def\\s+formatar\\s*\\(\\s*\\w+\\s*,\\s*moeda\\s*="], "dica": "parâmetro com valor padrão: moeda=\"R$\".", "expl": "O segundo argumento é opcional."},
      {"p": "Leia n e depois n linhas no formato <code>nome nota</code>. Mostre os nomes ordenados pela nota, da maior para a menor, um por linha. Use <code>sort</code> ou <code>sorted</code> com <code>key=lambda</code>.", "ref": "n = int(input())\nal = []\nfor _ in range(n):\n    nome, nota = input().split()\n    al.append((nome, float(nota)))\nfor nome, nota in sorted(al, key=lambda a: a[1], reverse=True):\n    print(nome)", "testes": ["3\nAna 7\nBia 9.5\nCaio 8", "2\nZe 5\nLu 6"], "exige": ["lambda"], "dica": "key=lambda a: a[1], reverse=True", "expl": "A lambda diz por qual campo ordenar."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "O que acontece?",
    "cfg": {
     "id": "fn7",
     "rotulo": "Trecho",
     "medidor": {"nome": "Domínio de funções", "ini": 50},
     "itens": [
      {"t": "def soma(a, b):\n    print(a + b)\nx = soma(2, 3)\nprint(x)", "ops": [["Mostra 5 e depois None", true, "A função imprime, mas não tem return: devolve None."], ["Mostra 5 duas vezes", false, "x recebeu None."], ["Erro", false, "É válido."]]},
      {"t": "def f():\n    y = 10\nf()\nprint(y)", "ops": [["NameError: y é local de f", true, "Variáveis locais não existem fora da função."], ["Mostra 10", false, "y só existe dentro de f."], ["Mostra None", false, "Dá erro."]]},
      {"t": "def conta(n):\n    return conta(n - 1)\nconta(5)", "ops": [["RecursionError: falta o caso base", true, "As chamadas nunca param."], ["Devolve 0", false, "Não há caso que pare."], ["Devolve 5", false, "Nunca retorna."]]},
      {"t": "def saudar(nome, msg=\"Olá\"):\n    return msg + \", \" + nome\nprint(saudar(\"Ana\"))", "ops": [["Olá, Ana", true, "msg usa o valor padrão."], ["Erro: falta argumento", false, "msg é opcional."], ["Ana, Olá", false, "A ordem está no return."]]},
      {"t": "print(sorted([\"banana\", \"kiwi\", \"uva\"], key=len))", "ops": [["['uva', 'kiwi', 'banana']", true, "Ordena pelo tamanho (3, 4, 6)."], ["['banana', 'kiwi', 'uva']", false, "Essa é a ordem alfabética."], ["Erro", false, "len é uma função válida como chave."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Complete o teste de mesa da função", "ev": "tm7:ok"},
   {"id": "m2", "t": "Defina uma função no console", "ev": "py7:def"},
   {"id": "m3", "t": "Cumpra os 5 desafios de funções", "ev": "py7:todos"},
   {"id": "m4", "t": "Diga o que cada trecho faz", "ev": "fn7:fim"},
   {"id": "m5", "t": "Assista às chamadas recursivas (Explorar)", "ev": "vis:pilha-rec"}
  ],
  "guiados": [
   {
    "titulo": "Contando chamadas",
    "txt": "<p>Conte quantas vezes a função é chamada no total, incluindo a primeira.</p>",
    "passos": [
     {"p": "Quantas chamadas faz fatorial(5) (contando fatorial(5) até fatorial(0))?", "r": 6, "dica": "5, 4, 3, 2, 1, 0.", "expl": "6 chamadas."},
     {"p": "Quantas chamadas faz fib(4) na versão recursiva simples?", "r": 9, "dica": "fib(4) chama fib(3) e fib(2); some todas.", "expl": "9 chamadas: a recursão de Fibonacci repete muito trabalho."}
    ]
   }
  ]
 },
 "fc": [
  ["Como definir uma função em Python?", "def nome(parametros): seguido do bloco indentado."],
  ["Parâmetro × argumento?", "Parâmetro é a variável na definição; argumento é o valor passado na chamada."],
  ["O que devolve uma função sem return?", "None."],
  ["O que faz o return?", "Devolve um valor e encerra a função."],
  ["O que é uma variável local?", "Criada dentro da função; só existe durante a chamada."],
  ["O que é o caso base de uma recursão?", "A condição em que a função devolve sem chamar a si mesma."],
  ["Que erro aparece numa recursão sem fim?", "RecursionError."],
  ["Como criar um parâmetro opcional?", "Dando um valor padrão: def f(x, y=0)."],
  ["O que é uma lambda?", "Uma função pequena e sem nome, como lambda x: x * 2."],
  ["O que faz *args?", "Empacota vários argumentos numa tupla."],
  ["Como sortear um inteiro de 1 a 6?", "random.randint(1, 6)."],
  ["Como importar só a função sqrt?", "from math import sqrt."]
 ],
 "vf": [
  ["Uma função pode ser chamada várias vezes com argumentos diferentes.", true, "É o principal ganho de reutilização."],
  ["Uma função que usa print devolve o valor impresso.", false, "Sem return, devolve None."],
  ["Variáveis locais continuam existindo depois que a função termina.", false, "Elas somem ao fim da chamada."],
  ["Uma função pode ler uma variável global.", true, "Mas alterá-la exige global (evite)."],
  ["Toda função recursiva precisa de um caso base.", true, "Senão as chamadas não param."],
  ["fatorial(0) é 0.", false, "É 1."],
  ["Parâmetros com valor padrão devem vir antes dos obrigatórios.", false, "Vêm depois."],
  ["Argumentos nomeados podem ser passados fora da ordem da definição.", true, "Ex.: f(y=2, x=1)."],
  ["sorted(l, key=len) ordena as strings pelo tamanho.", true, "key define o critério."],
  ["Um arquivo .py pode ser importado como módulo por outro programa.", true, "import nome_do_arquivo."],
  ["random.randint(1, 6) pode devolver 6.", true, "randint inclui os dois extremos."],
  ["type(\"5\") é int.", false, "É str."]
 ],
 "caderno": [
  ["Escreva a função area_retangulo(base, altura) e use-a com três exemplos.", "def area_retangulo(b, h): return b * h."],
  ["Explique a diferença entre return e print com um exemplo.", "return entrega o valor para o programa; print só mostra na tela."],
  ["Faça o teste de mesa de fatorial(4), mostrando a pilha de chamadas.", "4 × 3 × 2 × 1 × fatorial(0)=1 → 24."],
  ["Escreva uma função recursiva que some os dígitos de um número (ex.: 123 → 6).", "def sd(n): return 0 if n == 0 else n % 10 + sd(n // 10)"],
  ["Escreva uma função de validação ler_nota() que só aceite notas de 0 a 10.", "while True: … if 0 <= n <= 10: return n."],
  ["Reescreva com parâmetro opcional: uma função que calcula juros com taxa padrão de 2%.", "def juros(valor, taxa=0.02): return valor * taxa."],
  ["Ordene uma lista de produtos (nome, preço) pelo preço usando lambda.", "sorted(prod, key=lambda p: p[1])."],
  ["Crie um módulo utilidades.py com duas funções e mostre como importá-lo.", "from utilidades import f1, f2."],
  ["Escreva um jogo de adivinhação com random.randint(1, 100).", "Sorteia; laço lendo palpites e dizendo maior/menor até acertar."],
  ["Por que funções que dependem de variáveis globais são difíceis de testar?", "O resultado muda conforme o estado de fora; não basta olhar os parâmetros."]
 ],
 "pbl": [
  {
   "titulo": "A calculadora da cantina, organizada",
   "cenario": "<p>O programa da cantina cresceu para 200 linhas e tem o mesmo cálculo de desconto copiado em 6 lugares. Um erro no desconto teve que ser corrigido 6 vezes.</p>",
   "passos": [
    ["Que funções você criaria?", "calcular_total, aplicar_desconto, ler_quantidade (com validação), formatar_moeda."],
    ["Como organizar os arquivos?", "Um módulo cantina_util.py com as funções e o programa principal importando-as."],
    ["Que ganho isso traz?", "Corrigir num lugar só, testar cada função separadamente e ler o programa como uma história."]
   ]
  },
  {
   "titulo": "Sorteio da gincana",
   "cenario": "<p>A gincana precisa sortear a ordem das 8 equipes e, a cada prova, um tema de uma lista.</p>",
   "passos": [
    ["Que funções do random usar?", "shuffle para a ordem das equipes e choice para o tema."],
    ["Como testar o programa com sempre o mesmo resultado?", "random.seed(número) antes dos sorteios."],
    ["Como evitar repetir o tema?", "Remover o tema sorteado da lista (ou usar random.sample)."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["def + parâmetros + return; sem return, None.", "Locais morrem no fim da chamada; evite depender de globais.", "Recursão com caso base; parâmetros opcionais e nomeados.", "Funções como valor, lambda, *args; módulos, random e type."]}
 ],
 "glossario": [
  ["None", "Valor especial que representa “nada”."],
  ["Biblioteca padrão", "Conjunto de módulos que vem com o Python."]
 ]
});
