EB.mod({
n:7, slug:"fontes", cor:"#60a5fa", icone:"🔋", horas:"8 h",
titulo:"Fontes de alimentação e baterias",
sub:"Da tomada aos 5 V: transformador, retificação, filtro e regulação",
comp:["transformador","diodo","capacitor","regulador","bateria"],
analogia:{t:"A estação de tratamento de água",h:"<p>A água do rio chega forte e suja (<b>CA da tomada</b>). Primeiro a pressão é reduzida (<b>transformador</b>), depois a água passa a correr num só sentido (<b>retificação</b>), um reservatório amortece as ondas (<b>filtro</b>) e, por fim, uma válvula entrega pressão constante na torneira (<b>regulador</b>). É exatamente assim uma fonte linear.</p>"},
objetivos:["Descrever os <b>4 blocos</b> da fonte linear.","Comparar <b>meia onda</b> e <b>onda completa</b>.","Usar reguladores <b>78xx</b> (7805) com seus capacitores.","Comparar fonte linear e <b>chaveada</b>; conhecer tipos de <b>bateria</b>."],
licoes:[
{t:"Diagrama de blocos da fonte linear",h:"<div class='blocos'><span>Tomada 127/220 V~</span>→<span>Transformador</span>→<span>Retificador</span>→<span>Filtro</span>→<span>Regulador</span>→<span>Saída CC</span></div><p>O <b>transformador</b> reduz a tensão (ex.: 127 V → 9 V~) e isola o circuito da rede. Ele só funciona em CA: duas bobinas acopladas por um núcleo de ferro, e a relação de espiras define a relação de tensões.</p><p>Atenção: a tensão indicada (9 V~) é o valor <b>eficaz (RMS)</b>. O pico é V<sub>pico</sub> = V<sub>RMS</sub> × 1,414 ≈ 12,7 V.</p>"},
{t:"Retificação",h:"<ul><li><b>Meia onda</b>: 1 diodo, aproveita só o semiciclo positivo. Simples, mas com muito ripple.</li><li><b>Onda completa em ponte</b>: 4 diodos (ou ponte pronta), aproveita os dois semiciclos. Perde ~1,4 V (dois diodos conduzindo de cada vez).</li><li><b>Onda completa com center tap</b>: 2 diodos e transformador com derivação central.</li></ul><p>Depois da ponte, o sinal é CC pulsante: sempre positivo, mas variando de 0 ao pico 120 vezes por segundo (em 60 Hz).</p>"},
{t:"Filtro e ripple",h:"<p>Um <b>capacitor eletrolítico</b> grande depois do retificador carrega no pico e descarrega devagar entre os picos, “alisando” a tensão. A variação que sobra é o <b>ripple</b>.</p><div class='formula'>V<sub>ripple</sub> ≈ I ÷ (f × C)</div><p>Em onda completa, f = 120 Hz. Ex.: 0,5 A com 2 200 µF → 0,5 ÷ (120 × 0,0022) ≈ <b>1,9 V</b>. Regra prática: cerca de <b>1 000 a 2 000 µF por ampère</b>. A tensão do capacitor deve superar o pico com folga (para 12,7 V, use 25 V).</p>"},
{t:"Regulação: 7805 e amigos",h:"<p>O <b>7805</b> entrega <b>5 V fixos</b> (até ~1 A com dissipador). Pinos (de frente, legenda visível): <b>1 entrada, 2 GND, 3 saída</b>. Família: 7809, 7812 (positivos), 7905, 7912 (negativos — pinagem diferente!). O <b>LM317</b> é ajustável com dois resistores.</p><ul><li>Precisa de <b>~2 a 3 V a mais</b> na entrada que na saída (dropout). Para 5 V, entrada mínima ~7 V.</li><li>Capacitores recomendados: <b>0,33 µF na entrada</b> e <b>0,1 µF na saída</b>, perto dos pinos.</li><li>Dissipa em calor: P = (V<sub>in</sub> − V<sub>out</sub>) × I. 12 V → 5 V a 0,5 A = <b>3,5 W</b> → precisa de dissipador.</li></ul>"},
{t:"Fonte chaveada e baterias",h:"<p>A <b>fonte chaveada (SMPS)</b> retifica a rede direto, chaveia em alta frequência (dezenas a centenas de kHz) e usa um transformador pequeno de ferrite. É leve, eficiente (80–95%) e é a fonte do seu carregador de celular e do PC. Mais complexa e com <b>alta tensão no primário</b> — manutenção só com treinamento.</p><table class='tab'><tr><th>Bateria</th><th>Tensão por célula</th><th>Uso</th></tr><tr><td>Alcalina</td><td>1,5 V</td><td>Controles, brinquedos (não recarregável)</td></tr><tr><td>NiMH</td><td>1,2 V</td><td>Pilhas recarregáveis</td></tr><tr><td>Chumbo-ácido</td><td>2 V (12 V = 6 células)</td><td>Nobreak, carro, alarme</td></tr><tr><td>Li-ion / 18650</td><td>3,6–3,7 V (4,2 V cheia)</td><td>Celular, notebook, ferramentas</td></tr></table><p>Capacidade em <b>mAh</b>: 2 000 mAh fornecem, em tese, 200 mA por 10 h. Li-ion exige carregador com proteção (TP4056 com proteção, BMS); nunca perfure, amasse ou curto-circuite.</p>"}
],
chave:["Blocos: transformador → retificador → filtro → regulador.","Vpico = VRMS × 1,414.","Ponte de diodos perde ~1,4 V.","Ripple ≈ I ÷ (f × C); ~1 000–2 000 µF por ampère.","7805: entrada ≥ ~7 V; pinos E-G-S; precisa de dissipador conforme a potência."],
caderno:[
{q:"Desenhe o diagrama de blocos de uma fonte linear e explique cada bloco.",r:"Transformador (reduz e isola), retificador (CA → CC pulsante), filtro (capacitor reduz ripple), regulador (tensão fixa e estável)."},
{q:"Um transformador entrega 12 V~ RMS. Qual a tensão de pico?",r:"12 × 1,414 ≈ 17 V."},
{q:"Com 12 V~ e ponte retificadora, qual a tensão de pico no filtro?",r:"17 − 1,4 ≈ 15,6 V."},
{q:"Calcule o ripple para 1 A, onda completa (120 Hz), 3 300 µF.",r:"1 ÷ (120 × 0,0033) ≈ 2,5 V."},
{q:"Qual a potência dissipada pelo 7805 com entrada de 9 V e carga de 300 mA?",r:"(9 − 5) × 0,3 = 1,2 W — recomendável usar dissipador."},
{q:"Qual a pinagem do 7805 e quais capacitores usar?",r:"Pino 1 entrada, 2 GND, 3 saída (vista frontal). 0,33 µF na entrada e 0,1 µF na saída (além do eletrolítico de filtro)."},
{q:"Compare fonte linear e chaveada em tamanho, eficiência e complexidade.",r:"Linear: maior, pesada, menos eficiente (calor), simples e com pouco ruído. Chaveada: pequena, leve, eficiente (80–95%), mais complexa e com ruído de alta frequência."},
{q:"Quanto tempo, em teoria, uma bateria de 2 500 mAh alimenta uma carga de 250 mA?",r:"2 500 ÷ 250 = 10 h (na prática um pouco menos)."},
{q:"Quantas células tem uma bateria chumbo-ácido de 12 V?",r:"Seis células de 2 V."},
{q:"Cite três cuidados com baterias de lítio.",r:"Carregador com proteção/BMS; não perfurar, amassar ou expor ao calor; não curto-circuitar e não descarregar abaixo do limite (~2,5–3 V por célula)."}
],
fc:[
{f:"Bloco que reduz e isola a tensão da rede",v:"Transformador"},{f:"Bloco que converte CA em CC pulsante",v:"Retificador"},
{f:"Bloco que reduz o ripple",v:"Filtro (capacitor)"},{f:"Bloco que fixa a tensão",v:"Regulador"},
{f:"Vpico a partir de VRMS",v:"VRMS × 1,414"},{f:"Diodos numa ponte retificadora",v:"4"},
{f:"Queda na ponte retificadora",v:"≈ 1,4 V"},{f:"Frequência do ripple em onda completa (60 Hz)",v:"120 Hz"},
{f:"Saída do 7805",v:"5 V"},{f:"Pinagem do 7805",v:"Entrada, GND, Saída"},
{f:"Regulador ajustável clássico",v:"LM317"},{f:"Tensão de uma célula Li-ion",v:"3,6–3,7 V (4,2 V cheia)"},
{f:"Tensão de uma pilha NiMH",v:"1,2 V"},{f:"mAh mede…",v:"Capacidade de carga"},
{f:"Fonte de alta eficiência com ferrite",v:"Fonte chaveada (SMPS)"}
],
vf:[
{a:"O transformador funciona com corrente contínua.",v:false,j:"Ele depende da variação do campo magnético, só presente em CA."},
{a:"A retificação em ponte aproveita os dois semiciclos.",v:true,j:"É onda completa."},
{a:"Quanto maior o capacitor de filtro, menor o ripple.",v:true,j:"Ripple ≈ I/(f × C): C maior, ripple menor."},
{a:"O 7805 funciona bem com 5,5 V na entrada.",v:false,j:"Precisa de ~2 V a mais (dropout): mínimo ~7 V."},
{a:"O 7905 tem a mesma pinagem do 7805.",v:false,j:"Os reguladores negativos 79xx têm pinagem diferente; confira o datasheet."},
{a:"Fonte chaveada é mais eficiente que a linear.",v:true,j:"Chaveia em alta frequência e desperdiça menos em calor."},
{a:"A tensão de 9 V~ do transformador é a tensão de pico.",v:false,j:"É o valor eficaz (RMS); o pico é ~12,7 V."},
{a:"O regulador linear dissipa (Vin − Vout) × I em calor.",v:true,j:"Toda a diferença de tensão vira calor."},
{a:"Bateria de 12 V chumbo-ácido tem 6 células.",v:true,j:"6 × 2 V = 12 V."},
{a:"Pilha NiMH tem 1,5 V por célula.",v:false,j:"NiMH tem 1,2 V nominais; alcalina 1,5 V."},
{a:"Capacitor de filtro deve ter tensão nominal maior que o pico.",v:true,j:"Com folga, para não estourar."},
{a:"No primário da fonte chaveada há tensões perigosas.",v:true,j:"Cerca de 311 V CC em 220 V, mesmo após desligar, por causa do capacitor."},
{a:"O ripple em onda completa em 60 Hz tem 60 Hz.",v:false,j:"Tem 120 Hz, pois há dois picos por ciclo."},
{a:"2 000 mAh a 200 mA duram, em teoria, 10 h.",v:true,j:"2 000 ÷ 200 = 10."},
{a:"Li-ion pode ser carregada com qualquer carregador de pilha comum.",v:false,j:"Exige carregador específico com controle de corrente e tensão."}
],
pbl:{t:"A fonte da bancada",cen:"Cada bancada precisa de uma fonte de 5 V / 500 mA para alimentar Arduino e sensores. O laboratório tem transformadores 127/220 V → 9+9 V (usaremos 9 V), pontes retificadoras, eletrolíticos variados, 7805 e dissipadores.",per:"Como dimensionar e montar com segurança uma fonte linear de 5 V / 500 mA?",etapas:["Calcule Vpico do secundário e a tensão após a ponte.","Dimensione o capacitor de filtro para ripple ≤ 1,5 V e escolha a tensão dele.","Verifique se a tensão mínima (pico − ripple) atende o dropout do 7805.","Calcule a potência dissipada e decida sobre o dissipador.","Desenhe o esquema completo com fusível, LED indicador e capacitores do regulador; o professor faz a ligação na rede."],entregas:["Esquema","Memória de cálculo","Medições: CA no secundário, CC no filtro e 5 V na saída, com e sem carga"],resp:"Vpico ≈ 12,7 V; após a ponte ≈ 11,3 V. C ≥ 0,5 ÷ (120 × 1,5) ≈ 2 800 µF → 3 300 µF/25 V. Mínimo ≈ 9,8 V > 7 V ✓. P ≈ (≈10,5 − 5) × 0,5 ≈ 2,7 W → dissipador obrigatório. Fusível no primário, LED com 330 Ω na saída, 0,33 µF e 0,1 µF no 7805. Ligação à rede feita/supervisionada pelo professor."}
});
