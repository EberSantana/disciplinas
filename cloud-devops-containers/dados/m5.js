FSI.modulo({
 "n": 5,
 "unidade": "Unidade 3",
 "nome": "Orquestração com Kubernetes",
 "titulo": "Cluster, pods, deployments, services, autocura, rolling update e autoescala",
 "duracao": "10 h",
 "resumoCurto": "Por que orquestrar contêineres, a arquitetura do cluster Kubernetes (control plane e nós), os principais objetos (pod, ReplicaSet, deployment, service, ConfigMap, Secret, namespace), o modelo declarativo, autocura, atualizações sem parada e autoescala.",
 "analogia": {
  "titulo": "O maestro e a orquestra",
  "txt": "<p>Um músico sozinho (um contêiner) toca bem. Com cem músicos, alguém precisa dizer quem toca, onde senta e quem substitui quem passou mal. Esse é o <b>orquestrador</b>.</p><p>No Kubernetes você não diz “ponha um violino na cadeira 3”. Você declara: “quero sempre <b>três violinos</b> tocando esta partitura”. O maestro observa o tempo todo e corrige qualquer diferença entre o que você pediu e o que está acontecendo: se um sai, ele chama outro.</p>"
 },
 "chave": [
  "<b>Kubernetes (K8s)</b>: orquestrador de contêineres de código aberto, mantido pela CNCF, criado a partir da experiência do Google.",
  "<b>Control plane</b>: kube-apiserver (porta de entrada), etcd (banco do estado), kube-scheduler (escolhe o nó) e controller-manager (os laços de controle).",
  "Em cada <b>nó</b>: kubelet (agente), runtime de contêiner (containerd, CRI-O) e kube-proxy (regras de rede).",
  "<b>Pod</b>: menor unidade; um ou mais contêineres que compartilham IP e volumes. Pods são descartáveis.",
  "<b>Deployment</b> gerencia <b>ReplicaSets</b>, que mantêm N réplicas de um pod: autocura e rolling update.",
  "<b>Service</b>: endereço estável que balanceia entre os pods. Tipos: ClusterIP (interno), NodePort, LoadBalancer. <b>Ingress</b>: roteamento HTTP por domínio e caminho.",
  "<b>ConfigMap</b> (configuração) e <b>Secret</b> (dados sensíveis); <b>namespace</b> separa ambientes ou equipes.",
  "<b>Declarativo</b>: você descreve o estado desejado em YAML (<code>kubectl apply -f</code>) e os controladores reconciliam. <b>HPA</b> escala pods pela métrica (ex.: CPU)."
 ],
 "objetivos": [
  "Descrever a <b>arquitetura</b> do cluster.",
  "Usar <b>pods, deployments e services</b> com o kubectl.",
  "Demonstrar <b>autocura, escala e rolling update</b>.",
  "Configurar <b>autoescala</b> (HPA) e explicar o modelo declarativo."
 ],
 "licoes": [
  {
   "t": "Por que orquestrar",
   "txt": "<p>Rodar 3 contêineres à mão é fácil. Rodar 300, em 20 servidores, com atualizações diárias, é outra história. Um orquestrador resolve:</p><ul><li><b>agendamento</b>: em qual servidor cada contêiner roda, conforme CPU e memória livres;</li><li><b>autocura</b>: recriar o que morreu e tirar do ar o que não responde;</li><li><b>escala</b>: aumentar e reduzir réplicas, inclusive automaticamente;</li><li><b>descoberta de serviço e balanceamento</b>: um nome estável para um grupo de contêineres que muda o tempo todo;</li><li><b>atualizações sem parada</b> e <b>rollback</b>;</li><li><b>configuração e segredos</b> separados da imagem.</li></ul><p>O Kubernetes é o padrão de mercado. Os provedores oferecem versões gerenciadas: Amazon EKS, Azure AKS e Google GKE. Para estudar: minikube, kind, k3s ou o Killercoda no navegador.</p>"
  },
  {
   "t": "A arquitetura do cluster",
   "txt": "<p>O <b>control plane</b> é o cérebro:</p><ul><li><b>kube-apiserver</b>: tudo passa por ele, inclusive o kubectl;</li><li><b>etcd</b>: banco chave-valor com o estado do cluster (faça backup dele!);</li><li><b>kube-scheduler</b>: decide em que nó cada pod novo vai rodar;</li><li><b>kube-controller-manager</b>: roda os laços de controle (o de réplicas, o de nós…).</li></ul><p>Os <b>nós de trabalho</b> rodam as aplicações: o <b>kubelet</b> recebe ordens e garante que os pods do nó estão rodando; o <b>runtime</b> (containerd) executa os contêineres; o <b>kube-proxy</b> cuida das regras de rede dos services.</p>",
   "pense": "o que acontece com os pods que já estavam rodando se o kube-scheduler parar por alguns minutos?"
  },
  {
   "t": "Pod, Deployment e Service",
   "txt": "<p>Um <b>pod</b> recebe um IP próprio, mas é descartável: quando morre, outro é criado com outro IP. Por isso ninguém acessa pods diretamente. Usa-se um <b>Service</b>, que escolhe os pods por <b>rótulos (labels)</b> e oferece um nome e um IP estáveis.</p><pre><code>apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web\nspec:\n  replicas: 3\n  selector:\n    matchLabels: {app: web}\n  template:\n    metadata:\n      labels: {app: web}\n    spec:\n      containers:\n      - name: nginx\n        image: nginx:1.27\n        ports: [{containerPort: 80}]\n        resources:\n          requests: {cpu: 100m, memory: 64Mi}\n          limits: {cpu: 500m, memory: 128Mi}</code></pre><p>Com <code>kubectl apply -f web.yaml</code>, o Deployment cria um ReplicaSet que mantém 3 pods. <code>requests</code> ajudam o scheduler a escolher o nó; <code>limits</code> impõem o teto (via cgroups). Para checar a saúde, use <b>probes</b>: <i>liveness</i> (reinicia se travou) e <i>readiness</i> (só recebe tráfego quando está pronto).</p>"
  },
  {
   "t": "Autocura, rolling update e HPA",
   "txt": "<ul><li><b>Autocura:</b> apagou um pod ou um nó caiu? O ReplicaSet percebe que há menos réplicas que o desejado e cria outras nos nós saudáveis.</li><li><b>Rolling update:</b> ao trocar a imagem (<code>kubectl set image</code> ou novo YAML), pods novos sobem aos poucos e os antigos saem, sem derrubar o serviço. Deu errado? <code>kubectl rollout undo</code>.</li><li><b>Escala manual:</b> <code>kubectl scale deployment web --replicas=5</code>.</li><li><b>HPA</b> (Horizontal Pod Autoscaler): ajusta as réplicas para manter uma métrica no alvo, ex.: CPU média em 50%. Já o <b>cluster autoscaler</b> adiciona nós quando os pods não cabem mais.</li></ul><p>Tudo isso nasce da mesma ideia: <b>laços de reconciliação</b> que comparam o estado desejado com o estado atual e agem para eliminar a diferença.</p>"
  }
 ],
 "termos": [
  ["Control plane", "Conjunto de componentes que gerencia o cluster."],
  ["etcd", "Banco chave-valor que guarda o estado do cluster."],
  ["Pod", "Menor unidade do Kubernetes: um ou mais contêineres juntos."],
  ["ReplicaSet", "Mantém um número fixo de pods iguais."],
  ["Service", "Endereço estável que balanceia entre pods selecionados por rótulos."],
  ["HPA", "Horizontal Pod Autoscaler: ajusta réplicas conforme métricas."]
 ],
 "ler": [
  ["Documentação do Kubernetes em português: conceitos", "https://kubernetes.io/pt-br/docs/concepts/"],
  ["Tutorial interativo: Kubernetes básico", "https://kubernetes.io/pt-br/docs/tutorials/kubernetes-basics/"],
  ["Killercoda: cenários gratuitos de Kubernetes", "https://killercoda.com/playgrounds"]
 ],
 "visuais": [
  {
   "tipo": "rede",
   "id": "k8s-arq",
   "titulo": "Arquitetura do Kubernetes (clique em cada componente)",
   "h": 380,
   "nos": [
    {"id": "kc", "x": 80, "y": 190, "t": "kubectl", "d": "Cliente de linha de comando. Envia pedidos ao API server."},
    {"id": "api", "x": 260, "y": 190, "t": "kube-apiserver", "d": "Porta de entrada do cluster. Valida e grava o estado no etcd."},
    {"id": "etcd", "x": 260, "y": 60, "t": "etcd", "d": "Banco chave-valor com todo o estado desejado e atual."},
    {"id": "sch", "x": 260, "y": 320, "t": "scheduler", "d": "Escolhe o nó de cada pod novo conforme recursos e regras."},
    {"id": "cm", "x": 440, "y": 60, "t": "controller-\nmanager", "d": "Laços de controle: réplicas, nós, endpoints…"},
    {"id": "n1", "x": 560, "y": 190, "t": "Nó: kubelet\n+ containerd", "d": "O kubelet garante que os pods designados ao nó estão rodando."},
    {"id": "kp", "x": 560, "y": 320, "t": "kube-proxy", "d": "Mantém as regras de rede que fazem os services funcionarem."}
   ],
   "liga": [["kc", "api"], ["api", "etcd"], ["api", "sch"], ["api", "cm"], ["api", "n1"], ["n1", "kp"]]
  }
 ],
 "lab": {
  "intro": "Um cluster de três nós simulado. Os quadradinhos são pods; a cor mostra o estado. Use os comandos e os botões para provocar falhas e carga.",
  "sims": [
   {
    "tipo": "k8s",
    "titulo": "Cluster Kubernetes simulado",
    "instr": "Roteiro: crie o deployment → get pods → delete um pod (veja a autocura) → scale para 6 → expose → set image para nginx:1.27 (rolling update) → autoscale e aumente a carga → derrube o nó 2.",
    "cfg": {"id": "k8"}
   },
   {
    "tipo": "classificar",
    "id": "cl-k8s",
    "titulo": "Qual objeto ou componente resolve?",
    "cats": ["Deployment", "Service", "ConfigMap/Secret", "Control plane"],
    "itens": [
     ["Manter sempre 4 réplicas e atualizar sem parada", 0],
     ["Voltar para a versão anterior da imagem", 0],
     ["Dar um nome estável ao grupo de pods do back-end", 1],
     ["Expor a aplicação com IP externo do provedor", 1],
     ["Guardar a URL da API fora da imagem", 2],
     ["Guardar a senha do banco", 2],
     ["Escolher em que nó o pod vai rodar", 3],
     ["Armazenar o estado do cluster", 3]
    ]
   },
   {
    "tipo": "cenarios",
    "titulo": "Diagnóstico no cluster",
    "cfg": {
     "id": "dg",
     "rotulo": "Sintoma",
     "itens": [
      {"t": "Os pods ficam em Pending e nunca rodam.", "ops": [["Nenhum nó tem CPU/memória livres para os requests (ou os nós estão fora)", true, "O scheduler não acha nó: reduza requests, libere recursos ou adicione nós."], ["A imagem não existe", false, "Isso daria ErrImagePull/ImagePullBackOff."], ["O Service está errado", false, "Service não impede o pod de ser agendado."]]},
      {"t": "O pod aparece como ImagePullBackOff.", "ops": [["O nome ou a tag da imagem está errado, ou falta acesso ao registro", true, "Corrija a imagem ou as credenciais do registro."], ["Falta memória", false, "Isso daria OOMKilled ou Pending."], ["O namespace foi apagado", false, "Aí o pod não existiria."]]},
      {"t": "O pod reinicia sem parar, com status CrashLoopBackOff.", "ops": [["O processo do contêiner termina com erro logo após iniciar", true, "Veja kubectl logs (e --previous) para descobrir o erro."], ["O Service não tem porta", false, "Não reinicia pods."], ["O cluster está sem nós", false, "Daria Pending."]]},
      {"t": "Os pods estão Running, mas o Service não entrega tráfego a nenhum deles.", "ops": [["O seletor do Service não bate com os labels dos pods", true, "Confira selector × labels; sem casamento, o Service fica sem endpoints."], ["A imagem está errada", false, "Os pods estão rodando."], ["Falta HPA", false, "HPA só ajusta réplicas."]]}
     ]
    }
   }
  ],
  "missoes": [
   {"id": "m1", "t": "Crie um deployment", "ev": "k8:create"},
   {"id": "m2", "t": "Apague um pod e veja a autocura", "ev": "k8:heal"},
   {"id": "m3", "t": "Escale o deployment", "ev": "k8:scale"},
   {"id": "m4", "t": "Exponha com um Service", "ev": "k8:expose"},
   {"id": "m5", "t": "Faça um rolling update até o fim", "ev": "k8:rollout"},
   {"id": "m6", "t": "Faça o HPA aumentar as réplicas", "ev": "k8:hpa"},
   {"id": "m7", "t": "Derrube um nó com pods e veja a recriação", "ev": "k8:nodefail"}
  ],
  "guiados": [
   {
    "titulo": "Quantas réplicas o HPA quer?",
    "txt": "<p>O HPA calcula: réplicas desejadas = arredondar para cima (réplicas atuais × uso atual ÷ alvo).</p>",
    "passos": [
     {"p": "Há 4 réplicas com CPU média de 90% e alvo de 60%. Quantas réplicas o HPA vai querer?", "r": 6, "dica": "4 × 90 ÷ 60.", "expl": "4 × 1,5 = 6 réplicas."},
     {"p": "Depois a carga cai e 6 réplicas ficam com 20%. Quantas ele vai querer (alvo 60%)?", "r": 2, "dica": "6 × 20 ÷ 60.", "expl": "2 réplicas (respeitando o mínimo configurado)."}
    ]
   }
  ]
 },
 "fc": [
  ["O que é um pod?", "A menor unidade do Kubernetes: um ou mais contêineres que compartilham IP e volumes."],
  ["Função do kube-apiserver?", "Porta de entrada do cluster: recebe e valida pedidos e grava o estado no etcd."],
  ["Função do etcd?", "Guardar o estado do cluster (banco chave-valor)."],
  ["Função do kube-scheduler?", "Escolher o nó em que cada pod novo vai rodar."],
  ["Função do kubelet?", "Agente em cada nó que garante que os pods designados estão rodando."],
  ["Deployment × ReplicaSet?", "O ReplicaSet mantém N pods; o Deployment gerencia ReplicaSets para fazer rolling update e rollback."],
  ["Por que não acessar pods diretamente pelo IP?", "Porque pods são descartáveis e mudam de IP; o Service dá um endereço estável."],
  ["Tipos de Service?", "ClusterIP (interno), NodePort (porta em cada nó) e LoadBalancer (balanceador externo do provedor)."],
  ["ConfigMap × Secret?", "ConfigMap guarda configuração comum; Secret guarda dados sensíveis (base64 por padrão: ative criptografia no etcd)."],
  ["Liveness × readiness probe?", "Liveness: se falhar, reinicia o contêiner. Readiness: se falhar, o pod deixa de receber tráfego."],
  ["O que é o HPA?", "Escala o número de pods automaticamente para manter uma métrica (ex.: CPU) no alvo."],
  ["O que significa o Kubernetes ser declarativo?", "Você descreve o estado desejado e os controladores agem continuamente para alcançá-lo."]
 ],
 "vf": [
  ["O etcd guarda o estado do cluster Kubernetes.", true, "É o banco do control plane."],
  ["O kube-scheduler executa os contêineres nos nós.", false, "Ele só escolhe o nó; quem executa é o kubelet com o runtime."],
  ["Um pod pode ter mais de um contêiner.", true, "Ex.: a aplicação e um sidecar de logs."],
  ["Pods mantêm o mesmo IP para sempre, mesmo se recriados.", false, "Pods recriados recebem outro IP; por isso existe o Service."],
  ["Se um pod de um Deployment é apagado, outro é criado automaticamente.", true, "É a autocura feita pelo ReplicaSet."],
  ["O Service do tipo ClusterIP é acessível diretamente pela internet.", false, "É interno ao cluster."],
  ["kubectl rollout undo volta o Deployment para a revisão anterior.", true, "Rollback."],
  ["Secrets do Kubernetes são criptografados por padrão no etcd em qualquer instalação.", false, "Por padrão são só base64; a criptografia em repouso precisa ser configurada."],
  ["O HPA pode aumentar o número de pods quando a CPU média passa do alvo.", true, "Escala horizontal automática."],
  ["Requests e limits ajudam a controlar o uso de CPU e memória dos contêineres.", true, "Requests orientam o agendamento; limits impõem o teto."],
  ["Namespaces servem para separar recursos de equipes ou ambientes no mesmo cluster.", true, "Ex.: dev, homologação, produção."],
  ["No rolling update, todos os pods antigos são removidos antes de os novos subirem.", false, "Os novos sobem aos poucos; os antigos saem gradualmente."]
 ],
 "caderno": [
  ["Desenhe a arquitetura do Kubernetes com control plane e um nó.", "apiserver, etcd, scheduler, controller-manager; nó com kubelet, runtime e kube-proxy."],
  ["Escreva os comandos para criar o deployment api com a imagem app:1.0 e 2 réplicas, e expô-lo na porta 8080.", "kubectl create deployment api --image=app:1.0 --replicas=2; kubectl expose deployment api --port=8080"],
  ["Explique a autocura com um exemplo.", "Com replicas: 3, se um pod morre, o ReplicaSet vê 2 rodando e cria mais um."],
  ["Diferencie Deployment e Service.", "Deployment cuida de quantos pods e de qual versão; Service dá acesso estável e balanceado a eles."],
  ["Quando usar LoadBalancer e quando usar Ingress?", "LoadBalancer cria um IP externo por service; Ingress roteia vários domínios/caminhos HTTP por um único ponto de entrada."],
  ["Por que configurar requests e limits?", "Para o scheduler saber onde cabe o pod e evitar que um pod consuma o nó inteiro."],
  ["O que o readiness probe evita durante um rolling update?", "Que o tráfego chegue a pods que ainda estão iniciando."],
  ["Como descobrir por que um pod está em CrashLoopBackOff?", "kubectl logs NOME (e --previous) e kubectl describe pod NOME."],
  ["Dê três opções para estudar Kubernetes de graça.", "minikube, kind, k3s, Killercoda, Play with Kubernetes."],
  ["Explique o que é reconciliação.", "O laço que compara o estado desejado ao atual e age para eliminar a diferença, continuamente."]
 ],
 "pbl": [
  {
   "titulo": "Semana de provas sem queda",
   "cenario": "<p>O ambiente virtual de aprendizagem fica lento na semana de provas e cai quando alguém atualiza a versão no meio do dia.</p>",
   "passos": [
    ["Como lidar com o pico?", "HPA sobre o Deployment (ex.: CPU alvo 60%, mínimo 3, máximo 15) e cluster autoscaler para nós."],
    ["Como atualizar sem queda?", "Rolling update com readiness probe; rollback se as métricas piorarem."],
    ["Como dar um endereço único aos alunos?", "Service + Ingress com o domínio e HTTPS."]
   ]
  },
  {
   "titulo": "O nó que caiu",
   "cenario": "<p>Durante a noite, um dos três servidores do cluster queimou a fonte. A aplicação tinha 2 réplicas, as duas no mesmo nó.</p>",
   "passos": [
    ["O que aconteceu com o serviço?", "Ficou fora do ar até o controlador recriar os pods em outros nós."],
    ["Como evitar que as réplicas fiquem no mesmo nó?", "Regras de anti-afinidade ou topology spread constraints; e mais réplicas."],
    ["E se o nó com o único control plane cair?", "O cluster fica sem gestão: em produção, use control plane com alta disponibilidade (3 nós, etcd replicado) ou um serviço gerenciado."]
   ]
  }
 ],
 "resumo": [
  {"t": "Resumo do módulo", "itens": ["Control plane: apiserver, etcd, scheduler, controller-manager. Nós: kubelet, runtime, kube-proxy.", "Pod (descartável) → ReplicaSet (N réplicas) → Deployment (versões).", "Service dá endereço estável; Ingress roteia HTTP.", "Declarativo + reconciliação = autocura, rolling update e HPA."]}
 ],
 "glossario": [
  ["Label", "Rótulo chave-valor usado para selecionar objetos."],
  ["CNCF", "Cloud Native Computing Foundation, que mantém o Kubernetes."]
 ]
});
