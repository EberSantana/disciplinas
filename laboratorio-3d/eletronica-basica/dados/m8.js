EB.mod({
n:8, slug:"placas-diagnostico", cor:"#f97316", icone:"🛠️", horas:"10 h",
titulo:"Placas, soldagem e diagnóstico de falhas",
sub:"Da protoboard à placa soldada — e como achar o defeito",
comp:["protoboard","ferro","placa"],
analogia:{t:"O detetive",h:"<p>Consertar é investigar. O bom técnico não sai trocando peça: <b>ouve o cliente</b> (sintoma), <b>observa</b> a cena (inspeção visual), <b>levanta hipóteses</b> (diagrama de blocos), <b>coleta provas</b> (medições) e só então <b>aponta o culpado</b> — e confirma que o caso foi resolvido.</p>"},
objetivos:["Conhecer tipos de placa: <b>protoboard, perfurada, PCB</b> e SMD.","Executar uma <b>solda</b> de qualidade com segurança.","Aplicar um <b>método de diagnóstico</b> por etapas.","Reconhecer <b>defeitos típicos</b>: solda fria, capacitor estufado, trilha rompida, curto."],
licoes:[
{t:"Tipos de placa",h:"<ul><li><b>Protoboard</b>: para testes, sem solda.</li><li><b>Placa perfurada / ilhada</b>: protótipos soldados, ligações com fios.</li><li><b>PCB (placa de circuito impresso)</b>: fenolite (FR-2) ou fibra de vidro (FR-4) com trilhas de cobre; face simples, dupla ou multicamada.</li><li><b>PTH</b> (componentes com terminais que atravessam a placa) × <b>SMD</b> (montagem em superfície, componentes minúsculos como 0805, 0603).</li></ul><p>Na placa você vê a <b>serigrafia</b> (desenhos e designadores: R1, C3, U2) e a <b>máscara de solda</b> (verde, azul, preta) que protege as trilhas.</p>"},
{t:"Soldagem passo a passo",h:"<ol><li>Ferro de <b>30–60 W</b> (ou estação ~330–370 °C para estanho com chumbo; um pouco mais para sem chumbo). Ponta <b>limpa e estanhada</b> (esponja úmida ou palha de latão).</li><li>Encaixe o componente e dobre levemente os terminais.</li><li>Encoste a ponta <b>ao mesmo tempo</b> na ilha e no terminal (1–2 s).</li><li>Aplique o <b>estanho no ponto aquecido</b>, não na ponta do ferro.</li><li>Retire o estanho, depois o ferro. Não mexa até solidificar.</li><li>Corte o excesso do terminal.</li></ol><p>Solda boa: <b>brilhante, lisa, em forma de cone (vulcão)</b>. Solda fria: fosca, granulada, em bola — causa mau contato.</p><p><b>Segurança:</b> suporte para o ferro, óculos, ventilação ou exaustor (fumaça do fluxo), lavar as mãos (chumbo), nunca pegar o ferro pela parte metálica.</p>"},
{t:"Dessoldagem",h:"<ul><li><b>Sugador de solda</b>: aqueça, posicione o sugador e dispare.</li><li><b>Malha dessoldadora</b>: coloque sobre a solda e aqueça; o cobre absorve o estanho.</li><li><b>Estação de ar quente</b>: para SMD e CIs.</li><li>Adicionar um pouco de estanho novo ou <b>fluxo</b> ajuda a soltar soldas antigas.</li></ul>"},
{t:"Método de diagnóstico",h:"<ol><li><b>Entrevista</b>: o que acontece, desde quando, o que mudou (queda de energia, umidade, queda física).</li><li><b>Inspeção visual</b> (aparelho desligado): componentes queimados, capacitores estufados, trilhas rompidas, soldas frias, oxidação, cheiro de queimado.</li><li><b>Medições a frio</b>: fusível, continuidade da chave e do cabo, resistência de entrada (procurar curto).</li><li><b>Medições energizado</b> (com cuidado): siga o diagrama de blocos — tem tensão na entrada? na saída da fonte? no regulador? Divida o circuito ao meio e meça (<b>meia divisão</b>).</li><li><b>Substituição</b> do componente defeituoso e investigação da <b>causa</b> (o fusível queimou por quê?).</li><li><b>Teste final</b> e registro em <b>ordem de serviço</b>.</li></ol>"},
{t:"Defeitos clássicos",h:"<table class='tab'><tr><th>Sintoma</th><th>Suspeita</th></tr><tr><td>Totalmente morto</td><td>Cabo, chave, fusível, fonte</td></tr><tr><td>Fusível queima ao ligar</td><td>Curto: diodo da ponte, transistor/MOSFET, capacitor</td></tr><tr><td>Liga e desliga / reinicia</td><td>Capacitor de filtro com ESR alto, fonte fraca</td></tr><tr><td>Funciona quando bate</td><td>Solda fria, conector oxidado</td></tr><tr><td>Esquenta demais</td><td>Componente sobrecarregado, curto parcial, dissipador solto</td></tr><tr><td>Zumbido/ruído</td><td>Filtro da fonte, aterramento</td></tr></table><p>Capacitor <b>estufado</b> (topo abaulado ou vazando) deve ser trocado por outro de mesma capacitância e tensão igual ou maior, mesma temperatura (105 °C) e de boa qualidade.</p>"}
],
chave:["Solda boa: brilhante e em cone; fria: fosca e em bola.","Aqueça ilha e terminal juntos; estanho no ponto, não no ferro.","Diagnóstico: entrevista → visual → medições a frio → energizado → reparo → teste.","Fusível queimado tem causa: procure o curto.","Capacitor estufado: troque por igual capacitância e tensão ≥."],
caderno:[
{q:"Liste os passos de uma solda correta em placa PTH.",r:"Ponta limpa e estanhada; aquecer ilha e terminal juntos; aplicar estanho no ponto; retirar estanho e depois ferro; esperar solidificar; cortar o excesso."},
{q:"Como diferenciar uma solda boa de uma solda fria?",r:"Boa: brilhante, lisa, em cone, molhando a ilha. Fria: fosca, granulada, em bola ou com rachadura, causando mau contato."},
{q:"Cite quatro itens de segurança na bancada de solda.",r:"Suporte para o ferro, óculos de proteção, ventilação/exaustão, lavar as mãos após manusear estanho (e não comer na bancada)."},
{q:"Diferencie PTH e SMD.",r:"PTH: terminais atravessam furos da placa e são soldados do outro lado. SMD: componentes soldados na superfície, menores, usados em produção automatizada."},
{q:"Descreva o método de diagnóstico em etapas.",r:"Entrevista; inspeção visual; medições a frio; medições energizado seguindo os blocos (meia divisão); troca do defeituoso e busca da causa; teste final e ordem de serviço."},
{q:"Um aparelho está totalmente morto. Por onde você começa?",r:"Pela alimentação: tomada, cabo, chave liga/desliga e fusível (continuidade), depois a saída da fonte."},
{q:"O fusível foi trocado e queimou de novo ao ligar. O que isso indica?",r:"Existe um curto após o fusível (ponte de diodos, transistor/MOSFET de chaveamento, capacitor em curto). Não se deve colocar fusível maior."},
{q:"Explique a técnica de “meia divisão” no diagnóstico.",r:"Mede-se o sinal no meio do caminho (ex.: saída da fonte). Se estiver bom, o defeito está depois; se não, antes. Repete-se até isolar o bloco defeituoso."},
{q:"Quais as características do capacitor substituto de um eletrolítico estufado de 1 000 µF × 16 V, 105 °C?",r:"1 000 µF, 16 V ou mais (ex.: 25 V), 105 °C, tamanho compatível e marca confiável (baixo ESR se for fonte chaveada)."},
{q:"Quais informações uma ordem de serviço deve ter?",r:"Cliente, equipamento (modelo/série), defeito relatado, defeito constatado, peças trocadas, testes realizados, garantia, data e técnico responsável."}
],
fc:[
{f:"Aparência de uma solda boa",v:"Brilhante, lisa, em cone"},{f:"Solda fosca e granulada",v:"Solda fria"},
{f:"Faixa de potência de ferro para eletrônica",v:"30 a 60 W"},{f:"Onde aplicar o estanho",v:"No ponto aquecido (ilha + terminal)"},
{f:"Ferramenta que aspira estanho",v:"Sugador de solda"},{f:"Fita de cobre que absorve estanho",v:"Malha dessoldadora"},
{f:"Material comum de PCB profissional",v:"FR-4 (fibra de vidro)"},{f:"Desenhos e textos impressos na placa",v:"Serigrafia"},
{f:"Componente montado na superfície",v:"SMD"},{f:"Componente com terminais atravessando a placa",v:"PTH"},
{f:"Primeira etapa do diagnóstico",v:"Entrevista / sintoma"},{f:"Capacitor com topo abaulado",v:"Estufado — trocar"},
{f:"Funciona quando bate no aparelho",v:"Solda fria / mau contato"},{f:"Fusível queima de novo",v:"Curto após o fusível"},
{f:"Documento do reparo",v:"Ordem de serviço"}
],
vf:[
{a:"Deve-se derreter o estanho na ponta do ferro e levá-lo até a placa.",v:false,j:"O estanho deve ser aplicado no ponto aquecido para molhar a ilha e o terminal."},
{a:"Solda brilhante em forma de cone indica boa soldagem.",v:true,j:"Mostra que o estanho molhou bem as superfícies."},
{a:"Se o fusível queimou, basta colocar um de valor maior.",v:false,j:"Isso esconde o defeito e pode causar incêndio; procure a causa."},
{a:"A inspeção visual é feita com o aparelho desligado.",v:true,j:"Segurança em primeiro lugar."},
{a:"Capacitor estufado pode ser trocado por um de tensão maior.",v:true,j:"Tensão igual ou maior é permitida; a capacitância deve ser a mesma."},
{a:"SMD é mais fácil de soldar à mão que PTH.",v:false,j:"Componentes SMD são pequenos e exigem mais técnica e ferramentas."},
{a:"Malha dessoldadora absorve o estanho por capilaridade.",v:true,j:"O cobre trançado puxa o estanho derretido."},
{a:"Fumaça do fluxo pode ser inalada sem problema.",v:false,j:"Irrita as vias respiratórias; use ventilação ou exaustor."},
{a:"A meia divisão ajuda a localizar o bloco com defeito.",v:true,j:"Cada medição elimina metade das possibilidades."},
{a:"Aparelho que funciona quando batido pode ter solda fria.",v:true,j:"A vibração fecha e abre o mau contato."},
{a:"A serigrafia mostra os designadores dos componentes.",v:true,j:"R1, C2, U3 etc. ficam impressos na placa."},
{a:"A ponta do ferro deve ser mantida suja de óxido para durar mais.",v:false,j:"Ponta oxidada não transfere calor; mantenha limpa e estanhada."},
{a:"Depois do reparo, não é necessário testar o aparelho.",v:false,j:"O teste final e o registro fazem parte do serviço."},
{a:"A entrevista com o cliente pode revelar a causa do defeito.",v:true,j:"Queda de energia, queda física ou umidade dão pistas."},
{a:"FR-4 é um tipo de placa de fibra de vidro.",v:true,j:"Mais resistente que o fenolite FR-2."}
],
pbl:{t:"Assistência técnica da turma",cen:"A turma vai montar uma “assistência técnica escola” por um dia. Chegaram três aparelhos: uma caixinha de som que não liga, um carregador que esquenta e uma luminária LED que pisca. Cada equipe recebe um caso.",per:"Como a equipe conduz o atendimento completo — do relato do cliente até a entrega com ordem de serviço?",etapas:["Faça a entrevista (role play) e registre o sintoma.","Inspeção visual com fotos e hipóteses no diagrama de blocos.","Plano de medições (a frio e, com o professor, energizado).","Identifique e substitua o componente (soldagem) e explique a causa.","Teste final, ordem de serviço e apresentação de 5 minutos."],entregas:["Ordem de serviço preenchida","Fotos antes/depois","Apresentação do caso"],resp:"Avalie: segurança (desligar, descarregar), método (do geral ao específico), qualidade da solda, explicação da causa raiz (ex.: capacitor de filtro com ESR alto na luminária, fusível + diodo em curto na caixinha, regulador sem dissipador no carregador) e documentação."}
});
