FSI.modulo({
 "n": 2,
 "unidade": "Unidade 1",
 "nome": "Arquitetura, disponibilidade e custos",
 "titulo": "Escalabilidade, alta disponibilidade, SLA, balanceamento e FinOps",
 "duracao": "8 h",
 "resumoCurto": "Escalar vertical e horizontalmente, balancear carga, calcular disponibilidade (os “noves”) em série e em paralelo, entender SLA/SLO, recuperação de desastres (RPO e RTO), boas práticas de arquitetura e controle de custos.",
 "analogia": {
  "titulo": "Caixas do supermercado",
  "txt": "<p>Quando a fila cresce, o supermercado pode trocar o caixa por um operador mais rápido (<b>escalar verticalmente</b>) ou abrir mais caixas (<b>escalar horizontalmente</b>). Um fiscal que manda cada cliente para o caixa mais livre é o <b>balanceador de carga</b>.</p><p>Se um caixa quebra e há outros abertos, ninguém fica sem atendimento: isso é <b>alta disponibilidade</b>. E fechar caixas quando a loja esvazia é <b>controlar custos</b>.</p>"
 },
 "chave": [
  "<b>Escalabilidade vertical</b> (scale up): máquina maior. <b>Horizontal</b> (scale out): mais máquinas.",
  "<b>Elasticidade</b> = escalar automaticamente para cima e para baixo conforme a demanda (auto scaling).",
  "<b>Balanceador de carga</b> distribui requisições e retira do grupo as instâncias que falham na verificação de saúde (health check).",
  "Disponibilidade em <b>série</b> multiplica: A×B. Em <b>paralelo</b> (redundância): 1 − (1−A)×(1−B).",
  "99,9% ≈ 8,76 h fora do ar por ano; 99,99% ≈ 53 min; 99,999% ≈ 5 min.",
  "<b>SLA</b>: acordo com o cliente (com penalidade). <b>SLO</b>: meta interna. <b>SLI</b>: a medida.",
  "<b>RPO</b>: quanto de dados se pode perder (tempo desde o último backup). <b>RTO</b>: em quanto tempo o serviço precisa voltar.",
  "<b>FinOps</b>: cultura de controle de custos na nuvem: medir, otimizar (desligar, redimensionar, reservar) e operar."
 ],
 "objetivos": [
  "Escolher entre escalar <b>vertical ou horizontalmente</b>.",
  "Calcular a <b>disponibilidade</b> de arquiteturas em série e em paralelo.",
  "Definir <b>RPO e RTO</b> e escolher uma estratégia de recuperação.",
  "Aplicar práticas de <b>otimização de custos</b>."
 ],
 "licoes": [
  {
   "t": "Escalar para cima ou para os lados",
   "txt": "<p>Escalar <b>verticalmente</b> é trocar por uma máquina com mais CPU e memória. É simples, mas tem limite (a maior máquina disponível), normalmente exige reiniciar e mantém um ponto único de falha.</p><p>Escalar <b>horizontalmente</b> é adicionar mais máquinas iguais atrás de um <b>balanceador de carga</b>. Não tem limite prático e aumenta a disponibilidade, mas exige que a aplicação seja <b>sem estado (stateless)</b>: a sessão do usuário não pode ficar guardada na memória de uma única máquina (use um banco, um cache como Redis ou tokens).</p><p>Com <b>auto scaling</b>, um grupo de instâncias cresce quando a CPU passa de um limite e encolhe quando a carga cai: isso é elasticidade na prática.</p>",
   "pense": "o que acontece com o carrinho de compras do usuário se ele estiver guardado na memória de um servidor que o auto scaling desligou?"
  },
  {
   "t": "Calculando os “noves”",
   "txt": "<p>Disponibilidade é o percentual do tempo em que o serviço funciona. Um ano tem 8.760 horas, então:</p><ul><li>99% → 87,6 h fora do ar por ano;</li><li>99,9% (“três noves”) → 8,76 h;</li><li>99,99% → cerca de 53 minutos;</li><li>99,999% → cerca de 5 minutos.</li></ul><p><b>Em série</b> (o pedido passa pelo servidor web E pelo banco), todos precisam estar de pé: multiplique. Web 99,9% e banco 99,5% → 0,999 × 0,995 = 99,4%. A corrente é <b>mais fraca</b> que o elo mais fraco.</p><p><b>Em paralelo</b> (dois servidores web, basta um funcionar), o sistema só cai se os dois caírem juntos: 1 − (0,001 × 0,001) = 99,9999%. A redundância multiplica os noves.</p>"
  },
  {
   "t": "SLA, SLO, RPO e RTO",
   "txt": "<p>O <b>SLA</b> (Service Level Agreement) é o compromisso formal do provedor com o cliente, geralmente com crédito ou multa se não for cumprido. Internamente, a equipe trabalha com <b>SLOs</b> (metas, como 99,95% de requisições com sucesso) medidos por <b>SLIs</b> (indicadores, como a taxa de erros).</p><p>Para desastres, duas métricas guiam a estratégia:</p><ul><li><b>RPO</b> (Recovery Point Objective): perda máxima de dados aceitável. Backup diário → RPO de até 24 h.</li><li><b>RTO</b> (Recovery Time Objective): tempo máximo para voltar a funcionar.</li></ul><p>Estratégias, da mais barata e lenta à mais cara e rápida: <b>backup e restauração</b> → <b>piloto acionado</b> (pilot light: o mínimo ligado em outra região) → <b>standby aquecido</b> (warm standby: uma cópia menor rodando) → <b>ativo-ativo</b> (multissite: duas regiões atendendo ao mesmo tempo).</p>"
  },
  {
   "t": "Boas práticas e custos (FinOps)",
   "txt": "<p>Os grandes provedores publicam guias de arquitetura bem feita. O da AWS (Well-Architected) tem seis pilares: <b>excelência operacional</b>, <b>segurança</b>, <b>confiabilidade</b>, <b>eficiência de desempenho</b>, <b>otimização de custos</b> e <b>sustentabilidade</b>.</p><p>Na nuvem é fácil gastar demais. O <b>FinOps</b> organiza o controle de custos em ciclos: <b>informar</b> (saber quem gasta o quê, com etiquetas/tags), <b>otimizar</b> e <b>operar</b>. Ações comuns:</p><ul><li>desligar ambientes de teste fora do expediente;</li><li>redimensionar (rightsizing) máquinas superdimensionadas;</li><li>usar instâncias <b>reservadas</b> ou planos de economia para cargas constantes;</li><li>usar instâncias <b>spot/preemptivas</b> (bem mais baratas, mas podem ser interrompidas) para tarefas tolerantes a falhas;</li><li>mover dados frios para classes de armazenamento mais baratas.</li></ul>"
  }
 ],
 "termos": [
  ["Stateless", "Aplicação que não guarda estado da sessão na memória local."],
  ["Health check", "Verificação periódica que indica se uma instância está saudável."],
  ["SLA", "Acordo de nível de serviço com o cliente."],
  ["RPO", "Quanto de dados se aceita perder em um desastre."],
  ["RTO", "Quanto tempo se aceita ficar sem o serviço."],
  ["Rightsizing", "Ajustar o tamanho do recurso ao uso real."]
 ],
 "ler": [
  ["AWS Well-Architected Framework", "https://docs.aws.amazon.com/pt_br/wellarchitected/latest/framework/welcome.html"],
  ["FinOps Foundation: o que é FinOps", "https://www.finops.org/introduction/what-is-finops/"],
  ["Google SRE Book: Service Level Objectives", "https://sre.google/sre-book/service-level-objectives/"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "arq-ha",
   "titulo": "Arquitetura web com alta disponibilidade (clique nos elementos)",
   "h": 360,
   "nos": [
    {"id": "u", "x": 90, "y": 180, "t": "Usuários", "d": "Acessam pelo domínio; o DNS aponta para o balanceador."},
    {"id": "lb", "x": 260, "y": 180, "t": "Balanceador\nde carga", "d": "Distribui as requisições e tira do grupo as instâncias que falham no health check."},
    {"id": "w1", "x": 450, "y": 90, "t": "Web (zona A)", "d": "Instância sem estado. Se a zona A cair, a zona B continua atendendo."},
    {"id": "w2", "x": 450, "y": 270, "t": "Web (zona B)", "d": "Faz parte do mesmo grupo de auto scaling."},
    {"id": "db", "x": 640, "y": 120, "t": "Banco principal", "d": "Recebe as escritas e replica para a réplica em outra zona."},
    {"id": "rp", "x": 640, "y": 260, "t": "Réplica", "d": "Assume se o principal falhar (failover). Também pode atender leituras."}
   ],
   "liga": [["u", "lb"], ["lb", "w1"], ["lb", "w2"], ["w1", "db"], ["w2", "db"], ["db", "rp", "replicação"]]
  }
 ],
 "lab": {
  "intro": "Calcule a disponibilidade de arquiteturas reais na planilha, decida como escalar e escolha estratégias de recuperação.",
  "sims": [
   {
    "tipo": "planilha",
    "titulo": "Calculadora de disponibilidade",
    "instr": "As disponibilidades estão em %. Clique na célula, digite a fórmula na barra (comece com =) e tecle Enter.",
    "cfg": {
     "id": "disp",
     "colunas": 4,
     "linhas": 6,
     "dados": [["Componente", "Disponib. (%)", "Horas/ano", "Fora do ar (h/ano)"], ["Servidor web", "99,9", "8760", ""], ["Banco de dados", "99,5", "8760", ""], ["Web + banco (série)", "", "8760", ""], ["2 webs (paralelo)", "", "8760", ""], ["", "", "", ""]],
     "desafios": [
      {"p": "Em <b>D2</b>, calcule as horas fora do ar do servidor web: <code>=(100-B2)/100*C2</code>.", "cel": "D2", "valor": 8.76, "dica": "(100 − 99,9) ÷ 100 × 8760."},
      {"p": "Em <b>D3</b>, faça o mesmo para o banco de dados.", "cel": "D3", "valor": 43.8, "dica": "=(100-B3)/100*C3"},
      {"p": "Em <b>B4</b>, a disponibilidade em <b>série</b> (web E banco): <code>=B2*B3/100</code>.", "cel": "B4", "valor": 99.4, "dica": "Em série, multiplique as disponibilidades."},
      {"p": "Em <b>B5</b>, dois servidores web em <b>paralelo</b>: <code>=100-(100-B2)*(100-B2)/100</code>.", "cel": "B5", "valor": 99.9999, "dica": "Só cai se os dois caírem: 100 − (0,1 × 0,1 ÷ 100)."},
      {"p": "Em <b>D4</b>, as horas fora do ar da arquitetura em série.", "cel": "D4", "valor": 52.52, "dica": "=(100-B4)/100*C4"}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Que estratégia de recuperação?",
    "cfg": {
     "id": "dr",
     "rotulo": "Sistema",
     "medidor": {"nome": "Orçamento bem usado", "ini": 50},
     "itens": [
      {"t": "Biblioteca digital do campus. Pode ficar até 2 dias fora e perder 1 dia de cadastros (RTO 48 h, RPO 24 h).", "ops": [["Backup diário e restauração", true, "A estratégia mais barata atende a RTO e RPO folgados."], ["Ativo-ativo em duas regiões", false, "Caríssimo para um RTO de 48 h."], ["Standby aquecido", false, "Paga por capacidade que não é necessária."]]},
      {"t": "Sistema de matrículas: precisa voltar em até 1 hora, com perda máxima de 5 minutos de dados.", "ops": [["Standby aquecido com replicação contínua do banco", true, "Uma cópia reduzida rodando e o banco replicado atendem RTO de 1 h e RPO de minutos."], ["Backup semanal", false, "RPO de até 7 dias."], ["Nenhuma: é só reiniciar", false, "Não protege contra a perda da região."]]},
      {"t": "Pagamentos de um banco digital: não pode parar nem perder transações.", "ops": [["Ativo-ativo (multissite)", true, "Duas regiões atendendo ao mesmo tempo, com RTO e RPO próximos de zero."], ["Piloto acionado", false, "Leva tempo para escalar o ambiente mínimo."], ["Backup diário", false, "Perderia um dia de transações."]]},
      {"t": "Sistema interno com RTO de 4 horas, em que o orçamento é apertado.", "ops": [["Piloto acionado (pilot light)", true, "Só o essencial (banco replicado) fica ligado; o resto sobe quando necessário."], ["Ativo-ativo", false, "Supera a necessidade e o orçamento."], ["Nada", false, "Sem estratégia, o RTO não seria cumprido."]]}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-escala",
    "titulo": "Vertical, horizontal ou custo?",
    "cats": ["Escala vertical", "Escala horizontal", "Otimização de custo"],
    "itens": [
     ["Trocar a VM de 4 GB por uma de 16 GB", 0],
     ["Aumentar CPU do servidor do banco, com reinício", 0],
     ["Adicionar mais 3 instâncias atrás do balanceador", 1],
     ["Grupo de auto scaling de 2 a 10 instâncias", 1],
     ["Desligar o ambiente de testes à noite e nos fins de semana", 2],
     ["Comprar instância reservada para o banco que roda 24 h", 2],
     ["Usar instâncias spot para renderizar vídeos", 2],
     ["Mover backups antigos para armazenamento de arquivo (frio)", 2]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Cumpra os 5 cálculos de disponibilidade", "ev": "disp:todos"},
   {"id": "m2", "t": "Escolha as estratégias de recuperação", "ev": "dr:fim"},
   {"id": "m3", "t": "Classifique escala e custo", "ev": "vis:cl-escala"},
   {"id": "m4", "t": "Explore a arquitetura de alta disponibilidade", "ev": "vis:arq-ha"}
  ],
  "guiados": [
   {
    "titulo": "Quanto tempo fora do ar?",
    "txt": "<p>Um mês tem cerca de 30 dias = 720 horas = 43.200 minutos.</p>",
    "passos": [
     {"p": "Com SLA de 99,9% no mês, quantos minutos o serviço pode ficar fora?", "r": 43.2, "dica": "0,1% de 43.200.", "expl": "43,2 minutos por mês."},
     {"p": "E com 99,99%?", "r": 4.32, "dica": "0,01% de 43.200.", "expl": "Pouco mais de 4 minutos: cada nove a mais divide o tempo permitido por 10."}
    ]
   }
  ]
 },
 "fc": [
  ["Escala vertical × horizontal?", "Vertical: máquina maior. Horizontal: mais máquinas."],
  ["Por que a escala horizontal exige aplicações sem estado?", "Porque qualquer instância pode atender qualquer requisição; a sessão não pode ficar presa na memória de uma só."],
  ["Disponibilidade de dois componentes em série?", "Multiplicam-se: A × B."],
  ["Disponibilidade de dois componentes redundantes em paralelo?", "1 − (1 − A) × (1 − B)."],
  ["Quanto tempo por ano representa 99,9%?", "Cerca de 8,76 horas fora do ar."],
  ["SLA, SLO e SLI?", "SLA: acordo com o cliente. SLO: meta interna. SLI: indicador medido."],
  ["O que é RPO?", "A perda máxima de dados aceitável, medida em tempo."],
  ["O que é RTO?", "O tempo máximo aceitável para restabelecer o serviço."],
  ["Estratégias de DR da mais barata à mais cara?", "Backup e restauração, pilot light, warm standby, ativo-ativo (multissite)."],
  ["Função do balanceador de carga?", "Distribuir requisições e remover instâncias doentes (health check)."],
  ["O que é FinOps?", "Prática de gestão financeira da nuvem: informar, otimizar e operar custos."],
  ["Instância spot é boa para quê?", "Cargas tolerantes a interrupção (lotes, renderização), por ser muito mais barata."]
 ],
 "vf": [
  ["Escalar verticalmente elimina o ponto único de falha.", false, "Continua havendo uma única máquina."],
  ["Dois componentes de 99% em série resultam em cerca de 98,01%.", true, "0,99 × 0,99 = 0,9801."],
  ["Redundância em paralelo aumenta a disponibilidade total.", true, "O sistema só cai se todos os componentes caírem juntos."],
  ["RPO de zero significa que nenhum dado pode ser perdido.", true, "Exige replicação síncrona."],
  ["O backup diário garante RTO de poucos minutos.", false, "Backup diário afeta o RPO; restaurar costuma levar horas."],
  ["SLO é o contrato com multa assinado com o cliente.", false, "Esse é o SLA; o SLO é a meta interna."],
  ["Auto scaling é um exemplo de elasticidade.", true, "Aumenta e reduz instâncias automaticamente."],
  ["O balanceador de carga deixa de enviar tráfego para instâncias que falham no health check.", true, "É o que garante a continuidade do serviço."],
  ["Instâncias reservadas são indicadas para cargas que rodam sem parar.", true, "Compromisso de uso em troca de desconto."],
  ["Instâncias spot nunca são interrompidas pelo provedor.", false, "Podem ser interrompidas: por isso são baratas."],
  ["Etiquetar (tag) recursos ajuda a saber quem gasta o quê.", true, "É a base da fase “informar” do FinOps."],
  ["Ativo-ativo em duas regiões é a estratégia de DR mais barata.", false, "É a mais cara, com menor RTO e RPO."]
 ],
 "caderno": [
  ["Calcule a disponibilidade de web (99,95%) em série com banco (99,9%).", "0,9995 × 0,999 ≈ 99,85%."],
  ["Calcule a disponibilidade de três servidores de 99% em paralelo.", "1 − 0,01³ = 99,9999%."],
  ["Explique por que “a corrente é mais fraca que o elo mais fraco” em série.", "Porque multiplicar valores menores que 1 sempre dá um resultado menor que cada um deles."],
  ["Defina RPO e RTO com um exemplo da escola.", "Ex.: o diário de classe pode perder no máximo 1 hora de lançamentos (RPO) e voltar em até 4 horas (RTO)."],
  ["Compare pilot light e warm standby.", "Pilot light mantém só o essencial (dados); warm standby mantém uma versão reduzida do sistema inteiro rodando, voltando mais rápido."],
  ["Liste os seis pilares do Well-Architected.", "Excelência operacional, segurança, confiabilidade, eficiência de desempenho, otimização de custos e sustentabilidade."],
  ["Cite três ações de FinOps.", "Desligar recursos ociosos, rightsizing, reservas e planos de economia, spot, armazenamento frio, tags e alertas de orçamento."],
  ["Onde guardar a sessão de usuários numa aplicação escalada horizontalmente?", "Num armazenamento compartilhado: banco, cache como Redis, ou tokens no cliente (ex.: JWT)."],
  ["Por que 99,999% é tão caro?", "Porque permite só uns 5 minutos de falha por ano, exigindo redundância em tudo, automação e várias regiões."],
  ["Qual a diferença entre escalabilidade e elasticidade?", "Escalabilidade é poder crescer; elasticidade é crescer e diminuir automaticamente conforme a demanda."]
 ],
 "pbl": [
  {
   "titulo": "Matrículas sem fila",
   "cenario": "<p>O sistema de matrículas roda numa única VM e trava no primeiro dia de inscrições. No resto do semestre, a máquina fica quase ociosa.</p>",
   "passos": [
    ["Escalar vertical ou horizontalmente?", "Horizontalmente, com balanceador e auto scaling: aguenta o pico e reduz no resto do semestre."],
    ["Que mudança a aplicação precisa?", "Ser stateless: sessões em banco ou cache compartilhado."],
    ["Como medir se deu certo?", "Com SLIs (latência, taxa de erros) comparados a um SLO, ex.: 99,9% das requisições em menos de 1 s."]
   ]
  },
  {
   "titulo": "A conta da nuvem explodiu",
   "cenario": "<p>A fatura mensal da nuvem do instituto triplicou. Ninguém sabe dizer de quais projetos vêm os gastos.</p>",
   "passos": [
    ["Primeiro passo?", "Informar: aplicar tags por projeto e responsável e ativar relatórios de custo."],
    ["Que otimizações procurar?", "Máquinas ociosas, superdimensionadas, ambientes de teste ligados à noite, discos e IPs órfãos, dados quentes que podiam ser frios."],
    ["Como evitar novas surpresas?", "Orçamentos com alertas, revisão mensal e responsáveis por custo (operar)."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Vertical = maior; horizontal = mais (com balanceador e stateless).", "Série multiplica; paralelo = 1 − produto das falhas.", "SLA (contrato), SLO (meta), SLI (medida); RPO (dados), RTO (tempo).", "FinOps: informar, otimizar, operar."]}
 ],
 "glossario": [
  ["Failover", "Troca automática para um componente reserva quando o principal falha."],
  ["Multissite", "Estratégia ativo-ativo em mais de um local."]
 ]
});
