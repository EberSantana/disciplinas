EB.mod({
n:5, slug:"multimetro", cor:"#facc15", icone:"🧪", horas:"8 h",
titulo:"Multímetro e medições seguras",
sub:"Medir tensão, corrente, resistência e continuidade sem queimar nada",
comp:["multimetro","bateria","resistor"],
analogia:{t:"O estetoscópio do técnico",h:"<p>O médico não abre o paciente para saber o que ele tem: ausculta, mede a pressão, a temperatura. O <b>multímetro</b> é o estetoscópio do técnico em eletrônica. Mas, assim como o médico, você precisa saber <b>onde encostar</b> e <b>em que modo</b> — senão a medida engana ou o instrumento queima.</p>"},
objetivos:["Conhecer as <b>funções e bornes</b> do multímetro.","Medir <b>tensão em paralelo</b> e <b>corrente em série</b>.","Medir <b>resistência</b> e <b>continuidade</b> com o circuito desligado.","Aplicar as <b>regras de segurança</b> e categorias CAT."],
licoes:[
{t:"Conhecendo o instrumento",h:"<ul><li><b>Visor</b> e <b>chave seletora</b> (rotativa).</li><li><b>V⎓ (DCV)</b>: tensão contínua. <b>V~ (ACV)</b>: tensão alternada.</li><li><b>A⎓ / mA</b>: corrente. <b>Ω</b>: resistência. <b>🔊</b>: continuidade. <b>⊳|</b>: teste de diodo. Alguns têm hFE, capacitância e temperatura.</li><li><b>Bornes</b>: <b>COM</b> (ponta preta, sempre), <b>VΩmA</b> (ponta vermelha para quase tudo) e <b>10 A</b> (ponta vermelha só para correntes altas).</li></ul><p>Em multímetros manuais, comece pela <b>escala maior</b> e desça. Os automáticos (auto-range) escolhem sozinhos.</p>"},
{t:"Tensão: em paralelo",h:"<p>Para medir tensão, as pontas ficam <b>em paralelo</b> com o que se mede — encostadas nos dois pontos, sem abrir o circuito. Selecione V⎓ para pilhas e fontes, V~ para a tomada. Se aparecer um sinal “−”, as pontas estão invertidas (a leitura continua válida).</p><p>Pilha AA nova: ~1,5–1,6 V. Abaixo de ~1,2 V em uso, está fraca.</p>"},
{t:"Corrente: em série",h:"<p>Para medir corrente é preciso <b>abrir o circuito</b> e colocar o multímetro <b>em série</b>, para a corrente passar por dentro dele. Mude a ponta vermelha para o borne <b>mA</b> ou <b>10 A</b>.</p><p><b>Erro clássico:</b> deixar as pontas no borne de corrente e encostar em uma fonte como se fosse medir tensão. O amperímetro tem resistência quase zero: vira um <b>curto-circuito</b> e queima o fusível (ou o instrumento). Depois de medir corrente, <b>volte a ponta para VΩ</b>.</p>"},
{t:"Resistência, continuidade e diodo",h:"<p>Sempre com o <b>circuito desligado</b> (e capacitores descarregados). O ohmímetro injeta uma pequena corrente própria; tensão externa distorce a leitura e pode danificá-lo.</p><ul><li>Para medir um resistor com precisão, <b>tire pelo menos um terminal</b> da placa: outros componentes em paralelo alteram a leitura.</li><li>Não segure as duas pontas com os dedos: seu corpo entra em paralelo.</li><li><b>Continuidade</b>: o bip indica caminho de baixa resistência — testar fios, trilhas, fusíveis e chaves.</li><li><b>Teste de diodo</b>: direta mostra ~0,5–0,7 V (silício); reversa mostra “OL”. Nos dois sentidos com valor baixo = em curto; “OL” nos dois = aberto.</li></ul><p>“<b>OL</b>” (overload) significa fora da escala ou circuito aberto.</p>"},
{t:"Segurança em primeiro lugar",h:"<ul><li>Use multímetro com <b>categoria adequada</b>: CAT II para tomadas e aparelhos; CAT III para quadros de distribuição. Confira também a tensão máxima.</li><li>Inspecione as pontas: isolação rachada = troque.</li><li>Mantenha os dedos <b>atrás das proteções</b> das pontas.</li><li>Na rede elétrica (127/220 V), conecte primeiro a ponta preta e desconecte por último; trabalhe com uma mão só quando possível.</li><li>Nunca meça resistência ou continuidade em circuito energizado.</li><li>Em fontes chaveadas, o primário tem ~311 V CC no capacitor de filtro (em 220 V): <b>perigo</b>.</li></ul>"}
],
chave:["Tensão: em paralelo. Corrente: em série.","Ponta preta sempre no COM.","Resistência e continuidade só com circuito desligado.","“OL” = fora de escala ou aberto.","Depois de medir corrente, volte a ponta vermelha para VΩ."],
caderno:[
{q:"Descreva a função dos bornes COM, VΩmA e 10 A.",r:"COM: comum, ponta preta em todas as medidas. VΩmA: ponta vermelha para tensão, resistência e correntes pequenas. 10 A: ponta vermelha para correntes altas (até 10 A, geralmente por tempo limitado)."},
{q:"Por que a tensão é medida em paralelo e a corrente em série?",r:"A tensão é a diferença entre dois pontos, então as pontas encostam neles. A corrente precisa passar pelo instrumento, por isso ele é inserido no caminho (em série)."},
{q:"O que acontece se você medir uma bateria com a ponta no borne de corrente?",r:"O amperímetro tem resistência muito baixa; forma-se um curto que pode queimar o fusível interno, o multímetro e até a bateria."},
{q:"Você mediu um resistor de 10 kΩ na placa e leu 4,9 kΩ. O que pode ser?",r:"Provavelmente há outro componente em paralelo (ex.: outro 10 kΩ). Deve-se dessoldar um terminal e medir de novo."},
{q:"Como testar um fusível de vidro com o multímetro?",r:"Desligado, fora do circuito, na escala de continuidade: bip (≈ 0 Ω) = bom; OL = queimado (aberto)."},
{q:"Como testar um diodo 1N4007 e interpretar os resultados?",r:"Escala de diodo: vermelha no anodo, preta no catodo → ~0,5–0,7 V (bom na direta). Invertendo → OL. Valores baixos nos dois sentidos = curto; OL nos dois = aberto."},
{q:"Explique o que significa “OL” no visor.",r:"Overload: valor acima da escala selecionada ou circuito aberto (resistência infinita)."},
{q:"Qual escala usar para medir a tomada de 220 V e quais cuidados tomar?",r:"V~ (ACV) acima de 220 V (ex.: 600 V ou auto). Instrumento CAT II ou superior, pontas íntegras, dedos atrás da proteção, sem tocar partes metálicas."},
{q:"Como medir a corrente de um LED em um circuito na protoboard?",r:"Desligue, abra o circuito em um ponto (ex.: entre resistor e LED), mova a ponta vermelha para mA, ligue o multímetro em série fechando o circuito, ligue a fonte e leia."},
{q:"Calcule o erro percentual: resistor de 220 Ω medido como 216 Ω. Está dentro de ±5%?",r:"Erro = (216 − 220) ÷ 220 × 100 ≈ −1,8%. Está dentro de ±5% (209 a 231 Ω)."}
],
fc:[
{f:"Ponta preta vai no borne…",v:"COM"},{f:"Medir tensão: ligação",v:"Em paralelo"},{f:"Medir corrente: ligação",v:"Em série"},
{f:"Símbolo de tensão contínua",v:"V⎓ (DCV)"},{f:"Símbolo de tensão alternada",v:"V~ (ACV)"},
{f:"“OL” no visor",v:"Fora de escala / circuito aberto"},{f:"Bip contínuo indica…",v:"Continuidade (baixa resistência)"},
{f:"Diodo bom na direta (teste de diodo)",v:"≈ 0,5 a 0,7 V"},{f:"Fusível queimado no teste",v:"OL (aberto)"},
{f:"Categoria mínima para tomadas",v:"CAT II"},{f:"Resistência: circuito deve estar…",v:"Desligado"},
{f:"Escala inicial em multímetro manual",v:"A maior, depois descer"},{f:"Resistência interna do amperímetro",v:"Muito baixa (≈ 0)"},
{f:"Resistência interna do voltímetro",v:"Muito alta (≈ 10 MΩ)"},{f:"Pilha AA nova mede…",v:"≈ 1,5 a 1,6 V"}
],
vf:[
{a:"Para medir corrente é preciso abrir o circuito.",v:true,j:"O amperímetro entra em série no caminho da corrente."},
{a:"Pode-se medir resistência com o circuito ligado.",v:false,j:"A tensão externa distorce a leitura e pode danificar o instrumento."},
{a:"A ponta preta muda de borne conforme a medida.",v:false,j:"A preta fica sempre no COM; a vermelha é que muda."},
{a:"O voltímetro ideal tem resistência interna muito alta.",v:true,j:"Assim ele quase não interfere no circuito medido."},
{a:"Medir tensão com a ponta no borne de 10 A é seguro.",v:false,j:"Causa curto-circuito pela baixa resistência do amperímetro."},
{a:"Um sinal negativo no visor DCV indica pontas invertidas.",v:true,j:"O valor está correto; apenas a polaridade foi invertida."},
{a:"Continuidade serve para testar fios e trilhas.",v:true,j:"O bip indica caminho de baixa resistência."},
{a:"Segurar as pontas com os dedos não afeta a medida de resistências altas.",v:false,j:"O corpo fica em paralelo e altera a leitura, especialmente em valores altos."},
{a:"Diodo com valor baixo nos dois sentidos está em curto.",v:true,j:"Um diodo bom bloqueia na reversa (OL)."},
{a:"CAT III é indicada para quadros de distribuição.",v:true,j:"CAT III cobre instalações fixas de distribuição."},
{a:"Multímetro auto-range dispensa escolher a grandeza.",v:false,j:"Escolhe a escala, mas a função (V, A, Ω) ainda é selecionada."},
{a:"Na tomada se usa a escala V~.",v:true,j:"A rede é corrente alternada."},
{a:"Medir um resistor na placa sempre dá o valor exato.",v:false,j:"Componentes em paralelo alteram a leitura."},
{a:"Pontas com isolação rachada podem continuar em uso.",v:false,j:"Risco de choque; devem ser substituídas."},
{a:"Capacitores devem ser descarregados antes de medir resistência.",v:true,j:"Carga armazenada distorce a medida e pode danificar o multímetro."}
],
pbl:{t:"Diagnóstico do kit de bancada",cen:"Cada bancada recebeu um kit com 2 pilhas AA, um porta-pilhas, um LED com resistor, um fusível e um diodo. Algumas peças foram propositalmente danificadas pelo professor.",per:"Usando só o multímetro, como descobrir e documentar quais peças estão boas e quais estão ruins?",etapas:["Defina com a equipe o modo e a ligação certa para cada peça (tabela de procedimento).","Meça a tensão das pilhas sem carga e com o LED ligado.","Teste fusível (continuidade) e diodo (teste de diodo nos dois sentidos).","Meça a corrente do LED em série.","Registre resultados e laudo: bom / ruim / duvidoso."],entregas:["Tabela de procedimento","Tabela de medições","Laudo técnico de 5 linhas"],resp:"O laudo deve apontar: pilha fraca (queda forte sob carga), fusível aberto (OL), diodo em curto ou aberto, e corrente do LED compatível com (Vpilhas − VLED)/R. Destaque para as regras: corrente em série, borne correto, resistência com tudo desligado."}
});
