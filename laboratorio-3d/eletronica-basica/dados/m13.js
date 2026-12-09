EB.mod({
n:13, slug:"placa-celular", cor:"#10b981", icone:"🔬", horas:"8 h", placas:["celular","tablet"], comp:[],
titulo:"Reparo eletrônico: placa do celular e do tablet",
sub:"Circuito de carga, linha da bateria, backlight e a caça ao curto",
analogia:{t:"O encanamento do prédio",h:"<p>Na placa, a energia anda como água num prédio: entra pela <b>rua</b> (conector USB, 5 V), passa pelo <b>registro geral</b> (fusível e MOSFET de proteção), chega à <b>caixa-d'água</b> (bateria) e é distribuída para os apartamentos (processador, memória, tela). Consertar é descobrir <b>em que ponto a água parou</b> — e para isso você mede a “pressão” (tensão) em cada trecho, do começo para o fim.</p>"},
objetivos:["Seguir o <b>caminho da energia</b>: VBUS → proteção → CI de carga → VBAT/VSYS.","Medir com segurança: <b>tensão</b> com a placa ligada; <b>resistência e modo diodo</b> desligada.","Achar <b>curto</b> em linha com fonte de bancada, câmera térmica ou álcool isopropílico.","Entender o <b>backlight</b> (conversor boost) do tablet e do celular com tela LCD."],
licoes:[
{t:"O caminho da carga",h:"<div class='blocos'><span>Conector USB (VBUS 5 V)</span>→<span>Fusível / OVP</span>→<span>CI de carga (PMIC)</span>→<span>Bobina</span>→<span>Bateria (VBAT ≈ 3,7–4,4 V)</span></div><ul><li><b>VBUS</b>: os 5 V que chegam do carregador (carregamento rápido pode negociar 9 V ou mais).</li><li><b>Fusível e MOSFET de proteção (OVP)</b>: cortam a entrada se houver sobretensão ou curto.</li><li><b>CI de carga</b>: controla corrente e tensão da bateria, trabalhando com uma <b>bobina</b> (conversor chaveado).</li><li><b>VBAT/VSYS</b>: linhas que alimentam todo o aparelho.</li></ul><p>Método: meça do começo para o fim. Onde a tensão “some”, o defeito está entre o último ponto bom e o primeiro ponto ruim.</p>"},
{t:"Medições: quando e como",h:"<ul><li><b>Placa ligada</b> (bateria ou fonte): só <b>tensão</b>.</li><li><b>Placa desligada</b> (bateria desconectada): <b>resistência</b>, <b>continuidade</b> e <b>modo diodo</b>.</li><li><b>Modo diodo na linha</b>: ponta vermelha no GND e preta na linha (medição “invertida” usada em placas). Comparado com uma placa boa, valor perto de <b>0,000</b> = curto; “OL” onde deveria ter valor = linha aberta.</li><li>Use pontas finas, lupa ou microscópio e cuidado para não encostar em dois pontos ao mesmo tempo.</li></ul>"},
{t:"Caçando um curto",h:"<p>Quando a linha (ex.: VBAT) está em curto, um componente — quase sempre um <b>capacitor cerâmico</b> ou um CI — está ligando a linha ao GND.</p><ol><li>Desconecte a bateria.</li><li>Ajuste a <b>fonte de bancada</b> com a tensão da linha (ex.: 4,0 V para VBAT) e <b>limite de corrente baixo</b> (ex.: 0,5–1 A).</li><li>Injete na linha: a corrente vai pelo curto e <b>esquenta</b> o componente culpado.</li><li>Localize o calor com <b>câmera térmica</b>, dedo (com cuidado) ou uma camada de <b>álcool isopropílico</b> que evapora primeiro em cima do ponto quente.</li><li>Retire o componente e meça de novo: o curto sumiu?</li></ol>"},
{t:"Backlight: a luz da tela",h:"<p>Telas LCD usam LEDs atrás do painel ligados em série, que precisam de tensão alta (≈ 15 a 30 V). Um <b>conversor boost</b> eleva a tensão da bateria usando <b>bobina + diodo + capacitor</b>, comandado por um CI.</p><p>Sintoma típico: <b>imagem existe mas está escura</b> (aparece com a lanterna). Suspeitos: <b>fusível do backlight</b>, <b>bobina</b>, <b>diodo</b>, CI ou o <b>conector da tela</b>. Se a saída do boost está boa, o defeito está depois dela (conector ou tela).</p><p>Telas OLED não usam backlight: cada pixel acende sozinho.</p>"},
{t:"Ferramentas e segurança",h:"<ul><li><b>ESD</b>: pulseira e manta antiestática — os CIs são sensíveis.</li><li><b>Estação de ar quente</b> e <b>fluxo</b> para SMD; ferro de ponta fina; malha dessoldadora.</li><li><b>Bateria</b>: desconecte antes de tudo; nunca fure, aqueça ou dobre. Ar quente perto da bateria é proibido.</li><li>Isole com fita kapton as áreas que não devem receber calor.</li><li>Fotografe a placa antes de mexer.</li></ul>"}
],
chave:["Siga a energia: VBUS → proteção → PMIC → VBAT.","Ligada: só tensão. Desligada: Ω, continuidade e diodo.","Curto: fonte com corrente limitada + calor localiza o culpado.","Backlight: boost com bobina, diodo e capacitor.","Bateria desconectada e proteção antiestática sempre."],
caderno:[
{q:"Desenhe o caminho da energia de carga do celular, do conector à bateria.",r:"Conector USB (VBUS 5 V) → fusível/MOSFET de proteção (OVP) → CI de carga + bobina → bateria (VBAT) → VSYS para o resto da placa."},
{q:"Na entrada há 5 V, mas depois do fusível há 0 V. Qual o diagnóstico?",r:"Fusível aberto. Antes de trocar, verificar se há curto depois dele (o que o teria queimado)."},
{q:"Por que não se mede resistência com a placa ligada?",r:"A tensão presente distorce a leitura e pode danificar o multímetro; resistência e modo diodo exigem placa desligada e bateria desconectada."},
{q:"Explique a medição em modo diodo “invertida” usada em placas.",r:"Ponta vermelha no GND e preta na linha; compara-se o valor com uma placa boa. Valor perto de zero indica curto, OL indica linha aberta."},
{q:"Descreva o método para localizar um curto na linha VBAT.",r:"Bateria desconectada; fonte de bancada na tensão da linha (≈ 4 V) com corrente limitada; injetar na linha; localizar o componente que esquenta (câmera térmica/álcool isopropílico); remover e medir de novo."},
{q:"Por que se limita a corrente da fonte de bancada?",r:"Para aquecer o componente em curto sem queimar trilhas ou outros componentes."},
{q:"Qual a função do conversor boost no backlight?",r:"Elevar a tensão da bateria (≈ 4 V) para 15–30 V necessários aos LEDs em série atrás do LCD."},
{q:"A tela mostra imagem fraca com lanterna. Cite quatro suspeitos.",r:"Fusível do backlight, bobina do boost, diodo do boost, CI do backlight, conector da tela (ou os LEDs da tela)."},
{q:"A saída do boost está normal (≈ 18 V). Onde está o defeito?",r:"Depois do boost: no conector da tela, no flat ou na própria tela."},
{q:"Cite três cuidados de segurança no reparo de placa de celular.",r:"Desconectar a bateria; usar proteção antiestática; não aplicar calor perto da bateria; proteger áreas com kapton; trabalhar com fluxo e ventilação."}
],
fc:[
{f:"Tensão do VBUS (USB)",v:"5 V (mais com carga rápida)"},{f:"Tensão típica de VBAT",v:"≈ 3,7 a 4,4 V"},
{f:"Função do OVP",v:"Proteger a entrada contra sobretensão"},{f:"CI que controla a carga",v:"PMIC / CI de carga"},
{f:"Placa ligada: o que medir",v:"Só tensão"},{f:"Placa desligada: o que medir",v:"Resistência, continuidade, modo diodo"},
{f:"Modo diodo ≈ 0,000 na linha",v:"Curto"},{f:"Componente mais comum em curto",v:"Capacitor cerâmico"},
{f:"Localizar componente quente",v:"Câmera térmica ou álcool isopropílico"},{f:"Injetar tensão com segurança",v:"Fonte de bancada com corrente limitada"},
{f:"Tensão do backlight",v:"≈ 15 a 30 V (boost)"},{f:"Peças do boost",v:"Bobina, diodo, capacitor e CI"},
{f:"Imagem fraca na lanterna",v:"Falha no backlight"},{f:"Tela que não tem backlight",v:"OLED"},
{f:"Proteção contra eletricidade estática",v:"Pulseira e manta antiestática (ESD)"}
],
vf:[
{a:"Se há 5 V antes do fusível e 0 V depois, o fusível está aberto.",v:true,j:"A tensão “some” exatamente no componente."},
{a:"Pode-se medir resistência com a bateria conectada.",v:false,j:"A bateria energiza a placa e distorce a medida."},
{a:"Valor perto de zero no modo diodo de uma linha indica curto.",v:true,j:"A linha está ligada direto ao GND."},
{a:"Para achar curto, injeta-se tensão sem limitar a corrente.",v:false,j:"Sem limite a corrente alta pode queimar trilhas e outros componentes."},
{a:"O componente em curto costuma esquentar ao receber corrente.",v:true,j:"A corrente passa por ele e dissipa calor."},
{a:"Álcool isopropílico evapora mais rápido sobre o ponto quente.",v:true,j:"O calor acelera a evaporação, revelando o culpado."},
{a:"O backlight de LCD funciona com a mesma tensão da bateria, sem elevação.",v:false,j:"Os LEDs em série precisam de 15–30 V, gerados pelo boost."},
{a:"Telas OLED usam backlight.",v:false,j:"Cada pixel OLED emite a própria luz."},
{a:"Se a saída do boost está boa, o defeito pode estar no conector da tela.",v:true,j:"O problema está depois do conversor."},
{a:"Pode-se usar ar quente perto da bateria se for rápido.",v:false,j:"Calor na bateria tem risco de incêndio; desconecte e afaste."},
{a:"Proteção antiestática é dispensável em placas de celular.",v:false,j:"CIs são muito sensíveis a descargas eletrostáticas."},
{a:"Medir do começo para o fim do circuito ajuda a localizar o defeito.",v:true,j:"O defeito fica entre o último ponto bom e o primeiro ruim."},
{a:"Trocar só o fusível resolve sempre, sem investigar.",v:false,j:"Se havia curto depois dele, o novo fusível queima de novo."},
{a:"O PMIC trabalha com uma bobina para carregar a bateria.",v:true,j:"É um conversor chaveado que controla corrente e tensão."},
{a:"Fotografar a placa antes do reparo ajuda a montar de volta.",v:true,j:"Registra posições de componentes e conectores."}
],
pbl:{t:"Bancada de placas da turma",cen:"Uma assistência parceira doou 6 placas de celular com defeito para estudo: três “não carregam”, duas “esquentam e não ligam” e uma com “tela escura”. A turma tem multímetro, fonte de bancada, álcool isopropílico e lupa.",per:"Como organizar a bancada e o roteiro para diagnosticar as 6 placas com segurança e registrar o que foi encontrado?",etapas:["Monte a bancada ESD (manta, pulseira) e as regras de segurança.","Crie a tabela de medições de referência de uma placa boa (VBUS, VBAT, backlight).","Para cada placa, siga a energia do começo ao fim, medindo e anotando.","Nas placas em curto, use injeção de tensão com corrente limitada e álcool.","Escreva o laudo de cada placa com componente suspeito e evidência."],entregas:["Tabela de referência","6 laudos com fotos","Roteiro de diagnóstico revisado"],resp:"Espera-se: referência medida numa placa boa, medições na ordem VBUS → fusível → OVP → PMIC → VBAT, injeção com corrente limitada para curtos, uso de modo diodo comparativo e laudos com evidência (medida + foto + calor)."}
});
