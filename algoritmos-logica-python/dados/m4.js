FSI.modulo({
 "n": 4,
 "unidade": "Unidade 2",
 "nome": "Repetições",
 "titulo": "while, contadores, acumuladores, break e repetições aninhadas",
 "duracao": "10 h",
 "resumoCurto": "Como fazer o computador repetir: o laço while, a condição de parada, contadores e acumuladores, laços infinitos e como evitá-los, interromper com break, validar entradas repetindo a pergunta e laços dentro de laços.",
 "analogia": {
  "titulo": "As voltas na pista de corrida",
  "txt": "<p>No treino, o técnico diz: “corra <b>enquanto</b> não completar 10 voltas”. Você conta cada volta (um <b>contador</b>) e, se quiser, soma o tempo de todas (um <b>acumulador</b>). Quando o contador chega a 10, a condição deixa de valer e você para.</p><p>Se ninguém contasse as voltas, você correria para sempre: é o <b>laço infinito</b>. E se começar a chover forte, o técnico pode mandar parar no meio: é o <b>break</b>.</p>"
 },
 "chave": [
  "<code>while condição:</code> repete o bloco <b>enquanto</b> a condição for verdadeira. A condição é testada <b>antes</b> de cada volta.",
  "Todo while precisa de três partes: <b>inicialização</b> (antes), <b>condição</b> e <b>atualização</b> (dentro do bloco), senão vira laço infinito.",
  "<b>Contador</b>: variável que aumenta de um em um (<code>i = i + 1</code>, ou <code>i += 1</code>).",
  "<b>Acumulador</b>: variável que vai somando valores (<code>soma += valor</code>); começa em 0 (ou em 1, se for produto).",
  "<code>break</code> interrompe o laço imediatamente. Útil para “repita até o usuário digitar 0”.",
  "<b>Validação</b>: repetir a pergunta enquanto a entrada for inválida (<code>while nota &lt; 0 or nota &gt; 10:</code>).",
  "<b>Repetições aninhadas</b>: um laço dentro de outro; o interno completa todas as voltas a cada volta do externo (tabuada, tabelas).",
  "Erros clássicos: esquecer a atualização (laço infinito), errar o limite por um (<code>&lt;</code> × <code>&lt;=</code>) e reiniciar o acumulador dentro do laço."
 ],
 "objetivos": [
  "Escrever laços <b>while</b> com início, condição e atualização.",
  "Usar <b>contadores e acumuladores</b> para somar, contar e calcular médias.",
  "Interromper com <b>break</b> e validar entradas.",
  "Rastrear <b>laços aninhados</b>."
 ],
 "licoes": [
  {
   "t": "O laço while",
   "txt": "<pre><code>i = 1               # inicialização\nwhile i &lt;= 5:       # condição\n    print(i)\n    i = i + 1       # atualização\nprint(\"Fim\")</code></pre><p>Saída: 1, 2, 3, 4, 5 e “Fim”. Na sexta verificação, <code>i</code> vale 6, a condição é falsa e o programa segue para depois do laço.</p><p>Repare que, se o laço começasse com <code>i = 10</code>, o bloco <b>nunca</b> executaria: o while testa antes de entrar. E se a linha <code>i = i + 1</code> fosse esquecida, <code>i</code> ficaria em 1 para sempre: laço infinito. (No laboratório, um laço infinito é interrompido automaticamente; no seu computador, use Ctrl+C.)</p>",
   "pense": "quantas vezes o bloco executa com i = 0 e condição i < 5? E com i <= 5?"
  },
  {
   "t": "Contadores e acumuladores",
   "txt": "<pre><code>soma = 0          # acumulador começa em 0\nquantidade = 0    # contador\nwhile quantidade &lt; 4:\n    nota = float(input())\n    soma += nota\n    quantidade += 1\nprint(\"Média:\", soma / quantidade)</code></pre><p>O <b>contador</b> controla quantas voltas foram dadas. O <b>acumulador</b> junta os valores. Para multiplicar (fatorial, por exemplo), o acumulador começa em <b>1</b>, não em 0.</p><p>Um erro comum é colocar <code>soma = 0</code> <b>dentro</b> do laço: a cada volta a soma é zerada e, no fim, só resta o último valor. Outro é contar com uma condição condicional: para contar só as notas acima de 7, use um if dentro do laço (<code>if nota &gt;= 7: aprovados += 1</code>).</p>"
  },
  {
   "t": "Interrompendo e validando",
   "txt": "<p>Quando não se sabe quantas vezes repetir, um padrão comum é o laço “até o usuário mandar parar”:</p><pre><code>total = 0\nwhile True:\n    valor = float(input(\"Valor (0 para sair): \"))\n    if valor == 0:\n        break\n    total += valor\nprint(\"Total:\", total)</code></pre><p><code>while True</code> seria infinito, mas o <code>break</code> sai do laço quando o valor sentinela (0) aparece.</p><p>Para <b>validar</b> uma entrada, repita a pergunta enquanto ela for inválida:</p><pre><code>nota = float(input(\"Nota (0 a 10): \"))\nwhile nota &lt; 0 or nota &gt; 10:\n    print(\"Nota inválida!\")\n    nota = float(input(\"Nota (0 a 10): \"))</code></pre>"
  },
  {
   "t": "Repetições aninhadas",
   "txt": "<pre><code>tabela = 1\nwhile tabela &lt;= 3:\n    i = 1\n    while i &lt;= 3:\n        print(tabela, \"x\", i, \"=\", tabela * i)\n        i += 1\n    tabela += 1</code></pre><p>Para cada valor de <code>tabela</code> (1, 2, 3), o laço interno roda completo (i de 1 a 3): 3 × 3 = 9 linhas. Atenção: o <code>i = 1</code> precisa ficar <b>dentro</b> do laço externo, para reiniciar a cada tabela; se ficar fora, a segunda tabela não imprime nada.</p><p>Laços aninhados aparecem em tabuadas, desenhos com caracteres, combinações e percorrer tabelas (linhas × colunas). O número total de voltas é o produto das voltas de cada nível, por isso eles podem ficar lentos com valores grandes.</p>"
  }
 ],
 "termos": [
  ["Laço (loop)", "Estrutura que repete um bloco de comandos."],
  ["Contador", "Variável que conta as repetições ou ocorrências."],
  ["Acumulador", "Variável que soma (ou multiplica) valores ao longo do laço."],
  ["Laço infinito", "Laço cuja condição nunca fica falsa."],
  ["Sentinela", "Valor especial que indica o fim da entrada, como 0."],
  ["break", "Comando que encerra o laço imediatamente."]
 ],
 "ler": [
  ["Tutorial oficial: controle de fluxo", "https://docs.python.org/pt-br/3/tutorial/controlflow.html"],
  ["Python Tutor: veja o laço executar", "https://pythontutor.com/python-compiler.html#mode=edit"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "ciclo-while",
   "titulo": "O ciclo de um while (ordene)",
   "ordenar": true,
   "passos": [
    {"t": "Inicializar as variáveis", "d": "Antes do laço: i = 1, soma = 0."},
    {"t": "Testar a condição", "d": "Se for falsa, pula para depois do laço."},
    {"t": "Executar o bloco", "d": "Os comandos indentados."},
    {"t": "Atualizar o contador", "d": "i += 1: sem isso, laço infinito."},
    {"t": "Voltar ao teste", "d": "E repetir até a condição ficar falsa."}
   ]
  }
 ],
 "lab": {
  "intro": "Rastreie um acumulador volta a volta, escreva laços no console e encontre os defeitos dos laços quebrados.",
  "sims": [
   {
    "tipo": "rastreio",
    "titulo": "Teste de mesa: somando os pares",
    "cfg": {
     "id": "tm4",
     "codigo": "i = 1\nsoma = 0\nwhile i <= 6:\n    if i % 2 == 0:\n        soma = soma + i\n    i = i + 1\nprint(soma)",
     "vars": ["i", "soma"],
     "saida": true,
     "passos": [
      {"l": 1, "v": {"i": "1"}},
      {"l": 2, "v": {"i": "1", "soma": "0"}},
      {"l": 6, "v": {"i": "2", "soma": "0"}, "dica": "1 é ímpar: a soma não muda; i passa a 2."},
      {"l": 5, "v": {"i": "2", "soma": "2"}},
      {"l": 6, "v": {"i": "3", "soma": "2"}},
      {"l": 6, "v": {"i": "4", "soma": "2"}},
      {"l": 5, "v": {"i": "4", "soma": "6"}},
      {"l": 6, "v": {"i": "5", "soma": "6"}},
      {"l": 6, "v": {"i": "6", "soma": "6"}},
      {"l": 5, "v": {"i": "6", "soma": "12"}},
      {"l": 6, "v": {"i": "7", "soma": "12"}},
      {"l": 7, "v": {"i": "7", "soma": "12"}, "out": "12"}
     ],
     "fim": "2 + 4 + 6 = 12. O laço parou quando i chegou a 7."
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: repetições",
    "instr": "Laços infinitos são interrompidos automaticamente. Os desafios são testados com várias entradas.",
    "cfg": {
     "id": "py4",
     "inicial": "i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1",
     "entrada": "",
     "desafios": [
      {"p": "Leia um número n e mostre os números de 1 até n, um por linha.", "ref": "n = int(input())\ni = 1\nwhile i <= n:\n    print(i)\n    i += 1", "testes": ["5", "1", "0"], "exige": ["while"], "dica": "contador de 1 até n (inclusive).", "expl": "Com n = 0, nada é mostrado."},
      {"p": "Leia n e mostre a <b>soma</b> de 1 até n.", "ref": "n = int(input())\ni = 1\ns = 0\nwhile i <= n:\n    s += i\n    i += 1\nprint(s)", "testes": ["10", "1", "100"], "exige": ["while"], "dica": "acumulador começando em 0.", "expl": "1 + … + 100 = 5050."},
      {"p": "Leia n e mostre o fatorial de n (n! = 1 × 2 × … × n; 0! = 1).", "ref": "n = int(input())\nf = 1\ni = 1\nwhile i <= n:\n    f *= i\n    i += 1\nprint(f)", "testes": ["5", "0", "1", "10"], "dica": "o acumulador de produto começa em 1.", "expl": "5! = 120; 10! = 3628800."},
      {"p": "Leia números até aparecer <b>0</b> (que não conta). Mostre quantos foram lidos e a soma, numa linha.", "ref": "c = 0\ns = 0\nwhile True:\n    v = int(input())\n    if v == 0:\n        break\n    c += 1\n    s += v\nprint(c, s)", "testes": ["5\n3\n2\n0", "0", "-4\n10\n0"], "exige": ["break|while\\s+\\w+\\s*!="], "dica": "while True com break quando v == 0.", "expl": "O 0 é o sentinela e não entra na conta."},
      {"p": "Leia n e mostre a tabuada de n de 1 a 10 no formato <code>n x i = resultado</code>.", "ref": "n = int(input())\ni = 1\nwhile i <= 10:\n    print(n, \"x\", i, \"=\", n * i)\n    i += 1", "testes": ["7", "1"], "dica": "print(n, \"x\", i, \"=\", n * i)", "expl": "10 linhas por tabuada."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "O que há de errado com este laço?",
    "cfg": {
     "id": "bug4",
     "rotulo": "Laço",
     "medidor": {"nome": "Olho de depurador", "ini": 50},
     "itens": [
      {"t": "i = 1\nwhile i <= 10:\n    print(i)", "ops": [["Laço infinito: falta atualizar i", true, "Sem i += 1, a condição nunca fica falsa."], ["Mostra de 1 a 10", false, "i nunca muda."], ["Não executa nenhuma vez", false, "1 <= 10 é verdadeiro."]]},
      {"t": "i = 1\nwhile i < 10:\n    print(i)\n    i += 1   → era para mostrar até 10.", "ops": [["Erro de limite: use <= 10", true, "Com < 10, o 10 fica de fora."], ["Laço infinito", false, "i é atualizado."], ["Mostra até 11", false, "Para antes."]]},
      {"t": "i = 1\nwhile i <= 5:\n    soma = 0\n    soma += i\n    i += 1\nprint(soma)  → mostra 5 em vez de 15.", "ops": [["O acumulador é zerado a cada volta", true, "soma = 0 deve ficar antes do laço."], ["Falta o break", false, "O problema é a inicialização."], ["Erro de sintaxe", false, "Roda, mas a lógica está errada."]]},
      {"t": "i = 1\nwhile i <= 3:\n    j = 1\n    while j <= 3:\n        print(i * j)\n        j += 1\n    i += 1  → quantos números aparecem?", "ops": [["9", true, "3 voltas externas × 3 internas."], ["3", false, "O interno roda completo a cada volta externa."], ["6", false, "É multiplicação, não soma."]]},
      {"t": "fat = 0\ni = 1\nwhile i <= 5:\n    fat *= i\n    i += 1  → fat termina em 0.", "ops": [["Acumulador de produto deve começar em 1", true, "0 vezes qualquer coisa é 0."], ["Deveria usar break", false, "Não é o caso."], ["O limite está errado", false, "O limite está certo."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Complete o teste de mesa dos pares", "ev": "tm4:ok"},
   {"id": "m2", "t": "Use um while no console", "ev": "py4:while"},
   {"id": "m3", "t": "Cumpra os 5 desafios de repetição", "ev": "py4:todos"},
   {"id": "m4", "t": "Encontre os defeitos dos laços", "ev": "bug4:fim"},
   {"id": "m5", "t": "Ordene o ciclo do while (Explorar)", "ev": "ord:ciclo-while"}
  ],
  "guiados": [
   {
    "titulo": "Contando voltas",
    "txt": "<p>Conte quantas vezes o bloco de cada laço executa.</p>",
    "passos": [
     {"p": "i = 0; while i < 5: … i += 1 → quantas voltas?", "r": 5, "dica": "i vale 0, 1, 2, 3, 4.", "expl": "5 voltas."},
     {"p": "i = 2; while i <= 20: … i += 2 → quantas voltas?", "r": 10, "dica": "2, 4, …, 20.", "expl": "10 voltas."},
     {"p": "Dois laços aninhados, o externo com 4 voltas e o interno com 6. Quantas vezes o bloco interno executa?", "r": 24, "dica": "4 × 6.", "expl": "24 vezes."}
    ]
   }
  ]
 },
 "fc": [
  ["O que faz o while?", "Repete o bloco enquanto a condição for verdadeira."],
  ["Quando a condição do while é testada?", "Antes de cada volta (inclusive a primeira)."],
  ["Três partes de um while bem feito?", "Inicialização, condição e atualização."],
  ["O que é um contador?", "Variável que conta repetições ou ocorrências, aumentando de 1 em 1."],
  ["O que é um acumulador?", "Variável que soma (ou multiplica) valores ao longo do laço."],
  ["Valor inicial de um acumulador de produto?", "1."],
  ["O que causa um laço infinito?", "Uma condição que nunca fica falsa, geralmente por falta de atualização."],
  ["O que faz o break?", "Encerra o laço imediatamente."],
  ["O que é um valor sentinela?", "Um valor especial que indica o fim da entrada, como 0."],
  ["Como validar uma nota entre 0 e 10?", "while nota < 0 or nota > 10: pedir de novo."],
  ["Quantas vezes roda um laço interno de 5 voltas dentro de um externo de 3?", "15."],
  ["O que é i += 1?", "Atalho para i = i + 1."]
 ],
 "vf": [
  ["Um while pode não executar nenhuma vez.", true, "Se a condição for falsa logo no início."],
  ["O while executa o bloco pelo menos uma vez, sempre.", false, "Ele testa antes de entrar."],
  ["Esquecer de atualizar o contador pode gerar um laço infinito.", true, "A condição nunca muda."],
  ["Um acumulador de soma deve começar em 1.", false, "Soma começa em 0; produto em 1."],
  ["Colocar soma = 0 dentro do laço zera a soma a cada volta.", true, "Deve ficar antes do laço."],
  ["break encerra apenas a volta atual e continua o laço.", false, "break encerra o laço inteiro."],
  ["while True com break é um padrão válido para ler até um sentinela.", true, "O break evita o laço infinito."],
  ["Num laço aninhado, o laço interno completa todas as voltas a cada volta do externo.", true, "Por isso o total é o produto."],
  ["i = 1; while i < 10 mostra o número 10 se imprimir i a cada volta.", false, "Para em 9."],
  ["A soma de 1 a 100 é 5050.", true, "Fórmula de Gauss: 100 × 101 ÷ 2."],
  ["O fatorial de 0 é 0.", false, "Por definição, 0! = 1."],
  ["Validar entradas com while repete a pergunta até a resposta ser válida.", true, "É o uso clássico."]
 ],
 "caderno": [
  ["Escreva um while que mostre de 10 até 1 (contagem regressiva).", "i = 10; while i >= 1: print(i); i -= 1"],
  ["Faça o teste de mesa de: x = 1; while x < 20: x = x * 3. Qual o valor final?", "1 → 3 → 9 → 27: x = 27."],
  ["Escreva um programa que leia 5 notas e mostre a média.", "Contador até 5, acumulador soma, média = soma / 5."],
  ["Conte quantos números de 1 a 100 são múltiplos de 7.", "Laço com if i % 7 == 0: c += 1 → 14."],
  ["Explique, com suas palavras, o que é um valor sentinela.", "Um valor que não é dado de verdade e sinaliza o fim da entrada."],
  ["Escreva a validação de uma idade entre 0 e 120.", "while idade < 0 or idade > 120: idade = int(input())"],
  ["Desenhe com laços aninhados um quadrado 4×4 de asteriscos.", "Externo 4 linhas; interno 4 asteriscos; print() para quebrar a linha."],
  ["Quantas linhas produz a tabuada de 1 a 10, completa (cada uma de 1 a 10)?", "100 linhas."],
  ["Qual a diferença entre contador e acumulador?", "O contador soma 1; o acumulador soma valores variáveis."],
  ["Reescreva a soma de 1 a n usando a fórmula n × (n + 1) ÷ 2 e compare.", "Dá o mesmo resultado sem laço; o laço serve para entender o processo."]
 ],
 "pbl": [
  {
   "titulo": "O caixa da festa junina",
   "cenario": "<p>Na festa junina, cada barraca registra as vendas uma a uma. No fim, o caixa precisa do total, do número de vendas e da maior venda. O valor 0 encerra.</p>",
   "passos": [
    ["Que variáveis usar?", "total (acumulador), vendas (contador), maior (começa com o primeiro valor ou 0)."],
    ["Como encerrar?", "while True com break quando o valor for 0."],
    ["Como achar a maior venda?", "if valor > maior: maior = valor, dentro do laço."]
   ]
  },
  {
   "titulo": "Senha com três tentativas",
   "cenario": "<p>Um sistema deve pedir a senha no máximo 3 vezes. Se acertar, mostra “acesso liberado”; se errar 3 vezes, “bloqueado”.</p>",
   "passos": [
    ["Que tipo de laço?", "while com contador de tentativas (até 3)."],
    ["Como sair cedo quando acertar?", "break assim que a senha for correta."],
    ["Como saber, depois do laço, se acertou?", "Usar uma variável lógica (liberado = True) ou testar o contador."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["while repete enquanto a condição for verdadeira; testa antes de entrar.", "Inicialização, condição, atualização; sem atualização, laço infinito.", "Contadores (+1) e acumuladores (soma 0, produto 1), fora do laço.", "break e sentinelas; validação com while; aninhados multiplicam as voltas."]}
 ],
 "glossario": [
  ["Iteração", "Cada volta de um laço."],
  ["Off-by-one", "Erro de uma unidade no limite do laço."]
 ]
});
