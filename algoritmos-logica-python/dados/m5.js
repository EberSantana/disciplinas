FSI.modulo({
 "n": 5,
 "unidade": "Unidade 2",
 "nome": "Listas, dicionários e tuplas",
 "titulo": "Índices e fatias, filas e pilhas, pesquisa, for e range, ordenação, dicionários e tuplas",
 "duracao": "12 h",
 "resumoCurto": "Guardar muitos valores numa só variável: listas com índices e fatias, cópia × referência, adicionar e remover, usar listas como filas e pilhas, pesquisar, percorrer com for, range e enumerate, listas de listas, ordenar (inclusive o método da bolha), dicionários e tuplas.",
 "analogia": {
  "titulo": "O armário, a fila do lanche e a agenda",
  "txt": "<p>Uma <b>lista</b> é um armário de gavetas numeradas a partir de 0: você guarda, troca e retira coisas pela posição. Usada de um jeito, ela vira a <b>fila do lanche</b> (quem chega primeiro sai primeiro); de outro, vira uma <b>pilha de pratos</b> (o último colocado é o primeiro a sair).</p><p>Um <b>dicionário</b> é a agenda de contatos: você não procura pela posição, e sim pelo nome. E uma <b>tupla</b> é uma ficha plastificada: os dados estão juntos, mas não podem ser alterados.</p>"
 },
 "chave": [
  "Lista: <code>notas = [7, 8.5, 6]</code>. Índices de 0 a <code>len(notas) - 1</code>; <code>notas[-1]</code> é o último. Listas são <b>mutáveis</b>.",
  "Fatias: <code>l[1:3]</code>, <code>l[:2]</code>, <code>l[2:]</code>, <code>l[:]</code> (cópia). <code>b = a</code> <b>não copia</b>: as duas variáveis apontam para a mesma lista.",
  "Adicionar: <code>append</code> (no fim), <code>extend</code> (vários), <code>insert</code> (numa posição). Remover: <code>pop()</code>, <code>pop(i)</code>, <code>remove(valor)</code>, <code>del l[i]</code>.",
  "<b>Fila</b> (FIFO): entra com <code>append</code>, sai com <code>pop(0)</code>. <b>Pilha</b> (LIFO): entra com <code>append</code>, sai com <code>pop()</code>.",
  "<code>for x in lista:</code> percorre os elementos; <code>range(inicio, fim, passo)</code> gera números (o fim não entra); <code>enumerate</code> dá índice e valor.",
  "Pesquisa: <code>valor in lista</code>, <code>lista.index(valor)</code>, ou um laço com flag. <code>min</code>, <code>max</code>, <code>sum</code>, <code>len</code>.",
  "Ordenar: <code>lista.sort()</code> (altera) ou <code>sorted(lista)</code> (nova). O <b>método da bolha</b> troca vizinhos fora de ordem até não haver mais trocas.",
  "<b>Dicionário</b>: pares chave → valor, <code>{\"ana\": 9.5}</code>; acesso por chave, <code>get</code>, <code>in</code>, <code>items()</code>. <b>Tupla</b>: <code>(x, y)</code>, imutável."
 ],
 "objetivos": [
  "Manipular <b>listas</b> com índices, fatias e métodos.",
  "Usar listas como <b>filas e pilhas</b>.",
  "Percorrer com <b>for, range e enumerate</b>; pesquisar e ordenar.",
  "Escolher entre <b>lista, dicionário e tupla</b>."
 ],
 "licoes": [
  {
   "t": "Listas, índices e fatias",
   "txt": "<pre><code>frutas = [\"maçã\", \"banana\", \"uva\", \"pera\"]\nprint(frutas[0])      # maçã\nprint(frutas[-1])     # pera\nprint(frutas[1:3])    # ['banana', 'uva']\nfrutas[2] = \"manga\"   # listas são mutáveis\nprint(len(frutas))    # 4</code></pre><p>Acessar um índice que não existe (<code>frutas[10]</code>) dá <code>IndexError</code>.</p><p>Atenção à <b>cópia</b>: <code>b = a</code> faz <code>b</code> apontar para a <b>mesma</b> lista; alterar <code>b</code> altera <code>a</code>. Para copiar de verdade: <code>b = a[:]</code> ou <code>b = a.copy()</code>. Esse é um dos erros mais traiçoeiros para iniciantes.</p><p>Adicionar e remover: <code>frutas.append(\"kiwi\")</code>, <code>frutas.insert(0, \"caju\")</code>, <code>frutas.remove(\"banana\")</code>, <code>ultima = frutas.pop()</code>, <code>del frutas[0]</code>.</p>"
  },
  {
   "t": "Filas, pilhas e pesquisa",
   "txt": "<p><b>Fila</b> (FIFO, first in, first out): o primeiro a entrar é o primeiro a sair, como o atendimento de um banco.</p><pre><code>fila = []\nfila.append(\"Ana\")\nfila.append(\"Bia\")\nprimeiro = fila.pop(0)   # Ana</code></pre><p><b>Pilha</b> (LIFO, last in, first out): o último a entrar é o primeiro a sair, como pratos empilhados ou o botão “desfazer”.</p><pre><code>pilha = []\npilha.append(\"digitou A\")\npilha.append(\"digitou B\")\ndesfeito = pilha.pop()   # digitou B</code></pre><p>Para <b>pesquisar</b>: <code>\"Ana\" in fila</code> responde True ou False; <code>lista.index(x)</code> dá a posição (erro se não existir). Escrever a busca com um laço e uma variável <b>flag</b> (<code>achou = False</code>) é um ótimo exercício de lógica.</p>",
   "pense": "a fila do restaurante universitário é uma fila ou uma pilha? E o histórico do navegador ao apertar “voltar”?"
  },
  {
   "t": "for, range, enumerate e ordenação",
   "txt": "<pre><code>for fruta in frutas:          # percorre os valores\n    print(fruta)\nfor i in range(5):            # 0, 1, 2, 3, 4\n    print(i)\nfor i in range(10, 0, -2):    # 10, 8, 6, 4, 2\n    print(i)\nfor pos, fruta in enumerate(frutas):\n    print(pos, fruta)</code></pre><p>O <code>for</code> é ideal quando se sabe o que percorrer; o <code>while</code>, quando depende de uma condição.</p><p>Para ordenar, use <code>sort()</code> ou <code>sorted()</code>. Mas vale entender um algoritmo: no <b>método da bolha</b>, percorre-se a lista comparando vizinhos e trocando os que estão fora de ordem; os maiores “sobem” para o fim como bolhas. Repete-se até uma passada sem trocas.</p><pre><code>l = [5, 2, 9, 1]\ntrocou = True\nwhile trocou:\n    trocou = False\n    for i in range(len(l) - 1):\n        if l[i] &gt; l[i + 1]:\n            l[i], l[i + 1] = l[i + 1], l[i]\n            trocou = True</code></pre>"
  },
  {
   "t": "Listas de listas, dicionários e tuplas",
   "txt": "<p>Uma <b>lista de listas</b> representa tabelas: <code>m = [[1, 2], [3, 4]]</code>; <code>m[1][0]</code> é 3.</p><p>O <b>dicionário</b> associa chaves a valores:</p><pre><code>estoque = {\"caneta\": 30, \"lápis\": 12}\nestoque[\"borracha\"] = 8          # cria\nestoque[\"lápis\"] -= 2            # altera\nprint(estoque.get(\"régua\", 0))   # 0 se não existir\nfor item, qtd in estoque.items():\n    print(item, qtd)</code></pre><p>Ele é perfeito para <b>contar</b>: <code>cont[palavra] = cont.get(palavra, 0) + 1</code>. Os valores podem ser listas (ex.: <code>{\"ana\": [7, 8, 9]}</code>, as notas de cada aluno).</p><p>A <b>tupla</b> é como uma lista imutável: <code>ponto = (3, 4)</code>. Usada para dados que andam juntos e não mudam, e no <b>desempacotamento</b>: <code>x, y = ponto</code>. É também o truque da troca: <code>a, b = b, a</code>.</p>"
  }
 ],
 "termos": [
  ["Lista", "Sequência mutável de valores, acessados por índice."],
  ["Fatia", "Parte de uma sequência, como l[1:3]."],
  ["FIFO", "Primeiro a entrar, primeiro a sair: fila."],
  ["LIFO", "Último a entrar, primeiro a sair: pilha."],
  ["Dicionário", "Coleção de pares chave → valor."],
  ["Tupla", "Sequência imutável de valores."]
 ],
 "ler": [
  ["Tutorial oficial: estruturas de dados", "https://docs.python.org/pt-br/3/tutorial/datastructures.html"],
  ["Visualização de algoritmos de ordenação (VisuAlgo)", "https://visualgo.net/pt/sorting"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "classificar",
   "id": "fila-pilha",
   "titulo": "Jogo: fila ou pilha?",
   "cats": ["Fila (FIFO)", "Pilha (LIFO)"],
   "itens": [
    ["Atendimento por ordem de chegada no banco", 0],
    ["Impressões enviadas à impressora", 0],
    ["Pedidos na cozinha da lanchonete", 0],
    ["Botão desfazer (Ctrl+Z) do editor", 1],
    ["Pratos empilhados na pia", 1],
    ["Botão voltar do navegador", 1]
   ]
  }
 ],
 "lab": {
  "intro": "Rastreie uma fila e uma pilha, programe buscas, contagens e ordenação, e escolha a estrutura certa para cada problema.",
  "sims": [
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: fila e pilha",
    "cfg": {
     "id": "tm5",
     "codigo": "fila = [\"Ana\", \"Bia\"]\nfila.append(\"Caio\")\nx = fila.pop(0)\npilha = [1, 2]\npilha.append(3)\ny = pilha.pop()",
     "vars": ["fila", "x", "pilha", "y"],
     "passos": [
      {"l": 1, "v": {"fila": "['Ana', 'Bia']"}},
      {"l": 2, "v": {"fila": "['Ana', 'Bia', 'Caio']"}},
      {"l": 3, "v": {"fila": "['Bia', 'Caio']", "x": "Ana"}, "dica": "pop(0) tira o primeiro."},
      {"l": 4, "v": {"fila": "['Bia', 'Caio']", "x": "Ana", "pilha": "[1, 2]"}},
      {"l": 5, "v": {"fila": "['Bia', 'Caio']", "x": "Ana", "pilha": "[1, 2, 3]"}},
      {"l": 6, "v": {"fila": "['Bia', 'Caio']", "x": "Ana", "pilha": "[1, 2]", "y": "3"}, "dica": "pop() sem índice tira o último."}
     ],
     "fim": "Fila: sai o primeiro. Pilha: sai o último. Escreva as listas como o Python mostra: ['Ana', 'Bia']."
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: listas e dicionários",
    "instr": "A entrada simula o que o usuário digita. Cada desafio é testado com várias entradas.",
    "cfg": {
     "id": "py5",
     "inicial": "notas = [7, 8.5, 6, 9]\nprint(len(notas), max(notas), sum(notas) / len(notas))\nfor n in notas:\n    print(n)",
     "entrada": "",
     "desafios": [
      {"p": "Leia 5 números (um por linha), guarde numa lista e mostre-os em ordem <b>inversa</b>, numa linha separados por espaço.", "ref": "l = []\nfor i in range(5):\n    l.append(int(input()))\nl.reverse()\nprint(*l)", "testes": ["1\n2\n3\n4\n5", "9\n0\n-1\n7\n7"], "exige": ["append"], "dica": "use append e depois percorra do fim (ou reverse). print(*l) mostra separado por espaço.", "expl": "print(*l) “desempacota” a lista no print."},
      {"p": "Leia 6 números e mostre quantos estão <b>acima da média</b>.", "ref": "l = [float(input()) for _ in range(6)]\nm = sum(l) / len(l)\nc = 0\nfor x in l:\n    if x > m:\n        c += 1\nprint(c)", "testes": ["1\n2\n3\n4\n5\n6", "10\n10\n10\n10\n10\n10", "0\n0\n0\n0\n0\n60"], "dica": "primeiro calcule a média, depois conte num for.", "expl": "É preciso guardar os valores para percorrer de novo: daí a lista."},
      {"p": "Leia um número n e depois n nomes. Em seguida leia um nome procurado e mostre a <b>posição</b> (começando em 0) em que ele aparece pela primeira vez, ou <code>-1</code> se não existir.", "ref": "n = int(input())\nnomes = [input() for _ in range(n)]\nalvo = input()\npos = -1\nfor i in range(n):\n    if nomes[i] == alvo:\n        pos = i\n        break\nprint(pos)", "testes": ["3\nAna\nBia\nCaio\nBia", "2\nAna\nBia\nZé", "4\nx\ny\nx\ny\ny"], "dica": "laço com range(n) e break ao achar.", "expl": "É a busca sequencial, com uma variável que começa em −1."},
      {"p": "Leia 5 números, ordene-os <b>sem usar sort/sorted</b> (use trocas, como no método da bolha) e mostre-os em ordem crescente numa linha.", "ref": "l = [int(input()) for _ in range(5)]\nfor _ in range(len(l)):\n    for i in range(len(l) - 1):\n        if l[i] > l[i + 1]:\n            l[i], l[i + 1] = l[i + 1], l[i]\nprint(*l)", "testes": ["5\n2\n9\n1\n7", "1\n2\n3\n4\n5", "3\n3\n1\n1\n2"], "exige": ["\\[i\\s*\\+\\s*1\\]|\\[j\\s*\\+\\s*1\\]|\\[j\\]"], "dica": "compare l[i] com l[i + 1] e troque com l[i], l[i + 1] = l[i + 1], l[i].", "expl": "Depois de n passadas, a lista está garantidamente ordenada."},
      {"p": "Leia uma frase e mostre quantas vezes cada palavra aparece, em ordem alfabética, uma por linha no formato <code>palavra quantidade</code>. Use um dicionário.", "ref": "frase = input().split()\ncont = {}\nfor p in frase:\n    cont[p] = cont.get(p, 0) + 1\nfor p in sorted(cont):\n    print(p, cont[p])", "testes": ["o rato roeu a roupa do rei de roma o rato", "sim sim nao", "a"], "exige": ["\\{"], "dica": "cont[p] = cont.get(p, 0) + 1; depois for p in sorted(cont).", "expl": "O dicionário é a estrutura natural para contar."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Lista, dicionário ou tupla?",
    "cfg": {
     "id": "est5",
     "rotulo": "Situação",
     "medidor": {"nome": "Boa modelagem", "ini": 50},
     "itens": [
      {"t": "Guardar as 40 notas de uma prova para calcular média e maior nota.", "ops": [["Lista", true, "Sequência de valores do mesmo tipo, acessados por posição."], ["Dicionário", false, "Não há uma chave natural; posição basta."], ["Tupla", false, "Funcionaria para ler, mas a lista é mais flexível."]]},
      {"t": "Consultar rapidamente o telefone pelo nome do contato.", "ops": [["Dicionário", true, "Acesso direto pela chave (o nome)."], ["Lista", false, "Seria preciso percorrer a lista inteira."], ["Tupla", false, "Também exigiria percorrer."]]},
      {"t": "Representar as coordenadas (latitude, longitude) de um ponto fixo.", "ops": [["Tupla", true, "Dados que andam juntos e não mudam."], ["Dicionário", false, "Possível, mas a tupla é a forma simples."], ["Pilha", false, "Não há ordem de entrada e saída."]]},
      {"t": "Controlar a ordem de atendimento dos chamados: quem abriu primeiro é atendido primeiro.", "ops": [["Lista usada como fila (append + pop(0))", true, "FIFO."], ["Lista usada como pilha", false, "Atenderia o último primeiro."], ["Tupla", false, "Tuplas não mudam."]]},
      {"t": "b = a; b.append(99) e depois print(a) mostra o 99 também.", "ops": [["b e a são a mesma lista: para copiar, use a[:]", true, "Atribuir não copia uma lista."], ["Erro do Python", false, "É o comportamento esperado."], ["O append é global", false, "Não existe isso."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Complete o teste de mesa de fila e pilha", "ev": "tm5:ok"},
   {"id": "m2", "t": "Use uma lista no console", "ev": "py5:lista"},
   {"id": "m3", "t": "Cumpra os 5 desafios de listas e dicionários", "ev": "py5:todos"},
   {"id": "m4", "t": "Escolha as estruturas certas", "ev": "est5:fim"},
   {"id": "m5", "t": "Resolva o jogo da fila e da pilha (Explorar)", "ev": "vis:fila-pilha"},
   {"id": "m6", "t": "Use um dicionário no console", "ev": "py5:dict"}
  ],
  "guiados": [
   {
    "titulo": "range na ponta do lápis",
    "txt": "<p>Conte os números gerados por cada range.</p>",
    "passos": [
     {"p": "Quantos números gera range(3, 15)?", "r": 12, "dica": "15 − 3 (o 15 não entra).", "expl": "12 números: de 3 a 14."},
     {"p": "Quantos números gera range(0, 20, 5)?", "r": 4, "dica": "0, 5, 10, 15.", "expl": "4 números."},
     {"p": "Qual o último número de range(10, 0, -3)?", "r": 1, "dica": "10, 7, 4, 1.", "expl": "1: o 0 não entra e −2 passaria do limite."}
    ]
   }
  ]
 },
 "fc": [
  ["Índice do primeiro elemento de uma lista?", "0."],
  ["O que é l[-1]?", "O último elemento."],
  ["O que retorna l[1:3]?", "Os elementos das posições 1 e 2."],
  ["b = a copia a lista?", "Não: as duas variáveis apontam para a mesma lista. Use a[:] ou a.copy()."],
  ["append × insert?", "append adiciona no fim; insert(i, x) adiciona na posição i."],
  ["pop() × pop(0)?", "pop() remove o último (pilha); pop(0) remove o primeiro (fila)."],
  ["O que significa FIFO e LIFO?", "Primeiro a entrar, primeiro a sair (fila); último a entrar, primeiro a sair (pilha)."],
  ["O que gera range(2, 10, 3)?", "2, 5, 8."],
  ["Para que serve enumerate?", "Percorrer obtendo o índice e o valor."],
  ["sort() × sorted()?", "sort() altera a própria lista; sorted() devolve uma nova lista ordenada."],
  ["Como contar ocorrências com dicionário?", "d[x] = d.get(x, 0) + 1."],
  ["Diferença entre lista e tupla?", "A lista é mutável; a tupla é imutável."]
 ],
 "vf": [
  ["Listas podem guardar valores de tipos diferentes.", true, "Ex.: [1, \"a\", True]."],
  ["l[len(l)] é o último elemento da lista.", false, "Dá IndexError; o último é l[len(l) - 1] ou l[-1]."],
  ["Depois de b = a[:], alterar b não altera a.", true, "a[:] cria uma cópia."],
  ["pop(0) é a operação de saída de uma pilha.", false, "Pilha usa pop(); fila usa pop(0)."],
  ["range(5) gera os números de 1 a 5.", false, "Gera de 0 a 4."],
  ["O método da bolha compara elementos vizinhos e troca os que estão fora de ordem.", true, "É a ideia central."],
  ["sorted(l) altera a lista l.", false, "Devolve uma nova lista; quem altera é l.sort()."],
  ["As chaves de um dicionário dão acesso direto ao valor.", true, "Sem percorrer a coleção."],
  ["d[\"x\"] dá erro se a chave \"x\" não existir.", true, "KeyError; use d.get(\"x\") para evitar."],
  ["Tuplas podem ter seus elementos alterados.", false, "São imutáveis."],
  ["a, b = b, a troca os valores de a e b.", true, "Usa empacotamento e desempacotamento de tuplas."],
  ["m[1][0] acessa a linha 1, coluna 0 de uma lista de listas.", true, "Primeiro a linha, depois a coluna."]
 ],
 "caderno": [
  ["Para l = [10, 20, 30, 40, 50], escreva l[0], l[-2], l[1:4], l[::2].", "10, 40, [20, 30, 40], [10, 30, 50]."],
  ["Explique, com um desenho, por que b = a não copia a lista.", "As duas setas apontam para a mesma caixa na memória."],
  ["Simule: pilha = []; push 1, push 2, pop, push 3, pop, pop. O que sai, em ordem?", "2, 3, 1."],
  ["Simule a mesma sequência como fila (pop(0)).", "1, 2, 3."],
  ["Escreva a busca sequencial com flag para achar um valor numa lista.", "achou = False; for x in l: if x == alvo: achou = True; break."],
  ["Faça uma passada do método da bolha em [4, 3, 1, 2].", "[3, 1, 2, 4]."],
  ["Escreva um programa que conte as vogais de uma frase com um dicionário.", "for c in frase: if c in \"aeiou\": d[c] = d.get(c, 0) + 1."],
  ["Monte uma lista de listas com as notas de 3 alunos em 2 provas e calcule a média de cada aluno.", "for linha in notas: print(sum(linha) / len(linha))."],
  ["Quando usar for e quando usar while?", "for: percorrer uma coleção ou um range conhecido; while: repetir enquanto uma condição valer."],
  ["Escreva um dicionário de estoque e uma função de venda que diminua a quantidade.", "estoque[item] -= qtd, verificando antes se há quantidade suficiente."]
 ],
 "pbl": [
  {
   "titulo": "A fila do refeitório",
   "cenario": "<p>O refeitório quer um programa para controlar a fila: alunos entram pelo nome, são atendidos na ordem e o atendente pode consultar a posição de alguém.</p>",
   "passos": [
    ["Que estrutura usar?", "Uma lista usada como fila (append para entrar, pop(0) para atender)."],
    ["Como saber a posição de um aluno?", "fila.index(nome) + 1, verificando antes com in."],
    ["E se o diretor precisar furar a fila?", "insert(0, nome): por isso a fila é uma lista e não uma tupla."]
   ]
  },
  {
   "titulo": "Ranking da gincana",
   "cenario": "<p>Cada equipe da gincana recebe pontos em várias provas. No fim, é preciso o total por equipe e o ranking do maior para o menor.</p>",
   "passos": [
    ["Que estrutura guarda o total por equipe?", "Um dicionário: equipe → pontos."],
    ["Como somar uma prova?", "pontos[equipe] = pontos.get(equipe, 0) + valor."],
    ["Como montar o ranking?", "sorted(pontos.items(), key=lambda p: p[1], reverse=True) (a função lambda você verá no módulo 7)."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Listas: índices a partir de 0, fatias, mutáveis; b = a não copia.", "Fila (append + pop(0)) e pilha (append + pop()); pesquisa com in, index ou laço.", "for, range (fim não entra), enumerate; sort/sorted e o método da bolha.", "Dicionário (chave → valor, ótimo para contar) e tupla (imutável, desempacotamento)."]}
 ],
 "glossario": [
  ["Flag", "Variável lógica que indica se algo aconteceu, como achou = True."],
  ["Desempacotamento", "Atribuir os elementos de uma sequência a várias variáveis: x, y = ponto."]
 ]
});
