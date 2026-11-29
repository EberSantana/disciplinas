FSI.modulo({
 "n": 3,
 "unidade": "Unidade 1",
 "nome": "Segurança, incidentes e a ANPD",
 "titulo": "Segurança e boas práticas, RIPD, incidentes, responsabilidade, sanções e o papel da ANPD",
 "duracao": "8 h",
 "resumoCurto": "Medidas de segurança técnicas e administrativas, privacidade desde a concepção, registro das operações e relatório de impacto (RIPD), comunicação de incidentes (Resolução CD/ANPD 15/2024), responsabilidade e ressarcimento de danos, sanções do art. 52 e a ANPD, que em 2026 se tornou agência reguladora.",
 "analogia": {
  "titulo": "O cofre e o alarme",
  "txt": "<p>Guardar dados pessoais é como guardar objetos de valor de outras pessoas. Você precisa de um bom cofre (<b>medidas técnicas</b>), de regras sobre quem tem a chave (<b>medidas administrativas</b>) e de um plano para quando o alarme tocar (<b>resposta a incidentes</b>).</p><p>Se alguém arrombar o cofre, você precisa avisar rapidamente os donos e a autoridade, contar o que sumiu e o que está fazendo para limitar o prejuízo. Esconder o arrombamento só piora.</p>"
 },
 "chave": [
  "<b>Art. 46</b>: os agentes devem adotar medidas de segurança, técnicas e administrativas, desde a concepção do produto ou serviço até a execução (<b>privacy by design</b>).",
  "<b>Registro das operações</b> (art. 37) e <b>RIPD</b> (relatório de impacto à proteção de dados pessoais): descreve os tratamentos que podem gerar riscos, com medidas e mecanismos de mitigação. A ANPD pode exigi-lo.",
  "<b>Incidente de segurança</b>: evento adverso confirmado que compromete confidencialidade, integridade, disponibilidade ou autenticidade de dados pessoais.",
  "<b>Resolução CD/ANPD 15/2024</b>: o controlador comunica à ANPD e aos titulares o incidente que possa causar risco ou dano relevante em até <b>3 dias úteis</b> e mantém registro dos incidentes por pelo menos <b>5 anos</b>.",
  "Responsabilidade civil (art. 42): quem causar dano deve repará-lo; o operador responde solidariamente se descumprir a lei ou as instruções lícitas do controlador.",
  "Sanções (art. 52): advertência; <b>multa simples de até 2% do faturamento</b> no Brasil, limitada a <b>R$ 50 milhões por infração</b>; multa diária; publicização; bloqueio; eliminação; suspensão parcial do banco; suspensão e proibição do tratamento. Órgãos públicos não recebem multa.",
  "<b>ANPD</b>: regulamenta, orienta, fiscaliza e sanciona. A <b>Lei 15.352/2026</b> a transformou em <b>Agência Nacional de Proteção de Dados</b>, com mais autonomia.",
  "Outras normas da ANPD: agentes de pequeno porte (Res. 2/2022), dosimetria das sanções (Res. 4/2023), encarregado (Res. 18/2024), transferência internacional (Res. 19/2024)."
 ],
 "objetivos": [
  "Selecionar <b>medidas de segurança</b> técnicas e administrativas.",
  "Saber quando fazer <b>RIPD</b> e o que ele contém.",
  "Conduzir a <b>resposta e comunicação</b> de um incidente.",
  "Conhecer <b>responsabilidades, sanções</b> e o papel da ANPD."
 ],
 "licoes": [
  {
   "t": "Segurança e privacidade desde a concepção",
   "txt": "<p>A LGPD não lista tecnologias obrigatórias: exige medidas <b>aptas</b> a proteger os dados, proporcionais ao risco, ao estado da técnica e à natureza dos dados. Exemplos:</p><ul><li><b>Técnicas:</b> controle de acesso com menor privilégio, autenticação multifator, criptografia em trânsito e em repouso, registros (logs) de acesso, backup testado, atualização de sistemas, anonimização e pseudonimização.</li><li><b>Administrativas:</b> política de segurança e de privacidade, treinamento, termos de confidencialidade, gestão de fornecedores (cláusulas com operadores), classificação da informação, plano de resposta a incidentes.</li></ul><p><b>Privacy by design</b>: pensar a privacidade no projeto do sistema, não depois. <b>Privacy by default</b>: a configuração padrão é a mais protetiva (ex.: perfil privado por padrão). O art. 50 incentiva <b>programas de governança em privacidade</b> e regras de boas práticas, que contam a favor na dosimetria das sanções.</p>"
  },
  {
   "t": "Registro das operações e RIPD",
   "txt": "<p>Controlador e operador devem manter <b>registro das operações</b> de tratamento (o inventário de dados: quais dados, para quê, base legal, com quem são compartilhados, por quanto tempo, quais medidas de segurança).</p><p>O <b>RIPD</b> é a documentação do controlador que descreve os processos de tratamento que podem gerar riscos às liberdades civis e aos direitos fundamentais, com medidas, salvaguardas e mecanismos de mitigação. Contém, no mínimo, a descrição dos tipos de dados coletados, a metodologia de coleta e de segurança e a análise do controlador sobre medidas e mecanismos adotados.</p><p>Quando fazer: tratamentos de alto risco, como uso de dados sensíveis em larga escala, monitoramento sistemático, decisões automatizadas, tecnologias novas (reconhecimento facial na portaria!) ou dados de crianças. A ANPD pode exigir o RIPD, inclusive quando a base for o legítimo interesse; no poder público, pode solicitar sua publicação.</p>",
   "pense": "instalar reconhecimento facial na entrada do campus exige RIPD?"
  },
  {
   "t": "Quando o alarme toca: incidentes",
   "txt": "<p>Um incidente pode ser um vazamento por invasão, um e-mail enviado à lista errada, um notebook perdido sem criptografia ou um ransomware que sequestra os dados. A resposta segue etapas:</p><ol><li><b>Conter</b> (isolar sistemas, trocar senhas);</li><li><b>Avaliar</b> (quais dados, quantos titulares, se há risco ou dano relevante);</li><li><b>Comunicar</b> à ANPD e aos titulares, se houver risco ou dano relevante, em até <b>3 dias úteis</b> do conhecimento (Res. 15/2024);</li><li><b>Remediar</b> e <b>registrar</b> (registro de todos os incidentes, mesmo os não comunicados, por 5 anos);</li><li><b>Aprender</b> (melhorar controles).</li></ol><p>A comunicação descreve a natureza dos dados, os titulares envolvidos, as medidas de segurança usadas, os riscos, os motivos de eventual demora e as medidas adotadas. Risco relevante é mais provável com dados sensíveis, de crianças, financeiros, de autenticação, protegidos por sigilo, ou em larga escala.</p>"
  },
  {
   "t": "Responsabilidade, sanções e a ANPD",
   "txt": "<p>Quem causar dano patrimonial, moral, individual ou coletivo por violar a LGPD deve <b>repará-lo</b>. O <b>operador</b> responde solidariamente quando descumpre a lei ou não segue as instruções lícitas do controlador; <b>controladores</b> diretamente envolvidos respondem solidariamente. Os agentes não respondem se provarem que não fizeram o tratamento, que não houve violação à lei ou que o dano é culpa exclusiva do titular ou de terceiro. O juiz pode inverter o ônus da prova a favor do titular.</p><p>As <b>sanções administrativas</b> do art. 52 vão da advertência à proibição do tratamento, aplicadas após processo com ampla defesa, considerando critérios como gravidade, boa-fé, vantagem obtida, reincidência, cooperação e adoção de boas práticas (Res. 4/2023, dosimetria). Para órgãos públicos não há multa, mas há as demais sanções, sem prejuízo de outras leis (improbidade, servidores).</p><p>A <b>ANPD</b> zela pela proteção dos dados, edita regulamentos, fiscaliza, aplica sanções, promove a educação e coopera internacionalmente. Em fevereiro de 2026, a Lei 15.352/2026 a transformou em <b>Agência Nacional de Proteção de Dados</b>. Ela também atua na implementação do <b>ECA Digital</b>.</p>"
  }
 ],
 "termos": [
  ["RIPD", "Relatório de impacto à proteção de dados pessoais."],
  ["Privacy by design", "Privacidade considerada desde a concepção do sistema."],
  ["Privacy by default", "Configuração padrão mais protetiva para o titular."],
  ["Incidente de segurança", "Evento que compromete a confidencialidade, integridade, disponibilidade ou autenticidade de dados pessoais."],
  ["Dosimetria", "Cálculo da sanção conforme gravidade e circunstâncias."],
  ["Agente de pequeno porte", "Microempresas, startups e similares com obrigações simplificadas (Res. 2/2022)."]
 ],
 "ler": [
  ["ANPD: comunicação de incidente de segurança", "https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca"],
  ["Governo Digital: guia para elaboração de RIPD (2026)", "https://www.gov.br/governodigital/pt-br/privacidade-e-seguranca/ppsi-2.0/arquivos/guia-para-elaboracao-de-ripds-v0-1-31072026.pdf"],
  ["ANPD: página oficial (resoluções e guias)", "https://www.gov.br/anpd/pt-br"]
 ],
 "visuais": [
  {
   "tipo": "linha",
   "id": "incidente",
   "titulo": "Resposta a um incidente com dados pessoais",
   "ordenar": true,
   "passos": [
    {"t": "Detectar e conter", "d": "Isolar o sistema, bloquear acessos, trocar credenciais."},
    {"t": "Avaliar", "d": "Que dados, quantos titulares, há risco ou dano relevante?"},
    {"t": "Comunicar", "d": "ANPD e titulares em até 3 dias úteis, se houver risco relevante."},
    {"t": "Remediar", "d": "Corrigir a falha e reduzir os efeitos para os titulares."},
    {"t": "Registrar", "d": "Guardar o registro do incidente por pelo menos 5 anos."},
    {"t": "Aprender", "d": "Revisar controles e treinar a equipe."}
   ]
  }
 ],
 "lab": {
  "intro": "Monte um mini-RIPD avaliando riscos, decida sobre a comunicação de incidentes e escolha medidas de segurança.",
  "sims": [
   {
    "tipo": "risco",
    "titulo": "Mini-RIPD: reconhecimento facial na portaria do campus",
    "instr": "Avalie probabilidade e impacto (1 a 5) de cada risco aos titulares e escolha o tratamento.",
    "cfg": {
     "id": "ripd",
     "ameacas": [
      {"t": "Vazamento do banco de biometria facial de alunos menores de idade", "p": 3, "i": 5, "trat": "Mitigar", "fb": "Criptografia, acesso restrito, logs e retenção mínima. Avalie se há alternativa menos invasiva."},
      {"t": "Uso das imagens para monitorar a frequência e o comportamento dos alunos, fora da finalidade", "p": 3, "i": 4, "trat": "Evitar", "fb": "Vedar contratualmente e tecnicamente o desvio de finalidade."},
      {"t": "Fornecedor do sistema guardar as imagens no exterior sem garantias", "p": 2, "i": 4, "trat": "Transferir", "fb": "Contrato de operador com cláusulas-padrão e responsabilidade do fornecedor (o controlador continua respondendo)."},
      {"t": "Pequena demora na catraca nos horários de pico", "p": 3, "i": 1, "trat": "Aceitar", "fb": "Baixo impacto aos direitos dos titulares."}
     ]
    }
   },
   {
    "tipo": "cenarios",
    "titulo": "Comunicar ou não comunicar?",
    "cfg": {
     "id": "inc",
     "rotulo": "Incidente",
     "medidor": {"nome": "Confiança dos titulares", "ini": 50},
     "itens": [
      {"t": "Um ransomware criptografou o servidor com laudos médicos de 2.000 alunos e há indício de cópia dos arquivos.", "ops": [["Comunicar à ANPD e aos titulares em até 3 dias úteis", true, "Dados sensíveis em larga escala: risco relevante."], ["Só restaurar o backup e seguir em frente", false, "Restaurar não elimina o risco do vazamento."], ["Esperar a investigação policial terminar", false, "O prazo conta do conhecimento; informações podem ser complementadas depois."]]},
      {"t": "Um pendrive criptografado com senha forte, com a lista de presença de uma palestra (nomes), foi perdido.", "ops": [["Registrar o incidente; provavelmente não há risco relevante a comunicar", true, "Dados de baixo risco e protegidos: registro interno é obrigatório."], ["Comunicar a imprensa", false, "Desproporcional."], ["Não registrar nada", false, "Todos os incidentes devem ser registrados."]]},
      {"t": "Um servidor enviou por engano a planilha com CPF, renda e conta bancária dos bolsistas a toda a lista de alunos.", "ops": [["Conter (pedir exclusão), avaliar e comunicar ANPD e titulares", true, "Dados financeiros e de identificação em larga escala: risco relevante."], ["Pedir desculpas no grupo e encerrar", false, "Não cumpre os deveres de comunicação e registro."], ["Punir o servidor e não comunicar", false, "O foco é proteger os titulares e cumprir a lei."]]},
      {"t": "Credenciais de acesso ao sistema acadêmico de 300 alunos aparecem em um fórum na internet.", "ops": [["Forçar troca de senhas, ativar MFA e comunicar", true, "Dados de autenticação expostos têm risco relevante."], ["Ignorar: senhas não são dados pessoais", false, "Credenciais permitem acessar dados pessoais."], ["Desligar o sistema por um mês", false, "Desproporcional; contenha e corrija."]]}
     ]
    }
   },
   {
    "tipo": "classificar",
    "id": "cl-med",
    "titulo": "Medida técnica ou administrativa?",
    "cats": ["Técnica", "Administrativa"],
    "itens": [
     ["Criptografia do banco de dados", 0],
     ["Autenticação multifator", 0],
     ["Logs de acesso aos dados de saúde", 0],
     ["Backup com teste de restauração", 0],
     ["Política de privacidade e de segurança", 1],
     ["Treinamento anual dos servidores", 1],
     ["Termo de confidencialidade para estagiários", 1],
     ["Cláusulas de proteção de dados nos contratos com fornecedores", 1]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Avalie os riscos do mini-RIPD", "ev": "ripd:avaliou"},
   {"id": "m2", "t": "Escolha os tratamentos certos do RIPD", "ev": "ripd:tratou-certo"},
   {"id": "m3", "t": "Decida a comunicação dos incidentes", "ev": "inc:fim"},
   {"id": "m4", "t": "Separe medidas técnicas e administrativas", "ev": "vis:cl-med"},
   {"id": "m5", "t": "Ordene a resposta a incidentes", "ev": "ord:incidente"}
  ],
  "guiados": [
   {
    "titulo": "Limite da multa",
    "txt": "<p>A multa simples é de até 2% do faturamento da pessoa jurídica no Brasil no último exercício, limitada a R$ 50 milhões por infração.</p>",
    "passos": [
     {"p": "Uma empresa faturou R$ 400 milhões. Qual o valor máximo de 2%, em milhões de reais?", "r": 8, "dica": "2% de 400.", "expl": "R$ 8 milhões (abaixo do teto)."},
     {"p": "E se faturou R$ 5 bilhões (5.000 milhões)? Qual o máximo por infração, em milhões?", "r": 50, "dica": "2% daria 100, mas há teto.", "expl": "R$ 50 milhões: o teto por infração."}
    ]
   }
  ]
 },
 "fc": [
  ["O que exige o art. 46?", "Medidas de segurança técnicas e administrativas para proteger os dados, desde a concepção."],
  ["Privacy by design × by default?", "Design: privacidade desde o projeto. Default: configuração padrão mais protetiva."],
  ["O que é o RIPD?", "Relatório de impacto à proteção de dados: descreve tratamentos de risco e as medidas de mitigação."],
  ["Prazo de comunicação de incidente relevante (Res. 15/2024)?", "3 dias úteis."],
  ["Por quanto tempo manter o registro de incidentes?", "Pelo menos 5 anos."],
  ["Quando o operador responde solidariamente?", "Quando descumpre a lei ou não segue as instruções lícitas do controlador."],
  ["Limite da multa simples?", "2% do faturamento no Brasil, até R$ 50 milhões por infração."],
  ["Órgãos públicos recebem multa da ANPD?", "Não; recebem as demais sanções."],
  ["Cite quatro sanções do art. 52.", "Advertência, multa simples, publicização, bloqueio, eliminação, suspensão e proibição do tratamento."],
  ["Que lei transformou a ANPD em agência?", "Lei 15.352/2026."],
  ["Resolução sobre agentes de pequeno porte?", "Resolução CD/ANPD 2/2022."],
  ["Cite três situações que pedem RIPD.", "Dados sensíveis em larga escala, monitoramento sistemático, tecnologias novas como reconhecimento facial, dados de crianças."]
 ],
 "vf": [
  ["A LGPD lista as tecnologias de segurança obrigatórias.", false, "Exige medidas aptas e proporcionais, sem lista fechada."],
  ["Treinamento de servidores é uma medida administrativa de segurança.", true, "Junto com políticas e contratos."],
  ["Todo incidente, mesmo sem risco relevante, deve ser registrado.", true, "Res. 15/2024."],
  ["O prazo para comunicar incidente relevante à ANPD é de 30 dias corridos.", false, "São 3 dias úteis."],
  ["A comunicação do incidente pode ser complementada depois, com novas informações.", true, "A comunicação inicial não precisa esperar a investigação completa."],
  ["O RIPD pode ser exigido pela ANPD.", true, "Art. 38."],
  ["A multa simples pode chegar a 2% do faturamento, sem limite.", false, "Limitada a R$ 50 milhões por infração."],
  ["Órgãos públicos estão sujeitos à multa simples da LGPD.", false, "A multa não se aplica a eles."],
  ["O operador nunca responde por danos, só o controlador.", false, "Responde solidariamente em certas situações."],
  ["Adotar boas práticas e governança em privacidade pode atenuar sanções.", true, "É critério de dosimetria."],
  ["Em 2026, a ANPD passou a ser a Agência Nacional de Proteção de Dados.", true, "Lei 15.352/2026."],
  ["Perder um notebook sem criptografia com dados de alunos pode ser incidente de segurança.", true, "Compromete a confidencialidade."]
 ],
 "caderno": [
  ["Liste cinco medidas técnicas e cinco administrativas.", "Ver lição 1."],
  ["Explique privacy by design e by default com o exemplo de uma rede social.", "Design: limitar coleta no projeto. Default: perfil privado e localização desligada por padrão."],
  ["O que deve conter um RIPD, no mínimo?", "Tipos de dados, metodologia de coleta e de segurança e análise de medidas e mecanismos de mitigação."],
  ["Descreva as etapas de resposta a um incidente.", "Conter, avaliar, comunicar, remediar, registrar, aprender."],
  ["Que informações vão na comunicação à ANPD?", "Natureza dos dados, titulares, medidas de segurança, riscos, motivos de demora e medidas adotadas."],
  ["Explique a responsabilidade solidária do operador.", "Responde junto com o controlador quando descumpre a lei ou as instruções lícitas."],
  ["Liste as sanções do art. 52.", "Ver ponto-chave 6."],
  ["Calcule a multa máxima para uma empresa com faturamento de R$ 1 bilhão.", "2% = R$ 20 milhões (abaixo do teto)."],
  ["O que mudou com a Lei 15.352/2026?", "A ANPD virou agência reguladora (Agência Nacional de Proteção de Dados), com mais autonomia."],
  ["Por que registrar até os incidentes sem risco relevante?", "Para demonstrar responsabilização, permitir fiscalização e aprender com padrões."]
 ],
 "pbl": [
  {
   "titulo": "Ransomware na secretaria",
   "cenario": "<p>Sexta-feira, 18h: a secretaria do campus descobre que um ransomware criptografou os arquivos de matrícula, com RG, CPF, endereço e laudos médicos de alunos. Os criminosos dizem ter copiado tudo.</p>",
   "passos": [
    ["Primeiras ações?", "Isolar a rede afetada, preservar evidências, acionar a equipe de resposta e o encarregado."],
    ["Há dever de comunicar? Em quanto tempo?", "Sim: dados sensíveis e de identificação em larga escala; ANPD e titulares em até 3 dias úteis."],
    ["Que medidas evitariam ou reduziriam o dano?", "Backup isolado e testado, atualização, MFA, segmentação de rede, criptografia em repouso e treinamento contra phishing."]
   ]
  },
  {
   "titulo": "Câmeras com reconhecimento facial",
   "cenario": "<p>Uma empresa oferece ao campus, de graça, catracas com reconhecimento facial, desde que possa usar as imagens para treinar seus algoritmos.</p>",
   "passos": [
    ["Que problemas você vê?", "Dado biométrico (sensível) de menores; desvio de finalidade; operador agindo como controlador; possível transferência internacional."],
    ["Que documento elaborar antes?", "RIPD, avaliando necessidade e alternativas menos invasivas (crachá, QR code)."],
    ["Se for adiante, que cláusulas exigir?", "Uso exclusivo para controle de acesso, proibição de treino, segurança, local de armazenamento, retenção mínima e auditoria."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Segurança técnica e administrativa; privacy by design e by default.", "Registro das operações e RIPD para tratamentos de risco.", "Incidente relevante: ANPD e titulares em 3 dias úteis; registro por 5 anos.", "Responsabilidade solidária; sanções do art. 52 (multa até 2%, teto R$ 50 mi); ANPD agência desde 2026."]}
 ],
 "glossario": [
  ["Ransomware", "Programa malicioso que sequestra dados e exige resgate."],
  ["CIS", "Comunicado de incidente de segurança enviado à ANPD."]
 ]
});
