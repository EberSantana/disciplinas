FSI.modulo({
 "n": 4,
 "unidade": "Unidade 2",
 "nome": "Docker na prática",
 "titulo": "Dockerfile, build, volumes, redes, variáveis e Docker Compose",
 "duracao": "10 h",
 "resumoCurto": "Escrever um Dockerfile, construir e versionar imagens, aproveitar o cache de camadas, persistir dados com volumes, ligar contêineres em redes, passar configuração por variáveis e subir uma aplicação inteira com o Docker Compose.",
 "analogia": {
  "titulo": "A receita de bolo",
  "txt": "<p>O <b>Dockerfile</b> é a receita: “parta desta base, junte estes ingredientes, asse assim”. O <b>docker build</b> executa a receita e produz a <b>imagem</b>, que é o bolo pronto, igualzinho toda vez.</p><p>O <b>Docker Compose</b> é o cardápio da festa: diz quais pratos servir juntos (site, banco, cache), em que mesas (redes) e onde guardar as sobras (volumes). Com um comando, a festa inteira fica pronta.</p>"
 },
 "chave": [
  "<code>FROM</code> (base), <code>WORKDIR</code>, <code>COPY</code>, <code>RUN</code> (executa no build), <code>ENV</code>, <code>EXPOSE</code> (documenta a porta), <code>USER</code>, <code>CMD</code>/<code>ENTRYPOINT</code> (o que roda ao iniciar).",
  "<code>RUN</code> acontece no <b>build</b>; <code>CMD</code> acontece no <b>run</b>. CMD pode ser substituído na linha de comando; ENTRYPOINT fixa o executável.",
  "<b>Cache de camadas</b>: copie primeiro o arquivo de dependências, instale, e só depois copie o código.",
  "<b>Volumes</b> nomeados (gerenciados pelo Docker) e <b>bind mounts</b> (uma pasta do host) guardam dados fora do contêiner.",
  "Contêineres na mesma <b>rede definida pelo usuário</b> se encontram pelo <b>nome</b> (DNS interno).",
  "Configuração e segredos por <b>variáveis de ambiente</b> (-e), nunca escritos na imagem.",
  "<b>Compose</b>: arquivo YAML com services, networks e volumes. <code>docker compose up -d</code> sobe tudo; <code>down</code> remove (volumes ficam, a menos que use -v).",
  "Boas práticas: imagem base pequena e com versão fixa, <b>multi-stage build</b>, <code>.dockerignore</code>, usuário não root, um processo por contêiner."
 ],
 "objetivos": [
  "Escrever um <b>Dockerfile</b> correto e eficiente.",
  "Persistir dados com <b>volumes</b> e conectar serviços por <b>redes</b>.",
  "Descrever uma aplicação com o <b>Docker Compose</b>.",
  "Aplicar <b>boas práticas</b> de segurança e tamanho de imagem."
 ],
 "licoes": [
  {
   "t": "Anatomia de um Dockerfile",
   "txt": "<pre><code>FROM python:3.12-slim          # imagem base com versão fixa\nWORKDIR /app                   # pasta de trabalho dentro da imagem\nCOPY requirements.txt .        # 1º só as dependências...\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .                       # ...depois o código\nENV FLASK_ENV=production\nRUN useradd -m app\nUSER app                       # não rodar como root\nEXPOSE 5000                    # documenta a porta\nCMD [\"python\", \"app.py\"]       # o que roda ao iniciar</code></pre><p>Construa e rode com:</p><pre><code>docker build -t minha-app:1.0 .\ndocker run -d -p 5000:5000 minha-app:1.0</code></pre><p>O ponto no final do build é o <b>contexto</b>: a pasta enviada para o Docker. O arquivo <code>.dockerignore</code> evita mandar o que não deve (pasta .git, .env com senhas, node_modules).</p>",
   "pense": "o EXPOSE 5000 publica a porta sozinho?"
  },
  {
   "t": "Cache de camadas e multi-stage",
   "txt": "<p>Cada instrução gera uma camada. Ao reconstruir, o Docker reaproveita as camadas até a primeira que mudou; daí para baixo, refaz tudo. Se você copiar o código inteiro antes do <code>pip install</code>, qualquer vírgula alterada obriga a reinstalar todas as bibliotecas. Por isso a ordem é: <b>o que muda pouco em cima, o que muda muito embaixo</b>.</p><p>No <b>multi-stage build</b>, uma etapa compila e a imagem final copia só o resultado, sem compiladores e ferramentas:</p><pre><code>FROM node:22 AS build\nWORKDIR /src\nCOPY . .\nRUN npm ci && npm run build\n\nFROM nginx:1.27-alpine\nCOPY --from=build /src/dist /usr/share/nginx/html</code></pre><p>A imagem final fica pequena e com menos superfície de ataque.</p>"
  },
  {
   "t": "Volumes, redes e variáveis",
   "txt": "<ul><li><b>Volume nomeado:</b> <code>-v dados:/var/lib/postgresql/data</code>. O Docker gerencia onde fica; sobrevive à remoção do contêiner.</li><li><b>Bind mount:</b> <code>-v ./site:/usr/share/nginx/html</code>. Liga uma pasta do seu computador; ótimo para desenvolvimento.</li><li><b>Rede definida pelo usuário:</b> <code>docker network create loja</code> e depois <code>--network loja</code>. Ali, o contêiner <code>web</code> acessa o banco pelo nome <code>banco</code>, sem saber o IP.</li><li><b>Variáveis:</b> <code>-e POSTGRES_PASSWORD=segredo</code>. Em produção, use o gerenciador de segredos do orquestrador ou da nuvem; nunca grave senhas no Dockerfile nem no Git.</li></ul><p>Repare: só publique (<code>-p</code>) o que precisa ser acessado de fora. O banco normalmente fica só na rede interna.</p>"
  },
  {
   "t": "Docker Compose",
   "txt": "<pre><code>services:\n  web:\n    build: .\n    ports:\n      - \"8080:5000\"\n    environment:\n      - DATABASE_URL=postgresql://app:segredo@banco/loja\n    depends_on:\n      - banco\n  banco:\n    image: postgres:16\n    environment:\n      - POSTGRES_USER=app\n      - POSTGRES_PASSWORD=segredo\n    volumes:\n      - dados:/var/lib/postgresql/data\nvolumes:\n  dados:</code></pre><p>Comandos: <code>docker compose up -d</code> (cria a rede, os volumes e os contêineres), <code>docker compose ps</code>, <code>docker compose logs -f web</code>, <code>docker compose down</code> (remove contêineres e rede; com <code>-v</code>, também os volumes). Todos os serviços entram numa rede comum e se enxergam pelo nome do serviço. Atenção: <code>depends_on</code> controla a ordem de início, mas não espera o banco estar pronto (para isso existem healthchecks).</p>"
  }
 ],
 "termos": [
  ["Dockerfile", "Arquivo de instruções para construir uma imagem."],
  ["Contexto de build", "Pasta enviada ao Docker durante o build."],
  ["Multi-stage", "Build com várias etapas em que a imagem final copia só o necessário."],
  ["Volume", "Armazenamento persistente gerenciado pelo Docker."],
  ["Bind mount", "Pasta do hospedeiro montada dentro do contêiner."],
  ["Compose", "Ferramenta que descreve e sobe aplicações com vários contêineres em YAML."]
 ],
 "ler": [
  ["Referência do Dockerfile", "https://docs.docker.com/reference/dockerfile/"],
  ["Boas práticas de build", "https://docs.docker.com/build/building/best-practices/"],
  ["Docker Compose: guia", "https://docs.docker.com/compose/"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "compose-net",
   "titulo": "A aplicação do Compose (clique em cada parte)",
   "h": 330,
   "nos": [
    {"id": "nav", "x": 90, "y": 160, "t": "Navegador", "d": "Acessa localhost:8080, a única porta publicada."},
    {"id": "web", "x": 330, "y": 160, "t": "web\n(minha-app)", "d": "Construído pelo build. Fala com o banco pelo nome “banco”."},
    {"id": "db", "x": 560, "y": 90, "t": "banco\n(postgres:16)", "d": "Não publica porta: só é acessível dentro da rede do Compose."},
    {"id": "vol", "x": 560, "y": 250, "t": "volume dados", "d": "Guarda os arquivos do PostgreSQL. Sobrevive ao docker compose down."}
   ],
   "liga": [["nav", "web", "8080 → 5000"], ["web", "db", "rede app_default"], ["db", "vol", "montado"]]
  }
 ],
 "lab": {
  "intro": "Edite o Dockerfile e o docker-compose.yml nas abas do simulador, construa a imagem e suba a aplicação inteira.",
  "sims": [
   {
    "tipo": "docker",
    "titulo": "Build, volumes e Compose",
    "instr": "1) Na aba Dockerfile, leia os avisos do build e melhore a receita (ordem do COPY e um USER). 2) <code>docker build -t minha-app .</code> 3) <code>docker volume create dados</code> 4) Na aba Compose, rode <code>docker compose up -d</code>, depois <code>curl localhost:8080</code> e <code>docker compose down</code>.",
    "cfg": {
     "id": "dk4",
     "dockerfile": "FROM python:3.12-slim\nWORKDIR /app\nCOPY . .\nRUN pip install -r requirements.txt\nEXPOSE 5000\nCMD [\"python\", \"app.py\"]"
    }
   },
   {
    "tipo": "linha",
    "id": "ord-df",
    "titulo": "Ordene o Dockerfile para aproveitar o cache",
    "ordenar": true,
    "passos": [
     {"t": "FROM python:3.12-slim", "d": "Sempre a primeira instrução."},
     {"t": "WORKDIR /app", "d": "Define a pasta de trabalho."},
     {"t": "COPY requirements.txt .", "d": "Só a lista de dependências, que muda pouco."},
     {"t": "RUN pip install -r requirements.txt", "d": "Fica em cache enquanto o requirements.txt não mudar."},
     {"t": "COPY . .", "d": "O código, que muda o tempo todo, vem depois."},
     {"t": "USER app", "d": "Deixa de ser root antes de rodar."},
     {"t": "CMD [\"python\", \"app.py\"]", "d": "O que roda quando o contêiner inicia."}
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Boa prática ou risco?",
    "cfg": {
     "id": "bp",
     "rotulo": "Situação",
     "itens": [
      {"t": "O Dockerfile tem a linha ENV DB_PASSWORD=senha123.", "ops": [["Risco: o segredo fica gravado na imagem", true, "Qualquer um com a imagem lê a senha (docker history). Passe por variável no run ou por um gerenciador de segredos."], ["Boa prática: centraliza a configuração", false, "Centralizar não justifica expor a senha."]]},
      {"t": "A imagem base usada é FROM node:latest.", "ops": [["Risco: a versão muda sem aviso", true, "Fixe a versão (node:22-alpine) para builds reprodutíveis."], ["Boa prática: sempre a mais nova", false, "Atualize de forma controlada, não por acaso."]]},
      {"t": "A aplicação final roda a partir de nginx:alpine e só recebe a pasta dist do estágio de build.", "ops": [["Boa prática: multi-stage", true, "Imagem menor e sem ferramentas de compilação."], ["Risco: falta o compilador", false, "O compilador não é necessário em produção."]]},
      {"t": "O banco de dados foi publicado com -p 5432:5432 num servidor exposto à internet.", "ops": [["Risco: o banco fica acessível de fora", true, "Mantenha o banco só na rede interna; publique apenas a aplicação."], ["Boa prática: facilita o acesso", false, "Facilita também para atacantes."]]},
      {"t": "Existe um .dockerignore com .git, .env e node_modules.", "ops": [["Boa prática", true, "Contexto menor e sem segredos."], ["Risco", false, "Ele evita riscos."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Construa uma imagem com docker build", "ev": "dk4:build"},
   {"id": "m2", "t": "Construa com um USER não root", "ev": "dk4:user"},
   {"id": "m3", "t": "Crie ou use um volume", "ev": "dk4:volume"},
   {"id": "m4", "t": "Suba a aplicação com docker compose up", "ev": "dk4:compose"},
   {"id": "m5", "t": "Derrube com docker compose down", "ev": "dk4:down"},
   {"id": "m6", "t": "Ordene o Dockerfile para o cache", "ev": "ord:ord-df"}
  ],
  "guiados": [
   {
    "titulo": "Quanto o cache economiza?",
    "txt": "<p>O <code>pip install</code> leva 90 s; copiar o código leva 1 s; o resto, 4 s. Você muda o código 20 vezes por dia.</p>",
    "passos": [
     {"p": "Com o COPY . . antes do pip install, quantos segundos por dia você gasta em builds?", "r": 1900, "dica": "Cada build refaz tudo: 95 s × 20.", "expl": "1.900 s, mais de meia hora esperando."},
     {"p": "Com a ordem certa (só o código é refeito), quantos segundos por dia?", "r": 100, "dica": "Só 1 s do COPY mais os 4 s finais por build: 5 × 20.", "expl": "100 s. A ordem das instruções faz diferença."}
    ]
   }
  ]
 },
 "fc": [
  ["Diferença entre RUN e CMD?", "RUN executa durante o build; CMD define o que roda quando o contêiner inicia."],
  ["CMD × ENTRYPOINT?", "ENTRYPOINT fixa o executável; CMD dá o padrão, que pode ser substituído no docker run."],
  ["EXPOSE publica a porta?", "Não: só documenta. Quem publica é o -p no docker run (ou ports no Compose)."],
  ["Por que copiar o requirements.txt antes do código?", "Para que a camada de instalação das dependências fique em cache."],
  ["O que é multi-stage build?", "Build em etapas: a final copia apenas o resultado, gerando imagem menor."],
  ["Volume nomeado × bind mount?", "Volume é gerenciado pelo Docker; bind mount liga uma pasta específica do host."],
  ["Como contêineres se acham numa rede do usuário?", "Pelo nome do contêiner ou do serviço (DNS interno)."],
  ["Para que serve o .dockerignore?", "Excluir arquivos do contexto de build (segredos, .git, dependências locais)."],
  ["O que faz docker compose down -v?", "Remove contêineres, rede e também os volumes."],
  ["depends_on garante que o banco está pronto?", "Não: só a ordem de início. Use healthcheck para esperar a prontidão."],
  ["Por que usar USER no Dockerfile?", "Para não rodar o processo como root, reduzindo o impacto de uma invasão."],
  ["Como passar a senha do banco sem gravá-la na imagem?", "Por variável de ambiente no run/Compose ou por um gerenciador de segredos."]
 ],
 "vf": [
  ["A instrução FROM costuma ser a primeira do Dockerfile.", true, "Define a imagem base (só ARG pode vir antes)."],
  ["EXPOSE 80 já permite acessar a porta 80 pelo navegador do host.", false, "É preciso publicar com -p."],
  ["Mudar uma linha do código invalida o cache das camadas que vêm depois do COPY do código.", true, "As camadas anteriores continuam em cache."],
  ["Imagens multi-stage costumam ser maiores.", false, "São menores: a imagem final leva só o necessário."],
  ["Dados num volume nomeado sobrevivem à remoção do contêiner.", true, "É o motivo de existir o volume."],
  ["Num Compose, o serviço web pode acessar o banco pelo nome do serviço.", true, "Todos entram numa rede comum com DNS interno."],
  ["Gravar senhas com ENV no Dockerfile é seguro porque a imagem é privada.", false, "A senha fica nas camadas e no histórico da imagem."],
  ["docker compose down remove os volumes nomeados por padrão.", false, "Só com a opção -v."],
  ["É recomendável fixar a versão da imagem base.", true, "Builds reprodutíveis."],
  ["Um contêiner deve, em geral, rodar um processo principal por vez.", true, "Facilita escalar, monitorar e atualizar."],
  ["O ponto no final de docker build -t app . indica o contexto de build.", true, "É a pasta atual."],
  ["Bind mounts são usados para montar pastas do host dentro do contêiner.", true, "Úteis no desenvolvimento."]
 ],
 "caderno": [
  ["Escreva um Dockerfile para um site estático com nginx.", "FROM nginx:1.27-alpine / COPY site/ /usr/share/nginx/html/"],
  ["Reescreva em ordem correta: COPY . . / FROM node:22 / RUN npm ci / COPY package*.json . / CMD [\"node\",\"app.js\"] / WORKDIR /app", "FROM node:22 → WORKDIR /app → COPY package*.json . → RUN npm ci → COPY . . → CMD [\"node\",\"app.js\"]"],
  ["Rode um PostgreSQL com senha, volume e sem publicar porta.", "docker run -d --name banco -e POSTGRES_PASSWORD=segredo -v dados:/var/lib/postgresql/data postgres:16"],
  ["Crie uma rede e coloque web e banco nela.", "docker network create loja; docker run ... --network loja (nos dois contêineres)"],
  ["Explique por que o banco não precisa de -p no Compose.", "Porque só o serviço web o acessa, pela rede interna; publicar a porta abriria o banco para fora."],
  ["Escreva um docker-compose.yml com nginx na porta 8080 e redis.", "services: / web: image: nginx, ports: \"8080:80\" / cache: image: redis:7"],
  ["Liste quatro boas práticas de imagens.", "Base pequena com versão fixa, multi-stage, .dockerignore, usuário não root, sem segredos, um processo por contêiner."],
  ["Qual comando mostra os logs do serviço web no Compose, acompanhando em tempo real?", "docker compose logs -f web"],
  ["Diferencie volume nomeado e bind mount, com um uso de cada.", "Volume: dados do banco em produção. Bind mount: pasta do código no desenvolvimento, com recarga automática."],
  ["O que acontece se dois serviços do Compose usarem a mesma porta do host?", "O segundo não sobe: “port is already allocated”."]
 ],
 "pbl": [
  {
   "titulo": "O sistema de chamados em contêineres",
   "cenario": "<p>A coordenação de TI quer rodar um sistema de chamados (aplicação Python + PostgreSQL) num servidor do campus, de forma que possa ser recriado em minutos.</p>",
   "passos": [
    ["Que arquivos você criaria?", "Dockerfile da aplicação, docker-compose.yml, .dockerignore e um .env (fora do Git) com as senhas."],
    ["Como garantir que os chamados não se percam ao atualizar?", "Volume nomeado para o PostgreSQL e rotina de backup (pg_dump)."],
    ["Que portas publicar?", "Só a da aplicação (atrás de um proxy com HTTPS); o banco fica na rede interna."]
   ]
  },
  {
   "titulo": "Imagem de 1,8 GB",
   "cenario": "<p>A imagem do front-end da escola tem 1,8 GB, demora para baixar e o scanner de vulnerabilidades encontrou 300 problemas.</p>",
   "passos": [
    ["Qual a causa provável?", "A imagem final leva Node, compilador, código-fonte e node_modules inteiros."],
    ["Como reduzir?", "Multi-stage: compilar numa etapa e servir só a pasta dist com nginx:alpine."],
    ["O que mais ajuda?", ".dockerignore, imagem base mínima com versão fixa e atualizações regulares da base."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Dockerfile: FROM, WORKDIR, COPY, RUN, ENV, EXPOSE, USER, CMD.", "Ordem certa = cache; multi-stage = imagem pequena.", "Volumes guardam dados; redes do usuário dão DNS por nome; segredos por variável, nunca na imagem.", "Compose: services, networks, volumes; up -d e down."]}
 ],
 "glossario": [
  ["docker history", "Mostra as camadas de uma imagem e os comandos que as criaram."],
  ["Healthcheck", "Teste periódico que diz se o contêiner está pronto e saudável."]
 ]
});
