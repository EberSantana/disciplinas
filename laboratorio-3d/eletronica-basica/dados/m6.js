EB.mod({
n:6, slug:"circuitos", cor:"#fb7185", icone:"🔁", horas:"8 h",
titulo:"Circuitos série, paralelo e Leis de Kirchhoff",
sub:"Divisor de tensão, divisor de corrente e análise de malhas",
comp:["protoboard","resistor","led"],
analogia:{t:"Fila única e caixas do mercado",h:"<p>No circuito <b>série</b> é como uma fila única: todo mundo passa por todos os caixas, um depois do outro (mesma corrente). No <b>paralelo</b> há vários caixas lado a lado: o público se divide entre eles, mas cada caixa “vê” a mesma porta de entrada (mesma tensão).</p>"},
objetivos:["Analisar circuitos <b>série</b>, <b>paralelo</b> e <b>mistos</b>.","Aplicar o <b>divisor de tensão</b>.","Usar as <b>Leis de Kirchhoff</b> das correntes (nós) e das tensões (malhas).","Montar circuitos na <b>protoboard</b>."],
licoes:[
{t:"Circuito série",h:"<ul><li>A <b>corrente é a mesma</b> em todos os componentes.</li><li>As <b>tensões se somam</b>: V<sub>total</sub> = V1 + V2 + …</li><li>R<sub>eq</sub> = R1 + R2 + …</li><li>Se um componente abrir (queimar), <b>tudo para</b> (pisca-pisca antigo).</li></ul><p>Ex.: 12 V com 1 kΩ e 2 kΩ → R<sub>eq</sub> = 3 kΩ, I = 4 mA, V1 = 4 V, V2 = 8 V.</p>"},
{t:"Circuito paralelo",h:"<ul><li>A <b>tensão é a mesma</b> em todos os ramos.</li><li>As <b>correntes se somam</b>: I<sub>total</sub> = I1 + I2 + …</li><li>Se um ramo abrir, os outros <b>continuam</b> (tomadas de casa).</li><li>Cada ramo novo <b>aumenta</b> a corrente total da fonte.</li></ul><p>Ex.: 12 V com 1 kΩ e 2 kΩ em paralelo → I1 = 12 mA, I2 = 6 mA, I<sub>total</sub> = 18 mA, R<sub>eq</sub> ≈ 667 Ω.</p>"},
{t:"Divisor de tensão",h:"<div class='formula'>V<sub>saída</sub> = V<sub>entrada</sub> × R2 ÷ (R1 + R2)</div><p>Dois resistores em série “repartem” a tensão. Ex.: 5 V com R1 = 10 kΩ e R2 = 10 kΩ → 2,5 V. Usado para ler sensores (LDR + resistor fixo no Arduino), adaptar 5 V para 3,3 V e ajustar referências com potenciômetro.</p><p>Limitação: se você ligar uma carga na saída, ela fica em paralelo com R2 e a tensão cai. Divisor não é fonte!</p>"},
{t:"Leis de Kirchhoff",h:"<p><b>1ª Lei — dos nós (LKC)</b>: a soma das correntes que <b>entram</b> em um nó é igual à soma das que <b>saem</b>. Nenhuma carga “some”.</p><p><b>2ª Lei — das malhas (LKT)</b>: em qualquer caminho fechado, a soma das <b>elevações</b> de tensão (fontes) é igual à soma das <b>quedas</b> (nos componentes). Ex.: 9 V = V<sub>R</sub> + V<sub>LED</sub> → 9 = 7 + 2.</p><p>Essas duas leis, junto com a Lei de Ohm, resolvem qualquer circuito resistivo.</p>"},
{t:"Protoboard sem mistério",h:"<p>A protoboard tem <b>trilhas internas</b>: nas laterais, as linhas longas de <b>alimentação</b> (+ vermelho, − azul) correm na horizontal — em algumas placas elas são interrompidas no meio. Na área central, cada <b>coluna de 5 furos</b> (a–e e f–j) está ligada entre si; o canal central separa os dois lados (é ali que se encaixam os CIs).</p><p>Erros comuns: componente com os dois terminais na mesma coluna (em curto), fio de alimentação na trilha errada, LED invertido. Veja a protoboard em 3D no laboratório.</p>"}
],
chave:["Série: mesma corrente, tensões somam.","Paralelo: mesma tensão, correntes somam.","Divisor: Vout = Vin × R2/(R1+R2).","LKC: corrente que entra = corrente que sai do nó.","LKT: soma das tensões numa malha fechada = 0."],
caderno:[
{q:"Três resistores de 100 Ω, 220 Ω e 330 Ω em série numa fonte de 13 V. Calcule R_eq, I e a tensão em cada um.",r:"R_eq = 650 Ω; I = 13 ÷ 650 = 20 mA; V100 = 2 V; V220 = 4,4 V; V330 = 6,6 V (soma 13 V)."},
{q:"Dois resistores de 1 kΩ e 4 kΩ em paralelo em 8 V. Calcule as correntes e R_eq.",r:"I1 = 8 mA; I2 = 2 mA; I_total = 10 mA; R_eq = 8 V ÷ 10 mA = 800 Ω."},
{q:"Projete um divisor que transforme 5 V em ~3,3 V.",r:"Ex.: R1 = 1 kΩ e R2 = 2 kΩ → 5 × 2/3 ≈ 3,33 V (ou R1 = 10 kΩ, R2 = 20 kΩ)."},
{q:"Num nó entram 30 mA e saem dois ramos. Um deles tem 12 mA. Qual a corrente do outro?",r:"Pela LKC: 30 − 12 = 18 mA."},
{q:"Numa malha com fonte de 12 V há um LED (2 V) e um resistor. Qual a tensão no resistor?",r:"Pela LKT: 12 − 2 = 10 V."},
{q:"Por que as tomadas de uma casa são ligadas em paralelo?",r:"Para que todas recebam a mesma tensão (127/220 V) e funcionem de forma independente."},
{q:"Calcule a R_eq: R1 = 100 Ω em série com (R2 = 200 Ω ∥ R3 = 200 Ω).",r:"Paralelo: 100 Ω; total: 100 + 100 = 200 Ω."},
{q:"Um LDR (10 kΩ no escuro, 1 kΩ no claro) forma divisor com 10 kΩ em 5 V; o LDR é R2. Calcule Vout no escuro e no claro.",r:"Escuro: 5 × 10/20 = 2,5 V. Claro: 5 × 1/11 ≈ 0,45 V."},
{q:"Explique por que o divisor de tensão não serve para alimentar um motor.",r:"A carga fica em paralelo com R2, muda a relação e a tensão cai; além disso, os resistores desperdiçam energia em calor. Para alimentar cargas usa-se regulador."},
{q:"Desenhe como as trilhas da protoboard estão ligadas internamente.",r:"Linhas laterais horizontais de alimentação (+/−); colunas verticais de 5 furos (a–e e f–j) na área central; canal central isolando os dois lados."}
],
fc:[
{f:"Em série, o que é igual?",v:"A corrente"},{f:"Em paralelo, o que é igual?",v:"A tensão"},
{f:"R_eq em série",v:"Soma dos resistores"},{f:"R_eq de dois em paralelo",v:"(R1 × R2) ÷ (R1 + R2)"},
{f:"Fórmula do divisor de tensão",v:"Vout = Vin × R2 ÷ (R1 + R2)"},{f:"1ª Lei de Kirchhoff",v:"Lei dos nós (correntes)"},
{f:"2ª Lei de Kirchhoff",v:"Lei das malhas (tensões)"},{f:"Componente queimado em série…",v:"Interrompe todo o circuito"},
{f:"Componente queimado em paralelo…",v:"Só o ramo dele para"},{f:"Colunas da protoboard",v:"Grupos de 5 furos ligados"},
{f:"Canal central da protoboard serve para…",v:"Encaixar CIs separando os lados"},{f:"Divisor 10 kΩ + 10 kΩ em 5 V",v:"2,5 V"},
{f:"Ligação das tomadas de casa",v:"Paralelo"},{f:"Mais ramos em paralelo…",v:"Mais corrente total da fonte"},
{f:"Nó",v:"Ponto onde três ou mais condutores se unem"}
],
vf:[
{a:"Em série, a corrente é a mesma em todos os componentes.",v:true,j:"Só existe um caminho para a corrente."},
{a:"Em paralelo, as tensões se somam.",v:false,j:"Em paralelo a tensão é a mesma; as correntes se somam."},
{a:"Acrescentar resistores em paralelo aumenta a resistência total.",v:false,j:"Diminui, porque abre novos caminhos."},
{a:"No divisor com resistores iguais, a saída é metade da entrada.",v:true,j:"R2/(R1+R2) = 1/2."},
{a:"A soma das correntes que entram num nó é igual à soma das que saem.",v:true,j:"É a Lei dos Nós (conservação da carga)."},
{a:"A Lei das Malhas trata de correntes.",v:false,j:"Trata das tensões em um caminho fechado."},
{a:"Nas trilhas laterais da protoboard ficam as linhas de alimentação.",v:true,j:"Marcadas com + (vermelho) e − (azul)."},
{a:"Um resistor com os dois terminais na mesma coluna da protoboard está em curto.",v:true,j:"A coluna liga os dois terminais diretamente."},
{a:"O divisor de tensão é uma boa fonte para motores.",v:false,j:"A carga altera a tensão e há desperdício; use regulador."},
{a:"No circuito série de 12 V com 1 kΩ e 2 kΩ, o de 2 kΩ recebe 8 V.",v:true,j:"I = 4 mA; 2 kΩ × 4 mA = 8 V."},
{a:"Se uma lâmpada da casa queima, as outras apagam.",v:false,j:"A instalação é em paralelo; as outras continuam."},
{a:"Todas as protoboards têm a linha de alimentação contínua de ponta a ponta.",v:false,j:"Algumas têm interrupção no meio; confira com o multímetro."},
{a:"Kirchhoff, junto com a Lei de Ohm, resolve circuitos resistivos.",v:true,j:"São as ferramentas básicas de análise."},
{a:"Em paralelo, o ramo de menor resistência recebe mais corrente.",v:true,j:"I = V/R com V igual em todos os ramos."},
{a:"A tensão de saída do divisor não muda quando ligamos uma carga.",v:false,j:"A carga entra em paralelo com R2 e reduz a tensão."}
],
pbl:{t:"Luz de corredor automática",cen:"A escola quer testar uma luz de corredor que acende quando escurece. Para o protótipo, vocês têm protoboard, LDR, resistor de 10 kΩ, potenciômetro de 10 kΩ, BC547, LED e resistores variados, fonte de 5 V.",per:"Como usar um divisor com LDR para acender um LED automaticamente no escuro, com ponto de ajuste?",etapas:["Meça o LDR no claro e no escuro.","Calcule o divisor (LDR + potenciômetro) para gerar ~0,7 V na base só no escuro.","Desenhe o esquema com BC547 como chave do LED.","Monte na protoboard e ajuste o potenciômetro.","Meça tensões e correntes e registre na tabela."],entregas:["Esquema","Cálculos do divisor","Tabela claro × escuro","Vídeo curto do funcionamento"],resp:"Com o potenciômetro no lado de cima e o LDR no lado de baixo (base), no escuro a resistência do LDR sobe, a tensão na base passa de ~0,7 V e o transistor conduz, acendendo o LED. Recomenda-se um resistor de ~1 kΩ entre o divisor e a base e 220–330 Ω no LED."}
});
