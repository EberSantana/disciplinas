/* Oficina 3D: aparelhos, peças clicáveis e chamados (jogo de diagnóstico) */
EB.OFICINA = {
celular: {nome: "Celular", mod: 9, pecas: {
  tela: ["Tela", "Vidro, painel (LCD/OLED) e sensor de toque. A peça mais frágil."],
  bateria: ["Bateria", "Íon-lítio, ≈3,85 V. Estufou? Pare de usar e encaminhe."],
  placa: ["Placa principal", "Processador, memória, armazenamento e chips de carga e rede."],
  porta: ["Porta de carga", "USB-C/Lightning. Junta fiapos de bolso: limpe desligado, com palito."],
  botoes: ["Botões", "Liga/desliga e volume. Usados na reinicialização forçada."],
  camera: ["Câmeras", "Lentes e sensores. Limpe só com microfibra."],
  altofalante: ["Alto-falante e microfone", "Grades que entopem com poeira e água."],
  chip: ["Gaveta do chip", "Cartão SIM (e às vezes micro SD). Tire se o aparelho molhar."],
  traseira: ["Tampa traseira", "Protege a bateria. Abaulada = bateria estufada."]},
 casos: [
  {t: "Não carrega", sint: "“Coloco na tomada e não aparece o raio de carregando.”", tela: "bateria", passos: [
    {p: "Qual é o primeiro teste?", ops: [{t: "Testar outro cabo e carregador que funcionam", ok: 1, parte: "porta", fb: "Isso! Cabo e carregador são a causa mais comum e o teste é seguro."}, {t: "Abrir o celular e trocar a bateria", fb: "Calma: abrir é o último passo e é tarefa técnica."}, {t: "Restaurar o celular de fábrica", fb: "Apagaria seus dados e não resolve problema de carga."}]},
    {p: "Ainda não carrega. Olhando a porta com lanterna, você vê fiapos. E agora?", ops: [{t: "Desligar e tirar os fiapos com um palito de madeira", ok: 1, parte: "porta", fb: "Perfeito: desligado e com material que não conduz eletricidade."}, {t: "Usar uma agulha de metal", fb: "Metal pode dar curto e entortar os pinos."}, {t: "Lavar a porta com água", fb: "Água causa oxidação. Nunca!"}]},
    {p: "Carregou! Mas você percebe a traseira levemente estufada. O que fazer?", ops: [{t: "Parar de usar e levar à assistência", ok: 1, parte: "bateria", fb: "Correto: bateria estufada tem risco de fogo."}, {t: "Apertar para a tampa voltar ao lugar", fb: "Perigoso! Pressionar pode romper a bateria."}, {t: "Continuar usando com capa", fb: "A capa esconde, mas o risco continua."}]}]},
  {t: "Tela preta, mas vibra", sint: "“Chegam mensagens, ele vibra, mas a tela não acende.”", tela: "preta", passos: [
    {p: "O sistema parece ligado. O que tentar primeiro?", ops: [{t: "Reinicialização forçada (segurar liga/desliga, em muitos modelos com o volume, 10–20 s)", ok: 1, parte: "botoes", fb: "Ótimo: destrava o sistema sem apagar nada."}, {t: "Trocar a tela imediatamente", fb: "Ainda não sabemos se a tela está ruim."}, {t: "Colocar no congelador", fb: "Nunca! Frio extremo e umidade danificam o aparelho."}]},
    {p: "Não voltou. Você pergunta e descobre que o celular caiu ontem. Qual a suspeita?", ops: [{t: "Tela ou o conector dela foram danificados", ok: 1, parte: "tela", fb: "Isso: a queda pode ter danificado o painel ou soltado o conector."}, {t: "Falta de espaço no armazenamento", fb: "Lentidão sim, tela preta não."}, {t: "Chip da operadora", fb: "O chip não controla a imagem."}]},
    {p: "Antes de levar à assistência…", ops: [{t: "Garantir o backup (conta na nuvem) e anotar o defeito", ok: 1, parte: "placa", fb: "Perfeito: seus dados ficam seguros."}, {t: "Desmontar para ver o conector", fb: "Pode piorar e perder a garantia."}]}]},
  {t: "Muito lento", sint: "“Demora para abrir tudo e diz que a memória está cheia.”", tela: "lento", passos: [
    {p: "Por onde começar?", ops: [{t: "Ver quanto do armazenamento está ocupado", ok: 1, parte: "placa", fb: "Isso: acima de ~90% cheio o sistema sofre."}, {t: "Comprar um celular novo", fb: "Calma, dá para resolver com organização."}, {t: "Trocar a bateria", fb: "Bateria não causa memória cheia."}]},
    {p: "Está 98% cheio, quase tudo vídeos do WhatsApp. E agora?", ops: [{t: "Fazer backup das fotos na nuvem e apagar vídeos repetidos e do WhatsApp", ok: 1, parte: "placa", fb: "Excelente! Espaço liberado com segurança."}, {t: "Restaurar de fábrica sem backup", fb: "Você perderia tudo!"}]},
    {p: "Liberou espaço. O que mais ajuda?", ops: [{t: "Reiniciar e atualizar o sistema e os apps", ok: 1, parte: "botoes", fb: "Isso mantém o celular rápido e seguro."}, {t: "Instalar vários apps “limpadores”", fb: "Muitos desses apps pesam mais e mostram anúncios."}]}]},
  {t: "Caiu na água", sint: "“Caiu no balde e ainda está ligado!”", tela: "agua", passos: [
    {p: "Primeira ação?", ops: [{t: "Desligar na hora e não carregar", ok: 1, parte: "botoes", fb: "Isso! Energia + água = curto-circuito."}, {t: "Ligar o carregador para ver se funciona", fb: "Pior coisa: aumenta o risco de curto."}, {t: "Sacudir com força", fb: "Pode empurrar água para dentro."}]},
    {p: "Desligado. E agora?", ops: [{t: "Tirar a capa e o chip, secar por fora e deixar ventilando com a porta para baixo", ok: 1, parte: "chip", fb: "Correto: ventilação ajuda a água a sair."}, {t: "Colocar no arroz", fb: "O arroz não seca por dentro e solta pó."}, {t: "Usar secador bem quente", fb: "O calor danifica bateria e colas."}]},
    {p: "No dia seguinte o som está abafado e a tela pisca. O que fazer?", ops: [{t: "Levar à assistência: a oxidação avança", ok: 1, parte: "placa", fb: "Exato: o técnico faz a limpeza interna da placa."}, {t: "Esperar uma semana", fb: "A corrosão piora com o tempo."}]}]}
 ]},
tablet: {nome: "Tablet", mod: 10, pecas: {
  tela: ["Tela", "Grande e exposta. Película trincada atrapalha o toque."],
  bateria: ["Bateria", "Grande (5 000–10 000 mAh). Pede carregador adequado."],
  placa: ["Placa principal", "Processador, memória e Wi‑Fi."],
  porta: ["Porta de carga", "USB-C na maioria dos modelos."],
  botoes: ["Botões", "Liga/desliga e volume."],
  camera: ["Câmera", "Câmera traseira e frontal."],
  altofalante: ["Alto-falantes", "Nas laterais."],
  traseira: ["Tampa traseira", "Protege a bateria."]},
 casos: [
  {t: "Toque não responde", sint: "“Toco na tela e nada acontece em algumas partes.”", tela: "travado", passos: [
    {p: "O que fazer primeiro?", ops: [{t: "Limpar a tela e retirar a película trincada", ok: 1, parte: "tela", fb: "Isso: sujeira e película quebrada confundem o sensor."}, {t: "Trocar a tela", fb: "Ainda não: comece pelo simples."}, {t: "Apertar a tela com força", fb: "Pode danificar o painel."}]},
    {p: "Melhorou pouco. Próximo passo?", ops: [{t: "Reiniciar o tablet", ok: 1, parte: "botoes", fb: "Muitos travamentos de toque são de software."}, {t: "Desinstalar todos os apps", fb: "Exagero: reinicie e atualize primeiro."}]},
    {p: "Funcionou! Como evitar?", ops: [{t: "Manter o sistema atualizado e usar capa que não pressione a borda", ok: 1, parte: "tela", fb: "Perfeito!"}, {t: "Nunca desligar o tablet", fb: "Reiniciar de vez em quando ajuda."}]}]},
  {t: "Não conecta no Wi‑Fi", sint: "“O tablet diz ‘sem internet’.”", tela: "semwifi", passos: [
    {p: "Pergunta-chave:", ops: [{t: "Outros aparelhos conectam na mesma rede?", ok: 1, parte: "placa", fb: "Isso separa problema da rede de problema do tablet."}, {t: "Qual a cor do tablet?", fb: "Não ajuda no diagnóstico 😄"}]},
    {p: "Os celulares conectam; só o tablet não. E agora?", ops: [{t: "Ver se o modo avião está desligado, esquecer a rede e digitar a senha de novo", ok: 1, parte: "placa", fb: "Resolve a maioria dos casos!"}, {t: "Reiniciar o roteador da casa toda", fb: "A rede funciona para os outros; o foco é o tablet."}]},
    {p: "Conectou, mas cai no quarto do fundo. Por quê?", ops: [{t: "Distância e paredes enfraquecem o sinal", ok: 1, parte: "placa", fb: "Exato: aproxime-se do roteador ou use repetidor."}, {t: "A bateria está fraca", fb: "Bateria não muda o alcance do Wi‑Fi."}]}]},
  {t: "Bateria acaba rápido", sint: "“Carrego de manhã e às 11 h já acabou.”", tela: "bateria", passos: [
    {p: "Onde investigar primeiro?", ops: [{t: "Em Configurações > Bateria: quais apps mais gastam", ok: 1, parte: "bateria", fb: "Isso mostra o vilão."}, {t: "Trocar a bateria logo", fb: "Talvez seja só um app ou o brilho."}]},
    {p: "Um jogo e o brilho no máximo consomem 60%. Ação?", ops: [{t: "Reduzir brilho, fechar o jogo e ativar economia de energia", ok: 1, parte: "tela", fb: "Muito bem!"}, {t: "Deixar sempre na tomada", fb: "O calor constante desgasta a bateria."}]},
    {p: "Mesmo parado, ele desliga com 25%. O que indica?", ops: [{t: "Bateria desgastada: assistência", ok: 1, parte: "bateria", fb: "Correto."}, {t: "Falta de atualização", fb: "Desligar com 25% indica desgaste da bateria."}]}]},
  {t: "Esquentando muito", sint: "“Fica quente demais carregando na cama.”", tela: "quente", passos: [
    {p: "Primeira ação?", ops: [{t: "Tirar da cama e deixar em superfície dura e ventilada", ok: 1, parte: "traseira", fb: "Isso! O tecido abafa o calor."}, {t: "Colocar na geladeira", fb: "Choque térmico e umidade são perigosos."}]},
    {p: "O que mais reduz o calor?", ops: [{t: "Tirar a capa grossa e fechar apps pesados", ok: 1, parte: "placa", fb: "Correto."}, {t: "Usar o tablet sob o sol", fb: "O sol aquece ainda mais."}]},
    {p: "Esquentou e a traseira estufou. E agora?", ops: [{t: "Parar de usar e levar à assistência", ok: 1, parte: "bateria", fb: "Segurança em primeiro lugar."}, {t: "Continuar usando com cuidado", fb: "Bateria estufada tem risco de fogo."}]}]}
 ]},
notebook: {nome: "Notebook", mod: 11, pecas: {
  tela: ["Tela", "Ligada à placa por um cabo flat na dobradiça."],
  teclado: ["Teclado", "Sensível a líquidos."],
  touchpad: ["Touchpad", "Pode ser desativado sem querer por tecla de atalho."],
  bateria: ["Bateria", "Várias células de íon-lítio."],
  memoria: ["Memória RAM", "Pentes no slot; mal encaixados causam bipes e tela preta."],
  ssd: ["SSD", "Armazena sistema e arquivos. Muito mais rápido que o HD."],
  cooler: ["Cooler", "Ventoinha e dissipador. Poeira = calor."],
  placa: ["Placa-mãe", "Processador e circuitos principais."],
  carregador: ["Carregador", "Fonte de ≈19–20 V contínuos. Cabo partido é defeito comum."],
  portas: ["Portas", "USB, HDMI, rede e áudio."]},
 casos: [
  {t: "Não liga", sint: "“Aperto o botão e nada acontece.”", tela: "preta", passos: [
    {p: "Primeiro passo?", ops: [{t: "Ver se o LED do carregador acende e testar outra tomada", ok: 1, parte: "carregador", fb: "Isso! Sem energia, nada liga."}, {t: "Abrir e trocar a placa-mãe", fb: "Muito cedo para isso."}]},
    {p: "Carregador ok. Próximo?", ops: [{t: "Desconectar tudo e fazer descarga: segurar o botão liga 30 s sem carregador", ok: 1, parte: "placa", fb: "Descarrega a energia residual dos circuitos."}, {t: "Bater no notebook", fb: "Pode danificar SSD e soldas."}]},
    {p: "Ligou o LED e as ventoinhas, mas sem imagem e com bipes. Suspeita?", ops: [{t: "Memória RAM mal encaixada: técnico reencaixa", ok: 1, parte: "memoria", fb: "Exato: bipes costumam apontar a memória."}, {t: "Teclado com defeito", fb: "O teclado não impede a imagem."}]}]},
  {t: "Esquenta e desliga", sint: "“Fica muito quente e desliga sozinho na aula.”", tela: "quente", passos: [
    {p: "Onde ele está sendo usado?", ops: [{t: "Sobre uma almofada: trocar por mesa ou suporte", ok: 1, parte: "cooler", fb: "Isso: as entradas de ar embaixo ficavam bloqueadas."}, {t: "No colo é o ideal", fb: "O colo bloqueia o ar."}]},
    {p: "A ventoinha faz muito barulho e sai pouco ar. Causa?", ops: [{t: "Poeira no cooler e no dissipador", ok: 1, parte: "cooler", fb: "Correto."}, {t: "Pouca memória RAM", fb: "RAM não bloqueia a saída de ar."}]},
    {p: "Solução definitiva?", ops: [{t: "Limpeza interna e troca da pasta térmica pelo técnico", ok: 1, parte: "cooler", fb: "Isso resolve o superaquecimento."}, {t: "Jogar água no cooler", fb: "Nunca coloque água nos componentes."}]}]},
  {t: "Muito lento", sint: "“Demora 6 minutos para ligar.”", tela: "lento", passos: [
    {p: "Primeiro passo do usuário?", ops: [{t: "Desativar programas da inicialização (Ctrl+Shift+Esc)", ok: 1, parte: "placa", fb: "Muito bom!"}, {t: "Formatar sem backup", fb: "Perderia arquivos."}]},
    {p: "O disco está 95% cheio. O que fazer?", ops: [{t: "Fazer backup e liberar espaço até ficar 15–20% livre", ok: 1, parte: "ssd", fb: "Correto."}, {t: "Instalar mais programas", fb: "Pioraria."}]},
    {p: "Ainda está lento: tem HD mecânico. Melhor upgrade?", ops: [{t: "Trocar o HD por SSD (com clonagem pelo técnico)", ok: 1, parte: "ssd", fb: "O melhor custo-benefício!"}, {t: "Trocar a tela", fb: "Não muda a velocidade."}]}]},
  {t: "Derramou café", sint: "“Caiu café no teclado e algumas teclas pararam.”", tela: "agua", passos: [
    {p: "Primeira ação?", ops: [{t: "Desligar na hora e tirar o carregador", ok: 1, parte: "carregador", fb: "Isso evita curto."}, {t: "Continuar digitando para secar", fb: "Pode causar curto."}]},
    {p: "E agora?", ops: [{t: "Virar em “V” invertido para escorrer e não ligar", ok: 1, parte: "teclado", fb: "Correto."}, {t: "Secador bem quente por dentro", fb: "Calor danifica peças e não remove o açúcar."}]},
    {p: "Por que levar à assistência mesmo que pareça seco?", ops: [{t: "Açúcar e acidez do café corroem a placa com o tempo", ok: 1, parte: "placa", fb: "Exato: precisa de limpeza técnica."}, {t: "Porque o café tem cafeína", fb: "O problema é o açúcar e a corrosão 😄"}]}]}
 ]},
computador: {nome: "Computador de mesa", mod: 12, pecas: {
  monitor: ["Monitor", "Tem entradas HDMI, DisplayPort ou VGA: escolha a certa."],
  fonte: ["Fonte (PSU)", "127/220 V~ → 12, 5 e 3,3 V. Nunca abra!"],
  placamae: ["Placa-mãe", "Interliga todas as peças."],
  cpu: ["Processador + cooler", "O “cérebro”, com dissipador e ventoinha."],
  memoria: ["Memória RAM", "Pentes nos slots. Bipes costumam apontar para ela."],
  gpu: ["Placa de vídeo", "Se existir, o monitor é ligado nela."],
  ssd: ["SSD", "Sistema e arquivos."],
  botao: ["Botão liga", "No painel frontal, ligado à placa-mãe."],
  cabos: ["Cabos traseiros", "Força, vídeo e rede."]},
 casos: [
  {t: "Liga, mas sem imagem", sint: "“O PC liga, mas o monitor diz ‘sem sinal’.”", tela: "semsinal", passos: [
    {p: "Primeiro passo?", ops: [{t: "Conferir se o monitor está na entrada certa (HDMI/DP/VGA)", ok: 1, parte: "monitor", fb: "Isso! É a causa mais comum."}, {t: "Trocar o processador", fb: "Muito cedo."}]},
    {p: "Entrada certa. O cabo está na saída da placa-mãe, mas o PC tem placa de vídeo. E agora?", ops: [{t: "Ligar o cabo na placa de vídeo", ok: 1, parte: "gpu", fb: "Perfeito: com GPU dedicada a imagem sai por ela."}, {t: "Deixar como está", fb: "A saída da placa-mãe costuma ficar desativada."}]},
    {p: "Ainda sem imagem e com bipes. Suspeita?", ops: [{t: "Memória RAM: técnico reencaixa, desligado da tomada", ok: 1, parte: "memoria", fb: "Correto!"}, {t: "Mouse com defeito", fb: "O mouse não impede a imagem."}]}]},
  {t: "Não liga nada", sint: "“Aperto o botão e nem as ventoinhas giram.”", tela: "desligado", passos: [
    {p: "Primeiro passo?", ops: [{t: "Testar a tomada e o filtro de linha", ok: 1, parte: "cabos", fb: "Sem energia na tomada, nada liga."}, {t: "Abrir a fonte", fb: "Nunca abra a fonte: alta tensão!"}]},
    {p: "Tomada ok. O que mais conferir atrás do gabinete?", ops: [{t: "Cabo de força encaixado e chave da fonte em “I”", ok: 1, parte: "fonte", fb: "Isso! Depois da limpeza é comum a chave ficar em “O”."}, {t: "Trocar o monitor", fb: "O monitor não liga o gabinete."}]},
    {p: "Tudo certo e ainda nada; há cheiro de queimado. E agora?", ops: [{t: "Desligar da tomada e encaminhar ao técnico", ok: 1, parte: "fonte", fb: "Segurança primeiro: provável fonte danificada."}, {t: "Insistir ligando várias vezes", fb: "Pode causar mais danos."}]}]},
  {t: "Tela azul", sint: "“Aparece uma tela azul e reinicia.”", tela: "telaazul", passos: [
    {p: "Primeira ação?", ops: [{t: "Fotografar a mensagem e o código", ok: 1, parte: "monitor", fb: "O código aponta a causa."}, {t: "Desligar da tomada direto toda vez", fb: "Ainda não ajuda a descobrir a causa."}]},
    {p: "Começou depois de instalar um driver novo. O que fazer?", ops: [{t: "Desfazer o driver (restauração do sistema)", ok: 1, parte: "ssd", fb: "Correto!"}, {t: "Comprar um PC novo", fb: "Provavelmente é software."}]},
    {p: "Só acontece quando o PC está quente. Suspeita?", ops: [{t: "Superaquecimento: verificar poeira e ventoinhas", ok: 1, parte: "cpu", fb: "Isso!"}, {t: "Teclado com defeito", fb: "Não tem relação com calor."}]}]},
  {t: "Sem internet", sint: "“O PC diz ‘sem acesso à internet’.”", tela: "semwifi", passos: [
    {p: "Pergunta-chave:", ops: [{t: "Outros aparelhos têm internet?", ok: 1, parte: "cabos", fb: "Isso separa PC de rede."}, {t: "O PC é novo?", fb: "Não ajuda no diagnóstico."}]},
    {p: "Os outros têm internet. O que ver no PC?", ops: [{t: "Cabo de rede encaixado (clique) e LEDs da porta piscando", ok: 1, parte: "cabos", fb: "Correto."}, {t: "Reiniciar o modem da escola", fb: "A rede funciona para os outros."}]},
    {p: "LEDs apagados. Próximo teste?", ops: [{t: "Outro cabo e outra porta do roteador/switch", ok: 1, parte: "cabos", fb: "Teste por troca: simples e eficiente!"}, {t: "Formatar o PC", fb: "Exagero para um cabo."}]}]}
 ]}
};
