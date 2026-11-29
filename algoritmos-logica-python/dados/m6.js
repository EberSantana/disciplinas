FSI.modulo({
 "n": 6,
 "unidade": "Unidade 2",
 "nome": "Trabalhando com strings",
 "titulo": "Verificar, contar, pesquisar, separar, substituir, limpar, validar, formatar e o jogo da forca",
 "duracao": "10 h",
 "resumoCurto": "Os métodos de string mais úteis: startswith, endswith, count, find, split, join, replace, strip, upper/lower, isdigit e companhia; formatação de textos e números com f-strings; e um projeto completo: o jogo da forca.",
 "analogia": {
  "titulo": "A caixa de ferramentas do texto",
  "txt": "<p>Um texto é como uma fita de letras. Às vezes você precisa saber se ela começa com certa palavra, contar quantas vezes aparece uma letra, cortar em pedaços nos espaços, trocar um trecho por outro ou aparar as pontas.</p><p>O Python traz uma caixa de ferramentas pronta para isso: os <b>métodos de string</b>. Como as strings não podem ser alteradas, cada ferramenta devolve uma <b>fita nova</b>; a original continua intacta.</p>"
 },
 "chave": [
  "Strings são <b>imutáveis</b>: os métodos devolvem uma string nova. Guarde o resultado: <code>nome = nome.strip()</code>.",
  "Verificar: <code>in</code>, <code>startswith()</code>, <code>endswith()</code>. Contar: <code>count()</code>.",
  "Pesquisar: <code>find()</code> (devolve −1 se não achar), <code>rfind()</code> (do fim), <code>index()</code> (erro se não achar).",
  "Separar e juntar: <code>\"a,b,c\".split(\",\")</code> → lista; <code>\"-\".join(lista)</code> → string.",
  "Substituir e limpar: <code>replace(velho, novo)</code>, <code>strip()</code>, <code>lstrip()</code>, <code>rstrip()</code>; caixa: <code>upper()</code>, <code>lower()</code>, <code>title()</code>, <code>capitalize()</code>.",
  "Validar conteúdo: <code>isdigit()</code>, <code>isalpha()</code>, <code>isalnum()</code>, <code>isspace()</code>, <code>isupper()</code>, <code>islower()</code>.",
  "Formatar com <b>f-strings</b>: <code>f\"{preco:.2f}\"</code> (2 casas), <code>f\"{nome:&gt;10}\"</code> (alinhar à direita), <code>f\"{n:05d}\"</code> (zeros à esquerda), <code>f\"{x:,.2f}\"</code> (milhar).",
  "Posicionar: <code>center()</code>, <code>ljust()</code>, <code>rjust()</code> para montar tabelas em texto."
 ],
 "objetivos": [
  "Pesquisar, contar e verificar <b>trechos de texto</b>.",
  "Separar, juntar, substituir e <b>limpar</b> strings.",
  "<b>Validar</b> entradas pelo tipo de conteúdo.",
  "<b>Formatar</b> números e textos e construir o jogo da forca."
 ],
 "licoes": [
  {
   "t": "Verificar, contar e pesquisar",
   "txt": "<pre><code>email = \"ana.souza@escola.edu.br\"\nprint(\"@\" in email)                  # True\nprint(email.endswith(\".edu.br\"))     # True\nprint(email.count(\".\"))               # 3\nprint(email.find(\"@\"))                # 9\nprint(email.find(\"#\"))                # -1\nusuario = email[:email.find(\"@\")]     # ana.souza</code></pre><p><code>find</code> devolve a <b>posição</b> da primeira ocorrência, ou −1. Combinado com fatias, extrai partes do texto. <code>rfind</code> busca a última ocorrência (útil para pegar a extensão de um arquivo: <code>nome[nome.rfind(\".\"):]</code>).</p><p>Atenção: as buscas diferenciam maiúsculas de minúsculas. Para ignorar, compare tudo em minúsculas: <code>texto.lower().count(\"python\")</code>.</p>"
  },
  {
   "t": "Separar, juntar, substituir e limpar",
   "txt": "<pre><code>linha = \"  Ana;17;Tobias Barreto  \"\npartes = linha.strip().split(\";\")   # ['Ana', '17', 'Tobias Barreto']\nnome, idade, cidade = partes\nprint(\" | \".join(partes))           # Ana | 17 | Tobias Barreto\nprint(\"1,5\".replace(\",\", \".\"))     # 1.5\nprint(\"python\".upper())            # PYTHON\nprint(\"ana souza\".title())         # Ana Souza</code></pre><p><code>split()</code> sem argumento separa por espaços (de qualquer tamanho). É a base para ler dados de arquivos CSV e linhas digitadas pelo usuário.</p><p>Um uso prático: aceitar número com vírgula: <code>float(input().replace(\",\", \".\"))</code>.</p>",
   "pense": "qual a diferença entre \"a  b\".split() e \"a  b\".split(\" \")?"
  },
  {
   "t": "Validar e formatar",
   "txt": "<p>Os métodos <code>is…()</code> respondem True ou False sobre <b>todo</b> o conteúdo:</p><pre><code>cep = input(\"CEP (só números): \")\nwhile not (cep.isdigit() and len(cep) == 8):\n    cep = input(\"CEP inválido. Digite 8 números: \")</code></pre><p>Para mostrar números do jeito certo, use <b>f-strings</b>:</p><pre><code>preco = 1234.5\nprint(f\"Preço: R$ {preco:.2f}\")       # Preço: R$ 1234.50\nprint(f\"{preco:,.2f}\")                 # 1,234.50\nprint(f\"{7:03d}\")                      # 007\nprint(f\"|{'Ana':&lt;6}|{'Bia':&gt;6}|\")      # |Ana   |   Bia|</code></pre><p>O padrão americano usa vírgula para milhar e ponto para decimal. Para o formato brasileiro, um truque é trocar os separadores: <code>f\"{v:,.2f}\".replace(\",\", \"X\").replace(\".\", \",\").replace(\"X\", \".\")</code> → <code>1.234,50</code>.</p>"
  },
  {
   "t": "Projeto: o jogo da forca",
   "txt": "<p>A forca junta quase tudo o que você aprendeu até aqui:</p><pre><code>palavra = \"python\"\nacertos = \"\"\nerros = 0\nwhile erros &lt; 6:\n    mascara = \"\"\n    for letra in palavra:\n        mascara += letra if letra in acertos else \"_\"\n    print(mascara)\n    if \"_\" not in mascara:\n        print(\"Você ganhou!\")\n        break\n    tentativa = input(\"Letra: \").lower().strip()\n    if tentativa in palavra:\n        acertos += tentativa\n    else:\n        erros += 1\n        print(\"Erros:\", erros)\nelse:\n    print(\"Enforcado! A palavra era\", palavra)</code></pre><p>Repare no <b>else do while</b>: ele roda quando o laço termina sem <code>break</code> (aqui, quando os erros chegam a 6). Melhorias para você fazer: sortear a palavra de uma lista (<code>random.choice</code>, no módulo 7), não aceitar letras repetidas e desenhar o boneco.</p>"
  }
 ],
 "termos": [
  ["Método", "Função ligada a um valor, chamada com ponto: texto.upper()."],
  ["split", "Divide uma string numa lista de partes."],
  ["join", "Junta uma lista de strings usando um separador."],
  ["strip", "Remove espaços (e quebras de linha) das pontas."],
  ["f-string", "String com f na frente que aceita expressões entre chaves."],
  ["Máscara", "Versão da palavra com as letras escondidas, como p_th_n."]
 ],
 "ler": [
  ["Documentação: métodos de string", "https://docs.python.org/pt-br/3/library/stdtypes.html#string-methods"],
  ["Documentação: minilinguagem de formatação", "https://docs.python.org/pt-br/3/library/string.html#format-specification-mini-language"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "classificar",
   "id": "metodos",
   "titulo": "Jogo: o que este método devolve?",
   "cats": ["Número", "Lógico (True/False)", "String", "Lista"],
   "itens": [
    ["\"banana\".count(\"a\")", 0],
    ["\"banana\".find(\"n\")", 0],
    ["\"123\".isdigit()", 1],
    ["\"aula\".startswith(\"au\")", 1],
    ["\"  oi \".strip()", 2],
    ["\"-\".join([\"a\", \"b\"])", 2],
    ["\"a b c\".split()", 3],
    ["\"1;2\".split(\";\")", 3]
   ]
  }
 ],
 "lab": {
  "intro": "Programe tratamento de textos com testes automáticos, descubra o resultado de cada método e jogue a forca no console.",
  "sims": [
   {
    "tipo": "python",
    "titulo": "Console Python: strings",
    "instr": "Cada desafio é testado com várias entradas.",
    "cfg": {
     "id": "py6",
     "inicial": "frase = input()\nprint(frase.upper())\nprint(frase.count(\"a\"))\nprint(frase.split())",
     "entrada": "a casa amarela",
     "desafios": [
      {"p": "Leia uma frase e mostre quantas <b>vogais</b> ela tem (maiúsculas ou minúsculas, sem acento).", "ref": "f = input().lower()\nc = 0\nfor letra in f:\n    if letra in \"aeiou\":\n        c += 1\nprint(c)", "testes": ["Programar em Python", "AEIOU", "xyz"], "dica": "converta para minúsculas e teste letra in \"aeiou\".", "expl": "lower() evita tratar A e a separadamente."},
      {"p": "Leia um nome completo e mostre as <b>iniciais</b> em maiúsculas, juntas (ex.: <code>ana maria souza</code> → <code>AMS</code>).", "ref": "partes = input().split()\nprint(\"\".join(p[0].upper() for p in partes))", "testes": ["ana maria souza", "Joao Silva", "pedro"], "exige": ["split"], "dica": "split() e pegue p[0] de cada parte.", "expl": "split separa as palavras; join junta as letras."},
      {"p": "Leia um preço que pode vir com vírgula (ex.: <code>12,5</code>) e mostre-o no formato <code>R$ 12.50</code> (duas casas).", "ref": "v = float(input().replace(\",\", \".\"))\nprint(f\"R$ {v:.2f}\")", "testes": ["12,5", "3", "1234,567"], "exige": ["replace"], "dica": "replace(\",\", \".\") e depois f\"{v:.2f}\".", "expl": "f-string com :.2f arredonda para 2 casas."},
      {"p": "Leia uma palavra e mostre <code>sim</code> se ela for um <b>palíndromo</b> (lê-se igual de trás para frente, ignorando maiúsculas) ou <code>nao</code>.", "ref": "p = input().strip().lower()\nprint(\"sim\" if p == p[::-1] else \"nao\")", "testes": ["Arara", "python", "Ovo", "a"], "dica": "p[::-1] inverte a string.", "expl": "A fatia com passo −1 percorre de trás para frente."},
      {"p": "Forca: leia a palavra secreta e depois uma string com as letras já tentadas. Mostre a <b>máscara</b>: cada letra da palavra aparece se já foi tentada; senão, <code>_</code>.", "ref": "palavra = input()\ntentadas = input()\nm = \"\"\nfor l in palavra:\n    m += l if l in tentadas else \"_\"\nprint(m)", "testes": ["python\npyo", "banana\na", "casa\nxyz", "ola\nalo"], "exige": ["for"], "dica": "percorra a palavra e monte a máscara letra a letra.", "expl": "É o coração do jogo da forca."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "O que o Python mostra?",
    "cfg": {
     "id": "str6",
     "rotulo": "Comando",
     "medidor": {"nome": "Domínio de strings", "ini": 50},
     "itens": [
      {"t": "print(\"Mississippi\".count(\"ss\"))", "ops": [["2", true, "\"ss\" aparece em Mi-ss-i-ss-ippi."], ["4", false, "count conta o trecho \"ss\", não cada s."], ["1", false, "Há duas ocorrências."]]},
      {"t": "print(\"banana\".find(\"x\"))", "ops": [["-1", true, "find devolve −1 quando não acha."], ["Erro", false, "Quem dá erro é index()."], ["0", false, "0 seria a posição do início."]]},
      {"t": "s = \"aula\"\ns.upper()\nprint(s)", "ops": [["aula", true, "Strings são imutáveis; o resultado de upper() não foi guardado."], ["AULA", false, "Faltou s = s.upper()."], ["Erro", false, "É válido."]]},
      {"t": "print(\"2026-11-29\".split(\"-\"))", "ops": [["['2026', '11', '29']", true, "split devolve uma lista de strings."], ["[2026, 11, 29]", false, "Os pedaços continuam sendo texto."], ["2026 11 29", false, "Devolve lista, não texto."]]},
      {"t": "print(f\"{3.14159:.2f}\")", "ops": [["3.14", true, ":.2f mostra 2 casas decimais."], ["3.1", false, "São 2 casas."], ["3.14159", false, "A formatação arredonda."]]},
      {"t": "print(\"12a\".isdigit())", "ops": [["False", true, "Todos os caracteres precisam ser dígitos."], ["True", false, "O a não é dígito."], ["12", false, "isdigit devolve True ou False."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Rode um programa com strings", "ev": "py6:rodou"},
   {"id": "m2", "t": "Cumpra os 5 desafios de strings", "ev": "py6:todos"},
   {"id": "m3", "t": "Acerte o que o Python mostra", "ev": "str6:fim"},
   {"id": "m4", "t": "Acerte todos sem errar", "ev": "str6:perfeito"},
   {"id": "m5", "t": "Classifique os retornos dos métodos (Explorar)", "ev": "vis:metodos"}
  ],
  "guiados": [
   {
    "titulo": "Posições no texto",
    "txt": "<p>s = \"aluno@ifs.edu.br\"</p>",
    "passos": [
     {"p": "Quanto vale s.find(\"@\")?", "r": 5, "dica": "a-l-u-n-o ocupam as posições 0 a 4.", "expl": "5."},
     {"p": "Quanto vale s.count(\".\")?", "r": 2, "dica": "Conte os pontos.", "expl": "2."},
     {"p": "Quantos caracteres tem s?", "r": 16, "dica": "len(s).", "expl": "16."}
    ]
   }
  ]
 },
 "fc": [
  ["Strings são mutáveis?", "Não: os métodos devolvem uma string nova."],
  ["find × index?", "find devolve −1 se não achar; index dá erro."],
  ["O que faz split()?", "Divide a string numa lista de partes (por espaços, se não houver argumento)."],
  ["O que faz \"-\".join(l)?", "Junta as strings da lista l com - entre elas."],
  ["O que faz strip()?", "Remove espaços e quebras de linha das pontas."],
  ["Como trocar vírgula por ponto?", "s.replace(\",\", \".\")."],
  ["Como saber se uma string só tem dígitos?", "s.isdigit()."],
  ["Como mostrar 2 casas decimais?", "f\"{x:.2f}\"."],
  ["Como mostrar um número com 5 dígitos e zeros à esquerda?", "f\"{n:05d}\"."],
  ["Como inverter uma string?", "s[::-1]."],
  ["Para que serve o else de um while?", "Executa quando o laço termina sem break."],
  ["Como comparar textos ignorando maiúsculas?", "Converter os dois com lower() (ou upper())."]
 ],
 "vf": [
  ["\"Python\".lower() altera a variável original.", false, "Devolve uma nova string."],
  ["\"banana\".count(\"a\") vale 3.", true, "Três letras a."],
  ["\"abc\".find(\"z\") dá erro.", false, "Devolve −1."],
  ["\"a,b,,c\".split(\",\") gera uma lista com 4 elementos.", true, "['a', 'b', '', 'c']."],
  ["\" \".join([\"oi\", \"tchau\"]) resulta em \"oi tchau\".", true, "Junta com um espaço."],
  ["\"123\".isdigit() é True.", true, "Todos são dígitos."],
  ["\"12.5\".isdigit() é True.", false, "O ponto não é dígito."],
  ["f\"{2.5:.2f}\" resulta em \"2.50\".", true, "Duas casas decimais."],
  ["\"Ana\".startswith(\"a\") é True.", false, "Diferencia maiúsculas: A ≠ a."],
  ["\"python\"[::-1] resulta em \"nohtyp\".", true, "Fatia com passo −1."],
  ["replace troca apenas a primeira ocorrência, por padrão.", false, "Troca todas (a menos que se informe a quantidade)."],
  ["No jogo da forca, a máscara mostra _ para as letras ainda não tentadas.", true, "É a lógica da máscara."]
 ],
 "caderno": [
  ["Para s = \"Programação em Python\", escreva s.upper(), s.count(\"o\"), s.find(\"em\"), s.split().", "PROGRAMAÇÃO EM PYTHON; 3; 12; ['Programação', 'em', 'Python']."],
  ["Escreva um programa que leia um e-mail e mostre o usuário e o domínio separados.", "u = e[:e.find(\"@\")]; d = e[e.find(\"@\") + 1:]"],
  ["Escreva a validação de um CPF digitado só com números (11 dígitos).", "while not (cpf.isdigit() and len(cpf) == 11): pedir de novo."],
  ["Formate 1234567.891 com milhar e 2 casas no padrão americano e no brasileiro.", "1,234,567.89 e 1.234.567,89."],
  ["Explique por que s.upper() sozinho não muda s.", "Strings são imutáveis; é preciso guardar: s = s.upper()."],
  ["Escreva um programa que conte quantas palavras uma frase tem.", "print(len(frase.split()))"],
  ["Monte uma tabela de 3 produtos com nome alinhado à esquerda e preço à direita com f-strings.", "f\"{nome:<12}{preco:>8.2f}\""],
  ["Como extrair a extensão de \"relatorio.final.pdf\"?", "nome[nome.rfind(\".\") + 1:] → pdf."],
  ["Liste três melhorias para o jogo da forca.", "Sortear palavra, não aceitar letras repetidas, desenhar o boneco, mostrar letras erradas."],
  ["Qual a diferença entre \"a  b\".split() e \"a  b\".split(\" \")?", "O primeiro dá ['a', 'b']; o segundo dá ['a', '', 'b']."]
 ],
 "pbl": [
  {
   "titulo": "Limpando a lista de inscritos",
   "cenario": "<p>A planilha de inscritos na feira veio bagunçada: nomes com espaços sobrando, tudo em maiúsculas, telefones com parênteses e traços.</p>",
   "passos": [
    ["Como padronizar os nomes?", "nome.strip().title()."],
    ["Como deixar só os dígitos do telefone?", "Montar uma nova string só com os caracteres que isdigit(), ou usar replace para cada símbolo."],
    ["Como validar o telefone?", "Depois de limpo, verificar se tem 10 ou 11 dígitos."]
   ]
  },
  {
   "titulo": "Forca da turma",
   "cenario": "<p>A turma quer uma forca com palavras de informática para a semana de recepção dos calouros.</p>",
   "passos": [
    ["Como guardar as palavras?", "Numa lista; sortear com random.choice (módulo 7)."],
    ["Como impedir que a mesma letra conte duas vezes?", "Guardar as letras já tentadas e avisar se repetir."],
    ["Como mostrar o resultado final?", "Mensagem de vitória (sem _ na máscara) ou derrota no else do while."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Strings imutáveis: guarde o resultado dos métodos.", "in, startswith, endswith, count, find/rfind/index.", "split, join, replace, strip, upper/lower/title; is…() para validar.", "f-strings: :.2f, :05d, :<10, :>10, :,; o jogo da forca une tudo."]}
 ],
 "glossario": [
  ["Imutável", "Que não pode ser alterado depois de criado."],
  ["Palíndromo", "Palavra que se lê igual nos dois sentidos, como arara."]
 ]
});
