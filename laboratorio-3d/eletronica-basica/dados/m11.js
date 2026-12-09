EB.mod({
n:11, slug:"notebook", cor:"#8b5cf6", icone:"💻", horas:"6 h", dev:"notebook", comp:[],
titulo:"Notebook: não liga, esquenta, está lento",
sub:"Carregador, ventilação, memória e SSD: o caminho do diagnóstico",
analogia:{t:"O carro da família",h:"<p>O notebook é como um carro: se não dá partida, primeiro você vê se tem <b>combustível</b> (carregador e bateria). Se esquenta, olha o <b>radiador</b> (cooler e saídas de ar entupidas de poeira). Se está lento, talvez esteja com o <b>porta-malas lotado</b> (disco cheio) ou com um motor velho (HD em vez de SSD). Trocar o motor é com o mecânico; calibrar o pneu, você mesmo faz.</p>"},
objetivos:["Identificar <b>carregador, bateria, memória RAM, SSD, cooler, teclado e tela</b>.","Diagnosticar <b>não liga</b> com segurança.","Resolver <b>superaquecimento</b> e <b>lentidão</b>.","Agir certo quando <b>cai líquido</b> no teclado."],
licoes:[
{t:"As peças que mais dão problema",h:"<ul><li><b>Carregador (fonte)</b>: converte a tomada (127/220 V~) em ~19–20 V contínuos (ou USB‑C). Cabo partido perto do conector é defeito clássico.</li><li><b>Bateria</b>: íon-lítio, várias células. Envelhece com ciclos e calor.</li><li><b>Memória RAM</b>: pentes que podem ficar mal encaixados ou oxidados.</li><li><b>Armazenamento</b>: HD (disco que gira, lento e sensível a quedas) ou <b>SSD</b> (sem partes móveis, muito mais rápido).</li><li><b>Cooler</b>: ventoinha e dissipador que tiram o calor do processador.</li><li><b>Teclado, touchpad e tela</b> com seus cabos flat.</li></ul>"},
{t:"Não liga",h:"<ol><li>O <b>LED do carregador</b> e o LED de carga do notebook acendem? Teste outra tomada e veja se o cabo está partido.</li><li>Desconecte tudo (pendrive, HDMI, mouse) e tente de novo.</li><li><b>Descarga de energia</b>: carregador desligado, segure o botão liga por 30 s; depois ligue com o carregador.</li><li>Liga mas não dá imagem? Ligue a um monitor externo para separar tela de placa.</li><li>Bipes ou LED piscando em código: anote — muitas vezes é <b>memória</b>. Reencaixar memória é tarefa técnica (desligar, tirar bateria, pulseira antiestática).</li></ol>"},
{t:"Esquenta e desliga sozinho",h:"<p>Notebook precisa de <b>ar entrando e saindo</b>. Sobre cama, colo ou almofada, as entradas embaixo ficam bloqueadas.</p><ul><li>Use sobre mesa ou suporte; deixe as saídas de ar livres.</li><li>Ventoinha muito barulhenta e saída de ar fraca = poeira. A <b>limpeza interna e a troca da pasta térmica</b> são feitas pelo técnico.</li><li>Veja no Gerenciador de Tarefas se algum programa usa 100% do processador.</li></ul><p>Desligar sozinho quando esquenta é uma <b>proteção</b>: o processador se desliga para não queimar.</p>"},
{t:"Lento",h:"<ul><li>Veja o espaço livre do disco (mantenha pelo menos 15–20% livre).</li><li>Desative programas na <b>inicialização</b> (Gerenciador de Tarefas > Inicializar).</li><li>Mantenha o sistema atualizado e use um antivírus confiável.</li><li>Pouca memória RAM (4 GB hoje é pouco) e <b>HD mecânico</b> são as maiores causas. Trocar HD por <b>SSD</b> é o upgrade de melhor custo-benefício — com backup e clonagem feitos pelo técnico.</li></ul>"},
{t:"Derramou líquido",h:"<ol><li><b>Desligue na hora</b> (segure o botão liga) e tire o carregador.</li><li>Vire de cabeça para baixo, aberto em “V invertido”, para escorrer.</li><li>Seque por fora com pano; <b>não ligue</b> para “testar”.</li><li>Leve à assistência o quanto antes: café e refrigerante têm açúcar e causam corrosão mesmo depois de secos.</li></ol>"}
],
chave:["Não liga: carregador, tomada, periféricos, descarga de 30 s, monitor externo.","Superfície dura e saídas de ar livres.","Lento: disco cheio, inicialização, HD → SSD.","Líquido: desligar, virar, não ligar, assistência.","Memória e limpeza interna: com o técnico."],
caderno:[
{q:"Qual a função do carregador do notebook e qual defeito é mais comum nele?",r:"Converter a tensão alternada da tomada em ~19–20 V contínuos (ou USB‑C). Defeito comum: cabo partido perto do conector ou da fonte."},
{q:"Liste os passos para um notebook que não liga.",r:"Ver LEDs e testar outra tomada; desconectar periféricos; descarga de 30 s no botão; testar com monitor externo; anotar bipes/LEDs e encaminhar."},
{q:"Por que o notebook desliga sozinho quando esquenta?",r:"É uma proteção térmica: o processador/sistema desliga para evitar danos por temperatura excessiva."},
{q:"Cite três causas de superaquecimento.",r:"Uso sobre cama/colo bloqueando o ar, poeira no cooler e no dissipador, pasta térmica ressecada, programa usando 100% do processador."},
{q:"Diferencie HD e SSD.",r:"HD tem disco giratório e cabeça de leitura, é mais lento e sensível a quedas. SSD usa memória flash, sem partes móveis, muito mais rápido e resistente."},
{q:"Como desativar programas da inicialização no Windows?",r:"Gerenciador de Tarefas (Ctrl+Shift+Esc) > Inicializar (ou Aplicativos de inicialização) > desabilitar os desnecessários."},
{q:"Caiu café no teclado. Descreva o procedimento correto.",r:"Desligar na hora, tirar carregador, virar em V invertido para escorrer, secar por fora, não ligar, levar à assistência rapidamente."},
{q:"Por que o técnico usa pulseira antiestática ao mexer na memória?",r:"A eletricidade estática do corpo pode danificar os chips sensíveis da memória e da placa."},
{q:"Para que serve testar com monitor externo?",r:"Separar o defeito: se aparece imagem no externo, o problema é a tela/cabo do notebook; se não, é placa/memória."},
{q:"Quanto espaço livre manter no disco e por quê?",r:"Pelo menos 15–20%, para o sistema criar arquivos temporários, atualizar e não ficar lento."}
],
fc:[
{f:"Tensão típica do carregador de notebook",v:"≈ 19–20 V contínuos"},{f:"Defeito clássico do carregador",v:"Cabo partido perto do conector"},
{f:"Descarga de energia",v:"Segurar o botão liga 30 s sem carregador"},{f:"Separar tela de placa",v:"Testar com monitor externo"},
{f:"Bipes ao ligar costumam indicar…",v:"Problema de memória (entre outros)"},{f:"Peça que tira o calor do processador",v:"Cooler + dissipador"},
{f:"Superfície certa para usar",v:"Mesa ou suporte (dura)"},{f:"Disco sem partes móveis",v:"SSD"},
{f:"Upgrade de melhor custo-benefício",v:"Trocar HD por SSD"},{f:"Atalho do Gerenciador de Tarefas",v:"Ctrl + Shift + Esc"},
{f:"Espaço livre recomendado",v:"15–20% do disco"},{f:"Líquido derramado: 1º passo",v:"Desligar e tirar o carregador"},
{f:"Por que café é pior que água",v:"Açúcar e acidez causam corrosão"},{f:"Proteção contra estática",v:"Pulseira antiestática"},
{f:"Desligou sozinho quente",v:"Proteção térmica"}
],
vf:[
{a:"Usar o notebook sobre a cama pode causar superaquecimento.",v:true,j:"Bloqueia as entradas de ar da parte de baixo."},
{a:"HD é mais rápido que SSD.",v:false,j:"O SSD é muito mais rápido por não ter partes móveis."},
{a:"Depois de derramar líquido, deve-se ligar para ver se ainda funciona.",v:false,j:"Ligar molhado pode causar curto; deve-se desligar e secar."},
{a:"A descarga de energia é segurar o botão liga por cerca de 30 s sem o carregador.",v:true,j:"Descarrega a energia residual dos circuitos."},
{a:"Monitor externo ajuda a separar defeito de tela e de placa.",v:true,j:"Se o externo mostra imagem, a placa está gerando vídeo."},
{a:"Desligar sozinho quando está quente é um defeito sem relação com temperatura.",v:false,j:"É a proteção térmica agindo."},
{a:"Programas na inicialização deixam o notebook mais lento para ligar.",v:true,j:"Todos abrem junto com o sistema."},
{a:"A limpeza interna do cooler pode ser feita jogando água.",v:false,j:"É feita pelo técnico, com pincel, ar comprimido e troca de pasta térmica."},
{a:"Cabo do carregador partido pode impedir o notebook de carregar.",v:true,j:"Interrompe a alimentação."},
{a:"Mexer na memória RAM dispensa desligar o notebook.",v:false,j:"Precisa estar desligado, sem bateria e com proteção antiestática."},
{a:"Disco quase cheio deixa o sistema lento.",v:true,j:"Falta espaço para temporários e memória virtual."},
{a:"Café derramado é menos perigoso que água por ser quente.",v:false,j:"Açúcar e acidez aumentam a corrosão."},
{a:"Bipes ao ligar dão pistas do defeito.",v:true,j:"São códigos do firmware sobre o hardware."},
{a:"Ventoinha barulhenta pode indicar poeira acumulada.",v:true,j:"A poeira força a ventoinha e reduz o fluxo de ar."},
{a:"Atualizações do sistema só trazem riscos e devem ser evitadas.",v:false,j:"Trazem correções de segurança e desempenho."}
],
pbl:{t:"O notebook do professor",cen:"O notebook usado na sala de aula demora 6 minutos para ligar, esquenta muito na mesa de madeira com toalha e já desligou sozinho durante uma apresentação. Ele tem 4 GB de RAM e HD de 500 GB com 95% ocupado.",per:"Qual o diagnóstico da equipe e o plano de ação, separando o que o usuário faz e o que o técnico faz?",etapas:["Liste os sintomas e as possíveis causas para cada um.","Proponha ações do usuário (espaço, inicialização, superfície).","Proponha ações técnicas (limpeza, pasta térmica, SSD, RAM) com estimativa de custo.","Defina a ordem de execução e o backup necessário.","Apresente o antes/depois esperado."],entregas:["Tabela sintoma × causa × ação","Plano com responsáveis","Orçamento simples"],resp:"Causas: disco 95% cheio + HD mecânico + programas na inicialização (lentidão); toalha bloqueando ventilação + provável poeira (calor e desligamento térmico). Usuário: liberar espaço, desativar inicialização, usar sobre superfície livre. Técnico: backup, limpeza e pasta térmica, troca do HD por SSD e, se possível, ampliar RAM para 8 GB."}
});
