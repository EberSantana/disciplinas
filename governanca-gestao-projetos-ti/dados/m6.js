FSI.modulo({
 "n": 6,
 "unidade": "Unidade 3",
 "nome": "Métodos ágeis",
 "titulo": "Manifesto Ágil, Scrum (Guia 2020), Kanban, XP, Lean e métricas de fluxo",
 "duracao": "10 h",
 "resumoCurto": "Os valores e princípios do Manifesto Ágil, o Scrum como está no Guia de 2020 (pilares, valores, responsabilidades, eventos, artefatos e compromissos), Kanban e a lei de Little, práticas do XP, desperdícios do Lean, escala (SAFe, LeSS) e métricas como velocidade, burndown e tempo de ciclo.",
 "analogia": {
  "titulo": "A viagem com GPS que recalcula",
  "txt": "<p>No método tradicional, você imprime o mapa inteiro antes de sair e segue à risca, mesmo que a estrada esteja fechada. No <b>ágil</b>, você define o destino, anda um trecho curto, olha onde está e ajusta a rota: é o GPS que recalcula.</p><p>No <b>Scrum</b>, cada trecho é uma <b>Sprint</b> de até um mês, que termina com algo pronto para mostrar. No <b>Kanban</b>, não há trechos fixos: o trabalho flui num quadro, e o segredo é não começar mais coisas do que se consegue terminar.</p>"
 },
 "chave": [
  "<b>Manifesto Ágil</b> (2001): indivíduos e interações mais que processos e ferramentas; software em funcionamento mais que documentação abrangente; colaboração com o cliente mais que negociação de contratos; responder a mudanças mais que seguir um plano. (Os itens da direita também têm valor.)",
  "<b>Scrum</b>: pilares <b>transparência, inspeção e adaptação</b>; valores compromisso, foco, abertura, respeito e coragem.",
  "Três responsabilidades: <b>Product Owner</b> (maximiza o valor, ordena o Product Backlog), <b>Scrum Master</b> (eficácia do time, serve a todos) e <b>Developers</b> (criam o incremento). Time pequeno, normalmente até 10 pessoas.",
  "Eventos: a <b>Sprint</b> (até 1 mês) contém Sprint Planning, Daily Scrum (15 min), Sprint Review e Sprint Retrospective.",
  "Artefatos e compromissos: Product Backlog → <b>Meta do Produto</b>; Sprint Backlog → <b>Meta da Sprint</b>; Incremento → <b>Definição de Pronto</b>.",
  "<b>Kanban</b>: visualizar o fluxo, <b>limitar o trabalho em progresso (WIP)</b>, gerenciar o fluxo. <b>Lei de Little</b>: tempo médio de atravessamento = WIP ÷ vazão.",
  "<b>XP</b>: programação em par, TDD, integração contínua, refatoração, pequenas entregas, propriedade coletiva do código. <b>Lean</b>: eliminar desperdícios, entregar rápido, amplificar o aprendizado.",
  "Métricas: <b>velocidade</b> (pontos por sprint), <b>burndown</b>, <b>lead time</b> e <b>cycle time</b>. Escala: <b>SAFe</b>, <b>LeSS</b>, Nexus."
 ],
 "objetivos": [
  "Explicar os <b>valores e princípios</b> do Manifesto Ágil.",
  "Aplicar o <b>Scrum</b> segundo o Guia de 2020.",
  "Usar <b>Kanban</b>, limites de WIP e a lei de Little.",
  "Escolher entre <b>ágil, preditivo ou híbrido</b> conforme o contexto."
 ],
 "licoes": [
  {
   "t": "O Manifesto e os princípios",
   "txt": "<p>Em 2001, dezessete desenvolvedores reunidos em Utah escreveram os quatro valores do Manifesto Ágil. A frase-chave é “<b>mais que</b>”: processos, documentação, contratos e planos continuam importantes, mas valoriza-se mais o que está à esquerda.</p><p>Alguns dos <b>12 princípios</b>: satisfazer o cliente com entregas cedo e contínuas; aceitar mudanças de requisitos, mesmo tarde; entregar software funcionando com frequência (semanas, não meses); pessoas de negócio e desenvolvedores trabalhando juntos diariamente; conversa face a face como melhor comunicação; <b>software funcionando é a principal medida de progresso</b>; ritmo sustentável; simplicidade (maximizar o trabalho <i>não</i> feito); times auto-organizáveis; reflexão regular para ajustar o comportamento.</p>",
   "pense": "o Manifesto diz que não se deve documentar nada?"
  },
  {
   "t": "Scrum segundo o Guia de 2020",
   "txt": "<p>O Scrum é um <b>framework leve</b> baseado no empirismo (decidir pelo que se observa) e no pensamento Lean. Mudanças importantes do Guia de 2020: fala de um único <b>Scrum Team</b>, troca “papéis” por <b>responsabilidades (accountabilities)</b>, chama o time de desenvolvimento de <b>Developers</b> e cria os <b>compromissos</b> de cada artefato.</p><ul><li><b>Sprint Planning</b> (até 8 h numa sprint de 1 mês): por que esta sprint tem valor (Meta da Sprint), o que pode ser feito, como será feito.</li><li><b>Daily Scrum</b> (15 min, para os Developers): inspecionar o progresso rumo à Meta da Sprint e adaptar o plano. Não é reunião de status para o chefe.</li><li><b>Sprint Review</b> (até 4 h): o time apresenta o resultado às partes interessadas e decide os próximos passos; é uma sessão de trabalho, não só uma demonstração.</li><li><b>Sprint Retrospective</b> (até 3 h): como melhorar a qualidade e a eficácia; fecha a Sprint.</li></ul><p>O <b>Product Owner</b> é uma pessoa (não um comitê) e é o responsável por ordenar o Product Backlog. O <b>Incremento</b> só existe quando atende à <b>Definição de Pronto</b>.</p>"
  },
  {
   "t": "Kanban, fluxo e lei de Little",
   "txt": "<p>O Kanban (do sistema de produção da Toyota) começa por <b>visualizar</b> o trabalho num quadro (A fazer → Fazendo → Revisão → Feito). A regra de ouro é <b>limitar o WIP</b>: se a coluna “Fazendo” aceita no máximo 3 itens, ninguém puxa um novo antes de terminar outro. “<b>Pare de começar, comece a terminar.</b>”</p><p>É um sistema <b>puxado</b>: o trabalho é puxado quando há capacidade, não empurrado. Não há sprints obrigatórias nem papéis prescritos; a melhoria é evolutiva.</p><p>A <b>lei de Little</b> liga as métricas: <b>tempo médio no sistema = WIP médio ÷ vazão</b>. Com 12 itens em andamento e vazão de 4 por semana, cada item leva em média 3 semanas. Reduzindo o WIP para 6 (com a mesma vazão), o tempo cai para 1,5 semana. <b>Lead time</b> vai do pedido à entrega; <b>cycle time</b>, do início do trabalho à entrega.</p>"
  },
  {
   "t": "XP, Lean, escala e quando usar ágil",
   "txt": "<p>O <b>XP</b> (Extreme Programming, Kent Beck) foca em práticas de engenharia: programação em par, desenvolvimento guiado por testes (TDD), integração contínua, refatoração, design simples, pequenas entregas, padrão de código e propriedade coletiva. Valores: comunicação, simplicidade, feedback, coragem e respeito.</p><p>O <b>Lean</b> de software (Poppendieck) traz os princípios: eliminar desperdícios, amplificar o aprendizado, decidir o mais tarde possível, entregar o mais rápido possível, dar poder ao time, construir integridade e ver o todo. Desperdícios típicos: trabalho parcialmente feito, funcionalidades extras, reaprendizado, passagens de bastão, espera, troca de tarefas e defeitos.</p><p>Para muitos times, existem frameworks de <b>escala</b>: SAFe, LeSS, Nexus, Scrum@Scale. E nem tudo pede ágil: requisitos estáveis, regulação forte e entregas físicas favorecem o <b>preditivo</b>; muita incerteza favorece o <b>adaptativo</b>; muitas organizações usam o <b>híbrido</b>.</p>"
  }
 ],
 "termos": [
  ["Product Backlog", "Lista ordenada e emergente do que é necessário para melhorar o produto."],
  ["Meta da Sprint", "Único objetivo da Sprint, compromisso do Sprint Backlog."],
  ["Definição de Pronto", "Critérios de qualidade que o incremento precisa cumprir."],
  ["WIP", "Trabalho em progresso: itens iniciados e não terminados."],
  ["Velocidade", "Quanto trabalho (ex.: pontos) o time conclui por sprint."],
  ["Timebox", "Duração máxima de um evento."]
 ],
 "ler": [
  ["Manifesto Ágil em português", "https://agilemanifesto.org/iso/ptbr/manifesto.html"],
  ["Guia do Scrum 2020 em português", "https://scrumguides.org/download.html"],
  ["Guia Kanban (Kanban University)", "https://kanban.university/kanban-guide/"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "sprint",
   "titulo": "Os eventos dentro de uma Sprint",
   "ordenar": true,
   "passos": [
    {"t": "Sprint Planning", "d": "Define a Meta da Sprint e o Sprint Backlog."},
    {"t": "Daily Scrum", "d": "Todos os dias, 15 minutos, para os Developers ajustarem o plano."},
    {"t": "Trabalho de desenvolvimento", "d": "Criar o incremento que atende à Definição de Pronto."},
    {"t": "Sprint Review", "d": "Inspecionar o resultado com as partes interessadas."},
    {"t": "Sprint Retrospective", "d": "Planejar melhorias de qualidade e eficácia; encerra a Sprint."}
   ]
  }
 ],
 "lab": {
  "intro": "Classifique os elementos do Scrum, resolva situações de time e preveja entregas com velocidade e lei de Little.",
  "sims": [
   {
    "tipo": "classificar",
    "id": "cl-scrum",
    "titulo": "Responsabilidade, evento, artefato ou compromisso?",
    "cats": ["Responsabilidade", "Evento", "Artefato", "Compromisso"],
    "itens": [
     ["Product Owner", 0],
     ["Scrum Master", 0],
     ["Daily Scrum", 1],
     ["Sprint Retrospective", 1],
     ["Product Backlog", 2],
     ["Incremento", 2],
     ["Meta do Produto", 3],
     ["Definição de Pronto", 3]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "O que diz o Scrum?",
    "cfg": {
     "id": "sc",
     "rotulo": "Situação",
     "medidor": {"nome": "Saúde do time", "ini": 50},
     "itens": [
      {"t": "O diretor quer mudar a ordem do Product Backlog direto com os Developers, no meio da Sprint.", "ops": [["Quem ordena o Product Backlog é o Product Owner; o diretor deve falar com ele", true, "O PO é o responsável pelo backlog; a Meta da Sprint não deve ser comprometida."], ["Os Developers obedecem ao diretor", false, "Isso quebra a responsabilidade do PO e a Meta da Sprint."], ["O Scrum Master decide", false, "O SM não ordena o backlog."]]},
      {"t": "A Daily virou uma reunião de 1 hora em que cada um reporta ao Scrum Master.", "ops": [["Voltar ao timebox de 15 min, focado na Meta da Sprint, para os Developers", true, "A Daily é para os Developers se ajustarem, não para relatar a alguém."], ["Está correto: a Daily é de status", false, "Não é reunião de status."], ["Cancelar a Daily", false, "É um evento do Scrum."]]},
      {"t": "No fim da Sprint, uma funcionalidade passou nos testes, mas não atende à Definição de Pronto (falta a revisão de segurança).", "ops": [["Não faz parte do Incremento; volta para o Product Backlog", true, "Só o que cumpre a Definição de Pronto é Incremento."], ["Apresentar como pronta na Review", false, "Seria falta de transparência."], ["Mudar a Definição de Pronto na hora", false, "Não se afrouxa a qualidade para caber no prazo."]]},
      {"t": "A meta da Sprint ficou obsoleta porque a direção cancelou o projeto.", "ops": [["A Sprint pode ser cancelada, e só o Product Owner tem autoridade para isso", true, "Cancelamento quando a Meta da Sprint se torna obsoleta."], ["Os Developers terminam mesmo assim", false, "Seria desperdício."], ["O Scrum Master cancela", false, "A autoridade é do PO."]]},
      {"t": "O time quer melhorar a forma de trabalhar depois de uma Sprint difícil.", "ops": [["Sprint Retrospective", true, "Evento para planejar melhorias de qualidade e eficácia."], ["Sprint Review", false, "A Review inspeciona o produto com as partes interessadas."], ["Daily Scrum", false, "Foca na Meta da Sprint do dia a dia."]]}
     ]
    }
   },
   {
    "tipo": "planilha",
    "titulo": "Previsões com velocidade e lei de Little",
    "cfg": {
     "id": "vel",
     "colunas": 3,
     "linhas": 9,
     "dados": [["Medida", "Valor", "Resultado"], ["Sprint 1 (pontos)", "21", ""], ["Sprint 2 (pontos)", "18", ""], ["Sprint 3 (pontos)", "24", ""], ["Backlog restante (pontos)", "126", ""], ["Itens em andamento (WIP)", "12", ""], ["Itens entregues por semana", "4", ""], ["", "", ""], ["", "", ""]],
     "desafios": [
      {"p": "Em <b>C4</b>, a velocidade média com <b>MEDIA</b>: <code>=MEDIA(B2:B4)</code>.", "cel": "C4", "valor": 21, "func": "MEDIA", "dica": "(21 + 18 + 24) ÷ 3."},
      {"p": "Em <b>C5</b>, quantas sprints faltam: <code>=B5/C4</code>.", "cel": "C5", "valor": 6, "dica": "126 ÷ 21."},
      {"p": "Em <b>C7</b>, o tempo médio de cada item pela lei de Little (semanas): <code>=B6/B7</code>.", "cel": "C7", "valor": 3, "dica": "WIP ÷ vazão."},
      {"p": "Em <b>C8</b>, o tempo médio se o WIP cair para 6 itens: <code>=6/B7</code>.", "cel": "C8", "valor": 1.5, "dica": "Menos WIP, mesmo ritmo: itens terminam mais rápido."}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Classifique os elementos do Scrum", "ev": "vis:cl-scrum"},
   {"id": "m2", "t": "Resolva as situações do time", "ev": "sc:fim"},
   {"id": "m3", "t": "Acerte todas as situações", "ev": "sc:perfeito"},
   {"id": "m4", "t": "Calcule velocidade e lei de Little", "ev": "vel:todos"},
   {"id": "m5", "t": "Ordene os eventos da Sprint", "ev": "ord:sprint"}
  ],
  "guiados": [
   {
    "titulo": "Timeboxes de uma Sprint de 2 semanas",
    "txt": "<p>O Guia dá os limites para Sprints de um mês; para Sprints menores, os eventos costumam ser mais curtos, proporcionalmente.</p>",
    "passos": [
     {"p": "Qual o limite da Sprint Planning numa Sprint de 1 mês (em horas)?", "r": 8, "dica": "Está no Guia.", "expl": "Até 8 horas."},
     {"p": "Quantos minutos dura a Daily Scrum?", "r": 15, "dica": "O mesmo para qualquer tamanho de Sprint.", "expl": "15 minutos."}
    ]
   }
  ]
 },
 "fc": [
  ["Quatro valores do Manifesto Ágil?", "Indivíduos e interações; software em funcionamento; colaboração com o cliente; responder a mudanças (mais que o item da direita)."],
  ["Principal medida de progresso segundo os princípios ágeis?", "Software em funcionamento."],
  ["Três pilares do Scrum?", "Transparência, inspeção e adaptação."],
  ["Cinco valores do Scrum?", "Compromisso, foco, abertura, respeito e coragem."],
  ["Três responsabilidades do Scrum?", "Product Owner, Scrum Master e Developers."],
  ["Quem ordena o Product Backlog?", "O Product Owner."],
  ["Eventos do Scrum?", "Sprint, Sprint Planning, Daily Scrum, Sprint Review e Sprint Retrospective."],
  ["Compromisso de cada artefato?", "Product Backlog → Meta do Produto; Sprint Backlog → Meta da Sprint; Incremento → Definição de Pronto."],
  ["Duração máxima de uma Sprint?", "Um mês."],
  ["Três práticas centrais do Kanban?", "Visualizar o fluxo, limitar o WIP e gerenciar o fluxo."],
  ["Lei de Little?", "Tempo médio no sistema = WIP médio ÷ vazão."],
  ["Cite três práticas do XP.", "Programação em par, TDD, integração contínua (também refatoração, pequenas entregas)."]
 ],
 "vf": [
  ["O Manifesto Ágil diz que documentação não tem valor.", false, "Valoriza mais o software funcionando, mas a documentação também tem valor."],
  ["No Guia do Scrum 2020, o termo “Development Team” foi substituído por “Developers”.", true, "E fala-se de um único Scrum Team."],
  ["O Product Owner pode ser um comitê.", false, "É uma pessoa, que pode representar as necessidades de muitos."],
  ["A Daily Scrum é um evento de 15 minutos para os Developers.", true, "Foca no progresso rumo à Meta da Sprint."],
  ["A Sprint Review é apenas uma demonstração formal ao cliente.", false, "É uma sessão de trabalho de inspeção e adaptação."],
  ["A Definição de Pronto é o compromisso do Incremento.", true, "Garante a qualidade do que é entregue."],
  ["No Kanban, o limite de WIP ajuda a reduzir o tempo de entrega.", true, "Menos itens em paralelo, cada um termina antes."],
  ["Kanban exige sprints de duração fixa.", false, "O fluxo é contínuo; cadências são opcionais."],
  ["Pela lei de Little, com WIP 10 e vazão de 5 itens por dia, o tempo médio é 2 dias.", true, "10 ÷ 5."],
  ["TDD significa escrever o teste antes do código.", true, "Ciclo vermelho, verde, refatorar."],
  ["Só o Scrum Master pode cancelar uma Sprint.", false, "Só o Product Owner."],
  ["SAFe e LeSS são frameworks para escalar o ágil.", true, "Para muitos times trabalhando no mesmo produto."]
 ],
 "caderno": [
  ["Escreva os quatro valores do Manifesto Ágil.", "Ver flashcard 1."],
  ["Explique o que muda no Guia do Scrum 2020 em relação ao anterior.", "Um só Scrum Team, accountabilities, Developers, compromissos (Meta do Produto, Meta da Sprint, Definição de Pronto), linguagem menos de software."],
  ["Descreva as responsabilidades de PO, SM e Developers.", "PO: valor e backlog; SM: eficácia do time e do Scrum; Developers: plano da Sprint e Incremento com qualidade."],
  ["Liste os eventos com seus timeboxes (Sprint de 1 mês).", "Sprint ≤ 1 mês; Planning ≤ 8 h; Daily 15 min; Review ≤ 4 h; Retrospective ≤ 3 h."],
  ["Desenhe um quadro Kanban para os chamados de TI com limites de WIP.", "Colunas: Entrada | Triagem (WIP 3) | Atendendo (WIP 4) | Validação (WIP 2) | Concluído."],
  ["Use a lei de Little: WIP 20, vazão 5 por semana. Tempo médio?", "4 semanas."],
  ["Diferencie lead time e cycle time.", "Lead time: do pedido à entrega. Cycle time: do início do trabalho à entrega."],
  ["Cite quatro desperdícios do Lean de software.", "Trabalho parcialmente feito, funcionalidades extras, espera, troca de tarefas, defeitos, passagens de bastão."],
  ["Quando um projeto deveria ser preditivo e não ágil?", "Requisitos estáveis e bem conhecidos, regulação forte, entregas físicas, contratos rígidos."],
  ["Com velocidade média de 21 pontos, quantas Sprints para 126 pontos?", "6 Sprints."]
 ],
 "pbl": [
  {
   "titulo": "Ágil só no nome",
   "cenario": "<p>A equipe de sistemas do campus diz que “é ágil”: tem quadro na parede e Daily de uma hora. Mas as entregas só acontecem a cada 6 meses e os usuários nunca veem nada antes.</p>",
   "passos": [
    ["O que está faltando?", "Entregas frequentes de incrementos prontos e inspeção com as partes interessadas (Review)."],
    ["Como corrigir a Daily?", "Timebox de 15 min, para os Developers, focada na Meta da Sprint."],
    ["Que papel ajudaria a priorizar?", "Um Product Owner com autoridade para ordenar o backlog conforme o valor."]
   ]
  },
  {
   "titulo": "Fila de chamados infinita",
   "cenario": "<p>Cada técnico da TI tem 10 chamados abertos ao mesmo tempo e pula de um para outro. O tempo médio de solução é de 3 semanas.</p>",
   "passos": [
    ["Que método se encaixa melhor no suporte?", "Kanban: fluxo contínuo, sem sprints."],
    ["Qual a primeira ação?", "Visualizar os chamados num quadro e limitar o WIP por técnico."],
    ["Que efeito esperar?", "Pela lei de Little, com a mesma vazão, menos WIP reduz o tempo médio de solução."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Manifesto: 4 valores (“mais que”) e 12 princípios.", "Scrum 2020: pilares, valores, PO/SM/Developers, 5 eventos, 3 artefatos com compromissos.", "Kanban: visualizar, limitar WIP, gerenciar fluxo; lei de Little.", "XP (engenharia), Lean (desperdícios), escala (SAFe, LeSS); escolher ágil, preditivo ou híbrido conforme o contexto."]}
 ],
 "glossario": [
  ["Burndown", "Gráfico do trabalho restante ao longo do tempo."],
  ["História de usuário", "Requisito escrito do ponto de vista de quem usa: Como..., quero..., para..."]
 ]
});
