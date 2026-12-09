EB.mod({
n:3, slug:"semicondutores", cor:"#a78bfa", icone:"🔺", horas:"8 h",
titulo:"Diodos, LEDs e transistores",
sub:"Semicondutores: a eletrônica que decide por onde a corrente vai",
comp:["diodo","led","transistor"],
analogia:{t:"A válvula da bicicleta e a torneira de controle",h:"<p>O <b>diodo</b> é como a válvula do pneu: o ar entra, mas não sai. O <b>transistor</b> é uma torneira controlada por outra torneira pequena: uma corrente pequena na <b>base</b> controla uma corrente grande entre <b>coletor e emissor</b>. Com isso dá para chavear (ligar/desligar) ou amplificar.</p>"},
objetivos:["Explicar o que é um <b>semicondutor</b> e a junção PN.","Identificar <b>anodo e catodo</b> e polarizar diodos e LEDs.","Calcular o <b>resistor do LED</b>.","Usar um <b>transistor NPN como chave</b>."],
licoes:[
{t:"Semicondutores e junção PN",h:"<p>O <b>silício</b> puro conduz mal. Ao adicionar impurezas (<b>dopagem</b>) criamos o material <b>N</b> (sobra de elétrons) e o <b>P</b> (falta de elétrons, as “lacunas”). Unindo P e N forma-se a <b>junção PN</b>, que só conduz bem em um sentido.</p>"},
{t:"Diodo retificador",h:"<p>Terminais: <b>anodo (A)</b> e <b>catodo (K)</b>. A <b>faixa</b> no corpo marca o catodo. Conduz quando o anodo está mais positivo que o catodo (<b>polarização direta</b>), com queda de cerca de <b>0,7 V</b> no silício. Na <b>polarização reversa</b>, bloqueia.</p><p>O <b>1N4007</b> é o clássico: 1 A, até 1 000 V reverso. Usos: retificar CA em CC, proteger contra inversão de polaridade, roda-livre em relés. O <b>Zener</b> é feito para trabalhar na reversa, mantendo uma tensão fixa (ex.: 5,1 V) — um regulador simples.</p>"},
{t:"LED",h:"<p>O <b>LED</b> (diodo emissor de luz) emite luz quando polarizado diretamente. A perna <b>mais longa é o anodo (+)</b>; o lado chanfrado do corpo marca o catodo.</p><p>Cada cor tem uma queda típica: vermelho ≈ <b>2,0 V</b>, amarelo ≈ 2,1 V, verde ≈ 2,2 V (alto brilho até 3 V), azul e branco ≈ <b>3,0–3,2 V</b>. A corrente típica é <b>10 a 20 mA</b>.</p><div class='formula'>R = (V<sub>fonte</sub> − V<sub>LED</sub>) ÷ I<sub>LED</sub></div><p>Ex.: LED vermelho em 5 V a 15 mA → (5 − 2) ÷ 0,015 = 200 Ω → use <b>220 Ω</b>. Nunca ligue um LED direto na fonte sem resistor: ele queima. Teste no <b>Laboratório 3D</b>.</p>"},
{t:"Transistor bipolar (BJT)",h:"<p>Três terminais: <b>base (B)</b>, <b>coletor (C)</b> e <b>emissor (E)</b>. Tipos <b>NPN</b> (BC547, 2N2222) e <b>PNP</b> (BC557). No símbolo, a seta fica no emissor: no NPN ela aponta <b>para fora</b>.</p><p>O ganho <b>β (hFE)</b> relaciona as correntes: I<sub>C</sub> = β × I<sub>B</sub>. Um BC547 com β ≈ 200 e 0,1 mA na base pode controlar até ~20 mA no coletor.</p><p><b>Como chave</b>: a carga (LED, relé) fica entre o +V e o coletor; o emissor vai ao GND; a base recebe o sinal através de um resistor (ex.: 1 kΩ a 10 kΩ a partir de um pino de 5 V). Base alimentada → transistor <b>satura</b> (liga). Base sem sinal → <b>corte</b> (desliga).</p><p>Atenção: a ordem dos pinos muda conforme o modelo. Sempre confira o <b>datasheet</b> (no BC547, com a face plana para você: C, B, E).</p>"},
{t:"Outros semicondutores que você vai encontrar",h:"<ul><li><b>MOSFET</b> (IRFZ44N): chave controlada por tensão no gate, para correntes altas.</li><li><b>Fotodiodo e fototransistor</b>: sensores de luz (receptores de controle remoto).</li><li><b>Optoacoplador</b> (PC817): isola dois circuitos com luz interna.</li><li><b>Ponte retificadora</b>: quatro diodos num só encapsulamento.</li><li><b>Circuitos integrados</b>: milhares a bilhões de transistores num chip (555, LM358, microcontroladores).</li></ul>"}
],
chave:["Diodo conduz do anodo para o catodo; a faixa marca o catodo.","Queda típica: diodo de silício 0,7 V; LED 2 a 3,2 V.","R do LED = (Vfonte − VLED) ÷ ILED.","Transistor: corrente pequena na base controla corrente grande no coletor.","Sempre conferir a pinagem no datasheet."],
caderno:[
{q:"Explique o que é dopagem e a diferença entre material P e N.",r:"Dopagem é a adição controlada de impurezas ao semicondutor. O tipo N tem excesso de elétrons livres; o tipo P tem excesso de lacunas (falta de elétrons)."},
{q:"Como identificar o catodo em um diodo 1N4007 e em um LED?",r:"No 1N4007, pela faixa cinza/branca no corpo. No LED, pela perna mais curta e pelo lado chanfrado do encapsulamento."},
{q:"Calcule o resistor para um LED azul (3,2 V, 20 mA) em 9 V.",r:"R = (9 − 3,2) ÷ 0,02 = 290 Ω → valor comercial 330 Ω (≈ 17,6 mA)."},
{q:"Calcule o resistor para um LED vermelho (2 V, 10 mA) em 12 V e a potência dele.",r:"R = 10 ÷ 0,01 = 1 000 Ω = 1 kΩ. P = 10 × 0,01 = 0,1 W → 1/4 W."},
{q:"Qual a tensão no resistor em série com um diodo de silício conduzindo, se a fonte é 5 V?",r:"Aproximadamente 5 − 0,7 = 4,3 V."},
{q:"Desenhe o símbolo de um transistor NPN e identifique B, C e E.",r:"Círculo com uma barra (base) ligada a dois terminais inclinados; o emissor tem a seta apontando para fora. NPN: “Não Penetra Nunca”."},
{q:"Um transistor tem β = 150 e I_B = 0,2 mA. Qual a corrente de coletor (região ativa)?",r:"I_C = 150 × 0,2 mA = 30 mA."},
{q:"Explique corte e saturação no uso do transistor como chave.",r:"Corte: sem corrente na base, o transistor não conduz (chave aberta). Saturação: base com corrente suficiente, o transistor conduz o máximo (chave fechada), com V_CE baixo (~0,2 V)."},
{q:"Para que serve um diodo Zener e como ele é ligado?",r:"Para manter uma tensão fixa (regulação/referência). É ligado em polarização reversa, com um resistor em série limitando a corrente."},
{q:"Cite três aplicações de diodos em equipamentos.",r:"Retificação em fontes, proteção contra inversão de polaridade, roda-livre em relés/motores (também sinalização com LEDs)."}
],
fc:[
{f:"Terminal marcado pela faixa do diodo",v:"Catodo (K)"},{f:"Perna mais longa do LED",v:"Anodo (+)"},
{f:"Queda típica do diodo de silício",v:"≈ 0,7 V"},{f:"Queda típica do LED vermelho",v:"≈ 2,0 V"},
{f:"Queda típica do LED branco/azul",v:"≈ 3,0 a 3,2 V"},{f:"Corrente típica de um LED comum",v:"10 a 20 mA"},
{f:"Fórmula do resistor do LED",v:"R = (Vf − VLED) ÷ I"},{f:"Diodo que trabalha na reversa regulando tensão",v:"Zener"},
{f:"Terminais do BJT",v:"Base, coletor e emissor"},{f:"Exemplo de transistor NPN",v:"BC547 / 2N2222"},
{f:"Exemplo de transistor PNP",v:"BC557"},{f:"Ganho de corrente do BJT",v:"β (hFE) = IC ÷ IB"},
{f:"Transistor totalmente ligado",v:"Saturação"},{f:"Transistor desligado",v:"Corte"},
{f:"Componente que isola circuitos usando luz",v:"Optoacoplador"}
],
vf:[
{a:"O diodo conduz em polarização reversa.",v:false,j:"Na reversa ele bloqueia (exceto Zener na tensão de ruptura)."},
{a:"Um LED pode ser ligado direto em 5 V sem resistor.",v:false,j:"Sem limitação a corrente dispara e o LED queima."},
{a:"No símbolo do NPN, a seta do emissor aponta para fora.",v:true,j:"No PNP ela aponta para dentro."},
{a:"O 1N4007 suporta 1 A de corrente direta.",v:true,j:"É a corrente média nominal da família 1N400x."},
{a:"Todos os LEDs têm a mesma queda de tensão.",v:false,j:"Varia com a cor: vermelho ≈ 2 V, azul/branco ≈ 3,2 V."},
{a:"Pequena corrente na base controla grande corrente no coletor.",v:true,j:"É o princípio da amplificação: IC = β × IB."},
{a:"A pinagem do transistor é igual em todos os modelos.",v:false,j:"Muda entre modelos e fabricantes; consulte o datasheet."},
{a:"O Zener é ligado em polarização reversa para regular tensão.",v:true,j:"Ele mantém a tensão Zener com corrente limitada por resistor."},
{a:"Silício dopado com excesso de elétrons é do tipo P.",v:false,j:"Excesso de elétrons = tipo N; excesso de lacunas = tipo P."},
{a:"Na saturação, V_CE fica próximo de 0,2 V.",v:true,j:"O transistor conduz quase como uma chave fechada."},
{a:"MOSFET é controlado pela tensão no gate.",v:true,j:"Diferente do BJT, controlado por corrente de base."},
{a:"O LED emite luz em polarização reversa.",v:false,j:"Só emite em polarização direta."},
{a:"Para LED de 2 V, 20 mA em 5 V, 150 Ω é o resistor exato.",v:true,j:"(5 − 2) ÷ 0,02 = 150 Ω."},
{a:"Um resistor na base do transistor é dispensável.",v:false,j:"Sem ele a corrente de base é excessiva e pode danificar o transistor e o pino que o comanda."},
{a:"A ponte retificadora contém quatro diodos.",v:true,j:"Ela retifica onda completa com quatro diodos."}
],
pbl:{t:"Sinaleiro da sala de aula",cen:"A coordenação quer um sinaleiro na porta do laboratório: LED verde = livre, LED vermelho = ocupado. Há uma fonte de 9 V, um interruptor de duas posições e um transistor BC547 disponíveis. O sinal virá, no futuro, de um pino de 5 V de um Arduino.",per:"Como projetar o circuito para funcionar hoje com interruptor e amanhã com o Arduino?",etapas:["Calcule os resistores dos dois LEDs em 9 V (verde 2,2 V; vermelho 2 V; 15 mA).","Desenhe o circuito com interruptor.","Projete a versão com BC547 como chave comandada por 5 V (resistor de base).","Liste o material e verifique a pinagem do BC547 no datasheet.","Monte e meça as correntes com o multímetro."],entregas:["Esquema das duas versões","Cálculos","Lista de material e foto da montagem"],resp:"Verde: (9 − 2,2) ÷ 0,015 ≈ 453 Ω → 470 Ω. Vermelho: 7 ÷ 0,015 ≈ 467 Ω → 470 Ω. Com BC547: LED + 470 Ω entre +9 V e coletor, emissor no GND; base via 4,7 kΩ a 10 kΩ a partir do pino de 5 V (IB ≈ 0,9 mA com 4,7 kΩ, suficiente para saturar com 15 mA). GND do Arduino comum ao da fonte."}
});
