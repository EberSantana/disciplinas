FSI.modulo({
 "n": 8,
 "unidade": "Unidade 3",
 "nome": "Arquivos",
 "titulo": "Abrir, ler, escrever, processar dados, gerar HTML, diretórios, caminhos, tempo e linha de comando",
 "duracao": "10 h",
 "resumoCurto": "Guardar e recuperar dados em arquivos: modos de abertura, o bloco with, ler linha a linha, escrever e acrescentar, processar arquivos de dados (como CSV), gerar uma página HTML a partir de dados, trabalhar com pastas e caminhos (os e os.path), medir e mostrar o tempo e receber parâmetros da linha de comando.",
 "analogia": {
  "titulo": "O caderno que fica na mochila",
  "txt": "<p>As variáveis são como anotações num quadro branco: quando o programa termina, tudo é apagado. Um <b>arquivo</b> é o caderno que fica na mochila: o que você escreve continua lá amanhã.</p><p>Para usar o caderno, você o <b>abre</b> (para ler, para escrever do zero ou para continuar no fim), faz o que precisa e o <b>fecha</b>. O bloco <code>with</code> é o colega caprichoso que sempre fecha o caderno por você, mesmo que algo dê errado.</p>"
 },
 "chave": [
  "<code>open(nome, modo)</code>: <code>\"r\"</code> ler (padrão), <code>\"w\"</code> escrever (<b>apaga</b> o conteúdo anterior), <code>\"a\"</code> acrescentar no fim. Use <code>encoding=\"utf-8\"</code> para acentos.",
  "<code>with open(...) as f:</code> fecha o arquivo automaticamente ao sair do bloco.",
  "Ler: <code>f.read()</code> (tudo), <code>f.readline()</code> (uma linha), <code>for linha in f:</code> (linha a linha, econômico). Cada linha vem com <code>\\n</code> no fim: use <code>strip()</code>.",
  "Escrever: <code>f.write(texto)</code> não põe quebra de linha sozinho: acrescente <code>\"\\n\"</code>. Só escreve strings: converta números com <code>str()</code> ou f-string.",
  "Processar dados: ler cada linha, <code>split(\";\")</code>, converter os campos, acumular. É a base para trabalhar com CSV (há também o módulo <code>csv</code>).",
  "Gerar <b>HTML</b>: escrever tags num arquivo .html a partir de dados transforma o programa num gerador de relatórios.",
  "Pastas e caminhos: <code>os.listdir</code>, <code>os.mkdir</code>, <code>os.path.exists</code>, <code>os.path.join</code>, <code>os.path.getsize</code>, <code>os.walk</code> (percorre subpastas).",
  "Tempo: <code>time.time()</code> mede duração; <code>datetime.now()</code> e <code>strftime(\"%d/%m/%Y %H:%M\")</code> formatam datas. Linha de comando: <code>sys.argv</code>."
 ],
 "objetivos": [
  "Ler e escrever arquivos com o <b>modo</b> correto e <b>with</b>.",
  "<b>Processar</b> arquivos de dados linha a linha.",
  "<b>Gerar</b> arquivos HTML e relatórios.",
  "Trabalhar com <b>pastas, caminhos e datas</b>."
 ],
 "licoes": [
  {
   "t": "Abrir, escrever e ler",
   "txt": "<pre><code>with open(\"notas.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"Ana;8.5\\n\")\n    f.write(\"Bia;9.0\\n\")\n\nwith open(\"notas.txt\", \"a\", encoding=\"utf-8\") as f:\n    f.write(\"Caio;7.0\\n\")\n\nwith open(\"notas.txt\", encoding=\"utf-8\") as f:\n    for linha in f:\n        print(linha.strip())</code></pre><p>O modo <b>\"w\"</b> cria o arquivo ou <b>apaga</b> o que havia; o <b>\"a\"</b> acrescenta no fim; o <b>\"r\"</b> (padrão) lê e dá <code>FileNotFoundError</code> se o arquivo não existir.</p><p>Sem o <code>with</code>, é preciso chamar <code>f.close()</code>; esquecer pode deixar dados sem gravar. O <code>with</code> fecha sozinho, até se houver erro no meio.</p>",
   "pense": "o que acontece com o arquivo notas.txt se você rodar o primeiro bloco (modo \"w\") de novo?"
  },
  {
   "t": "Processando um arquivo de dados",
   "txt": "<p>Arquivos de texto com um registro por linha e campos separados (por <code>;</code> ou <code>,</code>) são o formato CSV, que planilhas abrem e salvam.</p><pre><code>soma = 0\nqtd = 0\nwith open(\"notas.txt\", encoding=\"utf-8\") as f:\n    for linha in f:\n        nome, nota = linha.strip().split(\";\")\n        soma += float(nota)\n        qtd += 1\n        if float(nota) &gt;= 9:\n            print(\"Destaque:\", nome)\nprint(f\"Média da turma: {soma / qtd:.2f}\")</code></pre><p>O roteiro é sempre o mesmo: <b>ler a linha → limpar (strip) → separar (split) → converter → processar</b>. Linhas em branco ou com dados errados quebram o programa; uma verificação simples (<code>if not linha.strip(): continue</code>) já evita surpresas. Para CSV com aspas e vírgulas dentro dos campos, use o módulo <code>csv</code>.</p>"
  },
  {
   "t": "Gerando HTML",
   "txt": "<p>Um programa pode escrever uma página web com os resultados:</p><pre><code>alunos = [(\"Ana\", 8.5), (\"Bia\", 9.0), (\"Caio\", 7.0)]\nwith open(\"relatorio.html\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"&lt;!doctype html&gt;&lt;meta charset='utf-8'&gt;\\n\")\n    f.write(\"&lt;h1&gt;Notas da turma&lt;/h1&gt;\\n&lt;table border='1'&gt;\\n\")\n    f.write(\"&lt;tr&gt;&lt;th&gt;Nome&lt;/th&gt;&lt;th&gt;Nota&lt;/th&gt;&lt;/tr&gt;\\n\")\n    for nome, nota in alunos:\n        f.write(f\"&lt;tr&gt;&lt;td&gt;{nome}&lt;/td&gt;&lt;td&gt;{nota:.1f}&lt;/td&gt;&lt;/tr&gt;\\n\")\n    f.write(\"&lt;/table&gt;\\n\")</code></pre><p>Abra o <code>relatorio.html</code> no navegador e veja a tabela. Essa ideia, dados + modelo = página, é a base dos sistemas web (como o Flask, da disciplina Programação Web).</p>"
  },
  {
   "t": "Pastas, caminhos, tempo e linha de comando",
   "txt": "<pre><code>import os\nprint(os.getcwd())                         # pasta atual\nif not os.path.exists(\"backup\"):\n    os.mkdir(\"backup\")\ncaminho = os.path.join(\"backup\", \"notas.txt\")   # backup/notas.txt ou backup\\notas.txt\nfor nome in os.listdir(\".\"):\n    if nome.endswith(\".txt\"):\n        print(nome, os.path.getsize(nome), \"bytes\")\nfor pasta, subpastas, arquivos in os.walk(\".\"):\n    print(pasta, len(arquivos))            # visita todas as subpastas</code></pre><p><code>os.path.join</code> monta caminhos do jeito certo em qualquer sistema (Windows usa \\, Linux e Mac usam /).</p><pre><code>import time, datetime\ninicio = time.time()\n# ... trabalho ...\nprint(f\"Levou {time.time() - inicio:.3f} s\")\nagora = datetime.datetime.now()\nprint(agora.strftime(\"%d/%m/%Y %H:%M\"))</code></pre><p>Programas executados no terminal recebem parâmetros em <code>sys.argv</code>: em <code>python conta.py dados.txt</code>, <code>sys.argv[1]</code> é <code>\"dados.txt\"</code>.</p>"
  }
 ],
 "termos": [
  ["Modo de abertura", "Indica se o arquivo será lido (r), escrito do zero (w) ou acrescentado (a)."],
  ["with", "Bloco que fecha o arquivo automaticamente."],
  ["CSV", "Formato de texto com registros em linhas e campos separados por vírgula ou ponto e vírgula."],
  ["Codificação", "Forma de representar caracteres em bytes, como UTF-8."],
  ["Caminho", "Endereço de um arquivo nas pastas do sistema."],
  ["sys.argv", "Lista com os parâmetros passados ao programa na linha de comando."]
 ],
 "ler": [
  ["Tutorial oficial: leitura e escrita de arquivos", "https://docs.python.org/pt-br/3/tutorial/inputoutput.html#reading-and-writing-files"],
  ["Documentação: os.path", "https://docs.python.org/pt-br/3/library/os.path.html"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "classificar",
   "id": "modos",
   "titulo": "Jogo: que modo de abertura usar?",
   "cats": ["\"r\" (ler)", "\"w\" (escrever do zero)", "\"a\" (acrescentar)"],
   "itens": [
    ["Mostrar na tela a lista de contatos salva ontem", 0],
    ["Somar as vendas registradas num arquivo", 0],
    ["Gerar o relatório do dia, substituindo o de ontem", 1],
    ["Criar a página relatorio.html do zero", 1],
    ["Registrar cada login num arquivo de log, sem perder os anteriores", 2],
    ["Adicionar um novo contato ao fim da agenda", 2]
   ]
  }
 ],
 "lab": {
  "intro": "O console Python do laboratório tem um sistema de arquivos próprio (na memória): dá para criar, escrever e ler arquivos de verdade.",
  "sims": [
   {
    "tipo": "python",
    "titulo": "Console Python: arquivos",
    "instr": "Cada desafio é conferido com várias entradas. Os arquivos são criados na memória do console.",
    "cfg": {
     "id": "py8",
     "inicial": "with open(\"teste.txt\", \"w\") as f:\n    f.write(\"primeira linha\\n\")\n    f.write(\"segunda linha\\n\")\n\nwith open(\"teste.txt\") as f:\n    for linha in f:\n        print(linha.strip())",
     "entrada": "",
     "desafios": [
      {"p": "Leia 3 nomes, grave-os no arquivo <code>nomes.txt</code> (um por linha) e depois leia o arquivo e mostre <b>quantas linhas</b> ele tem.", "ref": "with open(\"nomes.txt\", \"w\") as f:\n    for _ in range(3):\n        f.write(input() + \"\\n\")\nwith open(\"nomes.txt\") as f:\n    print(len(f.readlines()))", "testes": ["Ana\nBia\nCaio"], "exige": ["open\\(", "write", "with"], "dica": "escreva com \"w\" e depois reabra para ler.", "expl": "3 linhas."},
      {"p": "Leia n e depois n linhas <code>produto;preço</code>. Grave tudo em <code>vendas.csv</code>, depois reabra o arquivo, some os preços e mostre o total com 2 casas.", "ref": "n = int(input())\nwith open(\"vendas.csv\", \"w\") as f:\n    for _ in range(n):\n        f.write(input() + \"\\n\")\nt = 0\nwith open(\"vendas.csv\") as f:\n    for linha in f:\n        prod, preco = linha.strip().split(\";\")\n        t += float(preco)\nprint(f\"{t:.2f}\")", "testes": ["3\ncaneta;2.5\ncaderno;18\nlapis;1.25", "1\nmochila;99.9"], "exige": ["split", "open\\("], "dica": "strip, split(\";\") e float no preço.", "expl": "O roteiro: ler, limpar, separar, converter, somar."},
      {"p": "Grave a linha <code>inicio</code> em <code>log.txt</code> com o modo \"w\". Depois leia n e acrescente n linhas lidas com o modo <b>\"a\"</b>. Por fim, mostre o conteúdo do arquivo.", "ref": "with open(\"log.txt\", \"w\") as f:\n    f.write(\"inicio\\n\")\nn = int(input())\nfor _ in range(n):\n    with open(\"log.txt\", \"a\") as f:\n        f.write(input() + \"\\n\")\nwith open(\"log.txt\") as f:\n    print(f.read().strip())", "testes": ["2\nlogin ana\nlogout ana", "0"], "exige": ["\"a\"|'a'"], "dica": "open(\"log.txt\", \"a\") acrescenta sem apagar.", "expl": "O modo \"a\" preserva o que já existe."},
      {"p": "Leia n e depois n linhas <code>nome nota</code>. Gere a string HTML de uma lista <code>&lt;ul&gt;</code> com um <code>&lt;li&gt;nome: nota&lt;/li&gt;</code> por aluno, grave em <code>lista.html</code> e mostre o conteúdo do arquivo (sem quebras de linha extras: tudo numa linha).", "ref": "n = int(input())\nh = \"<ul>\"\nfor _ in range(n):\n    nome, nota = input().split()\n    h += f\"<li>{nome}: {nota}</li>\"\nh += \"</ul>\"\nwith open(\"lista.html\", \"w\") as f:\n    f.write(h)\nwith open(\"lista.html\") as f:\n    print(f.read())", "testes": ["2\nAna 9\nBia 8", "1\nCaio 7.5"], "dica": "monte a string com += e escreva de uma vez.", "expl": "Assim nascem relatórios gerados por programa."},
      {"p": "Use <code>os.path.exists</code> para mostrar <code>False</code> para <code>dados.txt</code>, depois crie o arquivo (vazio) e mostre <code>True</code>. Por fim, mostre o tamanho dele com <code>os.path.getsize</code>.", "ref": "import os\nif os.path.exists(\"dados.txt\"):\n    os.remove(\"dados.txt\")\nprint(os.path.exists(\"dados.txt\"))\nopen(\"dados.txt\", \"w\").close()\nprint(os.path.exists(\"dados.txt\"))\nprint(os.path.getsize(\"dados.txt\"))", "exige": ["os\\.path\\.exists", "getsize"], "dica": "Se o arquivo sobrou de uma execução anterior, apague antes com os.remove.", "expl": "False, True, 0: o arquivo existe, mas está vazio."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "O que acontece com o arquivo?",
    "cfg": {
     "id": "arq8",
     "rotulo": "Situação",
     "medidor": {"nome": "Arquivos sob controle", "ini": 50},
     "itens": [
      {"t": "O programa abre agenda.txt com \"w\" para acrescentar um contato.", "ops": [["Todos os contatos anteriores são apagados", true, "\"w\" recria o arquivo vazio. Para acrescentar, use \"a\"."], ["O contato é acrescentado no fim", false, "Isso seria o modo \"a\"."], ["Dá erro", false, "\"w\" funciona; o problema é o efeito."]]},
      {"t": "open(\"relatorio.txt\") quando o arquivo não existe.", "ops": [["FileNotFoundError", true, "O modo padrão \"r\" exige que o arquivo exista."], ["Cria um arquivo vazio", false, "Isso faz o \"w\" ou o \"a\"."], ["Devolve uma string vazia", false, "Dá erro."]]},
      {"t": "f.write(10) num arquivo de texto.", "ops": [["TypeError: write só aceita strings", true, "Converta: f.write(str(10)) ou f-string."], ["Grava 10", false, "Precisa converter antes."], ["Grava 10 com quebra de linha", false, "write não acrescenta \\n."]]},
      {"t": "Ao ler com for linha in f:, a soma float(linha.split(\";\")[1]) dá erro numa linha vazia no fim do arquivo.", "ops": [["Pular linhas vazias com if not linha.strip(): continue", true, "Linhas vazias não têm o segundo campo."], ["Trocar para o modo \"w\"", false, "Apagaria os dados."], ["Usar read() em vez de for", false, "O problema continuaria."]]},
      {"t": "Montar o caminho \"backup\" + \"/\" + nome no Windows.", "ops": [["Prefira os.path.join(\"backup\", nome)", true, "Funciona em qualquer sistema."], ["É a única forma correta", false, "O join é mais portável."], ["Dá erro sempre", false, "Às vezes funciona, mas não é portável."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Rode o exemplo de arquivos", "ev": "py8:rodou"},
   {"id": "m2", "t": "Cumpra os 5 desafios de arquivos", "ev": "py8:todos"},
   {"id": "m3", "t": "Resolva as situações com arquivos", "ev": "arq8:fim"},
   {"id": "m4", "t": "Acerte todas as situações", "ev": "arq8:perfeito"},
   {"id": "m5", "t": "Escolha os modos de abertura (Explorar)", "ev": "vis:modos"}
  ],
  "guiados": [
   {
    "titulo": "Bytes num arquivo",
    "txt": "<p>Em UTF-8, letras sem acento ocupam 1 byte, letras acentuadas 2 bytes e a quebra de linha (\\n) 1 byte.</p>",
    "passos": [
     {"p": "Quantos bytes tem um arquivo com a linha \"Ana;8\" seguida de \\n?", "r": 6, "dica": "5 caracteres + 1 da quebra.", "expl": "6 bytes."},
     {"p": "E com \"João;9\" seguida de \\n?", "r": 8, "dica": "O ã conta 2 bytes.", "expl": "J, o, a, o, ;, 9 = 6 + 1 a mais do ã + 1 da quebra = 8."}
    ]
   }
  ]
 },
 "fc": [
  ["Modos de abertura principais?", "\"r\" ler, \"w\" escrever do zero, \"a\" acrescentar."],
  ["O que acontece ao abrir um arquivo existente com \"w\"?", "O conteúdo anterior é apagado."],
  ["Vantagem do with?", "Fecha o arquivo automaticamente, mesmo em caso de erro."],
  ["Como ler um arquivo linha a linha?", "for linha in f:"],
  ["Por que usar strip() nas linhas lidas?", "Para tirar o \\n do fim e espaços extras."],
  ["write acrescenta quebra de linha?", "Não: é preciso escrever \"\\n\"."],
  ["Que erro dá abrir para leitura um arquivo inexistente?", "FileNotFoundError."],
  ["O que é CSV?", "Texto com registros em linhas e campos separados por vírgula ou ponto e vírgula."],
  ["Para que serve os.path.join?", "Montar caminhos corretos em qualquer sistema operacional."],
  ["O que faz os.walk?", "Percorre uma pasta e todas as subpastas."],
  ["Como medir o tempo de um trecho?", "time.time() antes e depois, e subtrair."],
  ["O que guarda sys.argv?", "Os parâmetros passados ao programa na linha de comando."]
 ],
 "vf": [
  ["O modo \"a\" apaga o conteúdo anterior do arquivo.", false, "Acrescenta no fim; quem apaga é o \"w\"."],
  ["O modo padrão do open é leitura.", true, "\"r\"."],
  ["Com with, não é preciso chamar close().", true, "O fechamento é automático."],
  ["write aceita números diretamente.", false, "Só strings."],
  ["Cada linha lida com for linha in f termina com \\n (exceto talvez a última).", true, "Por isso o strip()."],
  ["readlines() devolve uma lista com as linhas do arquivo.", true, "Uma string por linha."],
  ["Um programa Python pode gerar arquivos HTML.", true, "Basta escrever as tags num arquivo .html."],
  ["os.path.exists verifica se um arquivo ou pasta existe.", true, "Devolve True ou False."],
  ["Concatenar caminhos com \"/\" é sempre portável entre sistemas.", false, "Prefira os.path.join."],
  ["encoding=\"utf-8\" ajuda a ler e gravar acentos corretamente.", true, "Evita erros de codificação."],
  ["datetime.now().strftime(\"%d/%m/%Y\") mostra a data no formato brasileiro.", true, "Dia/mês/ano."],
  ["sys.argv[0] é o primeiro parâmetro passado pelo usuário.", false, "sys.argv[0] é o nome do programa; o primeiro parâmetro é sys.argv[1]."]
 ],
 "caderno": [
  ["Escreva um programa que grave a tabuada do 7 num arquivo tabuada.txt.", "with open(…, \"w\") e f.write(f\"7 x {i} = {7*i}\\n\") num for."],
  ["Explique a diferença entre os modos r, w e a com um exemplo de cada.", "Ler a agenda; gerar relatório novo; acrescentar ao log."],
  ["Descreva o roteiro para processar um arquivo de dados.", "Ler a linha, strip, split, converter, processar."],
  ["Escreva um programa que leia notas.txt (nome;nota) e mostre o aluno com maior nota.", "Laço guardando o maior e o nome correspondente."],
  ["Como evitar erro com linhas em branco ao processar um arquivo?", "if not linha.strip(): continue."],
  ["Gere um arquivo HTML com uma lista de 3 frutas.", "Escrever <ul> e um <li> por fruta, depois </ul>."],
  ["Escreva um programa que liste os arquivos .py da pasta atual e seus tamanhos.", "for n in os.listdir(\".\"): if n.endswith(\".py\"): print(n, os.path.getsize(n))."],
  ["Mostre a data e a hora atuais no formato 29/11/2026 14:05.", "datetime.datetime.now().strftime(\"%d/%m/%Y %H:%M\")."],
  ["Como medir quanto tempo leva para somar de 1 a 10 milhões?", "time.time() antes e depois do laço."],
  ["O que é sys.argv e como usá-lo?", "Lista de parâmetros; python prog.py arquivo.txt → sys.argv[1] = \"arquivo.txt\"."]
 ],
 "pbl": [
  {
   "titulo": "Agenda que não esquece",
   "cenario": "<p>A agenda de contatos feita no módulo de listas perde tudo quando o programa fecha.</p>",
   "passos": [
    ["Que formato de arquivo usar?", "Texto com nome;telefone por linha (CSV)."],
    ["Quando ler e quando gravar?", "Ler tudo ao iniciar (se o arquivo existir); gravar ao incluir ou ao sair."],
    ["Que modo usar para acrescentar um contato sem regravar tudo?", "\"a\"; para salvar a lista inteira depois de excluir alguém, \"w\"."]
   ]
  },
  {
   "titulo": "Relatório de frequência em HTML",
   "cenario": "<p>A coordenação recebe todo mês um arquivo presencas.csv (aluno;faltas) e quer uma página com os alunos em risco (mais de 15 faltas) destacados.</p>",
   "passos": [
    ["Como ler os dados?", "for linha in f, strip, split(\";\"), int(faltas)."],
    ["Como gerar a página?", "Escrever uma tabela HTML, com uma classe ou cor diferente para quem passar de 15 faltas."],
    ["Como registrar quando o relatório foi gerado?", "Escrever a data com datetime.now().strftime no topo da página."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["open + modo (r, w, a) + encoding; with fecha sozinho.", "Ler: read, readline, for linha in f (+ strip). Escrever: write (só str, com \\n).", "Processar: ler, limpar, separar, converter, acumular; gerar HTML com dados.", "os, os.path, os.walk; time e datetime; sys.argv."]}
 ],
 "glossario": [
  ["Persistência", "Guardar dados para que sobrevivam ao fim do programa."],
  ["Log", "Arquivo com o registro de eventos ao longo do tempo."]
 ]
});
