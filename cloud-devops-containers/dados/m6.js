FSI.modulo({
 "n": 6,
 "unidade": "Unidade 3",
 "nome": "DevOps, CI/CD e SRE",
 "titulo": "Cultura DevOps, integração e entrega contínuas, infraestrutura como código, observabilidade e confiabilidade",
 "duracao": "12 h",
 "resumoCurto": "O que é DevOps (CALMS e as Três Maneiras), pipelines de CI/CD, entrega × implantação contínua, estratégias de deploy (blue-green, canário), infraestrutura como código, GitOps, observabilidade (logs, métricas, traces), métricas DORA, SRE com SLO e orçamento de erros, e DevSecOps.",
 "analogia": {
  "titulo": "A cozinha do restaurante",
  "txt": "<p>Antes, o chef criava pratos e jogava a receita por cima do muro para a equipe do salão, que se virava quando o cliente reclamava. No <b>DevOps</b>, cozinha e salão trabalham juntos, provam tudo antes de servir e recebem a opinião do cliente na hora.</p><p>A <b>esteira de CI/CD</b> é a linha de montagem que testa cada ingrediente automaticamente; a <b>infraestrutura como código</b> é a planta da cozinha guardada em arquivo, para montar outra igual em minutos; a <b>observabilidade</b> são os termômetros e câmeras que mostram o que está acontecendo.</p>"
 },
 "chave": [
  "<b>DevOps</b>: cultura e práticas que unem desenvolvimento e operação para entregar valor com rapidez e estabilidade. <b>CALMS</b>: Cultura, Automação, Lean, Medição e Compartilhamento (Sharing).",
  "<b>As Três Maneiras</b>: fluxo (da ideia à produção), feedback (rápido e constante) e aprendizado contínuo (experimentação).",
  "<b>CI</b> (integração contínua): integrar o código várias vezes ao dia, com build e testes automáticos a cada commit.",
  "<b>Entrega contínua</b>: todo commit aprovado fica pronto para produção; o deploy é um clique. <b>Implantação contínua</b>: vai para produção sozinho.",
  "Deploys: <b>rolling</b>, <b>blue-green</b> (troca entre dois ambientes), <b>canário</b> (pequena fatia de usuários primeiro), feature flags.",
  "<b>IaC</b>: infraestrutura descrita em código versionado. Terraform/OpenTofu (provisiona, declarativo), Ansible (configura), CloudFormation, Bicep. <b>GitOps</b>: o Git é a fonte da verdade do ambiente.",
  "<b>Observabilidade</b>: logs, métricas e traces (rastreamento distribuído). Ferramentas: Prometheus, Grafana, OpenTelemetry, Loki, Jaeger.",
  "<b>DORA</b>: frequência de deploy, tempo de espera (lead time) para mudanças, taxa de falha de mudanças e tempo para recuperar. <b>SRE</b>: SLOs e <b>orçamento de erros</b> = 100% − SLO."
 ],
 "objetivos": [
  "Explicar a <b>cultura DevOps</b> e seus princípios.",
  "Montar um <b>pipeline de CI/CD</b> e escolher a estratégia de deploy.",
  "Diferenciar ferramentas de <b>IaC</b> e aplicar GitOps.",
  "Medir com <b>DORA</b>, SLOs e <b>orçamento de erros</b>."
 ],
 "licoes": [
  {
   "t": "DevOps é cultura (e também automação)",
   "txt": "<p>DevOps não é um cargo nem uma ferramenta: é a quebra do “muro” entre quem desenvolve e quem opera. As equipes compartilham objetivos (entregar e manter estável), responsabilidades e métricas.</p><p>O modelo <b>CALMS</b> resume os pilares: <b>Cultura</b> de colaboração sem culpados, <b>Automação</b> de tudo o que é repetitivo, <b>Lean</b> (pequenos lotes, eliminar desperdício), <b>Medição</b> (decisões com dados) e <b>Compartilhamento</b> de conhecimento.</p><p>As <b>Três Maneiras</b> (do livro <i>The DevOps Handbook</i>): 1) otimizar o <b>fluxo</b> do trabalho até o cliente; 2) amplificar o <b>feedback</b> de volta; 3) criar uma cultura de <b>experimentação e aprendizado</b>. Pós-incidente, faz-se um <b>postmortem sem culpados</b>: o foco é corrigir o sistema, não punir pessoas.</p>"
  },
  {
   "t": "O pipeline de CI/CD",
   "txt": "<p>Um pipeline típico, disparado a cada push:</p><ol><li><b>Commit</b> no Git (de preferência em ramos curtos ou direto no tronco, com revisão).</li><li><b>Build</b>: compilar ou construir a imagem.</li><li><b>Testes</b>: unitários, depois integração; análise estática e de segurança (SAST, dependências, imagem).</li><li><b>Publicar o artefato</b> versionado (imagem no registro).</li><li><b>Deploy em homologação</b> e testes de aceitação.</li><li><b>Deploy em produção</b>: com aprovação (entrega contínua) ou automático (implantação contínua).</li><li><b>Monitorar</b> e, se piorar, voltar (rollback).</li></ol><p>Ferramentas: GitHub Actions, GitLab CI, Jenkins, Azure DevOps, Argo CD (GitOps). Regra de ouro: <b>se o pipeline quebrou, consertá-lo é prioridade da equipe</b>.</p><p><b>Blue-green</b>: duas produções idênticas; a nova (green) é preparada e o tráfego é trocado de uma vez, com volta instantânea. <b>Canário</b>: a nova versão recebe 5% do tráfego; se as métricas estiverem boas, aumenta aos poucos.</p>",
   "pense": "qual a diferença prática entre entrega contínua e implantação contínua?"
  },
  {
   "t": "Infraestrutura como código e GitOps",
   "txt": "<p>Criar servidores clicando no painel é lento, propenso a erro e não deixa histórico. Com <b>IaC</b>, a infraestrutura é um arquivo revisado e versionado:</p><pre><code>resource \"aws_instance\" \"web\" {\n  ami           = \"ami-0abc123\"\n  instance_type = \"t3.small\"\n  tags = { Projeto = \"feira-ciencias\" }\n}</code></pre><ul><li><b>Declarativo</b> (Terraform/OpenTofu, CloudFormation, Bicep, YAML do Kubernetes): você diz o resultado; a ferramenta calcula o que mudar (<code>terraform plan</code>, <code>apply</code>).</li><li><b>Imperativo/procedural</b> (scripts, Ansible em parte): você diz os passos.</li><li><b>Provisionamento</b> (criar recursos: Terraform) × <b>gerência de configuração</b> (o que vai dentro deles: Ansible, Puppet, Chef).</li><li><b>Idempotência</b>: aplicar duas vezes dá o mesmo resultado.</li><li><b>Infraestrutura imutável</b>: em vez de mexer no servidor, cria-se um novo e descarta-se o antigo (evita o desvio de configuração, ou drift).</li></ul><p>No <b>GitOps</b>, o repositório Git descreve o estado do ambiente; um agente (Argo CD, Flux) no cluster aplica e corrige sozinho qualquer diferença.</p>"
  },
  {
   "t": "Observabilidade, DORA, SRE e DevSecOps",
   "txt": "<p><b>Monitorar</b> é saber se algo está quebrado; <b>observabilidade</b> é conseguir perguntar <i>por quê</i>. Os três sinais: <b>logs</b> (eventos), <b>métricas</b> (números ao longo do tempo) e <b>traces</b> (o caminho de uma requisição entre serviços). Os “sinais dourados” do Google: latência, tráfego, erros e saturação.</p><p>As métricas <b>DORA</b> medem o desempenho de entrega: frequência de deploy, lead time para mudanças, taxa de falha de mudanças e tempo para restaurar o serviço.</p><p>O <b>SRE</b> (Site Reliability Engineering, criado no Google) trata operação como engenharia de software. Com um SLO de 99,9% de disponibilidade no mês, o <b>orçamento de erros</b> é 0,1% (≈ 43 minutos). Enquanto sobra orçamento, a equipe lança novidades; quando ele acaba, prioriza confiabilidade. SRE também busca reduzir o <b>toil</b> (trabalho manual repetitivo).</p><p><b>DevSecOps</b> “desloca a segurança para a esquerda” (shift left): análise de código (SAST), de dependências (SCA), de imagens, testes dinâmicos (DAST) e gestão de segredos dentro do pipeline.</p>"
  }
 ],
 "termos": [
  ["CALMS", "Cultura, Automação, Lean, Medição e Compartilhamento."],
  ["Integração contínua", "Integrar e testar o código automaticamente a cada mudança."],
  ["Canário", "Liberar a nova versão para uma pequena parte dos usuários primeiro."],
  ["IaC", "Infraestrutura como código: recursos descritos em arquivos versionados."],
  ["Drift", "Desvio entre a configuração real e a descrita no código."],
  ["Orçamento de erros", "Margem de falha permitida pelo SLO (100% − SLO)."]
 ],
 "ler": [
  ["DORA: as quatro métricas", "https://dora.dev/guides/dora-metrics-four-keys/"],
  ["Google SRE Book (gratuito)", "https://sre.google/sre-book/table-of-contents/"],
  ["GitHub Actions: documentação", "https://docs.github.com/pt/actions"],
  ["OpenTelemetry: conceitos de observabilidade", "https://opentelemetry.io/pt/docs/concepts/observability-primer/"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "pipe",
   "titulo": "O caminho de um commit até a produção",
   "ordenar": true,
   "passos": [
    {"t": "Commit e push", "d": "A mudança pequena chega ao repositório."},
    {"t": "Build", "d": "Compila o código ou constrói a imagem."},
    {"t": "Testes e análises", "d": "Unitários, integração, SAST e dependências."},
    {"t": "Artefato versionado", "d": "Imagem publicada no registro com tag única."},
    {"t": "Homologação", "d": "Deploy automático e testes de aceitação."},
    {"t": "Produção", "d": "Canário ou blue-green, com aprovação ou automático."},
    {"t": "Monitoramento", "d": "Métricas e alertas; rollback se piorar."}
   ]
  }
 ],
 "lab": {
  "intro": "Monte e rode um pipeline, calcule as métricas DORA e o orçamento de erros e decida estratégias de deploy.",
  "sims": [
   {
    "tipo": "fluxo",
    "titulo": "Monte o pipeline de CI/CD",
    "instr": "Toque numa peça e depois na etapa a que ela pertence. Com tudo certo, rode o pipeline.",
    "cfg": {
     "id": "pp",
     "etapas": [{"t": "Integração contínua (CI)"}, {"t": "Entrega (CD)"}, {"t": "Operação e feedback"}],
     "pecas": [["Rodar testes unitários a cada push", 0], ["Análise estática e de dependências (SAST/SCA)", 0], ["Construir a imagem com a tag do commit", 0], ["Deploy automático em homologação", 1], ["Liberar 5% dos usuários na nova versão (canário)", 1], ["Trocar o tráfego do ambiente blue para o green", 1], ["Painel com latência, tráfego, erros e saturação", 2], ["Postmortem sem culpados após o incidente", 2]],
     "rodar": ["Ana faz push de uma correção no formulário de matrícula.", "O build gera a imagem matricula:7f3c2a e os 214 testes passam; o SAST não acha nada grave.", "A imagem vai para homologação; os testes de aceitação passam.", "Em produção, 5% dos usuários recebem a versão nova; a taxa de erros não muda, então o tráfego sobe para 100%.", "O painel mostra latência estável. Uma semana depois, um incidente gera um postmortem que vira melhoria no pipeline."]
    }
   },
   {
    "tipo": "planilha",
    "titulo": "Métricas DORA e orçamento de erros",
    "instr": "Dados de um mês (30 dias) da equipe do sistema acadêmico.",
    "cfg": {
     "id": "dora",
     "colunas": 3,
     "linhas": 9,
     "dados": [["Indicador", "Valor", "Resultado"], ["Deploys no mês", "60", ""], ["Deploys que causaram falha", "6", ""], ["Minutos fora do ar no mês", "30", ""], ["Minutos no mês", "43200", ""], ["SLO de disponibilidade (%)", "99,9", ""], ["Orçamento de erros (min)", "", ""], ["Orçamento restante (min)", "", ""], ["", "", ""]],
     "desafios": [
      {"p": "Em <b>C2</b>, a frequência média de deploys por dia: <code>=B2/30</code>.", "cel": "C2", "valor": 2, "dica": "60 deploys ÷ 30 dias."},
      {"p": "Em <b>C3</b>, a taxa de falha de mudanças em %: <code>=B3/B2*100</code>.", "cel": "C3", "valor": 10, "dica": "6 de 60."},
      {"p": "Em <b>C4</b>, a disponibilidade real em %: <code>=(B5-B4)/B5*100</code>.", "cel": "C4", "valor": 99.93, "dica": "(43200 − 30) ÷ 43200 × 100."},
      {"p": "Em <b>B7</b>, o orçamento de erros em minutos: <code>=(100-B6)/100*B5</code>.", "cel": "B7", "valor": 43.2, "dica": "0,1% de 43.200."},
      {"p": "Em <b>B8</b>, quanto do orçamento ainda resta: <code>=B7-B4</code>.", "cel": "B8", "valor": 13.2, "dica": "43,2 − 30."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Que prática resolve?",
    "cfg": {
     "id": "dvo",
     "rotulo": "Situação",
     "medidor": {"nome": "Saúde da entrega", "ini": 50},
     "itens": [
      {"t": "Cada desenvolvedor integra o código só no fim do mês, e o “dia da integração” sempre dá conflito.", "ops": [["Integração contínua: integrar pequeno e várias vezes ao dia, com testes automáticos", true, "Lotes pequenos geram conflitos pequenos e feedback rápido."], ["Mais reuniões de integração", false, "Não ataca a causa: lotes grandes."], ["Proibir ramos", false, "Ajuda a integrar, mas sem testes automáticos o problema volta."]]},
      {"t": "Ninguém sabe como o servidor de produção foi configurado; montar outro igual leva uma semana.", "ops": [["Infraestrutura como código versionada", true, "O ambiente vira arquivo revisado e reproduzível."], ["Tirar print das telas de configuração", false, "Não é reproduzível nem automatizável."], ["Nunca mais mexer no servidor", false, "Não resolve recriar nem evoluir."]]},
      {"t": "A nova versão do app pode ter um bug grave; a equipe quer arriscar só uma parte dos usuários.", "ops": [["Deploy canário", true, "Pequena fatia primeiro; amplia se as métricas forem boas."], ["Big bang à meia-noite", false, "Todos os usuários sofrem se der errado."], ["Adiar o lançamento para sempre", false, "Não entrega valor."]]},
      {"t": "O SLO é 99,9% e o orçamento de erros do mês já acabou na segunda semana.", "ops": [["Congelar novidades e priorizar confiabilidade até o orçamento se recompor", true, "É a política de orçamento de erros do SRE."], ["Lançar mais funcionalidades para compensar", false, "Aumenta o risco."], ["Mudar o SLO para 90%", false, "O SLO deve refletir o que o usuário precisa, não ser ajustado para esconder o problema."]]},
      {"t": "Um incidente foi causado por um comando errado de um operador.", "ops": [["Postmortem sem culpados e automação do procedimento", true, "O foco é o sistema que permitiu o erro."], ["Demitir o operador", false, "Gera medo e esconde problemas futuros."], ["Não registrar nada", false, "Perde-se o aprendizado."]]}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-iac",
    "titulo": "Que ferramenta ou sinal é este?",
    "cats": ["Provisionamento (IaC)", "Gerência de configuração", "CI/CD", "Observabilidade"],
    "itens": [
     ["Terraform / OpenTofu", 0],
     ["AWS CloudFormation", 0],
     ["Ansible", 1],
     ["Puppet", 1],
     ["GitHub Actions", 2],
     ["Jenkins", 2],
     ["Prometheus", 3],
     ["OpenTelemetry", 3]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Monte o pipeline corretamente", "ev": "pp:montou"},
   {"id": "m2", "t": "Rode o pipeline até a produção", "ev": "pp:rodou"},
   {"id": "m3", "t": "Calcule DORA e orçamento de erros", "ev": "dora:todos"},
   {"id": "m4", "t": "Resolva as situações de DevOps", "ev": "dvo:fim"},
   {"id": "m5", "t": "Classifique ferramentas e sinais", "ev": "vis:cl-iac"},
   {"id": "m6", "t": "Ordene o caminho do commit", "ev": "ord:pipe"}
  ],
  "guiados": [
   {
    "titulo": "Lead time para mudanças",
    "txt": "<p>Um commit é feito às 9h de segunda. O pipeline leva 40 minutos; a homologação espera aprovação até as 15h; o deploy em produção é feito às 15h20.</p>",
    "passos": [
     {"p": "Quantos minutos de lead time (do commit até a produção)?", "r": 380, "dica": "Das 9h00 às 15h20.", "expl": "380 minutos (6 h 20). Desses, só 40 são do pipeline: o resto é espera."},
     {"p": "Se a aprovação manual fosse removida (deploy logo após a homologação, que leva 20 min), qual seria o lead time em minutos?", "r": 60, "dica": "40 do pipeline + 20 da homologação.", "expl": "60 minutos: a espera por aprovação era o gargalo."}
    ]
   }
  ]
 },
 "fc": [
  ["O que significa CALMS?", "Cultura, Automação, Lean, Medição e Compartilhamento."],
  ["Quais são as Três Maneiras do DevOps?", "Fluxo, feedback e aprendizado/experimentação contínuos."],
  ["Integração contínua?", "Integrar o código ao tronco várias vezes ao dia com build e testes automáticos."],
  ["Entrega contínua × implantação contínua?", "Na entrega, o deploy em produção é uma decisão (um clique); na implantação, é automático."],
  ["Blue-green?", "Dois ambientes idênticos; troca-se o tráfego do antigo para o novo de uma vez, com volta rápida."],
  ["Canário?", "A nova versão recebe uma pequena parte do tráfego antes de ir para todos."],
  ["Terraform × Ansible?", "Terraform provisiona recursos de forma declarativa; Ansible configura o que roda dentro deles."],
  ["O que é idempotência em IaC?", "Aplicar a mesma definição várias vezes produz o mesmo resultado."],
  ["O que é GitOps?", "O Git é a fonte da verdade do ambiente; um agente aplica e corrige o estado automaticamente."],
  ["Três pilares da observabilidade?", "Logs, métricas e traces."],
  ["Quatro métricas DORA?", "Frequência de deploy, lead time para mudanças, taxa de falha de mudanças e tempo para restaurar o serviço."],
  ["Orçamento de erros?", "100% − SLO: quanto de falha é permitido no período."]
 ],
 "vf": [
  ["DevOps é principalmente o nome de um cargo na equipe de infraestrutura.", false, "É uma cultura e um conjunto de práticas."],
  ["Na implantação contínua, mudanças aprovadas no pipeline vão para produção automaticamente.", true, "Sem passo manual."],
  ["O deploy canário libera a versão nova para todos os usuários ao mesmo tempo.", false, "Começa com uma fatia pequena."],
  ["Terraform é uma ferramenta declarativa de infraestrutura como código.", true, "Você descreve o estado desejado."],
  ["Infraestrutura imutável reduz o desvio de configuração (drift).", true, "Servidores são substituídos, não alterados."],
  ["Traces mostram o caminho de uma requisição entre vários serviços.", true, "Rastreamento distribuído."],
  ["Taxa de falha de mudanças é uma das métricas DORA.", true, "Ao lado de frequência, lead time e tempo de restauração."],
  ["Com SLO de 99,9% num mês de 30 dias, o orçamento de erros é de cerca de 43 minutos.", true, "0,1% de 43.200 minutos."],
  ["Postmortem sem culpados significa que ninguém analisa o incidente.", false, "Analisa-se a fundo, mas focando nas falhas do sistema, não em punir."],
  ["DevSecOps leva a segurança para as etapas iniciais do pipeline.", true, "Shift left."],
  ["Se o pipeline de CI quebrou, a equipe deve continuar enviando mudanças normalmente.", false, "Consertar o pipeline vem primeiro."],
  ["Toil é o trabalho manual e repetitivo que o SRE busca reduzir.", true, "Automatizar libera tempo para engenharia."]
 ],
 "caderno": [
  ["Explique DevOps para alguém que nunca ouviu falar.", "Juntar quem desenvolve e quem opera, com automação e medição, para entregar mudanças pequenas, frequentes e estáveis."],
  ["Liste as etapas de um pipeline de CI/CD.", "Commit, build, testes e análises, artefato versionado, homologação, produção, monitoramento."],
  ["Compare blue-green e canário.", "Blue-green troca tudo de uma vez entre dois ambientes; canário aumenta gradualmente a fatia de usuários."],
  ["Diferencie provisionamento e gerência de configuração, com uma ferramenta de cada.", "Provisionar = criar recursos (Terraform); configurar = instalar e ajustar o que roda neles (Ansible)."],
  ["Escreva um exemplo de recurso Terraform.", "resource \"aws_s3_bucket\" \"site\" { bucket = \"site-feira\" }"],
  ["Explique os sinais dourados do Google.", "Latência, tráfego, erros e saturação."],
  ["Calcule o orçamento de erros de um SLO de 99,5% em 30 dias.", "0,5% de 43.200 = 216 minutos."],
  ["Explique as quatro métricas DORA.", "Quantas vezes publica, quanto tempo do commit à produção, quantos deploys falham e em quanto tempo se recupera."],
  ["O que é shift left em segurança?", "Fazer as verificações de segurança cedo, no código e no pipeline, em vez de só no fim."],
  ["O que é GitOps e qual ferramenta o implementa?", "O ambiente descrito no Git é aplicado e reconciliado automaticamente; Argo CD ou Flux."]
 ],
 "pbl": [
  {
   "titulo": "Do FTP ao pipeline",
   "cenario": "<p>O site do campus é atualizado copiando arquivos por FTP direto para o servidor. Às vezes alguém sobe o arquivo errado e o site cai no meio da tarde.</p>",
   "passos": [
    ["Qual o primeiro passo?", "Colocar o código no Git, com revisão de mudanças (pull requests)."],
    ["Como automatizar a publicação?", "Pipeline (ex.: GitHub Actions) que testa e publica a cada mudança aprovada, em homologação e depois em produção."],
    ["Como voltar rápido se der errado?", "Artefatos versionados e rollback para a versão anterior (ou blue-green)."]
   ]
  },
  {
   "titulo": "SLO para o sistema acadêmico",
   "cenario": "<p>Os alunos reclamam que o sistema acadêmico vive fora do ar no fim do semestre, mas a equipe diz que “está tudo bem”.</p>",
   "passos": [
    ["Como medir de forma objetiva?", "Definir SLIs (disponibilidade, latência) e um SLO (ex.: 99,5% das requisições com sucesso em menos de 2 s)."],
    ["O que fazer quando o orçamento de erros acabar?", "Pausar novidades e priorizar correções de confiabilidade."],
    ["Que ferramentas ajudariam?", "Prometheus e Grafana para métricas e alertas; logs centralizados; traces com OpenTelemetry."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["DevOps = cultura (CALMS, Três Maneiras) + automação.", "CI integra e testa; CD entrega (clique) ou implanta (automático); canário e blue-green reduzem riscos.", "IaC declarativa, idempotente e versionada; GitOps reconcilia pelo Git.", "Observabilidade (logs, métricas, traces), DORA, SLO e orçamento de erros; DevSecOps leva a segurança para a esquerda."]}
 ],
 "glossario": [
  ["Feature flag", "Chave que liga ou desliga uma funcionalidade sem novo deploy."],
  ["Trunk-based development", "Prática de integrar com frequência no ramo principal, com ramos de vida curta."]
 ]
});
