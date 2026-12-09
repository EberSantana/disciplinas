window.EB = {mods: [], mod(m) { this.mods.push(m); this.mods.sort((a, b) => a.n - b.n); }};

/* Símbolos esquemáticos (SVG 100×50, traço currentColor) */
EB.SYM = {
  resistor: {n: "Resistor (ANSI)", s: '<path d="M2 25h22l4-10 7 20 7-20 7 20 7-20 7 20 4-10h22"/>'},
  resistorIEC: {n: "Resistor (IEC)", s: '<path d="M2 25h26M72 25h26"/><rect x="28" y="16" width="44" height="18"/>'},
  pot: {n: "Potenciômetro", s: '<path d="M2 32h26M72 32h26"/><rect x="28" y="23" width="44" height="18"/><path d="M50 4v15M45 13l5 6 5-6"/>'},
  capacitor: {n: "Capacitor", s: '<path d="M2 25h44M54 25h44M46 8v34M54 8v34"/>'},
  eletrolitico: {n: "Capacitor eletrolítico", s: '<path d="M2 25h44M56 25h42M46 8v34M60 8q-8 17 0 34"/><path d="M34 10h6M37 7v6"/>'},
  indutor: {n: "Indutor", s: '<path d="M2 30h18a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0a7 7 0 0 1 14 0h24"/>'},
  diodo: {n: "Diodo", s: '<path d="M2 25h36M62 25h36M38 10v30l24-15z M62 10v30"/>'},
  zener: {n: "Diodo Zener", s: '<path d="M2 25h36M62 25h36M38 10v30l24-15z M56 6l6 4v30l6 4"/>'},
  led: {n: "LED", s: '<path d="M2 30h30M56 30h42M32 15v30l24-15z M56 15v30"/><path d="M54 10l10-8M60 12l10-8M60 2h4v4M66 4h4v4"/>'},
  npn: {n: "Transistor NPN", s: '<circle cx="56" cy="25" r="20"/><path d="M2 25h44M46 12v26M46 19l22-12v-5M46 31l22 12v5M60 38l8 5-9 1"/>'},
  pnp: {n: "Transistor PNP", s: '<circle cx="56" cy="25" r="20"/><path d="M2 25h44M46 12v26M46 19l22-12v-5M46 31l22 12v5M52 29l-6 2 4 5"/>'},
  bateria: {n: "Bateria / pilha", s: '<path d="M2 25h40M58 25h40M42 8v34M50 16v18M58 8v34"/><path d="M30 8h6M33 5v6"/>'},
  terra: {n: "Terra (GND)", s: '<path d="M50 2v22M30 24h40M37 32h26M44 40h12"/>'},
  fusivel: {n: "Fusível", s: '<path d="M2 25h24M74 25h24"/><rect x="26" y="17" width="48" height="16"/><path d="M26 25h48"/>'},
  chave: {n: "Chave", s: '<path d="M2 30h28M70 30h28"/><circle cx="32" cy="30" r="2.5"/><circle cx="68" cy="30" r="2.5"/><path d="M33 29l32-16"/>'},
  lampada: {n: "Lâmpada", s: '<path d="M2 25h28M70 25h28"/><circle cx="50" cy="25" r="20"/><path d="M36 11l28 28M64 11L36 39"/>'},
  rele: {n: "Relé", s: '<rect x="6" y="14" width="30" height="22"/><path d="M10 36l22-22M36 25h10" stroke-dasharray="3 3"/><path d="M50 36h10l26-14M86 36h12"/><circle cx="60" cy="36" r="2"/>'},
  trafo: {n: "Transformador", s: '<path d="M2 8h20v4a5 5 0 0 1 0 10a5 5 0 0 1 0 10a5 5 0 0 1 0 10v4h-20M98 8h-20v4a5 5 0 0 0 0 10a5 5 0 0 0 0 10a5 5 0 0 0 0 10v4h20M44 6v42M56 6v42"/>'}
};
EB.svgSym = (k, w = 100) => `<svg class="sym" viewBox="0 0 100 50" width="${w}" height="${w / 2}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Símbolo: ${EB.SYM[k].n}">${EB.SYM[k].s}</svg>`;

