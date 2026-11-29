FSI.modulo({
 "n": 3,
 "unidade": "Unidade 2",
 "nome": "Gestão de serviços com ITIL",
 "titulo": "Sistema de valor de serviço, princípios, práticas, incidentes, problemas, mudanças e níveis de serviço",
 "duracao": "10 h",
 "resumoCurto": "Os conceitos do ITIL 4 (serviço, valor, utilidade e garantia), as quatro dimensões, o sistema e a cadeia de valor de serviço, os sete princípios orientadores, as práticas mais cobradas (central de serviço, incidente, problema, requisição, habilitação de mudanças, nível de serviço) e o que mudou com a versão 5.",
 "analogia": {
  "titulo": "O pronto-socorro e o laboratório",
  "txt": "<p>No pronto-socorro, a prioridade é <b>estabilizar o paciente</b> o mais rápido possível: isso é o <b>gerenciamento de incidentes</b>. Depois, no laboratório, alguém investiga <b>por que</b> tanta gente chega com o mesmo sintoma: isso é o <b>gerenciamento de problemas</b>.</p><p>Já marcar uma consulta de rotina não é emergência: é uma <b>requisição de serviço</b>. E reformar a ala do hospital precisa ser planejado e autorizado: é uma <b>mudança</b>.</p>"
 },
 "chave": [
  "<b>Serviço</b>: meio de cocriar valor, facilitando resultados que o cliente quer, sem que ele gerencie custos e riscos específicos.",
  "<b>Utilidade</b> (adequado ao propósito: faz o que precisa) + <b>garantia</b> (adequado ao uso: disponível, seguro, com capacidade e continuidade) = valor.",
  "<b>Quatro dimensões</b>: organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos.",
  "<b>SVS</b> (sistema de valor de serviço): princípios orientadores, governança, cadeia de valor de serviço, práticas e melhoria contínua.",
  "<b>Cadeia de valor</b>: planejar; melhorar; engajar; desenho e transição; obter/construir; entregar e suportar.",
  "<b>Sete princípios</b>: foco no valor; comece onde você está; progrida iterativamente com feedback; colabore e promova visibilidade; pense e trabalhe holisticamente; mantenha simples e prático; otimize e automatize.",
  "<b>Incidente</b>: interrupção não planejada ou redução de qualidade (restaurar rápido). <b>Problema</b>: causa de um ou mais incidentes. <b>Erro conhecido</b>: problema analisado ainda sem solução definitiva; <b>solução de contorno</b> reduz o impacto.",
  "Mudanças: <b>padrão</b> (pré-autorizada, baixo risco), <b>normal</b> (avaliada e autorizada) e <b>emergencial</b> (o mais rápido possível). <b>SLA</b> com o cliente; <b>OLA</b> entre áreas internas; <b>UC</b> (contrato de apoio) com fornecedores."
 ],
 "objetivos": [
  "Explicar <b>valor, utilidade e garantia</b>.",
  "Descrever o <b>SVS</b>, a cadeia de valor e os princípios do ITIL 4.",
  "Diferenciar <b>incidente, problema, requisição e mudança</b>.",
  "Analisar <b>dados de chamados</b> para melhorar o serviço."
 ],
 "licoes": [
  {
   "t": "Serviço, valor, utilidade e garantia",
   "txt": "<p>Para o ITIL, valor não é “entregue” pela TI: é <b>cocriado</b> com o cliente. Um serviço de e-mail tem valor quando o professor consegue se comunicar com os alunos sem se preocupar com servidores, antispam ou backup.</p><p>O valor exige duas coisas ao mesmo tempo:</p><ul><li><b>Utilidade</b> (o quê): o serviço faz o que é preciso? Envia e recebe mensagens, tem calendário…</li><li><b>Garantia</b> (como): está disponível quando preciso, tem capacidade, é seguro e tem continuidade?</li></ul><p>Um sistema que faz tudo o que se pede mas vive fora do ar tem utilidade sem garantia: não gera valor.</p><p>Toda gestão de serviços considera as <b>quatro dimensões</b>: pessoas e organização, informação e tecnologia, parceiros e fornecedores, e fluxos de valor e processos. Esquecer uma delas (ex.: treinar as pessoas) derruba a entrega.</p>"
  },
  {
   "t": "O sistema e a cadeia de valor de serviço",
   "txt": "<p>O <b>SVS</b> mostra como as partes trabalham juntas para transformar <b>oportunidade e demanda</b> em <b>valor</b>. Ele tem cinco componentes: os <b>princípios orientadores</b>, a <b>governança</b>, a <b>cadeia de valor de serviço</b>, as <b>práticas</b> e a <b>melhoria contínua</b>.</p><p>A <b>cadeia de valor</b> tem seis atividades, combinadas em fluxos de valor diferentes conforme a situação: <b>planejar</b>, <b>melhorar</b>, <b>engajar</b> (com as partes interessadas), <b>desenho e transição</b>, <b>obter/construir</b> e <b>entregar e suportar</b>.</p><p>O ITIL 4 tem <b>34 práticas</b> (14 de gerenciamento geral, 17 de gerenciamento de serviço e 3 de gerenciamento técnico). Em fevereiro de 2026 saiu o <b>ITIL (versão 5)</b>: mantém as 34 práticas, amplia o foco para produtos, plataformas e serviços em toda a organização, destaca a experiência das partes interessadas e traz orientações para ambientes com IA. As duas versões convivem por pelo menos um ano.</p>",
   "pense": "a cadeia de valor do ITIL é uma sequência fixa de passos?"
  },
  {
   "t": "Incidente, problema, requisição e mudança",
   "txt": "<ul><li><b>Incidente:</b> o Wi-Fi da biblioteca caiu. Objetivo: <b>restaurar o serviço o mais rápido possível</b>, mesmo com uma solução de contorno (reiniciar o roteador). Prioridade = <b>impacto × urgência</b>.</li><li><b>Problema:</b> o Wi-Fi cai toda semana. Objetivo: encontrar a <b>causa-raiz</b> e eliminá-la ou reduzir seu impacto. Fases: identificação, controle (análise; registro do <b>erro conhecido</b> e da <b>solução de contorno</b>) e controle de erros.</li><li><b>Requisição de serviço:</b> pedido do usuário que faz parte da entrega normal: trocar senha, instalar um programa aprovado, acesso a uma pasta. Geralmente padronizado e de baixo risco, ótimo para autoatendimento.</li><li><b>Habilitação de mudanças:</b> maximizar o número de mudanças bem-sucedidas, avaliando riscos e autorizando. Tipos: <b>padrão</b> (baixo risco, pré-autorizada: ex. trocar um switch idêntico), <b>normal</b> (precisa de avaliação e autorização pela autoridade de mudança) e <b>emergencial</b> (implementada o quanto antes, como corrigir uma falha de segurança grave).</li></ul><p>A <b>central de serviço</b> (service desk) é o ponto único de contato com os usuários: recebe incidentes e requisições, por telefone, portal, chat ou e-mail.</p>"
  },
  {
   "t": "Níveis de serviço e melhoria contínua",
   "txt": "<p>O <b>gerenciamento de nível de serviço</b> define metas claras, baseadas no negócio, e acompanha o desempenho. Acordos:</p><ul><li><b>SLA</b> (acordo de nível de serviço): entre o provedor de serviço e o cliente (ex.: chamados de prioridade alta resolvidos em 4 h úteis);</li><li><b>OLA</b> (acordo de nível operacional): entre áreas internas do provedor (ex.: a equipe de redes responde à central em 1 h);</li><li><b>UC</b> (contrato de apoio): com um fornecedor externo (ex.: a operadora do link).</li></ul><p>Cuidado com o <b>efeito melancia</b>: verde por fora (todos os SLAs cumpridos) e vermelho por dentro (usuários insatisfeitos). Por isso o ITIL recomenda ouvir a experiência do usuário, não só medir tempos.</p><p>O <b>modelo de melhoria contínua</b> pergunta: qual a visão? Onde estamos? Aonde queremos chegar? Como chegaremos lá? Agir. Chegamos? Como manter o impulso?</p>"
  }
 ],
 "termos": [
  ["Utilidade", "Adequação ao propósito: o serviço faz o que é preciso."],
  ["Garantia", "Adequação ao uso: disponibilidade, capacidade, segurança e continuidade."],
  ["Erro conhecido", "Problema analisado cuja causa é conhecida, ainda sem solução definitiva."],
  ["Solução de contorno", "Forma de reduzir ou eliminar o impacto de um incidente ou problema sem resolver a causa."],
  ["Autoridade de mudança", "Pessoa ou grupo que autoriza uma mudança."],
  ["OLA", "Acordo de nível operacional entre áreas internas."]
 ],
 "ler": [
  ["PeopleCert (dona do ITIL)", "https://www.peoplecert.org/"],
  ["Novidades do ITIL (versão 5)", "https://www.peoplecert.org/Itil-News-and-Announcements/news-and-announcements"],
  ["Gov.br: Central de serviços e catálogo (SISP)", "https://www.gov.br/governodigital/pt-br/sisp"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "svs",
   "titulo": "O sistema de valor de serviço do ITIL 4 (clique em cada parte)",
   "h": 340,
   "nos": [
    {"id": "op", "x": 90, "y": 170, "t": "Oportunidade\ne demanda", "d": "A entrada do sistema: necessidades e oportunidades das partes interessadas."},
    {"id": "pr", "x": 300, "y": 50, "t": "Princípios\norientadores", "d": "Os sete princípios que guiam todas as decisões."},
    {"id": "gv", "x": 300, "y": 130, "t": "Governança", "d": "Avalia, dirige e monitora as atividades."},
    {"id": "cv", "x": 360, "y": 210, "t": "Cadeia de valor\nde serviço", "d": "Seis atividades: planejar, melhorar, engajar, desenho e transição, obter/construir, entregar e suportar."},
    {"id": "pt", "x": 300, "y": 300, "t": "Práticas", "d": "34 práticas: conjuntos de recursos organizacionais para realizar um trabalho."},
    {"id": "mc", "x": 470, "y": 300, "t": "Melhoria\ncontínua", "d": "Atividade recorrente em todos os níveis."},
    {"id": "vl", "x": 630, "y": 170, "t": "Valor", "d": "A saída: valor cocriado para as partes interessadas."}
   ],
   "liga": [["op", "cv"], ["pr", "cv"], ["gv", "cv"], ["pt", "cv"], ["mc", "cv"], ["cv", "vl"]]
  }
 ],
 "lab": {
  "intro": "Classifique chamados como o atendente da central, escolha o tipo de mudança e analise os dados de chamados do mês.",
  "sims": [
   {
    "tipo": "cenarios",
    "titulo": "Central de serviço: o que é este chamado?",
    "cfg": {
     "id": "sd",
     "rotulo": "Chamado",
     "medidor": {"nome": "Satisfação dos usuários", "ini": 50},
     "itens": [
      {"t": "“O SUAP não abre desde as 8h, ninguém consegue lançar notas.”", "ops": [["Incidente", true, "Interrupção não planejada: restaurar o serviço o quanto antes."], ["Problema", false, "Pode virar um problema depois; o registro agora é de incidente."], ["Requisição", false, "Não é um pedido de algo da oferta normal."]]},
      {"t": "“Preciso de acesso à pasta compartilhada da coordenação.”", "ops": [["Requisição de serviço", true, "Pedido padrão, parte da entrega normal."], ["Incidente", false, "Nada parou de funcionar."], ["Mudança normal", false, "Conceder acesso padronizado é requisição."]]},
      {"t": "É a quinta vez no mês que a impressora do bloco B trava com o mesmo erro.", "ops": [["Abrir um problema para achar a causa-raiz", true, "Incidentes repetidos indicam um problema."], ["Registrar mais um incidente e só reiniciar", false, "Reiniciar é solução de contorno; a causa continua."], ["Trocar todas as impressoras", false, "Sem análise, é chute caro."]]},
      {"t": "A equipe quer atualizar a versão do banco de dados do sistema acadêmico no sábado.", "ops": [["Mudança normal, com avaliação de risco e autorização", true, "Alto impacto: precisa de análise, plano de volta e autorização."], ["Mudança padrão", false, "Não é rotineira nem de baixo risco."], ["Incidente", false, "É planejado."]]},
      {"t": "Foi descoberta uma vulnerabilidade crítica sendo explorada no servidor de e-mail.", "ops": [["Mudança emergencial", true, "Precisa ser implementada o quanto antes, com autorização rápida."], ["Mudança padrão", false, "Não é rotineira."], ["Esperar a próxima janela mensal", false, "O risco é imediato."]]},
      {"t": "Troca de um disco com defeito por outro idêntico, seguindo procedimento documentado e pré-aprovado.", "ops": [["Mudança padrão", true, "Baixo risco, pré-autorizada."], ["Mudança normal", false, "Não precisa de nova avaliação a cada vez."], ["Problema", false, "É a execução de uma ação conhecida."]]}
     ]
    }
   },
   {
    "tipo": "dadosinfo",
    "titulo": "Os chamados do mês",
    "instr": "Filtre, agrupe (somar) e ordene para responder. Depois pense: que melhoria você proporia?",
    "cfg": {
     "id": "ch",
     "colunas": [{"n": "Tipo"}, {"n": "Serviço"}, {"n": "Prioridade"}, {"n": "Chamados", "tipo": "num"}, {"n": "Horas gastas", "tipo": "num"}],
     "linhas": [["Incidente", "Wi-Fi", "Alta", 18, 54], ["Incidente", "E-mail", "Média", 6, 12], ["Incidente", "SUAP", "Alta", 9, 36], ["Incidente", "Impressoras", "Baixa", 14, 28], ["Requisição", "Senha", "Baixa", 40, 20], ["Requisição", "Instalar software", "Média", 12, 24], ["Requisição", "Novo usuário", "Baixa", 15, 15], ["Incidente", "Wi-Fi", "Média", 10, 20], ["Mudança", "SUAP", "Média", 2, 16], ["Mudança", "Wi-Fi", "Alta", 1, 8], ["Incidente", "SUAP", "Média", 5, 10], ["Requisição", "Senha", "Baixa", 22, 11]],
     "perguntas": [
      {"p": "Qual serviço teve mais <b>incidentes</b> (chamados)?", "r": "Wi-Fi", "dica": "Filtre Tipo = Incidente e agrupe por Serviço somando Chamados.", "expl": "Wi-Fi: 28 incidentes. Incidentes repetidos pedem um registro de problema."},
      {"p": "Quantas requisições de troca de <b>senha</b> houve no mês?", "r": 62, "dica": "Filtre Serviço = Senha (ou agrupe por Serviço).", "expl": "62: um portal de autoatendimento de senha liberaria a equipe."},
      {"p": "Que tipo de chamado consumiu mais horas da equipe?", "r": "Incidente", "dica": "Agrupe por Tipo somando Horas gastas.", "expl": "Incidentes: 160 h, contra 70 h de requisições e 24 h de mudanças."},
      {"p": "Quantas horas a equipe gastou com o <b>SUAP</b>, somando tudo?", "r": 62, "dica": "Agrupe por Serviço somando Horas gastas.", "expl": "36 + 16 + 10 = 62 horas."}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-dim",
    "titulo": "Que dimensão do gerenciamento de serviços?",
    "cats": ["Organizações e pessoas", "Informação e tecnologia", "Parceiros e fornecedores", "Fluxos de valor e processos"],
    "itens": [
     ["Treinar os atendentes da central de serviço", 0],
     ["Definir papéis e responsabilidades da equipe", 0],
     ["Base de conhecimento com soluções de contorno", 1],
     ["Ferramenta de gestão de chamados", 1],
     ["Contrato com a operadora do link de internet", 2],
     ["Suporte do fabricante dos servidores", 2],
     ["Fluxo de tratamento de incidentes da abertura ao encerramento", 3],
     ["Etapas para atender uma requisição de novo usuário", 3]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Classifique os chamados da central", "ev": "sd:fim"},
   {"id": "m2", "t": "Acerte todos os chamados", "ev": "sd:perfeito"},
   {"id": "m3", "t": "Responda às 4 perguntas sobre os dados de chamados", "ev": "ch:todas"},
   {"id": "m4", "t": "Classifique as quatro dimensões", "ev": "vis:cl-dim"},
   {"id": "m5", "t": "Explore o sistema de valor de serviço", "ev": "vis:svs"}
  ],
  "guiados": [
   {
    "titulo": "Prioridade = impacto × urgência",
    "txt": "<p>Na matriz da central, impacto e urgência vão de 1 (baixo) a 3 (alto). Prioridade 9 é a mais crítica.</p>",
    "passos": [
     {"p": "O SUAP caiu para todo o campus (impacto 3) em semana de fechamento de notas (urgência 3). Qual a pontuação de prioridade?", "r": 9, "dica": "3 × 3.", "expl": "9: prioridade máxima."},
     {"p": "Um único mouse com defeito num laboratório com mouses reserva (impacto 1, urgência 1)?", "r": 1, "dica": "1 × 1.", "expl": "1: prioridade baixa."}
    ]
   }
  ]
 },
 "fc": [
  ["Utilidade × garantia?", "Utilidade: adequado ao propósito (faz o que precisa). Garantia: adequado ao uso (disponível, seguro, com capacidade e continuidade)."],
  ["Quatro dimensões do ITIL 4?", "Organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos."],
  ["Componentes do SVS?", "Princípios orientadores, governança, cadeia de valor de serviço, práticas e melhoria contínua."],
  ["Seis atividades da cadeia de valor?", "Planejar, melhorar, engajar, desenho e transição, obter/construir, entregar e suportar."],
  ["Sete princípios orientadores?", "Foco no valor; comece onde está; progrida iterativamente com feedback; colabore e promova visibilidade; pense e trabalhe holisticamente; mantenha simples e prático; otimize e automatize."],
  ["Incidente × problema?", "Incidente é a interrupção (restaurar rápido); problema é a causa de incidentes (eliminar a causa)."],
  ["O que é erro conhecido?", "Problema analisado, com causa conhecida, ainda não resolvido definitivamente."],
  ["Tipos de mudança?", "Padrão (pré-autorizada), normal (avaliada e autorizada) e emergencial (o quanto antes)."],
  ["SLA, OLA e UC?", "SLA com o cliente; OLA entre áreas internas; UC com fornecedor externo."],
  ["Como se calcula a prioridade de um incidente?", "Pela combinação de impacto e urgência."],
  ["Função da central de serviço?", "Ponto único de contato entre o provedor e os usuários."],
  ["Quantas práticas tem o ITIL 4?", "34 (14 gerais, 17 de serviço, 3 técnicas)."]
 ],
 "vf": [
  ["No ITIL 4, o valor é cocriado com o cliente.", true, "O provedor não entrega valor sozinho."],
  ["Um serviço com utilidade e sem garantia gera valor pleno.", false, "São necessárias as duas."],
  ["A cadeia de valor de serviço é uma sequência fixa e linear de etapas.", false, "As atividades se combinam em fluxos de valor diferentes."],
  ["O objetivo do gerenciamento de incidentes é encontrar a causa-raiz.", false, "É restaurar o serviço rápido; a causa-raiz é do gerenciamento de problemas."],
  ["Uma solução de contorno pode ser registrada junto ao erro conhecido.", true, "Reduz o impacto enquanto não há solução definitiva."],
  ["Troca de senha é tipicamente uma requisição de serviço.", true, "Faz parte da entrega normal."],
  ["Mudanças padrão precisam de nova avaliação completa a cada execução.", false, "São pré-autorizadas."],
  ["Mudança emergencial deve ser implementada o mais rápido possível.", true, "Ex.: corrigir falha de segurança ativa."],
  ["OLA é o acordo entre o provedor e o cliente final.", false, "Esse é o SLA; OLA é interno."],
  ["Comece onde você está é um dos princípios orientadores do ITIL 4.", true, "Aproveitar o que já existe."],
  ["O ITIL (versão 5) eliminou as 34 práticas do ITIL 4.", false, "Manteve as 34 práticas."],
  ["O efeito melancia mostra SLAs verdes com usuários insatisfeitos.", true, "Medir só tempos pode enganar."]
 ],
 "caderno": [
  ["Explique utilidade e garantia com o exemplo do Wi-Fi do campus.", "Utilidade: dá acesso à internet. Garantia: estável, com capacidade para todos, seguro."],
  ["Liste e explique as quatro dimensões.", "Ver ponto-chave 3 e lição 1."],
  ["Escreva os sete princípios orientadores.", "Ver flashcard 5."],
  ["Diferencie incidente, problema e erro conhecido com um exemplo encadeado.", "Impressora travou (incidente) → trava sempre (problema) → causa: driver; ainda sem correção (erro conhecido, contorno: reinstalar)."],
  ["Dê um exemplo de cada tipo de mudança.", "Padrão: trocar disco idêntico. Normal: atualizar o banco. Emergencial: corrigir vulnerabilidade explorada."],
  ["Diferencie SLA, OLA e UC.", "Cliente, interno e fornecedor."],
  ["Monte uma matriz impacto × urgência 3×3.", "Prioridades de 1 a 9 (ou classes crítica, alta, média, baixa)."],
  ["Por que a central de serviço deve ser o ponto único de contato?", "Para registrar tudo, priorizar, medir e evitar que os usuários procurem técnicos diretamente."],
  ["Proponha duas melhorias com base nos dados de chamados do laboratório.", "Autoatendimento de senha; registro de problema para o Wi-Fi."],
  ["O que mudou no ITIL (versão 5)?", "Mantém as práticas; foco em produtos e serviços na organização toda, experiência das partes interessadas e orientações para IA."]
 ],
 "pbl": [
  {
   "titulo": "A central que só apaga incêndio",
   "cenario": "<p>A TI do campus vive atendendo o mesmo tipo de chamado: Wi-Fi caindo, impressoras travando, senhas esquecidas. Não sobra tempo para nada.</p>",
   "passos": [
    ["Que prática reduz incidentes repetidos?", "Gerenciamento de problemas: investigar a causa-raiz do Wi-Fi e das impressoras."],
    ["Como reduzir as requisições de senha?", "Autoatendimento (portal de redefinição) e base de conhecimento: princípio “otimize e automatize”."],
    ["Que dados usar para convencer a direção?", "Os números de chamados e horas por tipo e serviço, como no laboratório."]
   ]
  },
  {
   "titulo": "SLA com a operadora",
   "cenario": "<p>A diretoria prometeu aos alunos internet com no máximo 2 horas de indisponibilidade por mês. O contrato com a operadora prevê reparo em 8 horas.</p>",
   "passos": [
    ["Que acordos estão desalinhados?", "O SLA com os alunos (2 h) é mais exigente que o UC com a operadora (8 h)."],
    ["Como corrigir?", "Renegociar o UC, contratar um link redundante ou ajustar o SLA à realidade."],
    ["Que dimensão do ITIL foi esquecida?", "Parceiros e fornecedores."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Valor = utilidade + garantia, cocriado.", "SVS: princípios, governança, cadeia de valor (6 atividades), práticas (34), melhoria contínua; 4 dimensões.", "Incidente (restaurar) × problema (causa) × requisição (pedido padrão) × mudança (padrão, normal, emergencial).", "SLA (cliente), OLA (interno), UC (fornecedor); ITIL 5 em 2026 mantém as práticas."]}
 ],
 "glossario": [
  ["Service desk", "Central de serviço: ponto único de contato com os usuários."],
  ["Base de conhecimento", "Repositório de soluções e procedimentos para atendentes e usuários."]
 ]
});
