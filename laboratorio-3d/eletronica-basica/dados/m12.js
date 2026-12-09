EB.mod({
n:12, slug:"computador", cor:"#f43f5e", icone:"🖥️", horas:"6 h", dev:"computador", comp:[],
titulo:"Computador de mesa: sem imagem, não liga, tela azul",
sub:"Gabinete, fonte, placa-mãe, memória, placa de vídeo e monitor",
analogia:{t:"O prédio com portaria",h:"<p>O computador de mesa é um prédio: a <b>fonte</b> é a companhia de energia, a <b>placa-mãe</b> são os corredores que ligam todos os apartamentos, o <b>processador</b> é o síndico que decide tudo, a <b>memória RAM</b> é a mesa de trabalho e o <b>SSD/HD</b> é o arquivo morto. O <b>monitor</b> é a janela. Quando “não aparece nada”, às vezes o prédio está funcionando e só a janela está fechada.</p>"},
objetivos:["Identificar as peças do <b>gabinete</b> e suas ligações.","Resolver <b>não liga</b> e <b>liga sem imagem</b>.","Agir diante da <b>tela azul</b> e reinicializações.","Diagnosticar a <b>internet cabeada</b>.","Conhecer os <b>limites de segurança</b> (fonte e rede elétrica)."],
licoes:[
{t:"As peças do gabinete",h:"<ul><li><b>Fonte (PSU)</b>: transforma 127/220 V~ em 12 V, 5 V e 3,3 V contínuos. Tem chave liga/desliga atrás. <b>Nunca abra a fonte</b>: capacitores internos guardam tensão perigosa.</li><li><b>Placa-mãe</b>: conecta tudo.</li><li><b>Processador (CPU)</b> com cooler.</li><li><b>Memória RAM</b>: pentes nos slots.</li><li><b>Placa de vídeo (GPU)</b>: quando existe, o monitor deve ser ligado <b>nela</b>, não na saída da placa-mãe.</li><li><b>SSD/HD</b>: guarda sistema e arquivos.</li><li><b>Monitor, teclado e mouse</b> por fora.</li></ul>"},
{t:"Não liga nada",h:"<ol><li>A tomada funciona? Teste com outro aparelho. Filtro de linha/estabilizador ligado?</li><li>Cabo de força bem encaixado no gabinete e a <b>chave da fonte</b> atrás em “I”.</li><li>Se houver chave 127/220 V antiga, ela deve corresponder à tomada (confira antes de ligar!).</li><li>O botão frontal pode estar com defeito ou com o cabo solto na placa-mãe (técnico).</li><li>Cheiro de queimado ou estalo: desligue da tomada e encaminhe.</li></ol>"},
{t:"Liga, mas sem imagem",h:"<ol><li><b>Monitor ligado</b>? LED aceso? Escolha a <b>entrada certa</b> (HDMI 1, HDMI 2, DisplayPort, VGA) no botão do monitor.</li><li>Cabo de vídeo firme nas duas pontas. Tem placa de vídeo? O cabo vai <b>nela</b>.</li><li>Teste outro cabo ou outro monitor/TV.</li><li>Ventoinhas giram mas emite <b>bipes</b>: muitas vezes é a <b>memória</b>. Com o PC desligado da tomada e com cuidado antiestático, o técnico retira, limpa os contatos e reencaixa.</li></ol>"},
{t:"Tela azul e reinicia sozinho",h:"<p>A “tela azul” é o sistema parando para se proteger de um erro grave.</p><ul><li><b>Fotografe</b> a mensagem e o código de parada.</li><li>Pense no que mudou: driver novo, programa novo, atualização, peça nova? Desfaça a mudança ou use a <b>restauração do sistema</b>.</li><li>Atualize drivers pelos sites oficiais; rode a verificação de disco e de memória.</li><li>Se acontece com o PC quente, pode ser superaquecimento: verifique poeira e ventoinhas.</li></ul>"},
{t:"Internet cabeada e periféricos",h:"<ul><li>O <b>cabo de rede</b> está encaixado (clique) e os LEDs da porta piscam?</li><li>Outros aparelhos têm internet? Se não, reinicie modem/roteador (30 s) e veja as luzes.</li><li>Teste outro cabo e outra porta do roteador.</li><li>Teclado/mouse USB sem resposta: troque de porta USB, teste em outro PC.</li></ul>"}
],
chave:["Não liga: tomada, filtro, cabo, chave da fonte.","Sem imagem: monitor ligado, entrada certa, cabo na placa de vídeo.","Bipes: suspeite da memória.","Tela azul: fotografar, desfazer a última mudança, atualizar drivers.","Nunca abra a fonte."],
caderno:[
{q:"Explique a função de cada peça: fonte, placa-mãe, CPU, RAM, GPU e SSD.",r:"Fonte: converte a tomada em CC (12/5/3,3 V). Placa-mãe: interliga tudo. CPU: processa. RAM: memória de trabalho temporária. GPU: gera a imagem. SSD: armazena sistema e arquivos."},
{q:"Por que nunca se deve abrir a fonte do computador?",r:"Os capacitores do primário podem guardar tensão alta e perigosa mesmo desligados da tomada; o reparo exige técnico especializado."},
{q:"O PC não dá nenhum sinal de vida. Liste 4 verificações.",r:"Tomada com outro aparelho; filtro/estabilizador ligado; cabo de força encaixado; chave da fonte em “I” (e seletor de tensão correto, se existir)."},
{q:"O PC liga mas o monitor fica preto. Liste os passos.",r:"Monitor ligado; entrada certa; cabo firme; cabo ligado na placa de vídeo dedicada; testar outro cabo/monitor; se há bipes, suspeitar da memória (técnico)."},
{q:"Por que o cabo deve ir na placa de vídeo, e não na placa-mãe, quando há GPU?",r:"Com placa de vídeo dedicada, a saída de vídeo da placa-mãe costuma ficar desativada; a imagem sai pela GPU."},
{q:"O que fazer quando aparece tela azul?",r:"Fotografar o código, lembrar o que mudou e desfazer (restauração do sistema), atualizar drivers oficiais, verificar disco/memória e temperatura."},
{q:"Como descobrir se a falta de internet é do PC ou da rede?",r:"Ver se outros aparelhos têm internet. Se ninguém tem, é a rede/provedor (reiniciar modem). Se só o PC, ver cabo, LEDs da porta, outra porta e configurações."},
{q:"Quais tensões a fonte de PC fornece?",r:"12 V, 5 V e 3,3 V contínuos (além de 5 V standby)."},
{q:"Por que fotografar a tela azul?",r:"O código de parada e o arquivo citado indicam a causa (driver, memória, disco) e orientam a busca da solução."},
{q:"Cite dois cuidados de segurança ao mexer dentro do gabinete.",r:"Desligar e tirar da tomada; usar pulseira antiestática ou tocar no gabinete para descarregar a estática; não tocar nos contatos dos componentes."}
],
fc:[
{f:"Peça que converte a tomada em 12/5/3,3 V",v:"Fonte (PSU)"},{f:"Peça que interliga tudo",v:"Placa-mãe"},
{f:"Memória de trabalho temporária",v:"RAM"},{f:"Peça que gera a imagem",v:"Placa de vídeo (GPU)"},
{f:"Onde ligar o monitor com GPU dedicada",v:"Na placa de vídeo"},{f:"Bipes e sem imagem",v:"Suspeitar da memória RAM"},
{f:"Chave atrás do gabinete",v:"Liga/desliga da fonte (deve estar em “I”)"},{f:"Primeiro passo na tela azul",v:"Fotografar o código"},
{f:"Desfazer mudança recente",v:"Restauração do sistema"},{f:"Peça que nunca se abre",v:"Fonte"},
{f:"Monitor preto, PC ligado",v:"Conferir entrada (HDMI/DP/VGA)"},{f:"Cabo de rede encaixado faz…",v:"Clique; LEDs da porta piscam"},
{f:"Ninguém tem internet",v:"Reiniciar modem/roteador, ver provedor"},{f:"Proteção contra estática",v:"Pulseira antiestática"},
{f:"Cheiro de queimado",v:"Desligar da tomada e encaminhar"}
],
vf:[
{a:"Com placa de vídeo dedicada, o monitor deve ser ligado na placa de vídeo.",v:true,j:"A saída da placa-mãe costuma ficar desativada."},
{a:"Abrir a fonte é seguro quando o PC está desligado.",v:false,j:"Capacitores podem manter tensão perigosa."},
{a:"Escolher a entrada errada no monitor pode causar “sem sinal”.",v:true,j:"O monitor procura imagem na entrada selecionada."},
{a:"Tela azul é sempre defeito de hardware.",v:false,j:"Drivers e software também causam tela azul."},
{a:"Bipes na inicialização podem indicar problema de memória.",v:true,j:"É um dos códigos mais comuns do firmware."},
{a:"A chave da fonte atrás do gabinete precisa estar ligada.",v:true,j:"Em “O” a fonte não fornece energia."},
{a:"A fonte fornece 220 V diretamente para a placa-mãe.",v:false,j:"Fornece tensões baixas contínuas: 12, 5 e 3,3 V."},
{a:"Fotografar o código da tela azul ajuda no diagnóstico.",v:true,j:"O código aponta a causa provável."},
{a:"Se nenhum aparelho tem internet, o problema provavelmente é do PC.",v:false,j:"Aponta para a rede ou o provedor."},
{a:"A restauração do sistema pode desfazer um driver problemático.",v:true,j:"Volta configurações e drivers a um ponto anterior."},
{a:"Pode-se mexer nas peças com o PC ligado na tomada sem risco.",v:false,j:"Há risco elétrico e de dano por estática; desligue da tomada."},
{a:"Superaquecimento pode causar reinicializações.",v:true,j:"A proteção térmica desliga ou reinicia o sistema."},
{a:"Teclado USB sem resposta: trocar de porta é um bom teste.",v:true,j:"Isola defeito da porta ou do teclado."},
{a:"RAM guarda os arquivos permanentemente mesmo desligada.",v:false,j:"A RAM é volátil; quem guarda é o SSD/HD."},
{a:"Cheiro de queimado exige desligar da tomada e encaminhar.",v:true,j:"Indica componente danificado e risco."}
],
pbl:{t:"Laboratório de informática da escola",cen:"No laboratório com 20 computadores, segunda-feira apareceram três chamados: PC 04 “não liga”, PC 11 “liga mas o monitor diz sem sinal” e PC 17 “tela azul e reinicia”. Durante o fim de semana houve limpeza e troca de mesas.",per:"Como a equipe conduz os três atendimentos e evita que se repitam?",etapas:["Levante hipóteses para cada PC considerando a limpeza e a mudança de mesas.","Faça as verificações externas (tomadas, cabos, chave da fonte, entrada do monitor).","Para o PC 17, colete o código da tela azul e o histórico de mudanças.","Registre tudo em ordens de serviço.","Proponha um checklist de abertura do laboratório."],entregas:["3 ordens de serviço","Checklist de abertura","Mini apresentação"],resp:"Hipóteses mais prováveis: PC 04 com cabo de força solto/chave da fonte desligada ou filtro desligado; PC 11 com cabo de vídeo ligado na placa-mãe em vez da GPU ou entrada errada; PC 17 com driver/atualização recente ou memória mal encaixada após movimentação. Checklist com tomadas, cabos e teste de imagem."}
});
