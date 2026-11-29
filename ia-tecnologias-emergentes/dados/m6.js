FSI.modulo({
 "n": 6,
 "unidade": "Unidade 3",
 "nome": "Tecnologias emergentes",
 "titulo": "IoT, edge computing, 5G, blockchain, computação quântica, realidade estendida, gêmeos digitais e Indústria 4.0",
 "duracao": "10 h",
 "resumoCurto": "A Internet das Coisas e seus protocolos, computação de borda e névoa, os três cenários do 5G, como funciona uma blockchain (hash, blocos, consenso, contratos inteligentes), os princípios da computação quântica e a criptografia pós-quântica, realidade virtual e aumentada, gêmeos digitais, Indústria 4.0 e cidades inteligentes.",
 "analogia": {
  "titulo": "O caderno que todo mundo copia",
  "txt": "<p>Imagine um caderno de contas da turma que todos copiam. Cada página traz um resumo (uma impressão digital) da página anterior. Se alguém tentar mudar um valor antigo, o resumo daquela página muda, e todas as páginas seguintes deixam de bater. Com dezenas de cópias espalhadas, a fraude é descoberta na hora. Essa é a ideia da <b>blockchain</b>.</p><p>Já a <b>Internet das Coisas</b> é dar sentidos ao mundo físico: sensores que medem e enviam dados. E a <b>computação quântica</b> é um computador que, em vez de testar uma porta de cada vez, explora as possibilidades de um jeito novo, o que ameaça a criptografia de hoje.</p>"
 },
 "chave": [
  "<b>IoT</b>: objetos com sensores, atuadores e conectividade. Camadas: percepção (sensores), rede (Wi-Fi, LoRaWAN, NB-IoT, 5G) e aplicação. Protocolos leves: <b>MQTT</b> (publica/assina) e CoAP.",
  "<b>Edge computing</b>: processar perto de onde o dado nasce (menor latência, menos banda, mais privacidade). <b>Fog</b>: camada intermediária entre a borda e a nuvem.",
  "<b>5G</b>: três cenários: <b>eMBB</b> (banda larga móvel aprimorada), <b>URLLC</b> (comunicação ultraconfiável e de baixa latência) e <b>mMTC</b> (comunicação massiva entre máquinas).",
  "<b>Blockchain</b>: registro distribuído e encadeado por <b>hash</b>; cada bloco guarda o hash do anterior. Consenso: <b>prova de trabalho</b> (mineração) ou <b>prova de participação</b>. Pública (aberta) ou permissionada (participantes conhecidos).",
  "<b>Contratos inteligentes</b>: programas na blockchain que executam regras automaticamente.",
  "<b>Computação quântica</b>: <b>qubits</b> com <b>superposição</b> e <b>emaranhamento</b>. O algoritmo de <b>Shor</b> quebraria RSA e curvas elípticas; o de <b>Grover</b> acelera buscas.",
  "<b>Criptografia pós-quântica</b>: o NIST publicou em 2024 os padrões FIPS 203 (ML-KEM), 204 (ML-DSA) e 205 (SLH-DSA). Risco atual: “colher agora, decifrar depois”.",
  "Outras: <b>realidade virtual</b> (imersão total), <b>aumentada</b> (camadas sobre o real), <b>mista</b>; <b>gêmeo digital</b> (réplica virtual sincronizada com o objeto real); <b>Indústria 4.0</b> e <b>cidades inteligentes</b>."
 ],
 "objetivos": [
  "Descrever a arquitetura da <b>IoT</b> e o papel da <b>borda</b>.",
  "Associar casos de uso aos cenários do <b>5G</b>.",
  "Explicar como a <b>blockchain</b> detecta adulterações.",
  "Explicar o impacto da <b>computação quântica</b> na criptografia."
 ],
 "licoes": [
  {
   "t": "Internet das Coisas e computação de borda",
   "txt": "<p>Na <b>IoT</b>, objetos comuns ganham sensores (temperatura, umidade, presença), atuadores (relés, motores) e conectividade. Uma horta inteligente mede a umidade do solo e liga a irrigação sozinha; um sensor de CO₂ avisa quando a sala precisa de ventilação.</p><p>Arquitetura em camadas: <b>percepção</b> (sensores e microcontroladores como ESP32 e Arduino), <b>rede</b> (Wi-Fi, Bluetooth, Zigbee, <b>LoRaWAN</b> para longas distâncias com pouco consumo, NB-IoT, 5G) e <b>aplicação</b> (painéis, alertas, análises). O <b>MQTT</b> é o protocolo mais usado: os dispositivos <b>publicam</b> mensagens em tópicos num <b>broker</b>, e quem tem interesse <b>assina</b> o tópico.</p><p>Mandar tudo para a nuvem nem sempre funciona: um carro autônomo não pode esperar a resposta de um servidor distante. A <b>computação de borda</b> processa no próprio dispositivo ou perto dele: menor latência, menos tráfego, mais privacidade e funcionamento mesmo sem internet. Desafios da IoT: <b>segurança</b> (senhas padrão, firmware desatualizado, botnets como a Mirai), privacidade e padronização.</p>",
   "pense": "por que um sensor no meio da plantação usaria LoRaWAN em vez de Wi-Fi?"
  },
  {
   "t": "5G e conectividade",
   "txt": "<p>O 5G não é só “4G mais rápido”. A UIT definiu três cenários de uso:</p><ul><li><b>eMBB</b> (banda larga móvel aprimorada): altas velocidades para vídeo 4K, realidade virtual, internet fixa sem fio.</li><li><b>URLLC</b> (ultraconfiável e de baixa latência): latências de poucos milissegundos com altíssima confiabilidade: cirurgia remota, automação industrial, veículos conectados.</li><li><b>mMTC</b> (comunicação massiva entre máquinas): até cerca de um milhão de dispositivos por km², com baixo consumo: sensores de cidade inteligente, medidores.</li></ul><p>Tecnologias-chave: ondas milimétricas, MIMO massivo, <b>fatiamento de rede</b> (network slicing: “redes virtuais” com características diferentes sobre a mesma infraestrutura) e computação de borda na rede da operadora (MEC). Já se pesquisa o 6G, previsto para depois de 2030.</p>"
  },
  {
   "t": "Blockchain e contratos inteligentes",
   "txt": "<p>Uma <b>blockchain</b> é um livro-razão <b>distribuído</b>: muitos computadores (nós) guardam a mesma cópia. Os registros são agrupados em <b>blocos</b>; cada bloco contém os dados, um número chamado <b>nonce</b> e o <b>hash do bloco anterior</b>. Mudar um bloco antigo muda o hash dele e quebra a ligação com todos os seguintes.</p><p>Para que todos concordem sobre a próxima página, usa-se um <b>mecanismo de consenso</b>:</p><ul><li><b>Prova de trabalho</b> (Bitcoin): encontrar, por tentativa e erro, um nonce que faça o hash começar com vários zeros. Custoso em energia, de propósito: reescrever o passado exigiria refazer todo esse trabalho.</li><li><b>Prova de participação</b> (Ethereum desde 2022): quem valida coloca moedas como garantia; consome muito menos energia.</li></ul><p>Tipos: <b>pública</b> (qualquer um participa) e <b>permissionada</b> (só participantes autorizados, comum em consórcios e governo). <b>Contratos inteligentes</b> executam regras automaticamente (“se o pagamento chegar, libere o certificado”). Usos além de criptomoedas: rastreabilidade de alimentos, diplomas e certificados verificáveis, registros de cadeia de custódia. Limites: escalabilidade, custo, irreversibilidade de erros e o fato de que a blockchain garante a integridade do registro, não a verdade do que foi registrado.</p>"
  },
  {
   "t": "Quântica, realidade estendida e gêmeos digitais",
   "txt": "<p>Um bit clássico é 0 ou 1. Um <b>qubit</b> pode estar em <b>superposição</b> de 0 e 1, e qubits podem ser <b>emaranhados</b>, ligando seus estados. Algoritmos quânticos exploram a <b>interferência</b> para amplificar as respostas certas. Não é um computador “que testa tudo ao mesmo tempo”, e sim uma máquina que acelera problemas específicos.</p><p>O algoritmo de <b>Shor</b> fatoraria números grandes de forma eficiente, quebrando <b>RSA</b> e criptografia de <b>curvas elípticas</b>, que protegem HTTPS, VPNs e assinaturas digitais. O de <b>Grover</b> acelera buscas e reduz pela metade a força efetiva de chaves simétricas (AES-256 continua seguro). Como dados interceptados hoje podem ser decifrados no futuro (<b>colher agora, decifrar depois</b>), a migração começou: em agosto de 2024 o NIST publicou os padrões pós-quânticos <b>ML-KEM</b> (FIPS 203), <b>ML-DSA</b> (FIPS 204) e <b>SLH-DSA</b> (FIPS 205).</p><p><b>Realidade virtual</b> substitui o mundo por um ambiente simulado; <b>aumentada</b> sobrepõe informações ao mundo real (o laboratório 3D do portal!); <b>mista</b> faz objetos virtuais interagirem com o real. Um <b>gêmeo digital</b> é uma réplica virtual de uma máquina, prédio ou cidade, alimentada em tempo real por sensores, usada para simular e prever falhas. Junto com IoT, IA, nuvem e manufatura aditiva (impressão 3D), formam a <b>Indústria 4.0</b>; nas cidades, sustentam as <b>cidades inteligentes</b>.</p>"
  }
 ],
 "termos": [
  ["MQTT", "Protocolo leve de mensagens publica/assina para IoT."],
  ["Edge computing", "Processamento perto da fonte dos dados."],
  ["Fatiamento de rede", "Criar redes virtuais com características diferentes na mesma infraestrutura 5G."],
  ["Nonce", "Número ajustado na mineração para o hash atender à dificuldade."],
  ["Qubit", "Unidade de informação quântica, que pode estar em superposição."],
  ["Gêmeo digital", "Réplica virtual sincronizada com um objeto ou sistema real."]
 ],
 "ler": [
  ["NIST: padrões de criptografia pós-quântica (2024)", "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards"],
  ["MQTT: site oficial", "https://mqtt.org/"],
  ["Laboratório 3D do portal (ESP32 e Arduino)", "../laboratorio-3d/index.html"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "iot",
   "titulo": "Uma horta inteligente com IoT (clique em cada parte)",
   "h": 340,
   "nos": [
    {"id": "s", "x": 90, "y": 110, "t": "Sensor de\numidade", "d": "Camada de percepção: mede a umidade do solo a cada minuto."},
    {"id": "v", "x": 90, "y": 250, "t": "Válvula de\nirrigação", "d": "Atuador: abre e fecha a água."},
    {"id": "e", "x": 300, "y": 180, "t": "ESP32 (borda)", "d": "Decide localmente: se a umidade cair abaixo de 30%, liga a válvula, mesmo sem internet."},
    {"id": "b", "x": 500, "y": 180, "t": "Broker MQTT", "d": "Recebe as publicações no tópico horta/umidade e repassa a quem assina."},
    {"id": "n", "x": 660, "y": 100, "t": "Painel na nuvem", "d": "Guarda o histórico e mostra gráficos."},
    {"id": "c", "x": 660, "y": 260, "t": "Celular", "d": "Assina o tópico de alertas e recebe avisos."}
   ],
   "liga": [["s", "e", "leitura"], ["e", "v", "comando"], ["e", "b", "publica"], ["b", "n", "entrega"], ["b", "c", "entrega"]]
  }
 ],
 "lab": {
  "intro": "Minere e adultere uma blockchain, associe casos ao 5G e decida onde processar os dados de IoT.",
  "sims": [
   {
    "tipo": "blockchain",
    "titulo": "Blockchain de bolso",
    "instr": "1) Mine os blocos em ordem. 2) Mude os dados do bloco 2 e veja o que acontece com os seguintes. 3) Remine para reparar e reflita: seria possível numa rede real?",
    "cfg": {"id": "bc", "dificuldade": 3, "blocos": ["Gênese", "Ana paga 10 para Bia", "Bia paga 4 para Caio", "Caio paga 1 para Ana"]}
   },
   {
    "tipo": "classificar",
    "id": "cl-5g",
    "titulo": "Qual cenário do 5G?",
    "cats": ["eMBB", "URLLC", "mMTC"],
    "itens": [
     ["Transmissão ao vivo em 4K pelo celular no estádio", 0],
     ["Óculos de realidade virtual sem fio", 0],
     ["Cirurgia assistida por robô a distância", 1],
     ["Braços robóticos sincronizados numa fábrica", 1],
     ["Milhares de sensores de vagas de estacionamento", 2],
     ["Medidores de água inteligentes da cidade inteira", 2]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Borda, nuvem ou blockchain?",
    "cfg": {
     "id": "dec",
     "rotulo": "Situação",
     "medidor": {"nome": "Boa arquitetura", "ini": 50},
     "itens": [
      {"t": "Um carro precisa frear ao detectar um pedestre.", "ops": [["Processar na borda (no próprio carro)", true, "Latência de milissegundos; não pode depender da internet."], ["Enviar o vídeo para a nuvem e esperar", false, "Atraso inaceitável."], ["Registrar numa blockchain antes de frear", false, "Lento e sem sentido para a decisão."]]},
      {"t": "Analisar 5 anos de dados de energia de 40 campi para planejar investimentos.", "ops": [["Nuvem", true, "Grande volume histórico e capacidade elástica de processamento."], ["Borda", false, "Não há urgência e o volume é grande."], ["Blockchain", false, "Não resolve análise de dados."]]},
      {"t": "Várias universidades querem emitir diplomas que qualquer empresa possa verificar, sem depender de um único órgão.", "ops": [["Blockchain permissionada entre as instituições (ou registro com assinatura digital)", true, "Registro compartilhado e verificável; a assinatura digital também resolve em muitos casos."], ["Planilha numa pasta compartilhada", false, "Fácil de alterar e sem garantias."], ["Processar na borda", false, "Não é um problema de latência."]]},
      {"t": "Câmeras da portaria contam pessoas, e a escola não quer enviar imagens para fora.", "ops": [["Processar na borda e enviar só a contagem", true, "Menos tráfego e mais privacidade (minimização, LGPD)."], ["Enviar todo o vídeo para a nuvem", false, "Mais custo e mais risco à privacidade."], ["Gravar as imagens numa blockchain pública", false, "Exporia dados pessoais para sempre."]]}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-quant",
    "titulo": "Ameaçado pela computação quântica?",
    "cats": ["Ameaçado (Shor)", "Resiste com chave adequada", "Padrão pós-quântico"],
    "itens": [
     ["RSA-2048", 0],
     ["Assinaturas com curvas elípticas (ECDSA)", 0],
     ["Troca de chaves Diffie-Hellman", 0],
     ["AES-256", 1],
     ["SHA-256 (com saída longa)", 1],
     ["ML-KEM (FIPS 203)", 2],
     ["ML-DSA (FIPS 204)", 2]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Mine um bloco", "ev": "bc:minerou"},
   {"id": "m2", "t": "Adultere um bloco e quebre a cadeia", "ev": "bc:adulterou"},
   {"id": "m3", "t": "Repare a cadeia reminerando", "ev": "bc:reparou"},
   {"id": "m4", "t": "Classifique os cenários do 5G", "ev": "vis:cl-5g"},
   {"id": "m5", "t": "Decida entre borda, nuvem e blockchain", "ev": "dec:fim"},
   {"id": "m6", "t": "Classifique a criptografia diante da quântica", "ev": "vis:cl-quant"}
  ],
  "guiados": [
   {
    "titulo": "Quanto custa minerar?",
    "txt": "<p>O hash SHA-256 em hexadecimal tem 16 símbolos possíveis por posição. Exigir que comece com um zero significa, em média, 16 tentativas.</p>",
    "passos": [
     {"p": "Em média, quantas tentativas para um hash começar com “00”?", "r": 256, "dica": "16 × 16.", "expl": "256 tentativas."},
     {"p": "E com “000”, a dificuldade usada no laboratório?", "r": 4096, "dica": "16³.", "expl": "4.096: cada zero a mais multiplica o trabalho por 16."}
    ]
   }
  ]
 },
 "fc": [
  ["Camadas da arquitetura IoT?", "Percepção (sensores), rede (conectividade) e aplicação."],
  ["Como funciona o MQTT?", "Dispositivos publicam em tópicos num broker; interessados assinam os tópicos."],
  ["Vantagens da computação de borda?", "Menor latência, menos banda, mais privacidade, funciona sem internet."],
  ["Três cenários do 5G?", "eMBB, URLLC e mMTC."],
  ["O que é fatiamento de rede?", "Redes virtuais com características distintas sobre a mesma infraestrutura 5G."],
  ["Por que adulterar um bloco quebra a cadeia?", "Muda o hash do bloco, que não bate mais com o “hash anterior” guardado no bloco seguinte."],
  ["Prova de trabalho × prova de participação?", "Trabalho: competir gastando computação (mineração). Participação: validar colocando moedas como garantia."],
  ["O que é um contrato inteligente?", "Programa na blockchain que executa regras automaticamente."],
  ["O que é um qubit?", "Unidade quântica que pode estar em superposição de 0 e 1."],
  ["Que algoritmo quântico ameaça o RSA?", "O algoritmo de Shor."],
  ["Padrões pós-quânticos do NIST (2024)?", "ML-KEM (FIPS 203), ML-DSA (FIPS 204) e SLH-DSA (FIPS 205)."],
  ["O que é um gêmeo digital?", "Réplica virtual de um objeto ou sistema real, sincronizada por dados de sensores."]
 ],
 "vf": [
  ["LoRaWAN é indicado para dispositivos de baixo consumo a longas distâncias.", true, "Por isso é comum no campo e em cidades."],
  ["No MQTT, os dispositivos se comunicam sempre diretamente, sem intermediário.", false, "Passam pelo broker."],
  ["Computação de borda aumenta a latência em relação à nuvem.", false, "Reduz a latência."],
  ["URLLC é o cenário do 5G para baixa latência e alta confiabilidade.", true, "Ex.: automação industrial."],
  ["mMTC é voltado a vídeo em altíssima resolução.", false, "É comunicação massiva entre máquinas; vídeo é eMBB."],
  ["Cada bloco de uma blockchain guarda o hash do bloco anterior.", true, "É o que encadeia os blocos."],
  ["A blockchain garante que a informação registrada é verdadeira.", false, "Garante a integridade do registro, não a veracidade do dado de origem."],
  ["Prova de participação consome bem menos energia que prova de trabalho.", true, "Não depende de mineração."],
  ["Computadores quânticos resolvem qualquer problema mais rápido que os clássicos.", false, "Aceleram problemas específicos."],
  ["O algoritmo de Shor ameaça RSA e curvas elípticas.", true, "Por fatoração e logaritmo discreto eficientes."],
  ["AES-256 é considerado resistente a ataques quânticos conhecidos.", true, "Grover reduz a força efetiva, mas 256 bits continuam seguros."],
  ["Realidade aumentada sobrepõe informações digitais ao mundo real.", true, "Diferente da virtual, que substitui o ambiente."]
 ],
 "caderno": [
  ["Desenhe a arquitetura de uma estação meteorológica IoT do campus.", "Sensores → ESP32 (borda) → Wi-Fi/LoRa → broker MQTT → painel na nuvem e alertas."],
  ["Liste três riscos de segurança em IoT e uma defesa para cada.", "Senha padrão (trocar), firmware velho (atualizar), rede aberta (segmentar e criptografar)."],
  ["Associe dois exemplos a cada cenário do 5G.", "Ver laboratório."],
  ["Explique, passo a passo, por que adulterar a blockchain é difícil.", "Muda o hash, quebra os elos seguintes, seria preciso reminerar tudo e superar a maioria honesta da rede."],
  ["Compare blockchain pública e permissionada.", "Pública: qualquer um participa, mais descentralizada. Permissionada: participantes conhecidos, mais controle e desempenho."],
  ["Dê um uso de blockchain fora das criptomoedas e um limite.", "Diplomas verificáveis; não garante que o dado de origem esteja correto."],
  ["Explique superposição e emaranhamento em linguagem simples.", "Superposição: combinação de 0 e 1 até medir. Emaranhamento: estados ligados, medir um informa sobre o outro."],
  ["O que é “colher agora, decifrar depois”?", "Guardar dados cifrados hoje para decifrá-los quando houver computador quântico capaz."],
  ["Diferencie realidade virtual, aumentada e mista.", "Virtual: imersão total. Aumentada: camadas sobre o real. Mista: virtual e real interagem."],
  ["O que é um gêmeo digital e onde seria útil no campus?", "Réplica virtual alimentada por sensores; ex.: simular o consumo de energia dos prédios."]
 ],
 "pbl": [
  {
   "titulo": "Campus inteligente",
   "cenario": "<p>O campus quer medir em tempo real o consumo de energia dos blocos, a qualidade do ar das salas e a ocupação do restaurante, com orçamento pequeno.</p>",
   "passos": [
    ["Que hardware e protocolo usar?", "Sensores com ESP32, Wi-Fi ou LoRaWAN, publicando via MQTT."],
    ["O que processar na borda?", "Alarmes locais (ex.: CO₂ alto liga a ventilação) e agregações para reduzir tráfego."],
    ["Que cuidados de segurança e privacidade?", "Trocar senhas padrão, atualizar firmware, rede separada, e contar ocupação sem gravar imagens identificáveis."]
   ]
  },
  {
   "titulo": "Preparando a TI para a era quântica",
   "cenario": "<p>A coordenação de TI leu que computadores quânticos vão quebrar a criptografia e quer saber o que fazer agora.</p>",
   "passos": [
    ["O que está em risco?", "Criptografia assimétrica (RSA, ECC) usada em HTTPS, VPN e assinaturas."],
    ["Por que agir antes do computador quântico existir?", "Dados de longa validade capturados hoje podem ser decifrados depois."],
    ["Primeiros passos?", "Inventariar onde a criptografia é usada, acompanhar fornecedores, planejar a migração para ML-KEM e ML-DSA e manter AES-256."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["IoT: percepção, rede, aplicação; MQTT publica/assina; borda reduz latência e protege a privacidade.", "5G: eMBB, URLLC, mMTC; fatiamento de rede.", "Blockchain: blocos encadeados por hash, consenso (PoW, PoS), contratos inteligentes; integridade ≠ veracidade.", "Quântica: qubits, Shor e Grover; pós-quântica (FIPS 203, 204, 205); RV, RA, gêmeos digitais, Indústria 4.0."]}
 ],
 "glossario": [
  ["Broker", "Servidor intermediário que distribui as mensagens MQTT."],
  ["Indústria 4.0", "Integração de IoT, IA, nuvem e automação na produção."]
 ]
});