/* Catálogo do laboratório 3D */
EB.COMP = {
  resistor: {nome: "Resistor", sym: "resistor", mod: 2, fx: "Limita a corrente e divide tensões. O valor vem pintado no corpo em faixas coloridas.", id: "Sem polaridade. Leia as cores a partir do lado oposto à faixa dourada/prateada.", med: "Ohmímetro (Ω) com o circuito desligado e pelo menos um terminal fora da placa.", ctl: "resistor"},
  potenciometro: {nome: "Potenciômetro", sym: "pot", mod: 2, fx: "Resistor ajustável por eixo: volume, brilho, ponto de ajuste de sensores.", id: "Pinos das pontas = resistência total; pino central = cursor.", med: "Meça entre as pontas (valor total) e entre uma ponta e o centro girando o eixo."},
  capacitor: {nome: "Capacitor eletrolítico", sym: "eletrolitico", mod: 2, fx: "Armazena carga em valores altos: filtro de fontes, reserva de energia, temporização.", id: "POLARIZADO: faixa com sinais “−” e perna mais curta = negativo. Respeite a tensão máxima.", med: "Descarregue antes. Use a escala de capacitância (se houver) fora do circuito; observe estufamento."},
  ceramico: {nome: "Capacitor cerâmico", sym: "capacitor", mod: 2, fx: "Capacitâncias pequenas (pF a centenas de nF): desacoplamento e filtros de ruído.", id: "Sem polaridade. Código: 104 = 10 × 10⁴ pF = 100 nF.", med: "Escala de capacitância, fora do circuito."},
  indutor: {nome: "Indutor toroidal", sym: "indutor", mod: 2, fx: "Bobina que armazena energia no campo magnético e se opõe a variações de corrente. Fontes chaveadas e filtros.", id: "Sem polaridade (em geral).", med: "Continuidade/resistência baixa no ohmímetro; indutância exige LCR."},
  diodo: {nome: "Diodo 1N4007", sym: "diodo", mod: 3, fx: "Conduz em um só sentido: retificação, proteção contra inversão, roda-livre.", id: "A faixa marca o CATODO (K).", med: "Teste de diodo: ~0,5–0,7 V na direta e OL na reversa."},
  led: {nome: "LED", sym: "led", mod: 3, fx: "Diodo emissor de luz. Sempre com resistor em série.", id: "Perna longa = anodo (+). Lado chanfrado = catodo (−).", med: "Teste de diodo acende fraquinho muitos LEDs; meça a corrente em série.", ctl: "led"},
  transistor: {nome: "Transistor BC547 (TO-92)", sym: "npn", mod: 3, fx: "NPN de uso geral: chave e amplificador para correntes até 100 mA.", id: "Face plana para você, pernas para baixo: C – B – E (confira o datasheet de cada modelo).", med: "Teste de diodo: base-emissor e base-coletor conduzem (~0,6–0,7 V); coletor-emissor não."},
  regulador: {nome: "Regulador 7805 (TO-220)", sym: "", mod: 7, fx: "Entrega 5 V fixos a partir de 7 a 35 V na entrada. Precisa de dissipador conforme a potência.", id: "De frente (legenda visível): 1 Entrada – 2 GND – 3 Saída. A aba metálica é ligada ao GND.", med: "Tensão na entrada e na saída em relação ao GND com o circuito ligado."},
  transformador: {nome: "Transformador", sym: "trafo", mod: 7, fx: "Reduz (ou eleva) tensão alternada e isola o circuito da rede elétrica.", id: "Primário (fios para a rede) e secundário (baixa tensão). Confira a etiqueta.", med: "Resistência das bobinas desligado; tensão V~ no secundário ligado (com supervisão)."},
  bateria: {nome: "Bateria 9 V", sym: "bateria", mod: 1, fx: "Fonte de tensão contínua portátil, com 6 células internas.", id: "Terminal menor e redondo = positivo (+); maior e sextavado = negativo (−).", med: "V⎓ em paralelo: nova ≈ 9,4–9,6 V; troque abaixo de ~7,5 V em uso."},
  protoboard: {nome: "Protoboard", sym: "", mod: 6, fx: "Placa de ensaio para montar circuitos sem solda.", id: "Laterais: barramentos de alimentação (+ vermelho, − azul). Centro: colunas de 5 furos ligados; canal central para CIs.", med: "Use a continuidade para descobrir se o barramento é interrompido no meio."},
  multimetro: {nome: "Multímetro digital", sym: "", mod: 5, fx: "Mede tensão, corrente, resistência, continuidade e testa diodos.", id: "Ponta preta sempre no COM. Vermelha em VΩmA (ou 10 A só para corrente alta).", med: "Gire a chave seletora e veja a leitura numa bateria de 9 V.", ctl: "multimetro"},
  ferro: {nome: "Ferro de solda", sym: "", mod: 8, fx: "Aquece a junta para fundir o estanho e unir terminal e ilha.", id: "Ponta limpa e estanhada; sempre no suporte quando não estiver em uso.", med: "Temperatura típica 330–370 °C (estanho com chumbo)."},
  placa: {nome: "Placa de circuito impresso", sym: "", mod: 8, fx: "Base com trilhas de cobre que conectam os componentes de forma definitiva.", id: "Serigrafia mostra designadores (R1, C1, D1…); máscara verde protege as trilhas.", med: "Continuidade nas trilhas com o circuito desligado para achar trilha rompida."}
};

