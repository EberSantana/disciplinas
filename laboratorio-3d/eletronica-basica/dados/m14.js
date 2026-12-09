EB.mod({
n:14, slug:"placa-notebook", cor:"#6366f1", icone:"🧰", horas:"8 h", placas:["notebook"], comp:[],
titulo:"Reparo eletrônico: placa do notebook",
sub:"Entrada de 19 V, MOSFETs, linhas “always” e a sequência de partida",
analogia:{t:"O dominó",h:"<p>A placa do notebook liga como um <b>dominó</b>: o carregador derruba a primeira peça (19 V na entrada), que derruba a seguinte (as tensões <b>“always”</b> de 3 V e 5 V), que acorda o <b>controlador</b> (EC), que espera o botão e derruba as próximas peças até o processador. Se o dominó parou, o defeito está na <b>primeira peça que não caiu</b>.</p>"},
objetivos:["Seguir a <b>entrada de energia</b>: conector, MOSFETs, fusível e capacitores.","Conhecer as linhas <b>always (3VALW/5VALW)</b> e a <b>sequência de partida</b>.","Usar a <b>corrente da fonte de bancada</b> como pista do estágio em que a placa parou.","Achar curto na linha de 19 V com segurança."],
licoes:[
{t:"A entrada de 19 V",h:"<div class='blocos'><span>Conector DC / USB‑C (19–20 V)</span>→<span>MOSFETs de entrada</span>→<span>Fusível</span>→<span>Capacitores</span>→<span>CI carregador</span>→<span>Bateria e sistema</span></div><ul><li>O <b>conector DC</b> sofre com trancos no cabo: solda trincada causa mau contato.</li><li>Os <b>MOSFETs de entrada</b> escolhem entre carregador e bateria e protegem contra inversão.</li><li>Os <b>capacitores cerâmicos</b> da entrada são campeões de curto (ex.: após surto na rede).</li><li>O <b>CI carregador</b> controla a carga da bateria e avisa a placa que há carregador.</li></ul>"},
{t:"Linhas always e a sequência",h:"<ol><li><b>Entrada</b> (19 V) presente.</li><li>Um CI gera as linhas <b>always</b> (≈ 3,3 V e 5 V) que ficam ligadas mesmo com o notebook desligado.</li><li>O <b>EC</b> (controlador embarcado) acorda e espera o <b>botão liga</b>.</li><li>Ao apertar, o EC libera as demais tensões (memória, chipset).</li><li>Por último, o regulador do <b>processador</b> (VCORE) e a placa dá vídeo.</li></ol><p>Diagnóstico: meça cada etapa na ordem. A primeira que faltar é onde investigar (o CI que a gera, a entrada dele, o sinal que o habilita).</p>"},
{t:"A corrente conta a história",h:"<p>Alimentando a placa com <b>fonte de bancada</b> (≈ 19 V, corrente limitada), o amperímetro dá pistas:</p><table class='tab'><tr><th>Corrente</th><th>Pista</th></tr><tr><td>0,000 A</td><td>Nada consome: entrada aberta (conector, MOSFET, fusível)</td></tr><tr><td>Bate no limite e a tensão cai</td><td>Curto na linha de entrada</td></tr><tr><td>≈ 0,01–0,05 A parado</td><td>Standby ok; esperando o botão</td></tr><tr><td>Sobe ao apertar o botão e para</td><td>Sequência travada (memória, VCORE, BIOS)</td></tr><tr><td>≈ 0,5 A ou mais oscilando</td><td>Processador trabalhando</td></tr></table><p>Os valores variam por modelo — compare com uma placa boa ou com tabelas da comunidade técnica.</p>"},
{t:"Curto na entrada e segurança",h:"<ul><li>Linha de 19 V em curto: o carregador entra em proteção (LED pisca ou apaga).</li><li>Com a placa desconectada, meça a resistência da linha ao GND; compare com uma referência.</li><li>Injete tensão baixa (ex.: 1–5 V) com corrente limitada e procure o componente que aquece.</li><li>Sempre <b>remova a bateria</b> e a bateria CMOS antes de mexer, e use ESD.</li><li>Ao trocar MOSFETs e CIs, use o código e o datasheet; respeite a orientação.</li></ul>"}
],
chave:["Entrada: conector, MOSFETs, fusível, capacitores, carregador.","Always 3V/5V existem com o notebook desligado.","A sequência para na primeira tensão que falta.","Corrente da fonte de bancada indica o estágio.","Curto na entrada: capacitor cerâmico é o suspeito nº 1."],
caderno:[
{q:"Descreva o caminho da energia na entrada do notebook.",r:"Conector DC/USB‑C (19–20 V) → MOSFETs de entrada → fusível → capacitores → CI carregador → bateria e linhas do sistema."},
{q:"O que são as linhas “always” e por que são importantes?",r:"Tensões (≈ 3,3 e 5 V) presentes mesmo com o notebook desligado; alimentam o EC, que comanda a partida. Sem elas, o notebook não reage ao botão."},
{q:"Explique a sequência de partida em 5 etapas.",r:"Entrada 19 V; linhas always; EC acorda e espera o botão; tensões de memória/chipset; VCORE e vídeo."},
{q:"Na fonte de bancada a corrente fica em 0,000 A. Onde procurar?",r:"Na entrada: conector, solda do conector, MOSFETs de entrada ou fusível abertos."},
{q:"A fonte de bancada bate no limite e a tensão cai. O que significa?",r:"Curto na linha de entrada (provável capacitor cerâmico ou MOSFET)."},
{q:"19 V presentes, mas 3VALW e 5VALW em 0 V, sem curto. Qual o suspeito?",r:"O CI que gera as linhas always (ou o sinal que o habilita / sua alimentação)."},
{q:"Por que o conector DC costuma falhar?",r:"Trancos e puxões no cabo trincam a solda ou quebram o conector, causando mau contato."},
{q:"Por que remover a bateria antes de medir resistência?",r:"Ela energiza a placa; a medida seria falsa e haveria risco de curto ao mexer."},
{q:"Como localizar um capacitor em curto na linha de 19 V?",r:"Placa desligada e sem bateria; injetar tensão baixa com corrente limitada na linha; achar o componente que aquece (térmica/álcool); remover e medir."},
{q:"Por que comparar medições com uma placa boa?",r:"Os valores normais de resistência/diodo variam por modelo; a referência mostra o que é desvio."}
],
fc:[
{f:"Tensão típica de entrada",v:"19–20 V"},{f:"Linhas que ficam sempre ligadas",v:"3VALW e 5VALW (always)"},
{f:"Quem espera o botão liga",v:"EC (controlador embarcado)"},{f:"Última tensão da sequência",v:"VCORE do processador"},
{f:"0,000 A na bancada",v:"Entrada aberta"},{f:"Corrente no limite e tensão caindo",v:"Curto na entrada"},
{f:"≈ 0,02 A parado",v:"Standby: esperando o botão"},{f:"Suspeito nº 1 de curto na entrada",v:"Capacitor cerâmico"},
{f:"Defeito mecânico comum",v:"Solda trincada do conector DC"},{f:"MOSFETs de entrada servem para…",v:"Selecionar fonte e proteger"},
{f:"CI que controla a bateria",v:"CI carregador"},{f:"Antes de medir resistência",v:"Tirar bateria e CMOS"},
{f:"Injetar tensão em curto",v:"Tensão baixa, corrente limitada"},{f:"Para trocar MOSFET/CI",v:"Código + datasheet + orientação"},
{f:"A sequência parou em…",v:"Na primeira tensão que falta"}
],
vf:[
{a:"As linhas always existem mesmo com o notebook desligado.",v:true,j:"Alimentam o EC, que espera o botão."},
{a:"Corrente zero na fonte de bancada indica curto.",v:false,j:"Indica entrada aberta; curto faz a corrente bater no limite."},
{a:"O EC participa da sequência de partida.",v:true,j:"Ele recebe o botão e libera as tensões."},
{a:"Capacitores cerâmicos da entrada podem entrar em curto após surto.",v:true,j:"São o defeito mais comum na linha de entrada."},
{a:"O VCORE é a primeira tensão gerada pela placa.",v:false,j:"É uma das últimas da sequência."},
{a:"Pode-se medir resistência da linha com o carregador conectado.",v:false,j:"Com energia, a medida não vale e há risco."},
{a:"Solda trincada no conector DC causa mau contato.",v:true,j:"O contato abre e fecha com o movimento do cabo."},
{a:"Os valores de corrente na bancada são iguais em todos os modelos.",v:false,j:"Variam por modelo; compare com referência."},
{a:"Se faltam 3VALW e 5VALW sem curto, suspeita-se do CI que as gera.",v:true,j:"A entrada está presente, mas a saída não."},
{a:"Para achar curto, injeta-se 19 V sem limite de corrente.",v:false,j:"Use tensão baixa e corrente limitada."},
{a:"A orientação do MOSFET ao trocar não importa.",v:false,j:"Montado ao contrário, não funciona ou queima."},
{a:"Corrente que sobe ao apertar o botão e para pode indicar sequência travada.",v:true,j:"A placa iniciou mas não completou a partida."},
{a:"Remover a bateria CMOS é parte da preparação.",v:true,j:"Evita energia residual e reseta configurações."},
{a:"A primeira tensão que falta indica onde investigar.",v:true,j:"É o “dominó” que não caiu."},
{a:"O carregador pode entrar em proteção se a entrada estiver em curto.",v:true,j:"Ele corta a saída para se proteger."}
],
pbl:{t:"Três notebooks “mortos”",cen:"Três notebooks iguais chegaram mortos. Na fonte de bancada: A fica em 0,000 A; B bate no limite e a tensão cai; C fica em 0,02 A e não reage ao botão.",per:"Qual o roteiro de diagnóstico para cada um e o que a equipe espera encontrar?",etapas:["Interprete a corrente de cada caso.","Defina os pontos de medição na ordem da sequência.","Para B, planeje a caça ao curto com segurança.","Para C, verifique always, EC e botão.","Monte os laudos com medições e próximos passos."],entregas:["Fluxograma por caso","Tabela de medições esperadas","Laudos"],resp:"A: entrada aberta (conector, MOSFET ou fusível) — medir 19 V ponto a ponto. B: curto na entrada — injeção com corrente limitada e calor (provável capacitor). C: standby ok — verificar botão (flat/placa), EC e sinais de liga, e depois tensões da sequência."}
});
