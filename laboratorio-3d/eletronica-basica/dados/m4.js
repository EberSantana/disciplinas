EB.mod({
n:4, slug:"esquemas", cor:"#34d399", icone:"📐", horas:"6 h",
titulo:"Símbolos e diagramas esquemáticos",
sub:"Aprender a ler e desenhar a “planta baixa” de um circuito",
comp:["resistor","capacitor","diodo","led","transistor","bateria"],
analogia:{t:"O mapa do metrô",h:"<p>O mapa do metrô não mostra a cidade de verdade: mostra as <b>ligações</b>. O esquema elétrico é igual — não importa onde o componente fica na placa, e sim <b>quem está ligado a quem</b>. Saber ler esse mapa é o que separa “montar copiando” de “entender o circuito”.</p>"},
objetivos:["Reconhecer os <b>símbolos</b> dos principais componentes.","Diferenciar <b>esquema elétrico</b>, <b>diagrama de blocos</b> e <b>layout de placa</b>.","Ler <b>nós, junções, GND e VCC</b>.","Interpretar a <b>designação de referência</b> (R1, C2, Q1, U1…)."],
licoes:[
{t:"Tipos de diagrama",h:"<ul><li><b>Diagrama de blocos</b>: mostra as etapas (fonte → amplificador → alto-falante). Ótimo para entender a ideia.</li><li><b>Esquema elétrico</b>: mostra cada componente com seu símbolo e as conexões. É o documento de projeto e manutenção.</li><li><b>Diagrama de montagem/protoboard</b>: desenho realista, como no Fritzing ou Tinkercad.</li><li><b>Layout de PCB</b>: a posição física das trilhas e ilhas na placa.</li></ul>"},
{t:"Símbolos essenciais",h:"<div id='simbolos-grid' class='simbolos'></div><p>Existem duas normas de símbolos: a <b>americana (ANSI/IEEE)</b>, com resistor em zigue-zague, e a <b>europeia (IEC)</b>, com resistor como retângulo. Você vai encontrar as duas em manuais brasileiros.</p>"},
{t:"Fios, nós e referências",h:"<ul><li>Linhas que se cruzam <b>com um ponto</b> estão ligadas (nó). Sem ponto, apenas se cruzam.</li><li><b>GND</b> (terra/referência, 0 V): o símbolo de “pente” ou triângulo. Todos os GNDs do esquema estão ligados entre si, mesmo sem fio desenhado.</li><li><b>VCC / VDD / +5V</b>: setas ou barras indicam a alimentação, que também está ligada entre si.</li><li><b>Rótulos de rede</b> (net labels): nomes iguais = mesmo fio.</li></ul>"},
{t:"Designadores e lista de materiais",h:"<table class='tab'><tr><th>Letra</th><th>Componente</th></tr><tr><td>R</td><td>Resistor</td></tr><tr><td>C</td><td>Capacitor</td></tr><tr><td>L</td><td>Indutor</td></tr><tr><td>D</td><td>Diodo / LED (às vezes LED1)</td></tr><tr><td>Q ou T</td><td>Transistor</td></tr><tr><td>U ou CI</td><td>Circuito integrado</td></tr><tr><td>K ou RL</td><td>Relé</td></tr><tr><td>F</td><td>Fusível</td></tr><tr><td>J / CN</td><td>Conector</td></tr><tr><td>SW / S</td><td>Chave</td></tr></table><p>A <b>BOM</b> (lista de materiais) relaciona designador, valor e especificação: “R3 — 10 kΩ 1/4 W 5%”.</p>"},
{t:"Como ler um esquema em 5 passos",h:"<ol><li>Encontre a <b>alimentação</b> (VCC) e o <b>GND</b>.</li><li>Identifique os <b>blocos</b>: entrada, processamento, saída.</li><li>Siga a <b>corrente</b> do + até o GND por cada caminho.</li><li>Leia <b>valores</b> e designadores; consulte datasheets dos CIs.</li><li>Marque no papel os <b>pontos de teste</b> onde você mediria tensões.</li></ol>"}
],
chave:["Esquema mostra ligações, não posições.","Ponto no cruzamento = ligação.","Todos os GND são o mesmo nó.","Designadores: R, C, L, D, Q, U, K, F, J, SW.","Leia sempre do VCC para o GND."],
caderno:[
{q:"Desenhe os símbolos de resistor (ANSI e IEC), capacitor, eletrolítico, diodo e LED.",r:"Resistor ANSI: zigue-zague; IEC: retângulo. Capacitor: duas placas paralelas. Eletrolítico: uma placa reta (+) e uma curva ou com sinal +. Diodo: triângulo com barra (barra = catodo). LED: diodo com duas setas saindo."},
{q:"Qual a diferença entre diagrama de blocos e esquema elétrico?",r:"Blocos mostra as etapas funcionais sem detalhar componentes; o esquema mostra cada componente e as conexões exatas."},
{q:"Em um esquema, dois fios se cruzam sem ponto. Estão ligados?",r:"Não. Só há ligação quando existe o ponto de junção (nó)."},
{q:"O que significa “U3” e “Q2” num esquema?",r:"U3 é o terceiro circuito integrado; Q2 é o segundo transistor."},
{q:"Por que os GND aparecem espalhados sem fio ligando?",r:"Para simplificar o desenho: todos os símbolos de GND representam o mesmo nó de referência."},
{q:"Escreva uma linha de BOM para um capacitor eletrolítico de 470 µF 25 V.",r:"Ex.: “C4 — 470 µF × 25 V, eletrolítico, radial, 105 °C”."},
{q:"Desenhe o esquema de um LED com resistor ligado a uma bateria de 9 V e uma chave.",r:"Bateria (+) → chave SW1 → R1 → anodo do LED1 → catodo → bateria (−)/GND."},
{q:"Desenhe os símbolos de fusível, chave, relé, terra e transistor NPN.",r:"Fusível: retângulo com linha passando ou “S” deitado; chave: linha articulada; relé: bobina (retângulo) + contato; terra: linhas decrescentes; NPN: base, coletor e emissor com seta para fora."},
{q:"Cite os 5 passos para ler um esquema.",r:"Achar VCC e GND; identificar blocos; seguir a corrente; ler valores e datasheets; marcar pontos de teste."},
{q:"Explique o que é um rótulo de rede (net label).",r:"Nome dado a um fio; todos os pontos com o mesmo rótulo estão eletricamente ligados, mesmo sem linha desenhada entre eles."}
],
fc:[
{f:"Resistor na norma IEC",v:"Retângulo"},{f:"Resistor na norma ANSI",v:"Zigue-zague"},
{f:"Ponto no cruzamento de fios",v:"Há ligação (nó)"},{f:"Designador de transistor",v:"Q (ou T)"},
{f:"Designador de circuito integrado",v:"U (ou CI)"},{f:"Designador de relé",v:"K (ou RL)"},
{f:"Designador de fusível",v:"F"},{f:"Designador de conector",v:"J (ou CN)"},
{f:"Barra no símbolo do diodo indica…",v:"Catodo"},{f:"Duas setas saindo do diodo",v:"LED"},
{f:"Referência de 0 V",v:"GND (terra)"},{f:"BOM significa…",v:"Lista de materiais (Bill of Materials)"},
{f:"Desenho das trilhas da placa",v:"Layout de PCB"},{f:"Software para montar em protoboard virtual",v:"Tinkercad / Fritzing"},
{f:"Primeiro passo ao ler um esquema",v:"Encontrar alimentação (VCC) e GND"}
],
vf:[
{a:"O esquema mostra a posição física dos componentes na placa.",v:false,j:"Mostra conexões; a posição física é o layout."},
{a:"Fios que se cruzam com um ponto estão ligados.",v:true,j:"O ponto indica junção."},
{a:"Todos os símbolos de GND de um esquema são o mesmo nó.",v:true,j:"Representam a referência comum."},
{a:"O designador C indica capacitor.",v:true,j:"C1, C2… são capacitores."},
{a:"O resistor só pode ser desenhado em zigue-zague.",v:false,j:"Na norma IEC ele é um retângulo."},
{a:"Rótulos de rede iguais indicam pontos ligados.",v:true,j:"É como um fio invisível."},
{a:"Diagrama de blocos substitui o esquema na manutenção.",v:false,j:"Ajuda a entender, mas falta o detalhe de cada componente."},
{a:"No símbolo do LED, as setas apontam para fora.",v:true,j:"Indicam emissão de luz; setas para dentro indicam fotodiodo/fototransistor."},
{a:"U1 normalmente é um resistor.",v:false,j:"U é circuito integrado."},
{a:"A BOM ajuda a comprar e conferir componentes.",v:true,j:"Lista designador, valor e especificação."},
{a:"No eletrolítico, o lado curvo do símbolo é o positivo.",v:false,j:"Em geral, a placa curva (ou sem o +) é o negativo."},
{a:"Seguir do VCC ao GND ajuda a entender o caminho da corrente.",v:true,j:"É a leitura recomendada."},
{a:"Layout de PCB e esquema são o mesmo documento.",v:false,j:"São documentos diferentes e complementares."},
{a:"O fusível no esquema é identificado pela letra F.",v:true,j:"F1, F2…"},
{a:"VCC e +5V podem representar a mesma alimentação.",v:true,j:"São rótulos de alimentação; se iguais no projeto, mesmo nó."}
],
pbl:{t:"O manual perdido",cen:"Um carregador de bateria de moto chegou para conserto sem manual. A equipe precisa produzir o esquema a partir da placa (engenharia reversa) para os próximos técnicos.",per:"Como transformar a placa física em um esquema elétrico confiável?",etapas:["Fotografe os dois lados da placa e numere os componentes (R1, C1, D1…).","Leia valores (cores, códigos) e monte a BOM.","Siga as trilhas com o teste de continuidade, anotando os nós.","Desenhe o diagrama de blocos e depois o esquema.","Revise com um colega marcando VCC, GND e pontos de teste."],entregas:["BOM","Diagrama de blocos","Esquema desenhado (papel ou software)"],resp:"O esperado é um esquema com transformador, ponte retificadora, capacitor de filtro, limitação de corrente e indicação por LED, com designadores consistentes e pontos de teste. A continuidade deve ser medida com o aparelho desligado."}
});
