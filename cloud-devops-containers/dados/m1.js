FSI.modulo({
 "n": 1,
 "unidade": "Unidade 1",
 "nome": "Computação em nuvem",
 "titulo": "Características, modelos de serviço e de implantação",
 "duracao": "8 h",
 "resumoCurto": "O que é nuvem segundo o NIST, as cinco características essenciais, IaaS, PaaS, SaaS e FaaS, nuvem pública, privada, híbrida e comunitária, e o modelo de responsabilidade compartilhada.",
 "analogia": {
  "titulo": "Pizza em casa, congelada, por entrega ou no restaurante",
  "txt": "<p>Fazer pizza do zero é ter tudo em casa (on-premises): forno, massa, ingredientes, louça. Comprar a massa pronta e montar em casa lembra o <b>IaaS</b>: você recebe a base e cuida do resto. Pedir pelo aplicativo é o <b>PaaS</b>: a pizzaria faz a pizza, você só põe a mesa. Comer no restaurante é o <b>SaaS</b>: você só aproveita.</p><p>Quanto mais pronto o serviço, menos você gerencia, e menos você controla.</p>"
 },
 "chave": [
  "Definição do <b>NIST (SP 800-145)</b>: acesso sob demanda, pela rede, a um conjunto compartilhado de recursos configuráveis, provisionados e liberados rapidamente, com mínimo esforço de gestão.",
  "Cinco características essenciais: <b>autosserviço sob demanda</b>, <b>amplo acesso pela rede</b>, <b>pool de recursos</b>, <b>elasticidade rápida</b> e <b>serviço medido</b>.",
  "Modelos de serviço: <b>IaaS</b> (máquinas, redes, discos), <b>PaaS</b> (plataforma para rodar seu código), <b>SaaS</b> (aplicação pronta). <b>FaaS</b>/serverless: você envia funções e paga por execução.",
  "Modelos de implantação: <b>pública</b>, <b>privada</b>, <b>comunitária</b> e <b>híbrida</b>. Multicloud é usar mais de um provedor.",
  "<b>Responsabilidade compartilhada</b>: o provedor protege a nuvem (data center, hardware, virtualização); o cliente protege o que coloca na nuvem (dados, identidades, configurações).",
  "<b>CAPEX</b> (investimento em equipamentos) vira <b>OPEX</b> (despesa conforme o uso).",
  "Região = área geográfica; <b>zona de disponibilidade</b> = data center(s) isolado(s) dentro da região."
 ],
 "objetivos": [
  "Explicar a nuvem pelas <b>cinco características</b> do NIST.",
  "Diferenciar <b>IaaS, PaaS, SaaS e FaaS</b> pelo que o cliente gerencia.",
  "Escolher o <b>modelo de implantação</b> adequado a um cenário.",
  "Aplicar a <b>responsabilidade compartilhada</b> em incidentes reais."
 ],
 "licoes": [
  {
   "t": "O que torna algo “nuvem”",
   "txt": "<p>Hospedar um site num servidor alugado não é, por si só, nuvem. O NIST (instituto de padrões dos EUA) definiu cinco características que precisam estar presentes:</p><ul><li><b>Autosserviço sob demanda:</b> você cria uma máquina pelo painel ou por API, sem abrir chamado e esperar alguém.</li><li><b>Amplo acesso pela rede:</b> os recursos são acessados por mecanismos padrão (navegador, API, celular).</li><li><b>Pool de recursos:</b> o provedor atende muitos clientes com o mesmo hardware (multilocação), e você normalmente não sabe em qual servidor exato está.</li><li><b>Elasticidade rápida:</b> os recursos aumentam e diminuem conforme a demanda, às vezes automaticamente.</li><li><b>Serviço medido:</b> o uso é medido (horas, GB, requisições) e você paga pelo que consome.</li></ul>",
   "pense": "o sistema acadêmico do campus, num servidor dentro da escola, que só a TI consegue configurar, tem quais dessas características?"
  },
  {
   "t": "IaaS, PaaS, SaaS e FaaS",
   "txt": "<p>A diferença está em <b>até onde vai a responsabilidade do cliente</b>:</p><table class=\"tbl\"><thead><tr><th>Camada</th><th>On-premises</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr></thead><tbody><tr><td>Dados e acessos</td><td>Você</td><td>Você</td><td>Você</td><td>Você</td></tr><tr><td>Aplicação</td><td>Você</td><td>Você</td><td>Você</td><td>Provedor</td></tr><tr><td>Runtime e middleware</td><td>Você</td><td>Você</td><td>Provedor</td><td>Provedor</td></tr><tr><td>Sistema operacional</td><td>Você</td><td>Você</td><td>Provedor</td><td>Provedor</td></tr><tr><td>Virtualização, servidores, rede, prédio</td><td>Você</td><td>Provedor</td><td>Provedor</td><td>Provedor</td></tr></tbody></table><p>Exemplos: máquinas virtuais (Amazon EC2, Azure VM, Compute Engine) são <b>IaaS</b>; Heroku, Google App Engine e Azure App Service são <b>PaaS</b>; Gmail, Microsoft 365 e o SUAP acessado pelo navegador são <b>SaaS</b>. No <b>FaaS</b> (AWS Lambda, Azure Functions, Cloud Functions), você envia uma função, ela roda quando um evento chega e você paga por execução, sem servidor ligado esperando.</p><p>Repare: <b>os dados e os acessos são sempre do cliente</b>, em qualquer modelo.</p>"
  },
  {
   "t": "Pública, privada, comunitária e híbrida",
   "txt": "<ul><li><b>Pública:</b> infraestrutura do provedor, aberta a qualquer cliente (AWS, Azure, Google Cloud, Oracle, Magalu Cloud).</li><li><b>Privada:</b> uso exclusivo de uma organização, no próprio data center ou num provedor (ex.: OpenStack no campus).</li><li><b>Comunitária:</b> compartilhada por organizações com interesses comuns (ex.: órgãos de governo com os mesmos requisitos de segurança).</li><li><b>Híbrida:</b> duas ou mais nuvens distintas, ligadas por tecnologia que permite mover dados e aplicações (ex.: dados sigilosos na privada e o site na pública).</li></ul><p><b>Multicloud</b> é usar serviços de mais de um provedor público, para evitar dependência (lock-in) ou aproveitar o melhor de cada um.</p>"
  },
  {
   "t": "Responsabilidade compartilhada e a geografia da nuvem",
   "txt": "<p>Os provedores resumem assim: <b>o provedor cuida da segurança DA nuvem; o cliente cuida da segurança NA nuvem</b>. Se um bucket de armazenamento fica público por configuração errada e vaza dados, a falha é do cliente, mesmo que o data center seja perfeito.</p><p>A nuvem é organizada em <b>regiões</b> (ex.: São Paulo, Virgínia) e cada região tem várias <b>zonas de disponibilidade</b> (AZs), que são data centers com energia e rede independentes. Espalhar a aplicação por duas ou mais AZs protege contra a queda de um data center; usar outra região protege contra desastres maiores. Escolher a região também importa para a <b>latência</b> e para regras de proteção de dados.</p>"
  }
 ],
 "termos": [
  ["NIST SP 800-145", "Documento que define computação em nuvem e seus modelos."],
  ["Elasticidade", "Capacidade de aumentar e reduzir recursos rapidamente conforme a demanda."],
  ["Multilocação", "Vários clientes usando a mesma infraestrutura física, isolados entre si."],
  ["Serverless", "Modelo em que o cliente não gerencia servidores; paga por execução."],
  ["Lock-in", "Dependência de um provedor que torna difícil e caro migrar."],
  ["Zona de disponibilidade", "Data center isolado dentro de uma região."]
 ],
 "ler": [
  ["NIST SP 800-145: The NIST Definition of Cloud Computing", "https://csrc.nist.gov/pubs/sp/800/145/final"],
  ["AWS: modelo de responsabilidade compartilhada", "https://aws.amazon.com/pt/compliance/shared-responsibility-model/"],
  ["Microsoft Learn: fundamentos de nuvem (AZ-900)", "https://learn.microsoft.com/pt-br/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/"]
 ],
 "visuais": [
  {
   "tipo": "camadas",
   "id": "pilha-nuvem",
   "titulo": "Do hardware à aplicação: quem gerencia cada camada no PaaS?",
   "forma": "pilha",
   "h": 360,
   "camadas": [
    {"t": "Dados e identidades", "d": "Sempre do cliente, em qualquer modelo."},
    {"t": "Aplicação", "d": "No PaaS, é o seu código. No SaaS, passa a ser do provedor."},
    {"t": "Runtime e middleware", "d": "No PaaS, o provedor fornece Python, Java, Node etc. já configurados."},
    {"t": "Sistema operacional", "d": "No IaaS é seu; no PaaS e no SaaS, do provedor."},
    {"t": "Virtualização e hardware", "d": "Do provedor em todos os modelos de nuvem."}
   ]
  }
 ],
 "lab": {
  "intro": "Classifique serviços, decida o modelo de implantação e resolva incidentes aplicando a responsabilidade compartilhada.",
  "sims": [
   {
    "tipo": "classificar",
    "id": "cl-serv",
    "titulo": "IaaS, PaaS, SaaS ou FaaS?",
    "cats": ["IaaS", "PaaS", "SaaS", "FaaS"],
    "itens": [
     ["Máquina virtual Linux em que você instala o banco de dados", 0],
     ["Disco virtual e rede privada configurados pelo painel", 0],
     ["Você envia o código Python e a plataforma cuida do servidor web e do SO", 1],
     ["Banco de dados gerenciado em que o provedor faz backups e atualizações", 1],
     ["E-mail institucional acessado pelo navegador", 2],
     ["Planilha online compartilhada com a turma", 2],
     ["Função que roda só quando chega um arquivo no armazenamento", 3],
     ["Código cobrado por milissegundo de execução, sem servidor ligado esperando", 3]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Quem é o responsável?",
    "cfg": {
     "id": "resp",
     "rotulo": "Incidente",
     "medidor": {"nome": "Confiança da diretoria", "ini": 50},
     "itens": [
      {"t": "Um bucket de armazenamento com as fichas dos alunos foi configurado como público e os arquivos vazaram.", "ops": [["Cliente: a configuração de acesso aos dados é dele", true, "Segurança NA nuvem: dados e permissões são sempre do cliente."], ["Provedor: ele deveria impedir", false, "O provedor oferece o controle; usá-lo corretamente cabe ao cliente."], ["Ninguém: foi um ataque", false, "Não houve invasão: o acesso estava liberado por configuração."]]},
      {"t": "Falta energia num data center do provedor e as máquinas daquela zona caem.", "ops": [["Provedor: infraestrutura física é dele", true, "Segurança e operação DA nuvem. O cliente, porém, pode se proteger espalhando a aplicação por várias zonas."], ["Cliente: devia ter gerador", false, "O cliente não gerencia o prédio no modelo de nuvem."], ["Do fabricante dos servidores", false, "Quem responde perante o cliente é o provedor."]]},
      {"t": "Num IaaS, a VM do sistema acadêmico foi invadida por falta de atualização do Linux.", "ops": [["Cliente: no IaaS, o sistema operacional é dele", true, "No IaaS, o cliente aplica patches no SO."], ["Provedor: ele cuida do SO", false, "Isso vale para PaaS e SaaS, não para IaaS."], ["Compartilhada meio a meio", false, "A camada do SO tem um dono claro no IaaS: o cliente."]]},
      {"t": "Num SaaS de e-mail, um professor usa a senha “123456” e a conta é invadida.", "ops": [["Cliente: identidades e senhas são dele", true, "Mesmo no SaaS, contas e acessos são do cliente. Ative MFA."], ["Provedor do SaaS", false, "O provedor oferece MFA e políticas; a escolha e o uso são do cliente."], ["Do fabricante do navegador", false, "Não tem relação."]]},
      {"t": "Num PaaS, uma falha de segurança é descoberta no runtime do Python oferecido pela plataforma.", "ops": [["Provedor: no PaaS ele mantém o runtime", true, "O provedor atualiza o runtime; o cliente cuida do próprio código e das dependências que ele escolheu."], ["Cliente: ele escolheu Python", false, "Escolher a linguagem não torna o cliente responsável pelo runtime gerenciado."], ["Ninguém", false, "Sempre há um responsável por camada."]]}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Que modelo de implantação?",
    "cfg": {
     "id": "impl",
     "rotulo": "Situação",
     "itens": [
      {"t": "Uma startup quer lançar um aplicativo amanhã, sem comprar equipamento, pagando conforme o uso.", "ops": [["Nuvem pública", true, "Sem investimento inicial e com elasticidade."], ["Nuvem privada", false, "Exige infraestrutura dedicada."], ["Comunitária", false, "Não há comunidade de organizações aqui."]]},
      {"t": "Um banco precisa manter os dados de clientes em infraestrutura exclusiva, mas quer usar a nuvem pública nos picos da Black Friday.", "ops": [["Híbrida", true, "Privada para o núcleo sensível e pública para os picos (cloud bursting)."], ["Pública apenas", false, "Não atende à exigência de exclusividade."], ["Comunitária", false, "Não é o caso de vários órgãos com interesses comuns."]]},
      {"t": "Vários tribunais estaduais com as mesmas exigências legais decidem dividir uma infraestrutura.", "ops": [["Comunitária", true, "Organizações com requisitos comuns compartilham a nuvem."], ["Híbrida", false, "Híbrida é a combinação de modelos, não o compartilhamento entre pares."], ["Pública", false, "Pública é aberta a qualquer cliente."]]},
      {"t": "Uma empresa usa o armazenamento de um provedor e a IA de outro, para não depender de um só.", "ops": [["Multicloud", true, "Mais de um provedor público."], ["Privada", false, "Não há infraestrutura exclusiva."], ["Comunitária", false, "Não há grupo de organizações."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Classifique os 8 serviços (IaaS, PaaS, SaaS, FaaS)", "ev": "vis:cl-serv"},
   {"id": "m2", "t": "Resolva os incidentes de responsabilidade", "ev": "resp:fim"},
   {"id": "m3", "t": "Acerte todos os incidentes", "ev": "resp:perfeito"},
   {"id": "m4", "t": "Escolha os modelos de implantação", "ev": "impl:fim"}
  ],
  "guiados": [
   {
    "titulo": "CAPEX × OPEX na prática",
    "txt": "<p>Um servidor próprio custa R$ 60.000 e dura 5 anos (sem contar energia e pessoal). Na nuvem, uma capacidade equivalente custa R$ 1.500 por mês, ligada o tempo todo.</p>",
    "passos": [
     {"p": "Quanto custa o servidor próprio por mês, dividindo o preço pelos 60 meses?", "r": 1000, "dica": "60.000 ÷ 60.", "expl": "R$ 1.000 por mês, mas pago todo de uma vez no início (CAPEX)."},
     {"p": "Se a aplicação só precisa ficar ligada 8 horas por dia (1/3 do tempo), quanto custa a nuvem por mês?", "r": 500, "dica": "1.500 ÷ 3.", "expl": "R$ 500: na nuvem você desliga o que não usa. Esse é o ganho do serviço medido."}
    ]
   }
  ]
 },
 "fc": [
  ["Quais são as cinco características essenciais da nuvem (NIST)?", "Autosserviço sob demanda, amplo acesso pela rede, pool de recursos, elasticidade rápida e serviço medido."],
  ["No IaaS, quem gerencia o sistema operacional?", "O cliente."],
  ["No PaaS, o que o cliente gerencia?", "A aplicação e os dados (e os acessos)."],
  ["No SaaS, o que continua sendo do cliente?", "Os dados, as identidades e as configurações de acesso."],
  ["O que é FaaS?", "Funções como serviço: o código roda sob demanda, a cada evento, e é cobrado por execução."],
  ["Diferença entre nuvem pública e privada?", "Pública: aberta a vários clientes. Privada: de uso exclusivo de uma organização."],
  ["O que é nuvem híbrida?", "A combinação de duas ou mais nuvens (ex.: privada e pública) integradas."],
  ["Resuma a responsabilidade compartilhada.", "O provedor cuida da segurança DA nuvem; o cliente, da segurança NA nuvem."],
  ["CAPEX e OPEX?", "CAPEX: investimento em bens (comprar servidores). OPEX: despesa operacional (pagar pelo uso)."],
  ["O que é uma zona de disponibilidade?", "Um ou mais data centers isolados dentro de uma região, com energia e rede próprias."],
  ["O que é lock-in?", "A dependência de um provedor, que dificulta e encarece a migração."],
  ["O que significa multilocação?", "Vários clientes compartilham a mesma infraestrutura física, isolados logicamente."]
 ],
 "vf": [
  ["Elasticidade e serviço medido estão entre as características essenciais da nuvem segundo o NIST.", true, "As cinco são: autosserviço, acesso pela rede, pool de recursos, elasticidade e serviço medido."],
  ["No SaaS, a segurança dos dados passa a ser responsabilidade exclusiva do provedor.", false, "Dados e acessos continuam sendo do cliente em qualquer modelo."],
  ["No IaaS, aplicar atualizações no sistema operacional da VM é tarefa do cliente.", true, "O provedor entrega a máquina virtual; o SO é do cliente."],
  ["Toda hospedagem de site em servidor alugado é computação em nuvem.", false, "Sem autosserviço, elasticidade e medição, é apenas hospedagem tradicional."],
  ["A nuvem comunitária é compartilhada por organizações com requisitos comuns.", true, "Ex.: órgãos com as mesmas exigências legais."],
  ["Usar dois provedores públicos ao mesmo tempo é chamado de nuvem privada.", false, "É multicloud."],
  ["Na nuvem, o modelo de custo tende a trocar CAPEX por OPEX.", true, "Paga-se pelo uso em vez de comprar equipamentos."],
  ["Espalhar a aplicação em duas zonas de disponibilidade protege contra a queda de um data center.", true, "Cada zona tem energia e rede independentes."],
  ["No FaaS, o cliente paga por servidores ligados 24 horas por dia.", false, "Paga por execução da função."],
  ["No PaaS, o provedor gerencia o runtime e o sistema operacional.", true, "O cliente cuida da aplicação e dos dados."],
  ["Escolher a região do provedor pode afetar a latência e o cumprimento de leis de proteção de dados.", true, "A localização dos dados importa."],
  ["Multilocação significa que cada cliente recebe um prédio exclusivo.", false, "Significa compartilhar a infraestrutura com isolamento lógico."]
 ],
 "caderno": [
  ["Explique, com suas palavras, as cinco características essenciais da nuvem.", "Autosserviço (contratar sem intermediário), acesso pela rede, pool de recursos compartilhado, elasticidade (aumentar e diminuir rápido) e serviço medido (paga pelo uso)."],
  ["Desenhe a tabela de responsabilidades para on-premises, IaaS, PaaS e SaaS.", "Conforme a lição 2: a cada modelo, mais camadas passam para o provedor; dados e acessos ficam sempre com o cliente."],
  ["Dê um exemplo de IaaS, PaaS, SaaS e FaaS que você conhece.", "Ex.: VM no Azure; App Service ou Heroku; Gmail ou Canva; AWS Lambda."],
  ["Por que a escola poderia escolher uma nuvem híbrida?", "Para manter dados sensíveis (notas, saúde) em infraestrutura própria e usar a pública para o site e para picos de acesso."],
  ["Explique a frase “segurança DA nuvem × segurança NA nuvem”.", "O provedor protege a infraestrutura; o cliente protege dados, contas e configurações que coloca lá."],
  ["O que é lock-in e como reduzi-lo?", "Dependência de um provedor. Reduz-se com padrões abertos, contêineres, IaC portátil e evitando serviços muito proprietários quando não necessários."],
  ["Diferencie região de zona de disponibilidade.", "Região é uma área geográfica; zona é um data center isolado dentro dela."],
  ["Quando o serverless (FaaS) é uma boa escolha?", "Para cargas por evento, intermitentes ou imprevisíveis (processar uploads, webhooks), em que pagar por execução sai mais barato."],
  ["Liste duas desvantagens da nuvem pública.", "Custos que crescem sem controle, dependência do provedor, dependência de internet, exigências legais sobre a localização dos dados."],
  ["Classifique o SUAP acessado pelo navegador pelos servidores do campus.", "Para o usuário final é SaaS; se roda num servidor próprio sem autosserviço e elasticidade, a infraestrutura em si não é nuvem."]
 ],
 "pbl": [
  {
   "titulo": "O site da feira de ciências",
   "cenario": "<p>A feira de ciências do campus recebe 50 visitas por dia no site, mas 20 mil no dia da premiação. O servidor da escola sempre cai nesse dia.</p>",
   "passos": [
    ["Qual característica da nuvem resolve o problema?", "A elasticidade: aumentar recursos no pico e reduzir depois."],
    ["Que modelo de serviço exigiria menos trabalho da equipe?", "PaaS ou mesmo um site estático em SaaS/hospedagem gerenciada: não é preciso cuidar de SO."],
    ["Como o custo muda em relação ao servidor próprio?", "Paga-se pouco nos dias comuns e mais apenas no pico (serviço medido), em vez de comprar um servidor grande que fica ocioso."]
   ]
  },
  {
   "titulo": "Vazamento na nuvem",
   "cenario": "<p>Uma prefeitura migrou os documentos dos servidores para um armazenamento em nuvem pública. Um pesquisador encontrou os arquivos acessíveis por qualquer pessoa na internet.</p>",
   "passos": [
    ["De quem é a responsabilidade?", "Da prefeitura (cliente): a permissão de acesso aos dados é uma configuração do cliente."],
    ["Que medidas evitam a repetição?", "Bloqueio de acesso público por padrão, revisão de permissões, criptografia, monitoramento de configuração e auditoria."],
    ["Que lei brasileira se aplica aos dados pessoais vazados?", "A LGPD, que exige medidas de segurança e comunicação do incidente à ANPD e aos titulares quando houver risco relevante."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Nuvem = 5 características do NIST.", "IaaS → PaaS → SaaS: o provedor assume cada vez mais camadas; dados e acessos são sempre do cliente.", "Pública, privada, comunitária, híbrida; multicloud = vários provedores.", "Responsabilidade compartilhada: DA nuvem (provedor) e NA nuvem (cliente)."]}
 ],
 "glossario": [
  ["On-premises", "Infraestrutura própria, no local da organização."],
  ["Cloud bursting", "Usar a nuvem pública para absorver picos de uma nuvem privada."]
 ]
});
