EB.mod({
n:16, slug:"fontes-chaveadas", cor:"#f59e0b", icone:"⚡", horas:"8 h", placas:["fonte"], comp:[],
titulo:"Reparo eletrônico: fontes chaveadas e carregadores",
sub:"Primário, chaveamento, realimentação e secundário — com segurança em primeiro lugar",
analogia:{t:"A represa e a turbina",h:"<p>A fonte chaveada guarda a energia da tomada numa <b>represa</b> (o capacitor grande do primário, com mais de 300 V em 220 V), abre e fecha uma <b>comporta</b> milhares de vezes por segundo (o MOSFET), passa a energia por uma <b>turbina pequena</b> (o transformador de ferrite) e entrega uma água mansa do outro lado (12 V, 19 V, 5 V). Um <b>vigia</b> (optoacoplador) olha a saída e avisa a comporta para abrir mais ou menos. A represa é perigosa: <b>mesmo desligada, pode guardar energia</b>.</p>"},
objetivos:["Reconhecer os <b>blocos</b> de uma fonte chaveada (carregador, fonte de notebook, fonte ATX).","Separar a <b>área perigosa (primário)</b> do secundário.","Diagnosticar <b>fusível queimado</b>, <b>MOSFET em curto</b>, <b>capacitor estufado</b> e <b>fonte morta sem curto</b>.","Testar uma <b>fonte ATX</b> fora do computador."],
licoes:[
{t:"Os blocos da fonte chaveada",h:"<div class='blocos'><span>Fusível + filtro</span>→<span>Ponte retificadora</span>→<span>Capacitor do primário (≈180 V em 127 V; ≈311 V em 220 V)</span>→<span>MOSFET chaveador + CI PWM</span>→<span>Transformador de ferrite</span>→<span>Diodo e capacitores de saída</span></div><p>A <b>realimentação</b> (TL431 + <b>optoacoplador</b>) mede a saída e ajusta o chaveamento, mantendo a tensão estável com isolamento entre os lados. O <b>resistor de partida</b> alimenta o CI no primeiro instante.</p>"},
{t:"Segurança: a área perigosa",h:"<ul><li>Todo o <b>primário</b> está ligado à rede elétrica: risco de <b>choque grave</b>.</li><li>O capacitor do primário pode guardar <b>centenas de volts</b> depois de desligado: <b>descarregue</b> com um resistor adequado (ex.: alguns kΩ e vários watts) segurando com alicate isolado, e confirme com o multímetro.</li><li>Medições com a fonte ligada no primário só com <b>supervisão</b>, multímetro <b>CAT II/III</b>, uma mão só e, de preferência, <b>transformador isolador</b>. Na escola, meça <b>desligado</b>.</li><li>Técnica da <b>lâmpada em série</b> (incandescente na fase) limita a corrente no primeiro teste após o reparo — feita pelo professor.</li></ul>"},
{t:"Defeitos clássicos",h:"<table class='tab'><tr><th>Sintoma</th><th>Provável causa</th></tr><tr><td>Fusível <b>escurecido/estourado</b></td><td>Curto forte: MOSFET, ponte ou capacitor. <b>Nunca</b> troque só o fusível.</td></tr><tr><td>Fusível bom, fonte morta, sem curto</td><td>Resistor de partida aberto, CI PWM, capacitor auxiliar seco.</td></tr><tr><td>Liga, mas a tensão oscila; chiado</td><td>Capacitores de saída estufados (ESR alto).</td></tr><tr><td>Liga e desliga em ciclos (“soluço”)</td><td>Curto na saída ou carga excessiva (proteção atuando).</td></tr></table>"},
{t:"Testando a fonte ATX",h:"<ol><li>Fonte fora do PC, na tomada: meça o <b>5VSB (roxo)</b>.</li><li>Ligue o <b>PS_ON (verde) ao GND (preto)</b> com um fio (jumper) — a fonte liga.</li><li>Meça 12 V (amarelo), 5 V (vermelho), 3,3 V (laranja). Tolerância típica ±5%.</li><li>Fontes modernas podem precisar de uma <b>carga</b> mínima para estabilizar.</li><li>Não abra a fonte para medir: o teste é feito pelos conectores.</li></ol>"}
],
chave:["Primário = área perigosa; capacitor guarda alta tensão.","Fusível escuro = curto: procure MOSFET/ponte.","Fusível bom e sem curto: resistor de partida/CI.","Tensão oscilando: capacitor de saída estufado.","ATX: verde no preto liga a fonte para teste."],
caderno:[
{q:"Desenhe o diagrama de blocos de uma fonte chaveada.",r:"Fusível/filtro → ponte retificadora → capacitor do primário → MOSFET + CI PWM → transformador de ferrite → diodo e capacitores de saída; realimentação com TL431 + optoacoplador."},
{q:"Qual a tensão no capacitor do primário em 127 V e em 220 V?",r:"Aproximadamente 180 V (127 × 1,414) e 311 V (220 × 1,414)."},
{q:"Por que o capacitor do primário é perigoso mesmo com a fonte desligada?",r:"Ele pode manter a carga de centenas de volts por muito tempo; deve ser descarregado com resistor e conferido com multímetro."},
{q:"Fusível escurecido por dentro indica o quê? O que fazer?",r:"Curto forte no primário (MOSFET, ponte, capacitor). Medir esses componentes desligado antes de trocar o fusível."},
{q:"Qual a função do optoacoplador na fonte?",r:"Levar a informação da tensão de saída para o CI do primário mantendo o isolamento elétrico entre os lados."},
{q:"A fonte está morta, fusível bom e sem curto. Cite dois suspeitos.",r:"Resistor de partida aberto, CI PWM, capacitor da alimentação auxiliar seco."},
{q:"Quais sintomas indicam capacitores de saída ruins?",r:"Tensão de saída oscilando, chiado, aparelho reiniciando, capacitores estufados."},
{q:"Descreva o teste de uma fonte ATX fora do PC.",r:"Medir 5VSB; ligar verde (PS_ON) ao preto com jumper; medir 12, 5 e 3,3 V nos fios; se preciso, colocar carga mínima."},
{q:"O que é a técnica da lâmpada em série?",r:"Ligar uma lâmpada incandescente em série com a fonte na primeira ligação após o reparo; ela limita a corrente e acende forte se ainda houver curto."},
{q:"Cite quatro regras de segurança ao trabalhar com fontes chaveadas.",r:"Medir o primário desligado; descarregar o capacitor; usar multímetro CAT adequado e pontas íntegras; supervisão do professor; uma mão só; transformador isolador."}
],
fc:[
{f:"Tensão no capacitor do primário (220 V)",v:"≈ 311 V CC"},{f:"Tensão no capacitor do primário (127 V)",v:"≈ 180 V CC"},
{f:"Componente que chaveia o primário",v:"MOSFET (com CI PWM)"},{f:"Transformador da fonte chaveada",v:"Ferrite (pequeno, alta frequência)"},
{f:"Isola a realimentação",v:"Optoacoplador"},{f:"Referência de tensão da realimentação",v:"TL431"},
{f:"Fusível escurecido",v:"Curto forte: não troque só o fusível"},{f:"Fonte morta sem curto",v:"Resistor de partida / CI PWM"},
{f:"Tensão oscilando e chiado",v:"Capacitores de saída estufados"},{f:"Teste ATX",v:"Verde (PS_ON) no preto (GND)"},
{f:"Limita corrente no 1º teste",v:"Lâmpada em série"},{f:"Área perigosa da fonte",v:"Primário"},
{f:"Descarregar capacitor",v:"Resistor de potência + alicate isolado"},{f:"Liga e desliga em ciclos",v:"Proteção: curto ou sobrecarga na saída"},
{f:"Tolerância típica ATX",v:"±5%"}
],
vf:[
{a:"O capacitor do primário pode ter mais de 300 V em rede de 220 V.",v:true,j:"220 × 1,414 ≈ 311 V."},
{a:"Fusível escurecido deve ser trocado sem investigar.",v:false,j:"Indica curto; o novo fusível queimará de novo."},
{a:"O optoacoplador isola o primário do secundário na realimentação.",v:true,j:"Transmite a informação por luz."},
{a:"Pode-se tocar no primário logo depois de desligar a fonte.",v:false,j:"O capacitor pode estar carregado."},
{a:"Capacitores de saída estufados podem causar tensão oscilando.",v:true,j:"Perdem capacidade e o ESR aumenta."},
{a:"Para testar fonte ATX, liga-se o fio verde ao preto.",v:true,j:"PS_ON a 0 V liga a fonte."},
{a:"A lâmpada em série aumenta a corrente no teste.",v:false,j:"Ela limita a corrente."},
{a:"O MOSFET chaveador fica no secundário.",v:false,j:"Fica no primário."},
{a:"Fonte morta com fusível bom pode ter resistor de partida aberto.",v:true,j:"Sem ele o CI PWM não inicia."},
{a:"Na escola, as medições no primário devem ser feitas desligadas.",v:true,j:"Reduz o risco de choque."},
{a:"O transformador de ferrite trabalha em alta frequência.",v:true,j:"Por isso é pequeno e leve."},
{a:"A realimentação mantém a tensão de saída estável.",v:true,j:"Ajusta o chaveamento conforme a carga."},
{a:"Multímetro de qualquer categoria serve para o primário.",v:false,j:"Use CAT II/III com pontas íntegras."},
{a:"Liga e desliga em ciclos pode ser proteção contra curto na saída.",v:true,j:"A fonte tenta ligar e se protege."},
{a:"Abrir a fonte ATX é necessário para testar suas tensões.",v:false,j:"O teste é feito pelos conectores."}
],
pbl:{t:"Caixa de fontes da escola",cen:"A escola tem uma caixa com 8 fontes ATX e 6 carregadores de notebook com defeito. A coordenação quer saber quais vale a pena consertar.",per:"Como triar as fontes com segurança e decidir conserto × descarte?",etapas:["Defina as regras de segurança e quem faz cada etapa.","Teste as ATX pelos conectores (5VSB, jumper verde-preto, tensões).","Nas fontes abertas pelo professor, faça inspeção visual e medições desligadas.","Classifique: fusível escuro, sem curto, capacitores estufados, ok.","Calcule custo de peças × preço de uma nova e decida."],entregas:["Planilha de triagem","Regras de segurança assinadas","Relatório de decisão"],resp:"A triagem separa por sintoma (fusível escuro = curto, provável MOSFET/ponte; capacitores estufados = troca barata; sem curto = partida/CI). Peças baratas (capacitores, fusível + MOSFET) costumam compensar; danos extensos no primário ou PWM raro costumam levar ao descarte. Medições no primário sempre desligadas e com capacitor descarregado."}
});
