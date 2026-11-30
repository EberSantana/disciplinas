/* Gera laboratorios/index.html: só os ambientes dedicados de laboratório (os simuladores ficam dentro das disciplinas).
   Uso: node tools/gerar-laboratorios.js */
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
const ESC = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const DED = [
  ["../../PyNetSec/", "PyNetSec", "50 missões · Python, Redes, Linux e Segurança", "Missões práticas no navegador: Python, terminal Linux, redes e segurança, com o seu progresso individual."],
  ["../laboratorio-3d/esp32-lab-3d.html", "ESP32 Lab 3D", "Placa em 3D", "Gire a placa, monte o circuito e programe o ESP32 direto no navegador."],
  ["../laboratorio-3d/microbit-lab-3d.html", "micro:bit Lab 3D", "Placa em 3D", "Explore o micro:bit em 3D e rode o seu código no simulador."],
  ["https://learn-arduino-red.vercel.app/pt/", "Aprenda Arduino em 3D", "Placa em 3D · site externo", "Aprenda Arduino montando o circuito em 3D."],
  ["https://learn-esp32.vercel.app/", "Aprenda ESP32 em 3D", "Placa em 3D · site externo", "Roteiro de estudo do ESP32 em 3D."],
];
const cardsDed = DED.map(([h, t, m, p]) => `    <a class="card" href="${h}">\n      <span class="meta">${ESC(m)}</span>\n      <h2>${ESC(t)}</h2>\n      <p>${ESC(p)}</p>\n      <span class="go">Abrir →</span>\n    </a>`).join("\n");
const modelo = fs.readFileSync(path.join(raiz, "recursos-de-aula", "index.html"), "utf8");
const topo = modelo.slice(0, modelo.indexOf("<header>"))
  .replace("<title>Recursos de aula</title>", "<title>Laboratórios</title>")
  .replace("Ferramentas para a sala de aula.", "Ambientes de laboratório para praticar no navegador: missões, terminal e placas em 3D.");
const html = topo + `<header><div class="wrap"><a class="back" href="../">← Todas as disciplinas</a>
  <span class="eyebrow">Praticar no navegador</span>
  <h1>Laboratórios</h1>
  <p>Ambientes de laboratório do portal: missões de Python, redes e segurança e placas em 3D para montar e programar.</p>
</div></header>
<main><div class="wrap">
  <div class="grid">
${cardsDed}
  </div>
  <footer>Prof. Eber Santana · IFS Campus Tobias Barreto. O progresso fica salvo no navegador do aparelho que você usar.</footer>
</div></main>
<script src="../config.js"></script>
<script src="../progresso-turma.js"></script>
<script src="../acessibilidade.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(raiz, "laboratorios", "index.html"), html);
console.log("laboratorios/index.html:", DED.length, "laboratórios");