/* Linha do tempo */
EB.TEMPO = [
  {a: "1800", t: "Pilha de Volta", d: "Alessandro Volta empilha discos de zinco e cobre com papel embebido em salmoura: a primeira fonte de corrente contínua. A unidade volt homenageia ele."},
  {a: "1827", t: "Lei de Ohm", d: "Georg Simon Ohm publica a relação entre tensão, corrente e resistência — base de todo cálculo de circuitos."},
  {a: "1831", t: "Indução de Faraday", d: "Michael Faraday mostra que um campo magnético variável induz corrente: princípio do transformador, do gerador e do indutor."},
  {a: "1845", t: "Leis de Kirchhoff", d: "Gustav Kirchhoff formula as leis dos nós e das malhas, ainda estudante, que resolvem circuitos de qualquer tamanho."},
  {a: "1897", t: "Descoberta do elétron", d: "J. J. Thomson identifica o elétron, a partícula que forma a corrente nos condutores."},
  {a: "1904", t: "Válvula diodo", d: "John Ambrose Fleming cria a válvula termiônica que retifica sinais: o “avô” do diodo semicondutor."},
  {a: "1906", t: "Triodo", d: "Lee de Forest acrescenta uma grade à válvula e consegue amplificar sinais: nasce o rádio eletrônico."},
  {a: "1947", t: "Transistor", d: "Bardeen, Brattain e Shockley, no Bell Labs, criam o transistor de ponto de contato. Pequeno, frio e econômico, ele substitui as válvulas."},
  {a: "1958", t: "Circuito integrado", d: "Jack Kilby (Texas Instruments) e, em 1959, Robert Noyce (Fairchild) colocam vários componentes num único chip."},
  {a: "1962", t: "LED visível", d: "Nick Holonyak Jr. cria o primeiro LED de luz visível (vermelho)."},
  {a: "1971", t: "Microprocessador", d: "O Intel 4004 reúne cerca de 2 300 transistores num chip: o computador cabe na mão."},
  {a: "1991", t: "Bateria de íon-lítio", d: "A Sony lança comercialmente a bateria Li-ion, que viabiliza celulares e notebooks."},
  {a: "1993", t: "LED azul eficiente", d: "Shuji Nakamura apresenta o LED azul de alto brilho, que permite o LED branco. Prêmio Nobel de Física de 2014 (com Akasaki e Amano)."},
  {a: "2005", t: "Arduino", d: "Nasce na Itália a placa Arduino, que leva a eletrônica e a programação para escolas e makers do mundo todo."}
];

/* Mapa conceitual */
EB.MAPA = [
  {id: "g", t: "Grandezas", m: 1, f: ["Tensão", "Corrente", "Resistência", "Potência"], d: "A linguagem da eletrônica: V, I, R e P, ligadas pela Lei de Ohm."},
  {id: "p", t: "Passivos", m: 2, f: ["Resistor", "Capacitor", "Indutor"], d: "Componentes que não amplificam: limitam, armazenam e filtram."},
  {id: "s", t: "Semicondutores", m: 3, f: ["Diodo", "LED", "Transistor"], d: "Controlam o sentido e a intensidade da corrente."},
  {id: "e", t: "Esquemas", m: 4, f: ["Símbolos", "GND/VCC", "BOM"], d: "A planta baixa do circuito: quem liga com quem."},
  {id: "mm", t: "Medição", m: 5, f: ["Tensão ∥", "Corrente série", "Continuidade"], d: "Multímetro e segurança na bancada."},
  {id: "c", t: "Circuitos", m: 6, f: ["Série", "Paralelo", "Kirchhoff"], d: "Como os componentes se combinam e dividem tensão e corrente."},
  {id: "f", t: "Fontes", m: 7, f: ["Trafo", "Retificador", "Filtro", "7805"], d: "Da tomada à tensão contínua estável — e as baterias."},
  {id: "d", t: "Prática", m: 8, f: ["Solda", "PCB", "Diagnóstico"], d: "Montar, soldar e consertar com método."}
];
