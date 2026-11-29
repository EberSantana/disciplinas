FSI.modulo({
 "n": 9,
 "unidade": "Unidade 4",
 "nome": "Classes e objetos",
 "titulo": "Objetos do mundo real, atributos e métodos, objetos como parâmetro, o exemplo do banco e herança",
 "duracao": "10 h",
 "resumoCurto": "Introdução à orientação a objetos: classes como moldes e objetos como instâncias, o método __init__ e o self, atributos e métodos, __str__, objetos passados como parâmetro, um sistema de contas bancárias, herança com super() e uma classe que controla uma lista (a agenda).",
 "analogia": {
  "titulo": "A forma de bolo e os bolos",
  "txt": "<p>A <b>classe</b> é a forma de bolo: define o formato, mas não é um bolo. Cada bolo que sai dela é um <b>objeto</b>: tem o mesmo formato, mas cada um tem seu próprio sabor e cobertura (os <b>atributos</b>).</p><p>Os <b>métodos</b> são o que se pode fazer com cada bolo: cortar uma fatia, decorar. E uma forma nova, “bolo de aniversário”, pode ser feita a partir da forma básica, acrescentando as velinhas: isso é <b>herança</b>.</p>"
 },
 "chave": [
  "<b>Classe</b>: molde que define dados (atributos) e comportamentos (métodos). <b>Objeto</b> (instância): um exemplar criado a partir da classe.",
  "<code>class Conta:</code> define; <code>c = Conta(\"Ana\", 100)</code> cria um objeto.",
  "<code>__init__(self, …)</code> é o construtor: executa ao criar o objeto e inicializa os atributos (<code>self.titular = titular</code>).",
  "<b>self</b> é o próprio objeto: é por ele que cada método acessa os atributos daquele exemplar.",
  "Métodos são funções da classe: <code>def depositar(self, valor):</code>; chamados com ponto: <code>c.depositar(50)</code>.",
  "<code>__str__</code> define como o objeto aparece no <code>print</code>.",
  "Objetos são passados por referência: uma função que recebe um objeto e altera seus atributos altera o objeto original.",
  "<b>Herança</b>: <code>class ContaEspecial(Conta):</code> herda tudo e pode acrescentar ou redefinir métodos; <code>super().__init__(…)</code> chama o construtor da classe-mãe."
 ],
 "objetivos": [
  "Diferenciar <b>classe, objeto, atributo e método</b>.",
  "Escrever classes com <b>__init__, métodos e __str__</b>.",
  "Modelar um problema real (<b>contas bancárias</b>).",
  "Reaproveitar código com <b>herança</b>."
 ],
 "licoes": [
  {
   "t": "Objetos como representação do mundo real",
   "txt": "<p>Até aqui, os dados de um aluno ficavam espalhados: uma variável para o nome, outra para as notas. Com <b>classes</b>, dados e comportamentos que andam juntos ficam juntos:</p><pre><code>class Aluno:\n    def __init__(self, nome, curso):\n        self.nome = nome\n        self.curso = curso\n        self.notas = []\n\n    def lancar(self, nota):\n        self.notas.append(nota)\n\n    def media(self):\n        return sum(self.notas) / len(self.notas) if self.notas else 0\n\na = Aluno(\"Ana\", \"Informática\")\na.lancar(8)\na.lancar(9)\nprint(a.nome, a.media())      # Ana 8.5</code></pre><p>Cada objeto tem os <b>seus</b> atributos: criar <code>b = Aluno(\"Bia\", \"DS\")</code> não mexe nas notas da Ana. O <code>self</code> é o que diz “de qual aluno estamos falando”.</p><p>Na verdade, você já usa objetos desde o começo: strings, listas e dicionários são objetos, e <code>upper()</code> e <code>append()</code> são métodos.</p>"
  },
  {
   "t": "O exemplo do banco",
   "txt": "<pre><code>class Conta:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n        self.extrato = []\n\n    def depositar(self, valor):\n        self.saldo += valor\n        self.extrato.append((\"D\", valor))\n\n    def sacar(self, valor):\n        if valor &gt; self.saldo:\n            return False\n        self.saldo -= valor\n        self.extrato.append((\"S\", valor))\n        return True\n\n    def __str__(self):\n        return f\"{self.titular}: R$ {self.saldo:.2f}\"\n\nc = Conta(\"Ana\", 100)\nc.depositar(50)\nok = c.sacar(500)      # False: saldo insuficiente\nprint(c)               # Ana: R$ 150.00</code></pre><p>Repare que a regra “não sacar mais do que tem” mora <b>dentro</b> da classe: quem usa a conta não consegue esquecer de verificá-la. Isso é <b>encapsulamento</b>: o objeto protege as próprias regras.</p>",
   "pense": "o que aconteceria se alguém fizesse c.saldo = 1000000 direto, sem usar depositar?"
  },
  {
   "t": "Objetos como parâmetro",
   "txt": "<pre><code>def transferir(origem, destino, valor):\n    if origem.sacar(valor):\n        destino.depositar(valor)\n        return True\n    return False\n\nana = Conta(\"Ana\", 200)\nbia = Conta(\"Bia\")\ntransferir(ana, bia, 80)\nprint(ana, bia)     # Ana: R$ 120.00  Bia: R$ 80.00</code></pre><p>A função recebeu os <b>próprios objetos</b>, não cópias: as mudanças feitas dentro dela continuam valendo depois. É o mesmo comportamento das listas (lembra do <code>b = a</code>?).</p><p>Uma classe também pode <b>controlar uma lista de objetos</b>: uma <code>Agenda</code> com os métodos <code>adicionar</code>, <code>buscar</code>, <code>remover</code> e <code>listar</code>, guardando internamente uma lista de <code>Contato</code>. O programa principal só conversa com a agenda, sem mexer na lista diretamente.</p>"
  },
  {
   "t": "Herança",
   "txt": "<p>Uma conta especial é uma conta com limite extra. Em vez de copiar a classe inteira, herdamos:</p><pre><code>class ContaEspecial(Conta):\n    def __init__(self, titular, saldo=0, limite=0):\n        super().__init__(titular, saldo)   # reaproveita o construtor da mãe\n        self.limite = limite\n\n    def sacar(self, valor):                # redefine (sobrescreve) o método\n        if valor &gt; self.saldo + self.limite:\n            return False\n        self.saldo -= valor\n        self.extrato.append((\"S\", valor))\n        return True\n\ne = ContaEspecial(\"Caio\", 100, limite=200)\ne.sacar(250)      # True: saldo fica -150\ne.depositar(10)   # herdado sem mudar nada</code></pre><p><code>ContaEspecial</code> <b>é uma</b> <code>Conta</code>: tem tudo o que a mãe tem, mais o limite, e um <code>sacar</code> com regra própria. Use herança quando a relação “é um” fizer sentido (conta especial é uma conta); quando a relação for “tem um” (a agenda tem contatos), use <b>composição</b>.</p>"
  }
 ],
 "termos": [
  ["Classe", "Molde que define atributos e métodos."],
  ["Objeto (instância)", "Exemplar concreto criado a partir de uma classe."],
  ["Atributo", "Dado guardado no objeto, como self.saldo."],
  ["Método", "Função definida na classe, que age sobre o objeto."],
  ["Construtor", "O método __init__, executado ao criar o objeto."],
  ["Herança", "Criar uma classe a partir de outra, reaproveitando e especializando."]
 ],
 "ler": [
  ["Tutorial oficial: classes", "https://docs.python.org/pt-br/3/tutorial/classes.html"],
  ["Python Tutor: veja os objetos na memória", "https://pythontutor.com/python-compiler.html#mode=edit"],
  ["Livros de Python em português (inclui o livro de referência)", "https://wiki.python.org/moin/PortuguesePythonBooks"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "uml",
   "titulo": "Diagrama de classes do banco (clique em cada parte)",
   "h": 380,
   "nos": [
    {"id": "conta", "x": 320, "y": 80, "t": "Conta\ntitular, saldo, extrato", "d": "Métodos: __init__, depositar, sacar, __str__."},
    {"id": "esp", "x": 160, "y": 270, "t": "ContaEspecial\n+ limite", "d": "Herda de Conta e redefine sacar para aceitar o limite."},
    {"id": "poup", "x": 480, "y": 270, "t": "ContaPoupanca\n+ taxa", "d": "Outra filha possível: acrescenta o método render()."},
    {"id": "obj", "x": 620, "y": 80, "t": "objeto c\nAna, 150.0", "d": "Uma instância concreta de Conta: c = Conta(\"Ana\", 100)."}
   ],
   "liga": [["esp", "conta", "herda de"], ["poup", "conta", "herda de"], ["obj", "conta", "instância de"]]
  }
 ],
 "lab": {
  "intro": "Classifique os conceitos de orientação a objetos, escreva classes testadas automaticamente e preveja o resultado de trechos com objetos.",
  "sims": [
   {
    "tipo": "classificar",
    "id": "cl-oo",
    "titulo": "Classe, objeto, atributo ou método?",
    "cats": ["Classe", "Objeto", "Atributo", "Método"],
    "itens": [
     ["Conta (o molde)", 0],
     ["Aluno (definido com class)", 0],
     ["c = Conta(\"Ana\", 100)", 1],
     ["a1, um aluno chamado Bia", 1],
     ["self.saldo", 2],
     ["self.notas", 2],
     ["depositar(self, valor)", 3],
     ["media(self)", 3]
    ]
   },
   {
    "tipo": "python",
    "titulo": "Console Python: classes",
    "instr": "Todos os desafios pedem uma classe definida com class.",
    "cfg": {
     "id": "py9",
     "inicial": "class Contador:\n    def __init__(self):\n        self.valor = 0\n\n    def somar(self):\n        self.valor += 1\n\nc = Contador()\nc.somar()\nc.somar()\nprint(c.valor)",
     "entrada": "",
     "desafios": [
      {"p": "Crie a classe <code>Retangulo</code> com <code>base</code> e <code>altura</code> e os métodos <code>area()</code> e <code>perimetro()</code>. Leia base e altura e mostre área e perímetro numa linha.", "ref": "class Retangulo:\n    def __init__(self, b, h):\n        self.base = b\n        self.altura = h\n    def area(self):\n        return self.base * self.altura\n    def perimetro(self):\n        return 2 * (self.base + self.altura)\nr = Retangulo(float(input()), float(input()))\nprint(r.area(), r.perimetro())", "testes": ["3\n4", "2.5\n2", "1\n1"], "exige": ["class\\s+Retangulo", "def\\s+area", "def\\s+perimetro"], "dica": "def area(self): return self.base * self.altura", "expl": "Os métodos usam os atributos através do self."},
      {"p": "Crie a classe <code>Conta</code> com <code>saldo</code> inicial 0, <code>depositar(v)</code> e <code>sacar(v)</code> (que só saca se houver saldo e devolve True ou False). Leia operações no formato <code>D 100</code> ou <code>S 30</code> até a linha <code>FIM</code> e mostre o saldo final com 2 casas.", "ref": "class Conta:\n    def __init__(self):\n        self.saldo = 0\n    def depositar(self, v):\n        self.saldo += v\n    def sacar(self, v):\n        if v > self.saldo:\n            return False\n        self.saldo -= v\n        return True\nc = Conta()\nwhile True:\n    l = input()\n    if l == \"FIM\":\n        break\n    op, v = l.split()\n    if op == \"D\":\n        c.depositar(float(v))\n    else:\n        c.sacar(float(v))\nprint(f\"{c.saldo:.2f}\")", "testes": ["D 100\nS 30\nFIM", "S 50\nD 20\nS 25\nFIM", "FIM"], "exige": ["class\\s+Conta", "def\\s+sacar"], "dica": "sacar devolve False sem mexer no saldo quando o valor é maior.", "expl": "A regra de saldo fica dentro da classe."},
      {"p": "Crie <code>Produto</code> com <code>nome</code> e <code>preco</code> e um <code>__str__</code> que devolva <code>nome - R$ preço</code> com 2 casas. Leia nome e preço e faça <code>print(p)</code>.", "ref": "class Produto:\n    def __init__(self, nome, preco):\n        self.nome = nome\n        self.preco = preco\n    def __str__(self):\n        return f\"{self.nome} - R$ {self.preco:.2f}\"\np = Produto(input(), float(input()))\nprint(p)", "testes": ["Caderno\n18", "Caneta\n2.5"], "exige": ["__str__"], "dica": "def __str__(self): return f\"{self.nome} - R$ {self.preco:.2f}\"", "expl": "O print usa o __str__ do objeto."},
      {"p": "Crie <code>Animal</code> com <code>nome</code> e o método <code>falar()</code> que devolve <code>...</code>. Crie <code>Cachorro(Animal)</code>, cujo <code>falar()</code> devolve <code>Au</code>, e <code>Gato(Animal)</code>, que devolve <code>Miau</code>. Leia um tipo (<code>cachorro</code>, <code>gato</code> ou outro) e um nome e mostre <code>nome: fala</code>.", "ref": "class Animal:\n    def __init__(self, nome):\n        self.nome = nome\n    def falar(self):\n        return \"...\"\nclass Cachorro(Animal):\n    def falar(self):\n        return \"Au\"\nclass Gato(Animal):\n    def falar(self):\n        return \"Miau\"\nt = input()\nn = input()\nclasses = {\"cachorro\": Cachorro, \"gato\": Gato}\na = classes.get(t, Animal)(n)\nprint(f\"{a.nome}: {a.falar()}\")", "testes": ["cachorro\nRex", "gato\nMingau", "peixe\nNemo"], "exige": ["class\\s+Cachorro\\s*\\(\\s*Animal\\s*\\)", "class\\s+Gato\\s*\\(\\s*Animal\\s*\\)"], "dica": "as filhas só redefinem falar(); o __init__ é herdado.", "expl": "Polimorfismo: a mesma chamada falar() responde conforme a classe."},
      {"p": "Crie <code>Agenda</code> que guarda uma lista interna de contatos (nome, telefone), com <code>adicionar(nome, tel)</code> e <code>buscar(nome)</code> (devolve o telefone ou <code>nao encontrado</code>). Leia n contatos (<code>nome telefone</code>) e depois um nome para buscar.", "ref": "class Agenda:\n    def __init__(self):\n        self.contatos = []\n    def adicionar(self, nome, tel):\n        self.contatos.append((nome, tel))\n    def buscar(self, nome):\n        for n, t in self.contatos:\n            if n == nome:\n                return t\n        return \"nao encontrado\"\nag = Agenda()\nfor _ in range(int(input())):\n    n, t = input().split()\n    ag.adicionar(n, t)\nprint(ag.buscar(input()))", "testes": ["2\nAna 9999-1111\nBia 9888-2222\nBia", "1\nCaio 123\nZe"], "exige": ["class\\s+Agenda", "def\\s+buscar"], "dica": "a lista fica em self.contatos, criada no __init__.", "expl": "A classe controla a lista; quem usa só chama os métodos."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "O que acontece com os objetos?",
    "cfg": {
     "id": "oo9",
     "rotulo": "Trecho",
     "medidor": {"nome": "Pensamento orientado a objetos", "ini": 50},
     "itens": [
      {"t": "a = Conta(\"Ana\", 100)\nb = Conta(\"Bia\", 100)\na.depositar(50)\nprint(b.saldo)", "ops": [["100", true, "Cada objeto tem os próprios atributos."], ["150", false, "O depósito foi na conta da Ana."], ["Erro", false, "É válido."]]},
      {"t": "a = Conta(\"Ana\", 100)\nb = a\nb.depositar(50)\nprint(a.saldo)", "ops": [["150", true, "a e b são o mesmo objeto."], ["100", false, "b = a não cria outra conta."], ["Erro", false, "É válido."]]},
      {"t": "class Ponto:\n    def __init__(self, x):\n        x = x\np = Ponto(3)\nprint(p.x)", "ops": [["AttributeError: faltou self.x = x", true, "Sem self, x é só uma variável local do __init__."], ["Mostra 3", false, "O atributo não foi criado."], ["Mostra None", false, "Dá erro."]]},
      {"t": "e = ContaEspecial(\"Caio\", 0, limite=100)\nprint(e.sacar(80), e.saldo)", "ops": [["True -80", true, "O sacar redefinido aceita usar o limite."], ["False 0", false, "Esse seria o sacar da Conta comum."], ["Erro: ContaEspecial não tem sacar", false, "Ela redefine o método."]]},
      {"t": "Você precisa modelar que uma Escola tem vários Alunos.", "ops": [["Composição: a Escola guarda uma lista de Alunos", true, "Relação “tem um/vários”."], ["Herança: Escola(Aluno)", false, "Escola não “é um” aluno."], ["Herança: Aluno(Escola)", false, "Aluno não “é uma” escola."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Classifique classe, objeto, atributo e método", "ev": "vis:cl-oo"},
   {"id": "m2", "t": "Defina uma classe no console", "ev": "py9:class"},
   {"id": "m3", "t": "Cumpra os 5 desafios de classes", "ev": "py9:todos"},
   {"id": "m4", "t": "Preveja o que acontece com os objetos", "ev": "oo9:fim"},
   {"id": "m5", "t": "Explore o diagrama de classes (Explorar)", "ev": "vis:uml"}
  ],
  "guiados": [
   {
    "titulo": "Saldo depois das operações",
    "txt": "<p>c = Conta(\"Ana\", 200); c.depositar(50); c.sacar(400); c.sacar(100).</p>",
    "passos": [
     {"p": "Qual o saldo final?", "r": 150, "dica": "O saque de 400 é recusado.", "expl": "200 + 50 = 250; 400 recusado; 250 − 100 = 150."},
     {"p": "Quantas operações ficaram no extrato?", "r": 2, "dica": "Só entram as operações realizadas.", "expl": "2: o depósito e o saque de 100."}
    ]
   }
  ]
 },
 "fc": [
  ["Classe × objeto?", "Classe é o molde; objeto é um exemplar criado a partir dela."],
  ["O que é o __init__?", "O construtor: roda ao criar o objeto e inicializa os atributos."],
  ["O que é o self?", "O próprio objeto, por onde os métodos acessam os atributos."],
  ["Como criar um atributo?", "Dentro de um método, com self.nome = valor."],
  ["Como chamar um método?", "objeto.metodo(argumentos)."],
  ["Para que serve __str__?", "Definir como o objeto aparece no print."],
  ["O que é encapsulamento?", "Manter dados e regras juntos, com o objeto protegendo as próprias regras."],
  ["Como declarar que B herda de A?", "class B(A):"],
  ["O que faz super().__init__(…)?", "Chama o construtor da classe-mãe."],
  ["O que é sobrescrever um método?", "Redefinir na classe filha um método herdado."],
  ["Herança × composição?", "Herança para “é um”; composição para “tem um”."],
  ["Listas e strings são objetos?", "Sim: append() e upper() são métodos."]
 ],
 "vf": [
  ["Cada objeto tem sua própria cópia dos atributos de instância.", true, "Mudar um objeto não muda os outros."],
  ["O self precisa ser passado explicitamente na chamada c.depositar(c, 50).", false, "O Python passa o self automaticamente: c.depositar(50)."],
  ["__init__ é executado quando o objeto é criado.", true, "É o construtor."],
  ["Esquecer o self. ao criar um atributo faz com que ele não pertença ao objeto.", true, "Vira uma variável local do método."],
  ["b = a, sendo a um objeto, cria um objeto novo e independente.", false, "As duas variáveis apontam para o mesmo objeto."],
  ["Uma função que recebe um objeto pode alterar seus atributos.", true, "O objeto é passado por referência."],
  ["Uma classe filha herda os métodos da classe-mãe.", true, "Pode usá-los ou redefini-los."],
  ["super() é usado para chamar métodos da classe-mãe.", true, "Ex.: super().__init__(...)."],
  ["Escola herdar de Aluno é um bom uso de herança.", false, "A escola tem alunos: composição."],
  ["__str__ deve devolver uma string.", true, "É o que o print mostra."],
  ["Métodos são funções definidas dentro de uma classe.", true, "Recebem o self como primeiro parâmetro."],
  ["Toda classe precisa ter herança.", false, "Herança é opcional."]
 ],
 "caderno": [
  ["Escreva a classe Livro com título, autor e páginas, e um método resumo().", "class Livro: __init__ com os três atributos; resumo devolve uma frase com eles."],
  ["Explique, com a analogia da forma de bolo, classe, objeto e atributo.", "Forma = classe; bolo = objeto; sabor = atributo."],
  ["Escreva o método transferir dentro da classe Conta.", "def transferir(self, destino, v): if self.sacar(v): destino.depositar(v)."],
  ["Explique por que a regra de saldo deve ficar dentro do método sacar.", "Para que ninguém consiga sacar sem passar pela verificação (encapsulamento)."],
  ["Crie ContaPoupanca(Conta) com o método render(taxa).", "self.depositar(self.saldo * taxa) ou self.saldo *= 1 + taxa."],
  ["Diferencie herança e composição com dois exemplos.", "Gato é um Animal (herança); Carro tem um Motor (composição)."],
  ["Escreva o __str__ de Aluno mostrando nome e média.", "return f\"{self.nome}: {self.media():.1f}\""],
  ["O que acontece se a filha não definir __init__?", "Usa o __init__ herdado da mãe."],
  ["Modele uma Agenda com Contatos: que classes e métodos?", "Contato (nome, tel); Agenda (lista; adicionar, buscar, remover, listar)."],
  ["Por que se diz que já usamos objetos desde o primeiro módulo?", "Porque strings, listas e dicionários são objetos com métodos."]
 ],
 "pbl": [
  {
   "titulo": "Banco da turma",
   "cenario": "<p>Para a feira de empreendedorismo, a turma criou uma moeda própria e precisa de um sistema simples de contas, com depósitos, saques, transferências e extrato.</p>",
   "passos": [
    ["Que classe e atributos?", "Conta: titular, saldo, extrato (lista de operações)."],
    ["Que métodos?", "depositar, sacar (com verificação), transferir, mostrar_extrato, __str__."],
    ["Como incluir contas de professores com limite?", "ContaEspecial(Conta) com atributo limite e sacar redefinido."]
   ]
  },
  {
   "titulo": "Agenda orientada a objetos",
   "cenario": "<p>A agenda de contatos feita com listas e arquivos ficou confusa: funções soltas mexem na lista em vários lugares.</p>",
   "passos": [
    ["Como reorganizar?", "Classes Contato e Agenda; só a Agenda mexe na lista de contatos."],
    ["Onde colocar salvar e carregar do arquivo?", "Como métodos da Agenda (salvar(nome_arquivo), carregar(nome_arquivo))."],
    ["Que ganho isso traz?", "O programa principal fica simples e as regras ficam num lugar só."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Classe = molde; objeto = instância; atributos (self.x) e métodos.", "__init__ constrói; __str__ define o print; self é o próprio objeto.", "Objetos passam por referência; encapsulamento protege as regras.", "Herança (class B(A), super()) para “é um”; composição para “tem um”."]}
 ],
 "glossario": [
  ["Instância", "Objeto criado a partir de uma classe."],
  ["Polimorfismo", "Objetos de classes diferentes respondendo à mesma chamada de formas diferentes."]
 ]
});
