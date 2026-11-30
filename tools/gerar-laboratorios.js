/* Gera laboratorios/index.html: reúne todos os laboratórios (dedicados + simuladores das disciplinas).
   Uso: node tools/gerar-laboratorios.js */
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
const ESC = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const EXCLUI = ["cenarios", "classificar", "linha"]; /* quizzes e linhas do tempo não são laboratórios */
const TIPO = { python: "Python", sql: "SQL", docker: "Docker", k8s: "Kubernetes", cpm: "Gestão", planilha: "Planilha", fluxo: "Fluxo", html: "HTML/CSS", git: "Git", dadosinfo: "Dados", perceptron: "IA", tokens: "IA", blockchain: "Blockchain", bases: "Bits", atalhos: "Atalhos", senha: "Senhas", cpu: "CPU", substituicao: "Memória", ipv4: "Redes", cmd: "Prompt", cifra: "Criptografia", hash: "Criptografia", multiprog: "Sistemas operacionais", estados: "Sistemas operacionais", corrida: "Sistemas operacionais", spool: "Sistemas operacionais", escalonamento: "Sistemas operacionais", alocacao: "Memória", paginacao: "Memória", terminal: "Linux", rastreio: "Teste de mesa", risco: "Riscos" };
const ORDEM = ["algoritmos-logica-python", "programacao-1", "programacao-web", "construcao-de-sites-1", "engenharia-de-software", "banco-de-dados", "redes-de-computadores", "projeto-de-redes", "seguranca-da-informacao", "sistemas-operacionais", "organizacao-de-computadores", "informatica-basica", "fundamentos-de-sistemas-de-informacao", "cloud-devops-containers", "governanca-gestao-projetos-ti", "lgpd-ti-publica-contratacoes", "ia-tecnologias-emergentes"];
const grupos = [];
for (const d of ORDEM) {
  const dd = path.join(raiz, d, "dados"); if (!fs.existsSync(dd)) continue;
  let nome = d; try { nome = JSON.parse(fs.readFileSync(path.join(raiz, d, "disciplina.json"), "utf8")).nome || d; } catch (e) {}
  const itens = [];
  for (const f of fs.readdirSync(dd).filter(x => /^m\d+\.js$/.test(x)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))) {
    let M; global.FSI = { modulo: m => { M = m; } };
    try { eval(fs.readFileSync(path.join(dd, f), "utf8")); } catch (e) { continue; }
    ((M.lab && M.lab.sims) || []).forEach(s => { if (!EXCLUI.includes(s.tipo)) itens.push({ n: M.n, mod: M.nome, tipo: TIPO[s.tipo] || s.tipo, t: s.titulo || M.nome }); });
  }
  if (itens.length) grupos.push({ d, nome, itens });
}
const total = grupos.reduce((a, g) => a + g.itens.length, 0);
const DED = [
  ["../../PyNetSec/", "PyNetSec", "50 missões · Python, Redes, Linux e Segurança", "Missões práticas no navegador: Python, terminal Linux, redes e segurança, com o seu progresso individual."],
  ["../laboratorio-3d/esp32-lab-3d.html", "ESP32 Lab 3D", "Placa em 3D", "Gire a placa, monte o circuito e programe o ESP32 direto no navegador."],
  ["../laboratorio-3d/microbit-lab-3d.html", "micro:bit Lab 3D", "Placa em 3D", "Explore o micro:bit em 3D e rode o seu código no simulador."],
  ["https://learn-arduino-red.vercel.app/pt/", "Aprenda Arduino em 3D", "Placa em 3D · site externo", "Aprenda Arduino montando o circuito em 3D."],
  ["https://learn-esp32.vercel.app/", "Aprenda ESP32 em 3D", "Placa em 3D · site externo", "Roteiro de estudo do ESP32 em 3D."],
];
const cardsDed = DED.map(([h, t, m, p]) => `    <a class="card" href="${h}">\n      <span class="meta">${ESC(m)}</span>\n      <h2>${ESC(t)}</h2>\n      <p>${ESC(p)}</p>\n      <span class="go">Abrir →</span>\n    </a>`).join("\n");
const blocos = grupos.map(g => `  <details class="grp" data-g>\n    <summary><span>${ESC(g.nome)}</span><small>${g.itens.length} ${g.itens.length === 1 ? "laboratório" : "laboratórios"}</small></summary>\n    <ul>\n${g.itens.map(i => `      <li data-b="${ESC((g.nome + " " + i.t + " " + i.tipo + " " + i.mod).toLowerCase())}"><a href="../${g.d}/modulo-${i.n}.html"><b>${ESC(i.t)}</b><span class="tp">${ESC(i.tipo)}</span><small>Módulo ${i.n} · ${ESC(i.mod)}</small></a></li>`).join("\n")}\n    </ul>\n  </details>`).join("\n");
const modelo = fs.readFileSync(path.join(raiz, "recursos-de-aula", "index.html"), "utf8");
const topo = modelo.slice(0, modelo.indexOf("<header>"))
  .replace("<title>Recursos de aula</title>", "<title>Laboratórios</title>")
  .replace("Ferramentas para a sala de aula.", "Todos os laboratórios do portal: simuladores, consoles e placas em 3D para praticar no navegador.")
  .replace("</style>", ".grp{background:var(--panel);border:1px solid var(--line);border-radius:12px;margin:0 0 10px}.grp summary{cursor:pointer;padding:14px 18px;display:flex;justify-content:space-between;gap:12px;font-weight:600;font-size:18px}.grp summary small{color:var(--muted);font-weight:400}.grp ul{list-style:none;margin:0;padding:0 12px 12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}.grp li a{display:flex;flex-direction:column;gap:2px;border:1px solid var(--line);border-radius:10px;padding:10px 12px;text-decoration:none;color:inherit;height:100%}.grp li a:hover,.grp li a:focus-visible{border-color:var(--accent);outline:none}.grp li .tp{font-family:\"JetBrains Mono\",monospace;font-size:11.5px;color:var(--accent)}.grp li small{color:var(--muted)}#q{width:100%;max-width:460px;font:inherit;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);margin:6px 0 14px}</style>");
