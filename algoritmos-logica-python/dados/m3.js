FSI.modulo({
 "n": 3,
 "unidade": "Unidade 1",
 "nome": "Condições",
 "titulo": "if, else, estruturas aninhadas e elif",
 "duracao": "8 h",
 "resumoCurto": "Como o programa escolhe caminhos: o if e seu bloco indentado, o else, condições aninhadas, a cadeia if/elif/else, a ordem dos testes, limites e os erros clássicos de decisão.",
 "analogia": {
  "titulo": "A bifurcação na estrada",
  "txt": "<p>Dirigindo, você chega a uma bifurcação e lê a placa: “se for para o centro, à esquerda; senão, à direita”. O programa faz o mesmo com o <b>if</b>: testa uma condição e segue por um caminho ou outro.</p><p>Às vezes há várias saídas: centro, praia, aeroporto. Em vez de uma placa dentro da outra, usamos uma sequência de placas lidas de cima para baixo: <b>if</b>, <b>elif</b>, <b>elif</b>, <b>else</b>. A primeira que bater é o caminho escolhido.</p>"
 },
 "chave": [
  "<code>if condição:</code> executa o bloco <b>indentado</b> (normalmente 4 espaços) só quando a condição é verdadeira.",
  "<code>else:</code> é o caminho alternativo, executado quando a condição do if é falsa. Não tem condição.",
  "Estruturas <b>aninhadas</b>: um if dentro de outro. Funciona, mas pode ficar difícil de ler.",
  "<code>elif</code> (senão-se) encadeia testes: o Python testa de cima para baixo e executa <b>só o primeiro</b> bloco verdadeiro.",
  "A <b>ordem</b> dos testes importa: em faixas, teste do mais restritivo para o mais amplo (ou do maior para o menor).",
  "Atenção aos <b>limites</b>: “a partir de 7” é <code>&gt;= 7</code>; “acima de 7” é <code>&gt; 7</code>. Teste os valores da fronteira.",
  "O <b>dois-pontos</b> e a <b>indentação</b> são obrigatórios. Misturar tab e espaços causa erros.",
  "Condições podem usar <code>and</code>, <code>or</code>, <code>not</code> e <code>in</code> (<code>if letra in \"aeiou\":</code>)."
 ],
 "objetivos": [
  "Escrever decisões com <b>if</b> e <b>else</b>.",
  "Encadear faixas com <b>elif</b> na ordem certa.",
  "Testar <b>valores de fronteira</b>.",
  "Rastrear programas com <b>decisão</b>."
 ],
 "licoes": [
  {
   "t": "if e else",
   "txt": "<pre><code>nota = float(input(\"Nota: \"))\nif nota &gt;= 7:\n    print(\"Aprovado\")\n    print(\"Parabéns!\")\nelse:\n    print(\"Recuperação\")\nprint(\"Fim\")</code></pre><p>As duas linhas indentadas sob o <code>if</code> formam um <b>bloco</b>: rodam juntas quando a nota é 7 ou mais. O <code>else</code> é executado nos outros casos. A linha <code>print(\"Fim\")</code>, sem indentação, roda sempre, depois da decisão.</p><p>Um if pode existir sem else (“se chover, leve o guarda-chuva”). Um else nunca existe sem if.</p>",
   "pense": "o que acontece se você esquecer os dois-pontos depois de if nota >= 7?"
  },
  {
   "t": "Estruturas aninhadas",
   "txt": "<p>Às vezes uma decisão depende de outra:</p><pre><code>idade = int(input())\nif idade &gt;= 18:\n    print(\"Pode dirigir\")\nelse:\n    if idade &gt;= 16:\n        print(\"Pode votar, mas não dirigir\")\n    else:\n        print(\"Ainda não pode votar\")</code></pre><p>Funciona, mas cada nível empurra o código para a direita. Quando a estrutura é “se… senão se… senão se…”, o <code>elif</code> deixa tudo mais limpo. Aninhar faz sentido quando a segunda pergunta só tem sentido se a primeira for verdadeira (ex.: <i>se</i> o aluno está matriculado, <i>então</i> verifique se a matrícula está ativa).</p>"
  },
  {
   "t": "elif e a ordem dos testes",
   "txt": "<pre><code>media = float(input())\nif media &gt;= 9:\n    conceito = \"A\"\nelif media &gt;= 7:\n    conceito = \"B\"\nelif media &gt;= 5:\n    conceito = \"C\"\nelse:\n    conceito = \"D\"\nprint(conceito)</code></pre><p>Com 9.5, o primeiro teste já é verdadeiro e os outros nem são avaliados. Com 8, o primeiro falha e o segundo vence. Por isso não é preciso escrever <code>media &gt;= 7 and media &lt; 9</code> no segundo teste: quem chegou ali já não é maior ou igual a 9.</p><p>Se invertermos a ordem (testando <code>&gt;= 5</code> primeiro), um 9.5 cairia em “C”: <b>a ordem errada é um erro de lógica, não de sintaxe</b>, e o Python não avisa. Daí a importância de testar os limites: 4.9, 5, 6.9, 7, 8.9, 9.</p>"
  },
  {
   "t": "Erros comuns de decisão",
   "txt": "<ul><li>Usar <code>=</code> em vez de <code>==</code>: <code>if x = 3:</code> é erro de sintaxe.</li><li>Comparar texto com número: <code>if idade == \"18\"</code> nunca será verdadeiro se idade for int.</li><li>Escrever <code>if cor == \"azul\" or \"verde\":</code>: isso é sempre verdadeiro, porque <code>\"verde\"</code> sozinho conta como verdadeiro. O certo é <code>cor == \"azul\" or cor == \"verde\"</code> ou <code>cor in (\"azul\", \"verde\")</code>.</li><li>Esquecer um caso: “maior que” e “menor que” sem tratar o “igual”.</li><li>Indentação errada: um print indentado a mais passa a pertencer ao bloco.</li></ul><p>Desenhar um <b>fluxograma</b> (losango para decisões, retângulo para ações) ajuda a enxergar todos os caminhos antes de programar.</p>"
  }
 ],
 "termos": [
  ["Condição", "Expressão que resulta em True ou False."],
  ["Bloco", "Conjunto de linhas com a mesma indentação, executadas juntas."],
  ["Indentação", "Recuo no início da linha que define o bloco."],
  ["elif", "Abreviação de else if: testa outra condição se as anteriores falharam."],
  ["Valor de fronteira", "Valor no limite entre duas faixas, como exatamente 7."],
  ["Fluxograma", "Diagrama com o fluxo de um algoritmo."]
 ],
 "ler": [
  ["Tutorial oficial: o comando if", "https://docs.python.org/pt-br/3/tutorial/controlflow.html#if-statements"],
  ["Python Tutor: veja o código executar passo a passo", "https://pythontutor.com/python-compiler.html#mode=edit"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "fluxo",
   "titulo": "Fluxograma do conceito (clique em cada etapa)",
   "h": 420,
   "nos": [
    {"id": "e", "x": 90, "y": 60, "t": "Ler média", "d": "Entrada: media = float(input())."},
    {"id": "d1", "x": 300, "y": 60, "t": "media >= 9?", "d": "Se verdadeiro, conceito A e o resto é pulado."},
    {"id": "d2", "x": 300, "y": 170, "t": "media >= 7?", "d": "Só chega aqui quem tem média menor que 9."},
    {"id": "d3", "x": 300, "y": 280, "t": "media >= 5?", "d": "Só chega aqui quem tem média menor que 7."},
    {"id": "a", "x": 540, "y": 60, "t": "A", "d": "conceito = \"A\""},
    {"id": "b", "x": 540, "y": 170, "t": "B", "d": "conceito = \"B\""},
    {"id": "c", "x": 540, "y": 280, "t": "C", "d": "conceito = \"C\""},
    {"id": "dd", "x": 300, "y": 385, "t": "D (else)", "d": "Nenhum teste foi verdadeiro."}
   ],
   "liga": [["e", "d1"], ["d1", "a", "sim"], ["d1", "d2", "não"], ["d2", "b", "sim"], ["d2", "d3", "não"], ["d3", "c", "sim"], ["d3", "dd", "não"]]
  }
 ],
 "lab": {
  "intro": "Rastreie uma decisão, escreva programas com if/elif/else testados com valores de fronteira e encontre os erros de lógica.",
  "sims": [
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: frete grátis",
    "cfg": {
     "id": "tm3",
     "codigo": "total = 180\nfrete = 25\nif total >= 200:\n    frete = 0\nelif total >= 150:\n    frete = frete / 2\nprint(total + frete)",
     "vars": ["total", "frete"],
     "saida": true,
     "passos": [
      {"l": 1, "v": {"total": "180"}},
      {"l": 2, "v": {"total": "180", "frete": "25"}},
      {"l": 3, "v": {"total": "180", "frete": "25"}, "dica": "180 >= 200 é falso: o bloco do if é pulado."},
      {"l": 5, "v": {"total": "180", "frete": "25"}},
      {"l": 6, "v": {"total": "180", "frete": "12.5"}, "dica": "A divisão / dá float."},
      {"l": 7, "v": {"total": "180", "frete": "12.5"}, "out": "192.5"}
     ],
     "fim": "A linha 4 nunca executou, porque o primeiro teste foi falso."
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: decisões",
    "instr": "Cada desafio é testado com várias entradas, inclusive os valores de fronteira.",
    "cfg": {
     "id": "py3",
     "inicial": "n = int(input())\nif n > 0:\n    print(\"positivo\")\nelif n < 0:\n    print(\"negativo\")\nelse:\n    print(\"zero\")",
     "entrada": "5",
     "desafios": [
      {"p": "Leia um número inteiro e mostre <code>par</code> ou <code>impar</code>.", "ref": "n = int(input())\nif n % 2 == 0:\n    print(\"par\")\nelse:\n    print(\"impar\")", "testes": ["4", "7", "0", "-3"], "dica": "n % 2 == 0", "expl": "O resto por 2 decide."},
      {"p": "Leia dois números e mostre o <b>maior</b> (se forem iguais, mostre qualquer um).", "ref": "a = float(input())\nb = float(input())\nif a > b:\n    print(a)\nelse:\n    print(b)", "testes": ["3\n9", "9\n3", "5\n5", "-1\n-7"], "exige": ["if"], "dica": "compare com >.", "expl": "Sem usar max(), para praticar a decisão."},
      {"p": "Leia a velocidade de um carro. Se passar de 80 km/h, mostre a multa de R$ 5,00 por km acima do limite (ex.: 90 → <code>50.0</code>); senão, mostre <code>sem multa</code>.", "ref": "v = float(input())\nif v > 80:\n    print((v - 80) * 5.0)\nelse:\n    print(\"sem multa\")", "testes": ["90", "80", "80.5", "120", "60"], "dica": "multa = (v - 80) * 5.0", "expl": "Exatamente 80 não é multado: “passar de” é >."},
      {"p": "Leia a média e mostre o conceito: <code>A</code> (9 ou mais), <code>B</code> (7 a menos de 9), <code>C</code> (5 a menos de 7) ou <code>D</code>.", "ref": "m = float(input())\nif m >= 9:\n    print(\"A\")\nelif m >= 7:\n    print(\"B\")\nelif m >= 5:\n    print(\"C\")\nelse:\n    print(\"D\")", "testes": ["10", "9", "8.9", "7", "6.9", "5", "4.9"], "exige": ["elif"], "dica": "teste do maior para o menor.", "expl": "O primeiro verdadeiro vence."},
      {"p": "Leia um ano e mostre <code>bissexto</code> ou <code>comum</code>. Regra: divisível por 4 e não por 100, ou divisível por 400.", "ref": "a = int(input())\nif (a % 4 == 0 and a % 100 != 0) or a % 400 == 0:\n    print(\"bissexto\")\nelse:\n    print(\"comum\")", "testes": ["2024", "2023", "1900", "2000", "2100"], "exige": ["and", "or"], "dica": "(a % 4 == 0 and a % 100 != 0) or a % 400 == 0", "expl": "1900 não é bissexto; 2000 é."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Caça ao erro de lógica",
    "cfg": {
     "id": "bug3",
     "rotulo": "Trecho",
     "medidor": {"nome": "Olho de depurador", "ini": 50},
     "itens": [
      {"t": "if media >= 5:\n    print(\"C\")\nelif media >= 7:\n    print(\"B\")  → uma média 8 mostra C.", "ops": [["Ordem errada: o teste mais amplo veio primeiro", true, "8 >= 5 já é verdadeiro; o elif nunca é avaliado."], ["Faltou o else", false, "O problema está na ordem."], ["Deveria usar ==", false, "Não se trata de igualdade."]]},
      {"t": "if cor == \"azul\" or \"verde\":  → entra no if até com cor = \"vermelho\".", "ops": [["Cada lado do or precisa de uma comparação completa", true, "\"verde\" sozinho é verdadeiro; use cor == \"azul\" or cor == \"verde\"."], ["Falta o else", false, "O teste sempre dá verdadeiro."], ["Deveria ser and", false, "and também estaria errado aqui."]]},
      {"t": "idade = input()\nif idade >= 18:  → dá TypeError.", "ops": [["input() devolve texto: converta com int()", true, "Comparar str com int dá TypeError."], ["Deveria ser idade > 18", false, "O problema é o tipo."], ["Falta o else", false, "O erro acontece antes."]]},
      {"t": "if nota > 7:\n    print(\"aprovado\")\nelse:\n    print(\"reprovado\")  → nota 7 é reprovada, mas a regra diz “a partir de 7”.", "ops": [["Limite errado: deveria ser >= 7", true, "“A partir de 7” inclui o 7."], ["Ordem errada", false, "Há um único teste."], ["Erro de indentação", false, "A indentação está certa."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Complete o teste de mesa do frete", "ev": "tm3:ok"},
   {"id": "m2", "t": "Use um if no console", "ev": "py3:if"},
   {"id": "m3", "t": "Cumpra os 5 desafios de decisão", "ev": "py3:todos"},
   {"id": "m4", "t": "Encontre os erros de lógica", "ev": "bug3:fim"},
   {"id": "m5", "t": "Explore o fluxograma do conceito", "ev": "vis:fluxo"}
  ],
  "guiados": [
   {
    "titulo": "Quantos testes?",
    "txt": "<p>No programa de conceitos (if, elif, elif, else), conte quantas condições o Python avalia.</p>",
    "passos": [
     {"p": "Para média 9.5, quantas condições são avaliadas?", "r": 1, "dica": "A primeira já é verdadeira.", "expl": "1: as outras são puladas."},
     {"p": "Para média 3, quantas condições são avaliadas?", "r": 3, "dica": "Todas falham até chegar ao else.", "expl": "3 condições; o else não tem condição."}
    ]
   }
  ]
 },
 "fc": [
  ["O que delimita o bloco de um if em Python?", "Os dois-pontos e a indentação das linhas seguintes."],
  ["Quando o else é executado?", "Quando a condição do if (e de todos os elif) é falsa."],
  ["O else tem condição?", "Não."],
  ["Quantos blocos de uma cadeia if/elif/else são executados?", "No máximo um: o primeiro verdadeiro (ou o else)."],
  ["Por que a ordem dos elif importa?", "Porque o primeiro teste verdadeiro vence; testes amplos primeiro escondem os restritos."],
  ["“A partir de 7” se escreve como?", "nota >= 7."],
  ["O que é um valor de fronteira?", "Um valor no limite entre faixas, como 7 numa regra “a partir de 7”."],
  ["Como testar se uma letra é vogal?", "if letra in \"aeiou\":"],
  ["Erro em if cor == \"a\" or \"b\":?", "\"b\" sozinho é sempre verdadeiro; compare os dois lados."],
  ["Quando usar if aninhado?", "Quando a segunda pergunta só faz sentido se a primeira for verdadeira."],
  ["Um if pode existir sem else?", "Sim."],
  ["Que símbolo representa decisão no fluxograma?", "O losango."]
 ],
 "vf": [
  ["O bloco do if é definido pela indentação.", true, "Python usa o recuo para definir blocos."],
  ["Num if/elif/else, vários blocos podem ser executados na mesma passagem.", false, "Só o primeiro verdadeiro."],
  ["O else precisa de uma condição.", false, "else não tem condição."],
  ["if x = 5: é um teste válido.", false, "Para comparar use ==."],
  ["Testar >= 5 antes de >= 9 numa cadeia de elif pode gerar um resultado errado.", true, "O teste amplo captura valores altos."],
  ["Um if pode ser usado sem else.", true, "O else é opcional."],
  ["if cor == \"azul\" or \"verde\": só é verdadeiro para azul ou verde.", false, "É sempre verdadeiro por causa do \"verde\" isolado."],
  ["Valores de fronteira são bons casos de teste.", true, "É onde os erros de > e >= aparecem."],
  ["Comparar int(input()) com 18 funciona; comparar input() com 18 usando >= dá TypeError.", true, "input() devolve str."],
  ["A linha sem indentação depois de um if/else roda sempre.", true, "Ela está fora da decisão."],
  ["O ano 1900 foi bissexto.", false, "É divisível por 100 e não por 400."],
  ["elif é obrigatório em todo if.", false, "É opcional, usado quando há mais de dois caminhos."]
 ],
 "caderno": [
  ["Escreva um programa que leia a idade e mostre “menor” ou “maior” de idade.", "if idade >= 18: print(\"maior\") else: print(\"menor\")"],
  ["Desenhe o fluxograma de “par ou ímpar”.", "Início → ler n → losango n % 2 == 0 → sim: par / não: ímpar → fim."],
  ["Reescreva com elif o exemplo aninhado de dirigir/votar.", "if idade >= 18 … elif idade >= 16 … else …"],
  ["Liste os valores de teste para a regra de conceitos A/B/C/D.", "10, 9, 8.9, 7, 6.9, 5, 4.9, 0."],
  ["Explique o erro de if cor == \"azul\" or \"verde\".", "O lado direito do or não compara nada; \"verde\" é sempre verdadeiro."],
  ["Escreva o teste de um triângulo válido.", "a < b + c and b < a + c and c < a + b."],
  ["Faça o teste de mesa do frete para total = 210.", "if verdadeiro: frete = 0; saída 210."],
  ["Escreva um programa que classifique o IMC em abaixo (< 18.5), normal (< 25), sobrepeso (< 30) e obesidade.", "Cadeia if/elif/elif/else do menor para o maior limite."],
  ["Qual a diferença entre if/if/if e if/elif/elif?", "Com vários if, todos são testados e vários podem executar; com elif, só o primeiro verdadeiro."],
  ["Escreva a regra do ano bissexto em Python.", "(a % 4 == 0 and a % 100 != 0) or a % 400 == 0"]
 ],
 "pbl": [
  {
   "titulo": "Tarifa de ônibus",
   "cenario": "<p>A prefeitura cobra R$ 4,50 na passagem. Estudantes pagam meia, idosos (65 ou mais) não pagam, e crianças até 5 anos não pagam.</p>",
   "passos": [
    ["Que dados ler?", "idade (int) e se é estudante (sim/não)."],
    ["Em que ordem testar?", "Gratuidades primeiro (idade <= 5 ou >= 65), depois estudante, depois tarifa cheia."],
    ["Que casos de teste usar?", "5, 6, 64, 65 anos; estudante e não estudante."]
   ]
  },
  {
   "titulo": "Sistema de notas com bug",
   "cenario": "<p>O sistema do professor mostra “recuperação” para quem tirou exatamente 6, mas a regra diz que 6 já é aprovação.</p>",
   "passos": [
    ["Qual o provável erro?", "Uso de > 6 em vez de >= 6."],
    ["Como descobrir com certeza?", "Teste de mesa com os valores de fronteira (5.9, 6, 6.1)."],
    ["Como evitar no futuro?", "Escrever os casos de teste antes de programar e sempre incluir as fronteiras."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["if condição: + bloco indentado; else é o caminho alternativo.", "Aninhar quando uma pergunta depende da outra; senão, prefira elif.", "Cadeia if/elif/else: só o primeiro verdadeiro executa; a ordem importa.", "Teste as fronteiras; cuidado com = × ==, tipos e or mal escrito."]}
 ],
 "glossario": [
  ["Erro de lógica", "O programa roda, mas dá o resultado errado."],
  ["Caso de teste", "Entrada escolhida com a saída esperada, para conferir o programa."]
 ]
});
