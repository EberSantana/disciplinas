FSI.modulo({
 "n": 3,
 "unidade": "Unidade 2",
 "nome": "Virtualização e contêineres",
 "titulo": "Hipervisores, máquinas virtuais, contêineres e o ciclo de vida no Docker",
 "duracao": "8 h",
 "resumoCurto": "Hipervisores tipo 1 e tipo 2, máquinas virtuais, contêineres e o que os torna leves (namespaces e cgroups), imagens, camadas, registros e os primeiros comandos do Docker.",
 "analogia": {
  "titulo": "Casas, apartamentos e contêineres de navio",
  "txt": "<p>Uma <b>máquina virtual</b> é como uma casa inteira dentro de um terreno: tem fundação, encanamento e telhado próprios (um sistema operacional completo). Um <b>contêiner</b> é como um apartamento: divide a estrutura do prédio (o núcleo do sistema, o kernel) e tem só os próprios móveis (a aplicação e suas bibliotecas).</p><p>O nome vem do contêiner de navio: uma caixa padronizada que qualquer porto sabe carregar. A <b>imagem</b> é a planta da caixa; o <b>contêiner</b> é a caixa em uso; o <b>registro</b> (Docker Hub) é o porto onde as plantas ficam guardadas.</p>"
 },
 "chave": [
  "<b>Hipervisor tipo 1</b> (bare-metal) roda direto no hardware: VMware ESXi, Hyper-V, KVM, Xen. <b>Tipo 2</b> (hospedado) roda sobre um SO: VirtualBox, VMware Workstation.",
  "Cada <b>VM</b> tem SO completo e kernel próprio: isolamento forte, mais peso (GBs, minutos para iniciar).",
  "<b>Contêineres</b> compartilham o kernel do hospedeiro: leves (MBs, segundos), mas o isolamento é menor.",
  "No Linux, o isolamento vem de <b>namespaces</b> (o que o processo vê) e o limite de recursos vem dos <b>cgroups</b> (quanto ele usa).",
  "<b>Imagem</b>: modelo somente leitura, em camadas. <b>Contêiner</b>: instância em execução da imagem, com uma camada gravável.",
  "<b>Registro</b> guarda imagens (Docker Hub, GitHub Container Registry, registros dos provedores). Tag = versão (nginx:1.27).",
  "O contêiner vive enquanto o <b>processo principal</b> roda; dados gravados nele somem ao removê-lo (use volumes).",
  "Padrões abertos da <b>OCI</b> (Open Container Initiative) permitem rodar a mesma imagem no Docker, Podman, containerd."
 ],
 "objetivos": [
  "Diferenciar <b>hipervisores</b> tipo 1 e tipo 2.",
  "Comparar <b>VMs e contêineres</b> em isolamento, peso e uso.",
  "Explicar <b>imagem, contêiner, camada, tag e registro</b>.",
  "Executar o <b>ciclo de vida</b> de um contêiner: pull, run, ps, logs, stop, rm."
 ],
 "licoes": [
  {
   "t": "Virtualização e hipervisores",
   "txt": "<p>Virtualizar é fazer um computador físico parecer vários. Quem cria e controla as máquinas virtuais é o <b>hipervisor</b> (ou VMM).</p><ul><li><b>Tipo 1, nativo ou bare-metal:</b> instalado direto no hardware. É o usado em data centers e na nuvem: VMware ESXi, Microsoft Hyper-V, KVM (no Linux) e Xen.</li><li><b>Tipo 2, hospedado:</b> é um programa dentro de um sistema operacional comum. Ótimo para laboratório e estudo: VirtualBox, VMware Workstation, Parallels.</li></ul><p>Outros conceitos que aparecem em provas: <b>virtualização total</b> (o SO convidado não sabe que é virtual), <b>paravirtualização</b> (o SO convidado é modificado e conversa com o hipervisor, ganhando desempenho) e a ajuda do hardware (<b>Intel VT-x, AMD-V</b>). Também se virtualizam redes (VLAN, SDN), armazenamento (SAN, volumes) e desktops (VDI).</p>",
   "pense": "o VirtualBox que você usa no laboratório é de que tipo?"
  },
  {
   "t": "VM × contêiner",
   "txt": "<table class=\"tbl\"><thead><tr><th></th><th>Máquina virtual</th><th>Contêiner</th></tr></thead><tbody><tr><td>O que leva</td><td>SO completo + aplicação</td><td>Aplicação + bibliotecas</td></tr><tr><td>Kernel</td><td>Próprio</td><td>Compartilhado com o hospedeiro</td></tr><tr><td>Tamanho</td><td>Gigabytes</td><td>Megabytes</td></tr><tr><td>Início</td><td>Minutos</td><td>Segundos ou menos</td></tr><tr><td>Isolamento</td><td>Forte (fronteira de hardware virtual)</td><td>De processo (namespaces e cgroups)</td></tr><tr><td>Uso típico</td><td>Sistemas diferentes no mesmo servidor, isolamento forte</td><td>Microsserviços, CI/CD, ambientes iguais do notebook à produção</td></tr></tbody></table><p>Os dois convivem: na nuvem, é comum rodar contêineres <b>dentro</b> de VMs. Como o kernel é compartilhado, um contêiner Linux precisa de um kernel Linux: no Windows e no Mac, o Docker Desktop cria uma VM Linux leve por baixo.</p>"
  },
  {
   "t": "Imagem, camadas e registro",
   "txt": "<p>Uma <b>imagem</b> é um pacote somente leitura com tudo o que a aplicação precisa. Ela é feita de <b>camadas</b> empilhadas: a base (ex.: Debian), depois o Python, depois as bibliotecas, depois o seu código. Camadas iguais são reaproveitadas entre imagens e entre builds (cache).</p><p>Ao rodar, o Docker cria o <b>contêiner</b>: a imagem mais uma camada fina <b>gravável</b>. Tudo o que o contêiner grava fica nessa camada e <b>some quando o contêiner é removido</b>. Por isso dados importantes vão para <b>volumes</b>.</p><p>As imagens ficam num <b>registro</b>. O nome completo tem o formato <code>registro/usuário/repositório:tag</code>; sem tag, vale <code>latest</code>, o que é arriscado em produção, porque “latest” muda com o tempo.</p>"
  },
  {
   "t": "Primeiros comandos do Docker",
   "txt": "<pre><code>docker run hello-world            # baixa (se preciso) e roda\ndocker pull nginx:1.27             # só baixa a imagem\ndocker images                      # lista imagens locais\ndocker run -d --name web -p 8080:80 nginx   # em segundo plano, porta 8080 do host → 80 do contêiner\ndocker ps        # contêineres rodando   (docker ps -a: todos)\ndocker logs web  # saída do processo principal\ndocker exec web env   # roda um comando dentro do contêiner\ndocker stop web  # para\ndocker rm web    # remove (precisa estar parado, ou use -f)</code></pre><p>No <code>-p 8080:80</code>, o número da <b>esquerda é do hospedeiro</b> e o da <b>direita é do contêiner</b>. Dois contêineres não podem usar a mesma porta do hospedeiro ao mesmo tempo.</p>"
  }
 ],
 "termos": [
  ["Hipervisor", "Software que cria e gerencia máquinas virtuais."],
  ["Namespace", "Recurso do kernel Linux que isola o que um processo enxerga (processos, rede, arquivos)."],
  ["cgroup", "Recurso do kernel Linux que limita CPU, memória e E/S de um grupo de processos."],
  ["Imagem", "Modelo somente leitura, em camadas, usado para criar contêineres."],
  ["Tag", "Rótulo de versão de uma imagem, como 1.27 ou latest."],
  ["OCI", "Open Container Initiative: padrões abertos de imagem e execução de contêineres."]
 ],
 "ler": [
  ["Documentação oficial do Docker: visão geral", "https://docs.docker.com/get-started/docker-overview/"],
  ["Play with Docker (laboratório gratuito no navegador)", "https://labs.play-with-docker.com/"],
  ["Open Container Initiative", "https://opencontainers.org/"]
 ],
 "visuais": [
  {
   "tipo": "camadas",
   "id": "camadas-img",
   "titulo": "As camadas de uma imagem e do contêiner",
   "forma": "pilha",
   "h": 340,
   "camadas": [
    {"t": "Camada gravável do contêiner", "d": "Criada no docker run. Some quando o contêiner é removido."},
    {"t": "COPY . . (seu código)", "d": "Muda a cada alteração no código."},
    {"t": "RUN pip install (bibliotecas)", "d": "Reaproveitada do cache se o requirements.txt não mudou."},
    {"t": "Python 3.12", "d": "Camada compartilhada por todas as imagens baseadas em python:3.12."},
    {"t": "Base Debian (slim)", "d": "Sistema mínimo. Não é um kernel: o kernel é o do hospedeiro."}
   ]
  }
 ],
 "lab": {
  "intro": "Opere um Docker simulado: os comandos são os reais. Siga as missões; a saída imita a do Docker de verdade.",
  "sims": [
   {
    "tipo": "docker",
    "titulo": "Terminal Docker",
    "instr": "Sugestão: <code>docker run hello-world</code> → <code>docker run -d --name web -p 8080:80 nginx</code> → <code>curl localhost:8080</code> → <code>docker ps</code> → <code>docker logs web</code> → <code>docker stop web</code> → <code>docker rm web</code>.",
    "cfg": {"id": "dk3"}
   },
   {
    "tipo": "classificar",
    "id": "cl-vmct",
    "titulo": "Isso descreve VM, contêiner ou os dois?",
    "cats": ["Máquina virtual", "Contêiner", "Os dois"],
    "itens": [
     ["Tem kernel próprio", 0],
     ["Pode rodar Windows num servidor Linux", 0],
     ["Compartilha o kernel do hospedeiro", 1],
     ["Isolado por namespaces e limitado por cgroups", 1],
     ["Inicia em menos de um segundo e pesa megabytes", 1],
     ["Criado por um hipervisor como KVM ou ESXi", 0],
     ["Permite rodar várias aplicações isoladas no mesmo hardware", 2],
     ["Pode ser criado a partir de um modelo (imagem)", 2]
    ]
   },
   {
    "tipo": "classificar",
    "id": "cl-hip",
    "titulo": "Hipervisor tipo 1 ou tipo 2?",
    "cats": ["Tipo 1 (bare-metal)", "Tipo 2 (hospedado)"],
    "itens": [
     ["VMware ESXi", 0],
     ["Microsoft Hyper-V", 0],
     ["KVM", 0],
     ["Xen", 0],
     ["Oracle VirtualBox", 1],
     ["VMware Workstation", 1],
     ["Parallels Desktop", 1]
    ]
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Rode seu primeiro contêiner (docker run)", "ev": "dk3:run"},
   {"id": "m2", "t": "Publique uma porta e acesse com curl", "ev": "dk3:curl"},
   {"id": "m3", "t": "Liste os contêineres com docker ps", "ev": "dk3:ps"},
   {"id": "m4", "t": "Leia os logs de um contêiner", "ev": "dk3:logs"},
   {"id": "m5", "t": "Remova um contêiner (docker rm)", "ev": "dk3:rm"},
   {"id": "m6", "t": "Classifique VM × contêiner", "ev": "vis:cl-vmct"}
  ],
  "guiados": [
   {
    "titulo": "Portas e conflitos",
    "txt": "<p>Você rodou <code>docker run -d -p 8080:80 nginx</code>.</p>",
    "passos": [
     {"p": "Em que porta do seu computador você acessa o nginx?", "r": 8080, "dica": "O número da esquerda é do hospedeiro.", "expl": "localhost:8080 → porta 80 dentro do contêiner."},
     {"p": "Um segundo nginx pode usar a porta 80 interna. Qual porta do hospedeiro ele NÃO pode usar?", "r": 8080, "dica": "A que já está ocupada.", "expl": "Cada porta do hospedeiro só pode ser publicada uma vez; use, por exemplo, -p 8081:80."}
    ]
   }
  ]
 },
 "fc": [
  ["Hipervisor tipo 1?", "Roda direto no hardware (bare-metal): ESXi, Hyper-V, KVM, Xen."],
  ["Hipervisor tipo 2?", "Roda como programa sobre um SO: VirtualBox, VMware Workstation."],
  ["Paravirtualização?", "O SO convidado é modificado para cooperar com o hipervisor, ganhando desempenho."],
  ["Por que o contêiner é mais leve que a VM?", "Porque não carrega um SO completo: compartilha o kernel do hospedeiro."],
  ["Namespaces fazem o quê?", "Isolam o que o processo enxerga (PIDs, rede, sistema de arquivos, usuários)."],
  ["cgroups fazem o quê?", "Limitam os recursos (CPU, memória, E/S) que os processos podem usar."],
  ["Imagem × contêiner?", "Imagem é o modelo somente leitura; contêiner é a instância em execução, com camada gravável."],
  ["O que acontece com arquivos gravados no contêiner quando ele é removido?", "Somem: use volumes para dados persistentes."],
  ["O que significa -p 8080:80?", "Porta 8080 do hospedeiro encaminhada para a porta 80 do contêiner."],
  ["docker ps × docker ps -a?", "ps lista os que estão rodando; -a inclui os parados."],
  ["Por que evitar a tag latest em produção?", "Porque ela muda com o tempo, e o mesmo comando pode baixar versões diferentes."],
  ["O que é a OCI?", "A iniciativa que padroniza formatos de imagem e execução de contêineres."]
 ],
 "vf": [
  ["VirtualBox é um hipervisor tipo 1.", false, "É tipo 2: roda sobre um sistema operacional."],
  ["Contêineres Linux compartilham o kernel do sistema hospedeiro.", true, "Por isso são leves."],
  ["Uma VM costuma iniciar mais rápido que um contêiner.", false, "O contêiner inicia em segundos; a VM precisa dar boot num SO."],
  ["cgroups limitam o uso de CPU e memória de um contêiner.", true, "Namespaces isolam; cgroups limitam."],
  ["Uma imagem Docker pode ser alterada diretamente enquanto o contêiner roda.", false, "A imagem é somente leitura; as mudanças vão para a camada gravável do contêiner."],
  ["Camadas iguais podem ser reaproveitadas entre imagens.", true, "É o cache de camadas."],
  ["Remover um contêiner apaga os dados gravados na camada dele.", true, "Por isso existem volumes."],
  ["Dois contêineres podem publicar a mesma porta do hospedeiro ao mesmo tempo.", false, "A porta do hospedeiro fica ocupada pelo primeiro."],
  ["docker rm remove um contêiner em execução sem nenhuma opção extra.", false, "É preciso parar antes ou usar -f."],
  ["No Windows, o Docker Desktop usa uma VM Linux para rodar contêineres Linux.", true, "Contêineres Linux precisam de um kernel Linux."],
  ["Um contêiner continua rodando mesmo depois que o processo principal termina.", false, "O contêiner vive enquanto o processo principal estiver ativo."],
  ["Intel VT-x e AMD-V são extensões de hardware que ajudam a virtualização.", true, "Melhoram desempenho e segurança das VMs."]
 ],
 "caderno": [
  ["Monte um quadro comparando VM e contêiner em 5 critérios.", "Kernel, tamanho, tempo de início, isolamento e uso típico (ver lição 2)."],
  ["Explique a diferença entre namespaces e cgroups.", "Namespaces: isolamento da visão (o que o processo vê). cgroups: limite de recursos (quanto o processo usa)."],
  ["Escreva o comando para rodar o nginx em segundo plano, chamado site, na porta 9000 do host.", "docker run -d --name site -p 9000:80 nginx"],
  ["Qual a sequência para atualizar o contêiner site para uma nova imagem?", "docker pull nginx:NOVA → docker stop site → docker rm site → docker run ... com a nova tag."],
  ["Por que se diz que contêineres resolvem o “na minha máquina funciona”?", "Porque a imagem leva a aplicação com todas as dependências; roda igual em qualquer lugar com um motor de contêiner."],
  ["Explique imagem em camadas com um exemplo.", "Base Debian + Python + bibliotecas + código; só a camada que mudou é refeita."],
  ["Quando preferir uma VM a um contêiner?", "Para rodar outro sistema operacional, exigir isolamento forte (multiusuário hostil) ou softwares que precisam de kernel próprio."],
  ["O que é um registro de imagens? Dê dois exemplos.", "Repositório de imagens: Docker Hub, GitHub Container Registry, Amazon ECR, Azure Container Registry."],
  ["Diferencie virtualização total e paravirtualização.", "Na total o convidado não é modificado; na para, ele é adaptado para conversar com o hipervisor."],
  ["O que mostra docker logs?", "A saída (stdout e stderr) do processo principal do contêiner."]
 ],
 "pbl": [
  {
   "titulo": "Laboratório de redes com pouca RAM",
   "cenario": "<p>O laboratório tem 20 computadores com 8 GB de RAM. O professor quer que cada aluno rode um servidor web, um banco e um cache para praticar, ao mesmo tempo.</p>",
   "passos": [
    ["Três VMs por aluno cabem?", "Dificilmente: cada VM com SO completo consome GBs."],
    ["Qual alternativa?", "Contêineres: nginx, postgres e redis juntos usam poucas centenas de MB."],
    ["Qual a limitação da escolha?", "Todos precisam de kernel Linux; para praticar Windows Server ainda seria preciso VM."]
   ]
  },
  {
   "titulo": "Os dados sumiram",
   "cenario": "<p>Um aluno rodou um banco PostgreSQL em contêiner, cadastrou dados e depois removeu o contêiner para atualizar a versão. Os dados desapareceram.</p>",
   "passos": [
    ["Por que os dados sumiram?", "Estavam na camada gravável do contêiner, apagada com o docker rm."],
    ["O que ele deveria ter feito?", "Usar um volume: -v dados:/var/lib/postgresql/data."],
    ["E para ter uma cópia de segurança?", "Fazer backup do volume ou um dump do banco (pg_dump) regularmente."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Tipo 1 (bare-metal) e tipo 2 (hospedado).", "VM = SO completo; contêiner = processo isolado que compartilha o kernel.", "Imagem (somente leitura, camadas) → contêiner (+ camada gravável).", "Ciclo: pull → run → ps/logs/exec → stop → rm."]}
 ],
 "glossario": [
  ["VDI", "Infraestrutura de desktops virtuais."],
  ["Docker Hub", "Registro público de imagens mantido pela Docker."]
 ]
});