const html = topo + `<header><div class="wrap"><a class="back" href="../">← Todas as disciplinas</a>
  <span class="eyebrow">Praticar no navegador</span>
  <h1>Laboratórios</h1>
  <p>Todos os laboratórios do portal num só lugar: ${DED.length} ambientes dedicados e ${total} simuladores e consoles espalhados pelas disciplinas.</p>
</div></header>
<main><div class="wrap">
  <h2 class="sec">Ambientes dedicados</h2>
  <div class="grid">
${cardsDed}
  </div>
  <h2 class="sec" style="margin-top:28px">Laboratórios das disciplinas</h2>
  <label for="q" class="meta">Filtrar por nome, tipo ou disciplina</label><br>
  <input id="q" type="search" autocomplete="off" placeholder="Ex.: SQL, Docker, terminal, planilha…">
  <p id="vazio" class="meta" hidden>Nenhum laboratório encontrado.</p>
${blocos}
  <footer>Prof. Eber Santana · IFS Campus Tobias Barreto. O progresso fica salvo no navegador do aparelho que você usar.</footer>
</div></main>
<script>
(function () {
  var q = document.getElementById("q"), gs = [].slice.call(document.querySelectorAll("[data-g]")), vz = document.getElementById("vazio");
  q.addEventListener("input", function () {
    var t = q.value.trim().toLowerCase(), alguma = false;
    gs.forEach(function (g) { var n = 0; [].forEach.call(g.querySelectorAll("li"), function (li) { var ok = !t || li.getAttribute("data-b").indexOf(t) >= 0; li.hidden = !ok; if (ok) n++; }); g.hidden = !n; if (t && n) g.open = true; if (!t) g.open = false; if (n) alguma = true; });
    vz.hidden = alguma;
  });
})();
</script>
<script src="../config.js"></script>
<script src="../progresso-turma.js"></script>
<script src="../acessibilidade.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(raiz, "laboratorios", "index.html"), html);
console.log("laboratorios/index.html:", DED.length, "dedicados +", total, "em", grupos.length, "disciplinas");
