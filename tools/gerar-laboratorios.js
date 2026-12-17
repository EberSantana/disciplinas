/* Gera laboratorios/index.html: só os ambientes dedicados de laboratório (os simuladores ficam dentro das disciplinas).
   Uso: node tools/gerar-laboratorios.js */
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
const ESC = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const DED = [
  ["../../PyNetSec/", "PyNetSec", "50 missões · Python, Redes, Linux e Segurança", "Missões práticas no navegador: Python, terminal Linux, redes e segurança, com o seu progresso individual."],
  ["../laboratorio-3d/eletronica-basica/", "Eletrônica Básica 3D", "Curso em 3D · 16 módulos + Oficina + Placas", "Componentes em 3D, Oficina de aparelhos e Bancada de Placas com multímetro e câmera térmica, com caderno, flashcards, V ou F e PBL."],
  ["../laboratorio-3d/modelo-osi-3d.html", "Modelo OSI em 3D", "Redes em 3D · 7 camadas + quiz", "Clique em cada camada, veja o pacote ser encapsulado e desencapsulado e teste-se no quiz."],
  ["../laboratorio-3d/esp32-lab-3d.html", "ESP32 Lab 3D", "Placa em 3D", "Gire a placa, monte o circuito e programe o ESP32 direto no navegador."],
  ["../laboratorio-3d/microbit-lab-3d.html", "micro:bit Lab 3D", "Placa em 3D", "Explore o micro:bit em 3D e rode o seu código no simulador."],
  ["https://learn-arduino-red.vercel.app/pt/", "Aprenda Arduino em 3D", "Placa em 3D · site externo", "Aprenda Arduino montando o circuito em 3D."],
  ["https://learn-esp32.vercel.app/", "Aprenda ESP32 em 3D", "Placa em 3D · site externo", "Roteiro de estudo do ESP32 em 3D."],
];
const vm = require("vm"), ctxExt = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(raiz, "labs-externos.js"), "utf8"), ctxExt);
const EXT = ctxExt.window.LABS_EXT || [];
const cardsExt = EXT.map(([k, t, h, m, p]) => `    <a class="card" href="${ESC(h)}" target="_blank" rel="noopener" data-vis="${ESC(k)}" hidden>\n      <span class="meta">${ESC(m)}</span>\n      <h2>${ESC(t)}</h2>\n      <p>${ESC(p)}</p>\n      <span class="go">Abrir em nova aba ↗</span>\n    </a>`).join("\n");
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
  <section id="ext-sec" hidden>
  <h2 class="sec" style="margin:28px 0 4px">Laboratórios externos</h2>
  <p style="margin:0 0 12px">Sites de outros autores, liberados pelo professor. Nos que estão em inglês, use a tradução do navegador se precisar.</p>
  <div class="grid">
${cardsExt}
  </div>
  </section>
  <footer>Prof. Eber Santana · IFS Campus Tobias Barreto. O progresso fica salvo no navegador do aparelho que você usar.</footer>
</div></main>
<script src="../config.js"></script>
<script src="../progresso-turma.js"></script>
<script>
/* Laboratórios externos: mostra só os que o professor liberou para a turma (painel > Liberar conteúdo). */
(function () {
  function aplica() {
    var A = window.PORTAL_ALUNO, n = 0;
    Array.prototype.forEach.call(document.querySelectorAll("[data-vis]"), function (c) {
      var r = A && A.regra ? A.regra(c.getAttribute("data-vis")) : "o";
      c.hidden = r !== "v"; if (!c.hidden) n++;
    });
    var s = document.getElementById("ext-sec"); if (s) s.hidden = !n;
  }
  aplica();
  window.addEventListener("visib:mudou", aplica);
  window.addEventListener("pageshow", aplica);
})();
</script>
<script src="../acessibilidade.js" defer></script>
</body>
</html>
`;
fs.writeFileSync(path.join(raiz, "laboratorios", "index.html"), html);
console.log("laboratorios/index.html:", DED.length, "laboratórios");
