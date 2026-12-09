EB.mod({
n:15, slug:"placa-mae", cor:"#e11d48", icone:"🧩", horas:"8 h", placas:["computador"], comp:[],
titulo:"Reparo eletrônico: placa-mãe do computador",
sub:"Conector ATX, sinais de partida, VRM, capacitores e bateria CMOS",
analogia:{t:"A estação de trem",h:"<p>A placa-mãe é uma estação: a <b>fonte</b> traz os trens de energia pelo <b>conector ATX</b>; o <b>5VSB</b> é o funcionário de plantão que fica acordado; o botão liga manda o sinal <b>PS_ON</b> (“pode vir!”); a fonte responde com <b>PWR_OK</b> (“chegou tudo certo”); e o <b>VRM</b> é a plataforma que reduz 12 V para a tensão exata do processador. Se o trem não sai, veja em qual etapa a conversa parou.</p>"},
objetivos:["Conhecer os fios do <b>conector ATX</b> e o conector do processador (EPS).","Entender os sinais <b>5VSB, PS_ON e PWR_OK</b>.","Reconhecer o <b>VRM</b> (controlador, MOSFETs, bobinas, capacitores) e seus defeitos.","Diagnosticar <b>bateria CMOS</b>, <b>capacitores estufados</b> e <b>curto na linha de 12 V</b>."],
licoes:[
{t:"Conector ATX 24 pinos",h:"<table class='tab'><tr><th>Cor</th><th>Sinal</th></tr><tr><td>Amarelo</td><td>+12 V</td></tr><tr><td>Vermelho</td><td>+5 V</td></tr><tr><td>Laranja</td><td>+3,3 V</td></tr><tr><td>Preto</td><td>GND</td></tr><tr><td>Roxo</td><td>+5 VSB (standby, sempre ligado)</td></tr><tr><td>Verde</td><td>PS_ON (liga a fonte quando vai a 0 V)</td></tr><tr><td>Cinza</td><td>PWR_OK (fonte avisa que está estável)</td></tr></table><p>O processador recebe 12 V por um conector próprio de <b>4 ou 8 pinos (EPS)</b>.</p>"},
{t:"A conversa da partida",h:"<ol><li>Fonte na tomada: <b>5VSB</b> (roxo) presente.</li><li>Botão liga → a placa leva <b>PS_ON</b> (verde) a 0 V.</li><li>A fonte liga e, estável, manda <b>PWR_OK</b> (cinza) em nível alto.</li><li>O <b>VRM</b> gera o VCORE; o processador inicia e a BIOS faz o teste (POST).</li></ol><p>Diagnóstico: sem 5VSB, problema na fonte. Com 5VSB mas PS_ON não vai a 0 V ao apertar: botão, cabo do painel ou circuito de partida da placa. Liga e desliga logo: proteção da fonte (curto) ou falha de VRM.</p>"},
{t:"VRM e capacitores",h:"<p>O <b>VRM</b> é um conversor chaveado: um <b>controlador PWM</b> comanda <b>MOSFETs</b> que, com as <b>bobinas (chokes)</b> e os <b>capacitores</b>, transformam 12 V em ≈ 1 a 1,4 V com dezenas de ampères.</p><ul><li><b>Capacitor estufado</b> (topo abaulado ou vazando): perde capacidade e aumenta o ESR → tensão oscila → travamentos e reinícios. Troque por igual capacitância, tensão igual ou maior, mesmo diâmetro e baixo ESR.</li><li><b>MOSFET em curto</b>: a linha de 12 V do EPS fica em curto com o GND; a fonte desarma ao ligar. Risco de queimar o processador se a falha liberar 12 V no VCORE.</li></ul>"},
{t:"Bateria CMOS e diagnóstico rápido",h:"<ul><li>A <b>CR2032</b> (3 V) mantém relógio e configurações da BIOS. Abaixo de ~2,5 V: hora errada e BIOS resetada.</li><li><b>Clear CMOS</b> (jumper ou retirar a bateria) resolve configurações erradas.</li><li><b>Bipes</b>, <b>LEDs de debug</b> (CPU, DRAM, VGA, BOOT) e a <b>placa de POST</b> (códigos) mostram onde a partida parou.</li><li>Inspeção visual: capacitores estufados, componentes escurecidos, pinos do soquete tortos.</li></ul>"}
],
chave:["Roxo 5VSB, verde PS_ON, cinza PWR_OK, amarelo 12 V.","PS_ON vai a 0 V para ligar a fonte.","VRM: PWM + MOSFETs + bobinas + capacitores.","Capacitor estufado → oscilação e travamentos.","CR2032 abaixo de ~2,5 V: hora e BIOS resetam."],
caderno:[
{q:"Monte a tabela de cores do conector ATX com o sinal de cada uma.",r:"Amarelo 12 V; vermelho 5 V; laranja 3,3 V; preto GND; roxo 5VSB; verde PS_ON; cinza PWR_OK."},
{q:"Explique a sequência 5VSB → PS_ON → PWR_OK.",r:"Com a fonte na tomada há 5VSB; ao apertar o botão a placa leva PS_ON a 0 V; a fonte liga e, estável, envia PWR_OK; a placa então inicia."},
{q:"Há 5VSB, mas PS_ON não muda ao apertar o botão. Onde investigar?",r:"Botão e cabo do painel frontal, conector do painel na placa e circuito de partida (super I/O/chipset)."},
{q:"Para que serve o VRM e quais são suas peças?",r:"Converter 12 V em VCORE (≈ 1–1,4 V, alta corrente) para o processador; controlador PWM, MOSFETs, bobinas e capacitores."},
{q:"Quais sinais visuais indicam capacitor ruim?",r:"Topo abaulado ou rompido, base estufada, vazamento marrom, corpo inclinado."},
{q:"Quais especificações o capacitor substituto deve ter?",r:"Mesma capacitância, tensão igual ou maior, mesmo tamanho/passo, temperatura e baixo ESR (sólido/polímero se for VRM)."},
{q:"A fonte desarma ao apertar o botão. Qual medição fazer com tudo desligado?",r:"Resistência da linha 12 V do conector EPS (e do ATX) ao GND; valor muito baixo indica curto (MOSFET de VRM é suspeito)."},
{q:"Qual a função da bateria CR2032 e qual o sintoma quando fraca?",r:"Manter relógio e configurações da BIOS; quando fraca (< ~2,5 V), hora errada e BIOS resetando ao desligar da tomada."},
{q:"O que é a placa de POST e como ajuda?",r:"Uma placa que mostra os códigos de teste da BIOS; o último código indica em que etapa a partida parou."},
{q:"Por que um MOSFET de VRM em curto pode danificar o processador?",r:"Se o MOSFET superior entra em curto, os 12 V podem chegar direto à linha VCORE do processador."}
],
fc:[
{f:"Fio roxo",v:"+5 VSB (standby)"},{f:"Fio verde",v:"PS_ON (liga em 0 V)"},{f:"Fio cinza",v:"PWR_OK"},
{f:"Fio amarelo",v:"+12 V"},{f:"Fio laranja",v:"+3,3 V"},{f:"Conector de 12 V do processador",v:"EPS 4/8 pinos"},
{f:"Converte 12 V em VCORE",v:"VRM"},{f:"Peças do VRM",v:"PWM, MOSFETs, bobinas, capacitores"},
{f:"Capacitor estufado causa…",v:"Oscilação, travamentos e reinícios"},{f:"Bateria da BIOS",v:"CR2032 (3 V)"},
{f:"CR2032 fraca",v:"Abaixo de ~2,5 V"},{f:"Resetar configurações",v:"Clear CMOS"},
{f:"Mostra códigos de partida",v:"Placa de POST"},{f:"Fonte desarma ao ligar",v:"Curto (ex.: MOSFET de VRM)"},
{f:"Sem 5VSB",v:"Problema na fonte"}
],
vf:[
{a:"O fio roxo do ATX tem 5 V mesmo com o PC desligado.",v:true,j:"É o 5VSB, alimentação de standby."},
{a:"A fonte liga quando PS_ON vai a 5 V.",v:false,j:"PS_ON é ativo em nível baixo: liga quando vai a 0 V."},
{a:"PWR_OK indica que as tensões da fonte estão estáveis.",v:true,j:"A placa só inicia depois dele."},
{a:"O VRM converte 12 V em uma tensão próxima de 1 V para o processador.",v:true,j:"É o VCORE, com alta corrente."},
{a:"Capacitor estufado pode continuar funcionando sem efeito.",v:false,j:"Perde capacidade e aumenta o ESR, causando oscilação."},
{a:"Pode-se trocar capacitor por outro de tensão menor.",v:false,j:"A tensão deve ser igual ou maior."},
{a:"Bateria CMOS fraca causa hora errada.",v:true,j:"O relógio perde alimentação ao desligar."},
{a:"MOSFET de VRM em curto pode fazer a fonte desarmar.",v:true,j:"A linha de 12 V fica em curto com o GND."},
{a:"A placa de POST mostra em que etapa a partida parou.",v:true,j:"Exibe os códigos de teste da BIOS."},
{a:"O processador recebe 12 V pelo conector EPS.",v:true,j:"O VRM converte essa tensão para o VCORE."},
{a:"Sem 5VSB, o problema está na placa-mãe.",v:false,j:"5VSB vem da fonte; sem ele, investigar a fonte."},
{a:"Clear CMOS apaga os arquivos do SSD.",v:false,j:"Só restaura as configurações da BIOS."},
{a:"Capacitores do VRM costumam ser de baixo ESR.",v:true,j:"Precisam filtrar correntes altas em alta frequência."},
{a:"Bipes e LEDs de debug ajudam no diagnóstico.",v:true,j:"Indicam a peça ou etapa com problema."},
{a:"Medir a resistência da linha 12 V deve ser feito com a fonte ligada.",v:false,j:"Resistência só com tudo desligado."}
],
pbl:{t:"Placas-mãe do laboratório",cen:"O laboratório de informática separou 4 placas-mãe: uma reseta a hora todo dia, uma trava após 10 minutos, uma não liga e faz a fonte desarmar, e uma não reage ao botão (mas o LED da placa acende).",per:"Como diagnosticar cada uma usando o que aprendemos sobre ATX, VRM e CMOS?",etapas:["Defina a primeira medição de cada placa.","Inspecione visualmente (capacitores, componentes escurecidos).","Meça 5VSB, PS_ON e a bateria CMOS onde fizer sentido.","Meça a resistência da linha 12 V EPS na placa que desarma a fonte.","Escreva laudos e lista de peças."],entregas:["Laudos","Lista de peças com especificações","Checklist de diagnóstico de placa-mãe"],resp:"Hora: CR2032 < 2,5 V. Trava: capacitores do VRM estufados/ESR alto. Desarma: curto na linha 12 V (MOSFET do VRM). Não reage com LED aceso: 5VSB ok → testar botão/cabo do painel (jumper nos pinos de power) e circuito de partida."}
});
