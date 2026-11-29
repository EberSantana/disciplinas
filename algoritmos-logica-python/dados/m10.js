FSI.modulo({
 "n": 10,
 "unidade": "Unidade 4",
 "nome": "Banco de dados e próximos passos",
 "titulo": "SQL, o módulo sqlite3, consultas com parâmetros e o caminho depois deste curso",
 "duracao": "10 h",
 "resumoCurto": "Quando arquivos de texto não bastam: bancos de dados relacionais, tabelas, linhas e colunas. Comandos SQL (CREATE, INSERT, SELECT, WHERE, ORDER BY, UPDATE, DELETE, GROUP BY e JOIN), o módulo sqlite3 do Python, consultas com parâmetros (?) contra SQL injection e um roteiro de próximos passos.",
 "analogia": {
  "titulo": "O fichário da secretaria",
  "txt": "<p>Um arquivo de texto é um caderno: para achar um aluno, você folheia tudo. Um <b>banco de dados</b> é o fichário da secretaria: gavetas separadas (as <b>tabelas</b>), fichas com os mesmos campos (as <b>colunas</b>) e uma ficha por aluno (as <b>linhas</b>).</p><p>O <b>SQL</b> é o pedido que você entrega à secretária: “me dê as fichas da turma 1INF em ordem alfabética”. Você diz <b>o que</b> quer; ela sabe <b>como</b> procurar.</p>"
 },
 "chave": [
  "Banco relacional: dados em <b>tabelas</b> (linhas e colunas) ligadas por chaves.",
  "<b>DDL</b> define a estrutura (<code>CREATE TABLE</code>, <code>DROP</code>); <b>DML</b> manipula os dados (<code>INSERT</code>, <code>SELECT</code>, <code>UPDATE</code>, <code>DELETE</code>).",
  "<code>SELECT colunas FROM tabela WHERE condição ORDER BY coluna;</code>",
  "<code>UPDATE</code> e <code>DELETE</code> <b>sem WHERE</b> afetam todas as linhas.",
  "<code>GROUP BY</code> com <code>COUNT</code>, <code>SUM</code>, <code>AVG</code> resume grupos; <code>JOIN</code> junta tabelas pela chave.",
  "No Python: <code>import sqlite3</code>, <code>con = sqlite3.connect(\"escola.db\")</code>, <code>cur = con.cursor()</code>, <code>cur.execute(sql)</code>, <code>con.commit()</code>.",
  "<code>cur.fetchall()</code> devolve uma <b>lista de tuplas</b>: tudo o que você já sabe sobre listas vale aqui.",
  "Nunca monte SQL com f-string a partir da entrada do usuário: use <b>parâmetros</b> <code>?</code>, que impedem <b>SQL injection</b>."
 ],
 "objetivos": [
  "Explicar <b>tabela, linha, coluna e chave primária</b>.",
  "Escrever consultas <b>SQL</b> de criação, inserção, consulta, alteração e remoção.",
  "Usar o módulo <b>sqlite3</b> e tratar o resultado como <b>lista de tuplas</b>.",
  "Proteger consultas com <b>parâmetros</b> e planejar os <b>próximos passos</b> de estudo."
 ],
 "licoes": [
  {
   "t": "Conceitos e SQL básico",
   "txt": "<p>Uma tabela <code>aluno</code> com as colunas <code>ra</code>, <code>nome</code>, <code>turma</code> e <code>nota</code>:</p><pre><code>CREATE TABLE aluno (\n  ra    INTEGER PRIMARY KEY,\n  nome  TEXT NOT NULL,\n  turma TEXT,\n  nota  REAL\n);\nINSERT INTO aluno VALUES (101, 'Ana', '1INF', 8.5);\nINSERT INTO aluno (ra, nome, turma) VALUES (102, 'Bruno', '1INF');\n\nSELECT nome, nota FROM aluno WHERE turma = '1INF' ORDER BY nota DESC;\nUPDATE aluno SET nota = 7 WHERE ra = 102;\nDELETE FROM aluno WHERE ra = 102;</code></pre><p>A <b>chave primária</b> (<code>PRIMARY KEY</code>) identifica cada linha sem repetição. Valores que faltam ficam <code>NULL</code>.</p><p>No console abaixo há um banco SQLite de verdade rodando no seu navegador: tudo o que você escrever ali é executado.</p>"
  },
  {
   "t": "Agrupar e juntar tabelas",
   "txt": "<pre><code>-- quantos alunos e média por turma\nSELECT turma, COUNT(*), AVG(nota)\nFROM aluno\nGROUP BY turma;\n\n-- empréstimos com o nome do aluno\nSELECT a.nome, e.livro\nFROM emprestimo e\nJOIN aluno a ON a.ra = e.ra;</code></pre><p><code>GROUP BY</code> junta as linhas com o mesmo valor e aplica funções de agregação a cada grupo. O <code>JOIN</code> liga duas tabelas por uma coluna em comum: a <code>emprestimo</code> guarda só o <code>ra</code>, e o nome vem da tabela <code>aluno</code>. Assim o nome fica gravado num lugar só.</p>",
   "pense": "por que é melhor guardar só o ra no empréstimo, e não o nome do aluno?"
  },
  {
   "t": "Python + SQLite",
   "txt": "<pre><code>import sqlite3\n\ncon = sqlite3.connect(\"escola.db\")     # cria o arquivo se não existir\ncur = con.cursor()\ncur.execute(\"\"\"CREATE TABLE IF NOT EXISTS aluno\n               (ra INTEGER PRIMARY KEY, nome TEXT, nota REAL)\"\"\")\n\nnome = input(\"Nome: \")\nnota = float(input(\"Nota: \"))\ncur.execute(\"INSERT INTO aluno (nome, nota) VALUES (?, ?)\", (nome, nota))\ncon.commit()                             # grava de verdade\n\ncur.execute(\"SELECT nome, nota FROM aluno ORDER BY nota DESC\")\nfor nome, nota in cur.fetchall():        # lista de tuplas\n    print(f\"{nome:10} {nota:5.1f}\")\ncon.close()</code></pre><p>Sem <code>commit()</code>, as alterações se perdem ao fechar. O <code>with con:</code> faz o commit automaticamente (ou desfaz tudo se der erro).</p><p><b>SQL injection</b>: se você fizer <code>f\"SELECT * FROM aluno WHERE nome = '{nome}'\"</code> e alguém digitar <code>' OR '1'='1</code>, a consulta passa a devolver todos os alunos. Com <code>?</code>, o valor é tratado sempre como dado, nunca como parte do comando.</p>"
  },
  {
   "t": "Próximos passos",
   "txt": "<p>Você chegou ao fim do caminho básico: variáveis, decisões, repetições, listas, dicionários, strings, funções, arquivos, objetos e bancos de dados. A partir daqui, escolha uma trilha:</p><ul><li><b>Web</b>: Flask ou Django para sites e APIs.</li><li><b>Dados</b>: pandas, Matplotlib e Jupyter para análise e gráficos.</li><li><b>Automação</b>: scripts para planilhas, arquivos e tarefas repetitivas.</li><li><b>Jogos</b>: pygame.</li><li><b>Boas práticas</b>: ambientes virtuais (<code>venv</code>), <code>pip</code>, Git, testes com <code>pytest</code> e o guia de estilo PEP 8.</li></ul><p>O mais importante é continuar <b>praticando</b>: escolha um problema seu (um controle de gastos, um placar do time, um quiz) e resolva com o que aprendeu.</p>"
  }
 ],
 "termos": [
  ["Tabela", "Conjunto de linhas com as mesmas colunas."],
  ["Chave primária", "Coluna que identifica cada linha sem repetição."],
  ["DDL / DML", "Comandos que definem a estrutura / que manipulam os dados."],
  ["Cursor", "Objeto do sqlite3 que executa comandos e traz resultados."],
  ["commit", "Confirma as alterações no banco."],
  ["SQL injection", "Ataque que insere comandos SQL por meio de uma entrada mal tratada."]
 ],
 "ler": [
  ["Documentação oficial do sqlite3", "https://docs.python.org/pt-br/3/library/sqlite3.html"],
  ["Tutorial de SQL do SQLite", "https://www.sqlite.org/lang.html"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "classificar",
   "id": "ddl-dml",
   "titulo": "DDL ou DML?",
   "cats": ["DDL (estrutura)", "DML (dados)"],
   "itens": [
    ["CREATE TABLE aluno (...)", 0],
    ["DROP TABLE aluno", 0],
    ["ALTER TABLE aluno ADD email TEXT", 0],
    ["INSERT INTO aluno VALUES (...)", 1],
    ["SELECT * FROM aluno", 1],
    ["UPDATE aluno SET nota = 9", 1],
    ["DELETE FROM aluno WHERE ra = 1", 1]
   ]
  },
  {
   "tipo": "sequencia",
   "id": "fluxo-db",
   "titulo": "Do Python ao banco e de volta",
   "atores": ["Programa", "sqlite3", "Arquivo .db"],
   "passos": [
    {"de": 0, "para": 1, "t": "connect(\"escola.db\")", "d": "Abre (ou cria) o banco e devolve a conexão."},
    {"de": 0, "para": 1, "t": "execute(INSERT ..., (?, ?))", "d": "Os valores vão separados do comando."},
    {"de": 1, "para": 2, "t": "commit()", "d": "As alterações são gravadas no arquivo."},
    {"de": 0, "para": 1, "t": "execute(SELECT ...)", "d": "Pede os dados."},
    {"de": 1, "para": 0, "t": "fetchall() → [(…), (…)]", "d": "Volta uma lista de tuplas."}
   ]
  }
 ],
 "lab": {
  "intro": "Pratique SQL num banco real no navegador, processe resultados como listas de tuplas em Python e decida como proteger consultas.",
  "sims": [
   {
    "tipo": "sql",
    "titulo": "Console SQL: a escola",
    "instr": "Clique numa tabela para ver as colunas. Rode comandos e cumpra os desafios.",
    "cfg": {
     "id": "sq10",
     "setup": "CREATE TABLE aluno (ra INTEGER PRIMARY KEY, nome TEXT NOT NULL, turma TEXT, nota REAL);\nCREATE TABLE emprestimo (id INTEGER PRIMARY KEY, ra INTEGER REFERENCES aluno(ra), livro TEXT, devolvido INTEGER DEFAULT 0);\nINSERT INTO aluno VALUES (101,'Ana','1INF',8.5),(102,'Bruno','1INF',6.0),(103,'Carla','2DS',9.5),(104,'Davi','2DS',5.5),(105,'Elisa','1INF',7.0),(106,'Fábio','2DS',8.0);\nINSERT INTO emprestimo VALUES (1,101,'Dom Casmurro',1),(2,101,'1984',0),(3,103,'A Hora da Estrela',0),(4,104,'O Alienista',1),(5,105,'1984',0);",
     "inicial": "SELECT * FROM aluno;",
     "desafios": [
      {"p": "Mostre <b>nome e nota</b> dos alunos da turma <b>1INF</b>.", "ref": "SELECT nome, nota FROM aluno WHERE turma = '1INF';", "dica": "WHERE turma = '1INF'", "expl": "Texto vai entre aspas simples."},
      {"p": "Mostre <b>nome e nota</b> de todos, da <b>maior para a menor nota</b>.", "ref": "SELECT nome, nota FROM aluno ORDER BY nota DESC;", "dica": "ORDER BY nota DESC", "expl": "DESC = decrescente."},
      {"p": "Mostre os <b>nomes</b> dos alunos com nota <b>maior ou igual a 7</b>.", "ref": "SELECT nome FROM aluno WHERE nota >= 7;", "dica": "WHERE nota >= 7", "expl": "Os operadores de comparação são os mesmos do Python (com = no lugar de ==)."},
      {"p": "Mostre a <b>turma</b>, a <b>quantidade</b> de alunos e a <b>média</b> de cada turma.", "ref": "SELECT turma, COUNT(*), AVG(nota) FROM aluno GROUP BY turma;", "dica": "GROUP BY turma", "expl": "Uma linha por grupo."},
      {"p": "Mostre o <b>nome do aluno</b> e o <b>livro</b> de cada empréstimo.", "ref": "SELECT a.nome, e.livro FROM emprestimo e JOIN aluno a ON a.ra = e.ra;", "dica": "JOIN aluno a ON a.ra = e.ra", "expl": "O JOIN usa a coluna em comum, ra."},
      {"p": "Mostre os <b>livros ainda não devolvidos</b> (devolvido = 0).", "ref": "SELECT livro FROM emprestimo WHERE devolvido = 0;", "dica": "WHERE devolvido = 0", "expl": "SQLite guarda verdadeiro/falso como 1/0."}
     ]
    }
   },
   {
    "tipo": "python",
    "titulo": "Console Python: resultados como listas de tuplas",
    "instr": "O que o fetchall() devolve é uma lista de tuplas. Aqui você processa esses resultados.",
    "cfg": {
     "id": "py10",
     "inicial": "linhas = [(\"Ana\", \"1INF\", 8.5), (\"Bruno\", \"1INF\", 6.0), (\"Carla\", \"2DS\", 9.5)]\nfor nome, turma, nota in linhas:\n    print(nome, nota)",
     "entrada": "",
     "desafios": [
      {"p": "Leia linhas <code>nome;turma;nota</code> até <code>FIM</code>, guarde numa lista de tuplas (como o fetchall devolveria) e mostre os <b>nomes</b> com nota maior ou igual a 7, um por linha.", "ref": "linhas = []\nwhile True:\n    l = input()\n    if l == \"FIM\":\n        break\n    n, t, v = l.split(\";\")\n    linhas.append((n, t, float(v)))\nfor nome, turma, nota in linhas:\n    if nota >= 7:\n        print(nome)", "testes": ["Ana;1INF;8.5\nBruno;1INF;6\nCarla;2DS;9.5\nFIM", "Ze;2DS;7\nFIM"], "exige": ["for", "append"], "dica": "for nome, turma, nota in linhas: if nota >= 7: print(nome)", "expl": "Desempacotar a tupla deixa o código legível."},
      {"p": "Com a mesma entrada (<code>nome;turma;nota</code> até <code>FIM</code>), mostre a <b>média</b> de cada turma no formato <code>turma: média</code> (1 casa), em ordem alfabética de turma.", "ref": "soma = {}\nqtd = {}\nwhile True:\n    l = input()\n    if l == \"FIM\":\n        break\n    n, t, v = l.split(\";\")\n    soma[t] = soma.get(t, 0) + float(v)\n    qtd[t] = qtd.get(t, 0) + 1\nfor t in sorted(soma):\n    print(f\"{t}: {soma[t] / qtd[t]:.1f}\")", "testes": ["Ana;1INF;8.5\nBruno;1INF;6\nCarla;2DS;9.5\nDavi;2DS;5.5\nElisa;1INF;7\nFIM", "Ze;3A;4\nFIM"], "exige": ["for"], "dica": "use dicionários para somar e contar por turma.", "expl": "É o GROUP BY feito à mão em Python."},
      {"p": "Leia linhas no formato <code>nome;nota</code> até <code>FIM</code>, guarde como lista de tuplas e mostre o <b>nome com a maior nota</b>.", "ref": "linhas = []\nwhile True:\n    l = input()\n    if l == \"FIM\":\n        break\n    n, v = l.split(\";\")\n    linhas.append((n, float(v)))\nprint(max(linhas, key=lambda t: t[1])[0])", "testes": ["Ana;8\nBia;9.5\nCaio;7\nFIM", "Ze;5\nFIM"], "exige": ["append"], "dica": "max(linhas, key=lambda t: t[1])", "expl": "key escolhe o critério de comparação."},
      {"p": "Leia um nome e mostre a <b>tupla de parâmetros</b> que você passaria para <code>execute(\"SELECT * FROM aluno WHERE nome = ?\", ...)</code>, usando <code>print(repr(params))</code>.", "ref": "nome = input()\nparams = (nome,)\nprint(repr(params))", "testes": ["Ana", "' OR '1'='1"], "exige": ["\\(\\s*nome\\s*,\\s*\\)"], "dica": "uma tupla de um elemento precisa da vírgula: (nome,)", "expl": "Mesmo um texto malicioso vira apenas um valor dentro da tupla."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Decisões com banco de dados",
    "cfg": {
     "id": "db10",
     "rotulo": "Situação",
     "medidor": {"nome": "Segurança dos dados", "ini": 50},
     "itens": [
      {"t": "Você vai buscar um aluno pelo nome digitado no formulário.", "ops": [["cur.execute(\"SELECT * FROM aluno WHERE nome = ?\", (nome,))", true, "Parâmetros impedem SQL injection."], ["cur.execute(f\"SELECT * FROM aluno WHERE nome = '{nome}'\")", false, "Quem digitar ' OR '1'='1 recebe todos os alunos."], ["Apagar as aspas digitadas e montar com +", false, "Filtragem manual sempre deixa brechas."]]},
      {"t": "Você rodou UPDATE aluno SET nota = 10 e esqueceu o WHERE.", "ops": [["Todas as notas viraram 10", true, "Sem WHERE, a alteração vale para todas as linhas."], ["Só a primeira linha mudou", false, "Mudam todas."], ["O SQLite recusa o comando", false, "O comando é válido."]]},
      {"t": "O programa insere dados, mas ao abrir de novo eles sumiram.", "ops": [["Faltou con.commit()", true, "Sem commit, as alterações não são gravadas."], ["O arquivo .db é somente leitura sempre", false, "Não é esse o caso."], ["Faltou fetchall()", false, "fetchall só lê resultados."]]},
      {"t": "Guardar 50 mil vendas e consultar por data, cliente e produto.", "ops": [["Banco de dados", true, "Consultas, filtros e integridade ficam muito mais fáceis."], ["Um arquivo .txt por venda", false, "Impossível de consultar bem."], ["Uma lista no código", false, "Os dados se perdem ao fechar o programa."]]},
      {"t": "Quer o nome do aluno em cada empréstimo sem repetir o nome na tabela emprestimo.", "ops": [["JOIN pela coluna ra", true, "O nome fica num só lugar e é buscado quando precisa."], ["Copiar o nome para cada empréstimo", false, "Se o nome mudar, fica inconsistente."], ["GROUP BY livro", false, "Agrupa, mas não traz o nome."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Rode uma consulta no console SQL", "ev": "sq10:rodou"},
   {"id": "m2", "t": "Cumpra os desafios de SQL", "ev": "sq10:todos"},
   {"id": "m3", "t": "Cumpra os desafios com listas de tuplas", "ev": "py10:todos"},
   {"id": "m4", "t": "Classifique DDL e DML", "ev": "vis:ddl-dml"},
   {"id": "m5", "t": "Decida com segurança nos cenários", "ev": "db10:fim"}
  ],
  "guiados": [
   {
    "titulo": "Contando linhas",
    "txt": "<p>Na tabela aluno do console há 6 alunos: Ana 8.5, Bruno 6.0 e Elisa 7.0 na 1INF; Carla 9.5, Davi 5.5 e Fábio 8.0 na 2DS.</p>",
    "passos": [
     {"p": "Quantas linhas devolve SELECT * FROM aluno WHERE nota >= 7?", "r": 4, "dica": "Conte as notas 7 ou mais.", "expl": "Ana, Elisa, Carla e Fábio."},
     {"p": "Qual a média da 2DS (1 casa)?", "r": 7.7, "dica": "(9.5 + 5.5 + 8.0) / 3", "expl": "23 / 3 ≈ 7.7."}
    ]
   }
  ]
 },
 "fc": [
  ["O que é uma tabela?", "Conjunto de linhas com as mesmas colunas."],
  ["Para que serve a chave primária?", "Identificar cada linha sem repetição."],
  ["DDL × DML?", "DDL define a estrutura (CREATE); DML manipula os dados (INSERT, SELECT...)."],
  ["Estrutura do SELECT?", "SELECT colunas FROM tabela WHERE condição ORDER BY coluna."],
  ["O que faz GROUP BY?", "Agrupa linhas com o mesmo valor para aplicar COUNT, SUM, AVG."],
  ["Para que serve o JOIN?", "Juntar tabelas por uma coluna em comum."],
  ["Como conectar ao SQLite no Python?", "con = sqlite3.connect(\"arquivo.db\")."],
  ["O que fetchall() devolve?", "Uma lista de tuplas."],
  ["Para que serve commit()?", "Gravar as alterações no banco."],
  ["Como evitar SQL injection?", "Usando parâmetros ? com uma tupla de valores."],
  ["Por que (nome,) tem vírgula?", "Sem ela não é tupla, só um valor entre parênteses."],
  ["Três trilhas depois deste curso?", "Web (Flask/Django), dados (pandas) e automação, entre outras."]
 ],
 "vf": [
  ["SQL é uma linguagem declarativa: você diz o que quer, não como buscar.", true, "O banco decide como executar."],
  ["DELETE FROM aluno sem WHERE apaga só a primeira linha.", false, "Apaga todas as linhas."],
  ["fetchall() devolve uma lista de tuplas.", true, "Cada tupla é uma linha."],
  ["Sem commit(), um INSERT fica gravado mesmo assim ao fechar.", false, "As alterações se perdem."],
  ["Montar SQL com f-string a partir da entrada do usuário é seguro.", false, "Abre espaço para SQL injection."],
  ["CREATE TABLE é um comando DDL.", true, "Define estrutura."],
  ["Duas linhas podem ter a mesma chave primária.", false, "A chave primária é única."],
  ["GROUP BY devolve uma linha por grupo.", true, "E as agregações por grupo."],
  ["O módulo sqlite3 precisa ser instalado com pip.", false, "Faz parte da biblioteca padrão."],
  ["JOIN permite guardar o nome do aluno num só lugar.", true, "Evita repetição e inconsistência."],
  ["ORDER BY nota DESC ordena da maior para a menor nota.", true, "DESC = decrescente."],
  ["Depois do básico, praticar com problemas próprios é um bom caminho.", true, "Projetos reais consolidam o aprendizado."]
 ],
 "caderno": [
  ["Crie a tabela produto (id, nome, preco, estoque) em SQL.", "CREATE TABLE produto (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, preco REAL, estoque INTEGER);"],
  ["Escreva o INSERT de três produtos.", "INSERT INTO produto (nome, preco, estoque) VALUES ('Caderno', 18, 10), (...), (...);"],
  ["Liste os produtos com estoque zero.", "SELECT nome FROM produto WHERE estoque = 0;"],
  ["Aumente em 10% o preço de todos os cadernos.", "UPDATE produto SET preco = preco * 1.1 WHERE nome = 'Caderno';"],
  ["Explique a diferença entre arquivo de texto e banco de dados.", "O banco organiza em tabelas, permite consultas, filtros, integridade e acesso concorrente."],
  ["Escreva o código Python que insere um produto lido do teclado com parâmetros.", "cur.execute(\"INSERT INTO produto (nome, preco) VALUES (?, ?)\", (nome, preco)); con.commit()"],
  ["Mostre como percorrer o resultado de fetchall() desempacotando as colunas.", "for nome, preco in cur.fetchall(): print(nome, preco)"],
  ["Explique SQL injection com um exemplo.", "Digitar ' OR '1'='1 numa consulta montada com texto faz a condição ser sempre verdadeira."],
  ["Por que usar with con:?", "Faz commit automático ou desfaz tudo se houver erro."],
  ["Escolha uma trilha de próximos passos e escreva um mini projeto para ela.", "Ex.: dados: analisar notas da turma com pandas e gerar um gráfico."]
 ],
 "pbl": [
  {
   "titulo": "Biblioteca da escola com banco de dados",
   "cenario": "<p>O controle de empréstimos da biblioteca está num caderno e se perdem livros. Você vai propor um sistema em Python com SQLite.</p>",
   "passos": [
    ["Que tabelas?", "aluno (ra, nome, turma), livro (id, titulo, autor), emprestimo (id, ra, livro_id, data, devolvido)."],
    ["Que consultas são essenciais?", "Livros emprestados agora (JOIN com devolvido = 0), histórico de um aluno, livros mais emprestados (GROUP BY)."],
    ["Como proteger o sistema?", "Parâmetros ? em todas as consultas; commit após cada operação; backup do arquivo .db."]
   ]
  },
  {
   "titulo": "Seu próximo projeto",
   "cenario": "<p>Ao final do curso, cada estudante deve propor um projeto pessoal que use pelo menos três assuntos estudados.</p>",
   "passos": [
    ["Que problema real resolver?", "Ex.: controle de gastos, placar de campeonato, quiz de estudo."],
    ["Que assuntos usar?", "Ex.: funções, dicionários e banco de dados; ou classes e arquivos."],
    ["Como planejar?", "Entradas e saídas, dados a guardar, funções principais, testes com exemplos e uma data de entrega."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Tabelas, linhas, colunas e chave primária; DDL × DML.", "SELECT … WHERE … ORDER BY; UPDATE/DELETE sempre com WHERE; GROUP BY e JOIN.", "sqlite3: connect, cursor, execute, commit, fetchall (lista de tuplas).", "Parâmetros ? contra SQL injection; continue praticando com projetos próprios."]}
 ],
 "glossario": [
  ["NULL", "Ausência de valor numa coluna."],
  ["Agregação", "Função que resume várias linhas: COUNT, SUM, AVG, MIN, MAX."]
 ]
});
