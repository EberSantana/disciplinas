{
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const app = $("#app");
const MODS = EB.mods;

/* ---------- progresso (localStorage com try/catch) ---------- */
let perfilId = "";
try { perfilId = (JSON.parse(localStorage.getItem("perfil:aluno") || "null") || {}).id || ""; } catch (e) {}
const KEY = "eb3d:progresso:v1" + (perfilId ? ":" + perfilId : "");
let P = {};
try { P = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { P = {}; }
const salvar = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const PESO = {c: 10, f: 5, v: 10, p: 50, o: 30, b: 40};
const casos = m => (m.dev ? EB.OFICINA[m.dev].casos.length : 0) + (m.placas || []).reduce((a, k) => a + EB.PLACAS[k].casos.length, 0);
const ptsCaso = m => (m.dev ? EB.OFICINA[m.dev].casos.length * 30 : 0) + (m.placas || []).reduce((a, k) => a + EB.PLACAS[k].casos.length * 40, 0);
const XPMAX = MODS.reduce((s, m) => s + m.caderno.length * 10 + m.fc.length * 5 + m.vf.length * 10 + 50 + ptsCaso(m), 0);
const xpTotal = () => Object.keys(P).filter(k => !k.startsWith("st:")).reduce((s, k) => s + (PESO[k.split("-")[1]?.[0]] || 0), 0);
function marca(k) { if (!P[k]) { P[k] = 1; salvar(); atualizaXP(); if (window.progressoMudou) window.progressoMudou(); } }
function atualizaXP() {
  const x = xpTotal();
  $("#xpTxt").textContent = x + " pontos";
  $("#xpBar").style.width = Math.min(100, x / XPMAX * 100) + "%";
}
const progMod = m => {
  const tot = m.caderno.length + m.fc.length + m.vf.length + 1 + casos(m);
  const ok = Object.keys(P).filter(k => k.startsWith("m" + m.n + "-")).length;
  return Math.round(ok / tot * 100);
};

/* ---------- módulos liberados pelo professor (painel > Liberar conteúdo, pasta "eletronica-basica") ---------- */
const PASTA = "eletronica-basica";
const hojeStr = () => { const d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
function vis(n) {
  if (/[?&]professor\b/.test(location.search)) return "v";
  try {
    const pa = JSON.parse(localStorage.getItem("perfil:aluno") || "null"), o = JSON.parse(localStorage.getItem("pt-visib") || "null");
    if (!pa || !o || o.turma !== pa.turma || !o.r) return "v";
    const v = o.r[PASTA + "#" + n];
    if (v === "o") return "o";
    if (/^\d{4}-\d{2}-\d{2}$/.test(v || "")) return hojeStr() >= v ? "v" : v;
  } catch (e) {}
  return "v";
}
const livre = n => vis(n) === "v";
const MODV = () => MODS.filter(m => livre(m.n));
window.addEventListener("visib:mudou", () => location.reload());

/* ---------- progresso para o painel da turma (progresso-turma.js) ---------- */
window.PROGRESSO_ID = "eletronica-basica-v1";
window.PROGRESSO_DADOS = () => {
  const det = {}; let feitas = 0, total = 0;
  MODS.forEach(m => { const t = m.caderno.length + m.fc.length + m.vf.length + 1 + casos(m), ok = Object.keys(P).filter(k => k.startsWith("m" + m.n + "-")).length; det["m" + m.n] = ok; feitas += ok; total += t; });
  return {feitas, total, pontos: xpTotal(), detalhe: det};
};

/* ---------- 3D: espera o módulo carregar ---------- */
const lab = fn => window.LAB ? fn(window.LAB) : window.addEventListener("lab-ready", () => fn(window.LAB), {once: true});
let pick = "resistor", pickDev = "celular", pickPlaca = "celular";

/* ---------- views ---------- */
function cardsModulos() {
  return `<div class="grade">${MODV().map(m => `
    <a class="mcard" href="#modulo-${m.n}" style="--c:${m.cor}">
      <span class="mnum">Módulo ${m.n}</span>
      <h3>${m.titulo}</h3><p>${m.sub}</p>
      <div class="mfoot"><span>${m.horas} · ${m.caderno.length + m.fc.length + m.vf.length} atividades + PBL${m.dev ? " + " + casos(m) + " chamados 3D" : ""}${m.placas ? " + " + casos(m) + " placas 3D" : ""}</span><span class="pg"><i style="width:${progMod(m)}%"></i></span></div>
    </a>`).join("")}</div>`;
}

function vInicio() {
  const nAt = MODS.reduce((s, m) => s + m.caderno.length + m.fc.length + m.vf.length, 0);
  app.innerHTML = `
  <section class="hero band">
    <div class="wrap hero-g">
      <div class="hero-txt">
        <p class="kick">Curso · Eletrônica básica</p>
        <h2>Da Lei de Ohm à placa soldada, com cada componente na palma da mão</h2>
        <p class="lead">${MODS.length} módulos com teoria direta, bancada 3D em alta definição, oficina para consertar celular, tablet, notebook e computador, calculadoras e ${nAt} atividades — caderno, flashcards, verdadeiro ou falso com justificativa e projetos PBL.</p>
        <div class="cta"><a class="btn" href="#modulo-1">Começar pelo Módulo 1</a><a class="btn sec" href="#laboratorio">Abrir a bancada 3D</a><a class="btn sec" href="#oficina">Abrir a Oficina 3D</a><a class="btn sec" href="#placas">Bancada de Placas 3D</a></div>
        <dl class="nums"><div><dt>${MODS.length}</dt><dd>módulos</dd></div><div><dt>${nAt + MODS.length}</dt><dd>atividades</dd></div><div><dt>${Object.keys(EB.OFICINA).reduce((a, k) => a + EB.OFICINA[k].casos.length, 0) + Object.keys(EB.PLACAS).reduce((a, k) => a + EB.PLACAS[k].casos.length, 0)}</dt><dd>defeitos para resolver</dd></div><div><dt>${Object.keys(EB.COMP).length + 4}</dt><dd>modelos 3D</dd></div></dl>
      </div>
      <div class="fig palco hero3d" id="hero3d"><p class="dica3d">Arraste para girar · role para aproximar</p></div>
    </div>
  </section>
  <section class="band"><div class="wrap"><h2>Trilha de módulos</h2><p class="mut">Siga na ordem: cada módulo usa o anterior. Seu progresso fica salvo neste navegador.</p>${cardsModulos()}</div></section>
  <section class="band ofi-promo"><div class="wrap ofi-pg">
    <div><p class="kick">Novo · Módulos 9 a 12</p><h2>Oficina 3D: conserte você mesmo</h2><p class="lead">Abra um celular, um tablet, um notebook e um computador em 3D, toque nas peças e resolva chamados reais — “não carrega”, “tela preta”, “sem internet”, “tela azul” — escolhendo o próximo passo como num jogo. Cada chamado vale até 3 estrelas.</p><a class="btn" href="#oficina">Entrar na Oficina</a></div>
    <div class="ofi-cards">${Object.entries(EB.OFICINA).filter(([k, d]) => livre(d.mod)).map(([k, d]) => `<a class="ofi-c" href="#oficina" data-dev="${k}"><b>${d.nome}</b><span>${d.casos.map(c => c.t).join(" · ")}</span></a>`).join("")}</div>
  </div></section>
  <section class="band"><div class="wrap ofi-pg">
    <div><p class="kick">Novo · Módulos 13 a 16</p><h2>Bancada de Placas 3D: o reparo eletrônico</h2><p class="lead">Abaixo da carcaça está a eletrônica. Energize a placa, escolha o modo do multímetro, toque nos pontos de teste, use a câmera térmica e aponte o componente com defeito: fusível aberto, capacitor em curto, conector oxidado, MOSFET queimado, capacitor estufado.</p><a class="btn" href="#placas">Entrar na Bancada</a></div>
    <div class="ofi-cards bc">${Object.entries(EB.PLACAS).filter(([k, d]) => livre(d.mod)).map(([k, d]) => `<a class="ofi-c" href="#placas" data-placa="${k}"><b>${d.nome}</b><span>${d.casos.map(c => c.t).join(" · ")}</span></a>`).join("")}</div>
  </div></section>
  <section class="band como"><div class="wrap como-g">
    <div><h2>Como estudar cada módulo</h2><ol class="passos">
      <li><b>Analogia e lições</b> — leia com o caderno aberto.</li>
      <li><b>Laboratório 3D</b> — gire o componente, ache a polaridade, teste o circuito.</li>
      <li><b>Caderno</b> — responda à mão; a resposta só aparece depois que você tenta.</li>
      <li><b>Flashcards</b> e <b>V ou F com justificativa</b> — fixe e explique.</li>
      <li><b>PBL</b> — resolva o problema real em equipe e entregue.</li></ol></div>
    <div class="credito"><h3>De onde veio a ideia</h3><p>Este curso foi inspirado no post do perfil <a href="https://www.instagram.com/p/Dgqy9N9sk2G/">@direto.ao.ponto.tec</a> sobre o <b>Atlas Visual do Técnico em Eletrônica</b> — fichas visuais de componentes, símbolos, multímetro, circuitos, fontes, placas e diagnóstico. Os temas foram organizados aqui em oito módulos com conteúdo, modelos e atividades próprios.</p></div>
  </div></section>`;
  app.querySelectorAll("[data-dev]").forEach(a => a.onclick = () => { pickDev = a.dataset.dev; });
  app.querySelectorAll("[data-placa]").forEach(a => a.onclick = () => { pickPlaca = a.dataset.placa; });
  lab(L => L.hero($("#hero3d")));
}

function vModulos() {
  app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Módulos</h2><p class="mut">Clique em um módulo para estudar. A barra mostra o quanto você já fez.</p>${cardsModulos()}</div></section>`;
}

function vModulo(n) {
  const m = MODS.find(x => x.n === n); if (!m) return vInicio();
  if (!livre(n)) { const v = vis(n); app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Módulo ${n} ainda não liberado</h2><p class="lead">${v === "o" ? "O professor ainda não liberou este módulo para a sua turma." : "Este módulo abre em <b>" + v.slice(8, 10) + "/" + v.slice(5, 7) + "/" + v.slice(0, 4) + "</b>."} Continue pelos módulos liberados.</p><a class="btn" href="#modulos">Ver módulos liberados</a></div></section>`; return; }
  const ant = MODV().filter(x => x.n < n).pop(), prox = MODV().find(x => x.n > n);
  app.innerHTML = `
  <section class="band mhead" style="--c:${m.cor}"><div class="wrap">
    <p class="kick">Módulo ${m.n} · ${m.horas}</p><h2>${m.titulo}</h2><p class="lead">${m.sub}</p>
    <div class="chips">${m.comp.map(c => `<button class="chip ver3d" data-c="${c}">Ver em 3D: ${EB.COMP[c].nome}</button>`).join("")}${m.dev ? `<button class="chip ver3d" data-d="${m.dev}">Abrir na Oficina 3D: ${EB.OFICINA[m.dev].nome} (${casos(m)} chamados)</button>` : ""}${(m.placas || []).map(k => `<button class="chip ver3d" data-pl="${k}">Bancada 3D: ${EB.PLACAS[k].nome}</button>`).join("")}</div>
  </div></section>
  <section class="band"><div class="wrap mgrid">
    <article class="teoria">
      <div class="analog"><h3>Analogia · ${m.analogia.t}</h3>${m.analogia.h}</div>
      <h3>Ao final você vai saber</h3><ul class="obj">${m.objetivos.map(o => `<li>${o}</li>`).join("")}</ul>
      ${m.licoes.map((l, i) => `<section class="licao"><h3><span>${m.n}.${i + 1}</span> ${l.t}</h3>${l.h}</section>`).join("")}
    </article>
    <aside class="lado"><div class="sticky">
      <h3>Pontos-chave</h3><ul class="chave">${m.chave.map(c => `<li>${c}</li>`).join("")}</ul>
      <div class="pgbig"><span>Progresso do módulo</span><b id="pgm">${progMod(m)}%</b></div>
      <button class="btn sec" id="irAt">Ir para as atividades ↓</button>
    </div></aside>
  </div></section>
  <section class="band ativ" id="atividades"><div class="wrap">
    <h2>Atividades do Módulo ${m.n}</h2>
    <div class="abas" role="group" aria-label="Tipo de atividade">
      <button class="aba on" data-a="c">Caderno (${m.caderno.length})</button><button class="aba" data-a="f">Flashcards (${m.fc.length})</button><button class="aba" data-a="v">V ou F (${m.vf.length})</button><button class="aba" data-a="p">PBL</button>
    </div>
    <div id="painel"></div>
    <nav class="pn">${ant ? `<a class="btn sec" href="#modulo-${ant.n}">← Módulo ${ant.n}</a>` : "<span></span>"}${prox ? `<a class="btn" href="#modulo-${prox.n}">Módulo ${prox.n} →</a>` : `<a class="btn" href="#laboratorio">Bancada 3D →</a>`}</nav>
  </div></section>`;
  $("#irAt").onclick = () => $("#atividades").scrollIntoView({behavior: "smooth"});
  const g = $("#simbolos-grid");
  if (g) g.innerHTML = Object.keys(EB.SYM).map(k => `<figure>${EB.svgSym(k, 110)}<figcaption>${EB.SYM[k].n}</figcaption></figure>`).join("");
  app.querySelectorAll(".ver3d").forEach(b => b.onclick = () => { if (b.dataset.d) { pickDev = b.dataset.d; location.hash = "oficina"; } else if (b.dataset.pl) { pickPlaca = b.dataset.pl; location.hash = "placas"; } else { pick = b.dataset.c; location.hash = "laboratorio"; } });
  const painel = $("#painel");
  const abas = app.querySelectorAll(".aba");
  const abre = a => { abas.forEach(b => { b.classList.toggle("on", b.dataset.a === a); b.setAttribute("aria-pressed", b.dataset.a === a); }); ({c: pCaderno, f: pFlash, v: pVF, p: pPBL})[a](m, painel); };
  abas.forEach(b => b.onclick = () => abre(b.dataset.a));
  abre("c");
}
const refreshPg = m => { const e = $("#pgm"); if (e) e.textContent = progMod(m) + "%"; };

function pCaderno(m, el) {
  el.innerHTML = `<p class="mut">Escreva a resposta no caderno (ou aqui). O botão de conferir libera depois que você tenta.</p>` + m.caderno.map((q, i) => {
    const k = `m${m.n}-c${i}`;
    return `<div class="q ${P[k] ? "feito" : ""}" data-k="${k}"><p class="qt"><span>${i + 1}</span>${q.q}</p>
      <textarea rows="2" placeholder="Sua resposta…" aria-label="Sua resposta à questão ${i + 1}"></textarea>
      <div class="acoes"><button class="btn sec conf" ${P[k] ? "" : "disabled"}>${P[k] ? "Ver resposta" : "Conferir resposta"}</button></div>
      <div class="resp" hidden><b>Resposta esperada:</b> ${q.r}</div></div>`;
  }).join("");
  el.querySelectorAll(".q").forEach(d => {
    const t = $("textarea", d), b = $(".conf", d);
    t.oninput = () => { if (!P[d.dataset.k]) b.disabled = t.value.trim().length < 8; };
    b.onclick = () => { $(".resp", d).hidden = false; d.classList.add("feito"); marca(d.dataset.k); refreshPg(m); };
  });
}

function pFlash(m, el) {
  el.innerHTML = `<p class="mut">Toque no cartão para virar. Marque se já sabe ou se precisa rever.</p><div class="fcs">` + m.fc.map((f, i) => {
    const k = `m${m.n}-f${i}`;
    return `<div class="fcw ${P[k] ? "feito" : ""}" data-k="${k}"><button class="fc" aria-label="Virar cartão ${i + 1}"><span class="fr">${f.f}</span><span class="vs">${f.v}</span></button>
      <div class="fcb"><button class="chip sei">Já sei</button><button class="chip rev">Rever</button></div></div>`;
  }).join("") + "</div>";
  el.querySelectorAll(".fcw").forEach(w => {
    $(".fc", w).onclick = () => w.classList.toggle("vira");
    $(".sei", w).onclick = () => { w.classList.add("feito"); marca(w.dataset.k); refreshPg(m); };
    $(".rev", w).onclick = () => { w.classList.remove("vira"); w.classList.add("rever"); };
  });
}

function pVF(m, el) {
  el.innerHTML = `<p class="mut">Marque V ou F e escreva por quê. Só então confira — a justificativa vale tanto quanto a resposta.</p>` + m.vf.map((q, i) => {
    const k = `m${m.n}-v${i}`;
    return `<div class="q vf ${P[k] ? "feito" : ""}" data-k="${k}" data-v="${q.v}"><p class="qt"><span>${i + 1}</span>${q.a}</p>
      <div class="vfb"><button class="chip" data-r="true">Verdadeiro</button><button class="chip" data-r="false">Falso</button></div>
      <textarea rows="2" placeholder="Justifique…" aria-label="Justificativa da afirmação ${i + 1}"></textarea>
      <div class="acoes"><button class="btn sec conf" disabled>Conferir</button></div>
      <div class="resp" hidden></div></div>`;
  }).join("");
  el.querySelectorAll(".vf").forEach(d => {
    let esc_ = null; const t = $("textarea", d), b = $(".conf", d);
    const ok = () => b.disabled = !(esc_ !== null && t.value.trim().length >= 8);
    d.querySelectorAll(".vfb .chip").forEach(c => c.onclick = () => { esc_ = c.dataset.r; d.querySelectorAll(".vfb .chip").forEach(x => x.classList.toggle("on", x === c)); ok(); });
    t.oninput = ok;
    b.onclick = () => {
      const q = m.vf[+d.dataset.k.split("-v")[1]]; const certo = String(q.v) === esc_;
      const r = $(".resp", d); r.hidden = false; r.className = "resp " + (certo ? "certo" : "errado");
      r.innerHTML = `<b>${certo ? "Acertou!" : "Não foi dessa vez."}</b> A afirmação é <b>${q.v ? "verdadeira" : "falsa"}</b>. ${q.j}`;
      d.classList.add("feito"); marca(d.dataset.k); refreshPg(m);
    };
  });
}

function pPBL(m, el) {
  const p = m.pbl, k = `m${m.n}-p`;
  el.innerHTML = `<div class="pbl"><p class="kick">Aprendizagem baseada em problemas</p><h3>${p.t}</h3>
    <div class="cen"><b>Cenário.</b> ${p.cen}</div><p class="perg">${p.per}</p>
    <h4>Etapas da equipe</h4><ol class="etapas">${p.etapas.map((e, i) => `<li><label><input type="checkbox" data-i="${i}"> ${e}</label></li>`).join("")}</ol>
    <h4>Entregas</h4><ul>${p.entregas.map(e => `<li>${e}</li>`).join("")}</ul>
    <button class="btn conf" ${P[k] ? "" : "disabled"}>Ver solução de referência</button><p class="mut peq">Libera depois que a equipe marcar pelo menos 3 etapas concluídas.</p>
    <div class="resp" hidden><b>Solução de referência:</b> ${p.resp}</div></div>`;
  const b = $(".conf", el), cks = el.querySelectorAll("input[type=checkbox]");
  cks.forEach(c => c.onchange = () => { if (!P[k]) b.disabled = [...cks].filter(x => x.checked).length < 3; });
  b.onclick = () => { $(".resp", el).hidden = false; marca(k); refreshPg(m); };
}

/* ---------- Laboratório ---------- */
const CORES = [["preto", "#1b1b1b", 0], ["marrom", "#6b3a1e", 1], ["vermelho", "#c62828", 2], ["laranja", "#ef6c00", 3], ["amarelo", "#f9d71c", 4], ["verde", "#2e7d32", 5], ["azul", "#1565c0", 6], ["violeta", "#7b1fa2", 7], ["cinza", "#8d8d8d", 8], ["branco", "#f1f1f1", 9]];
const MULT = [...CORES.slice(0, 8).map(c => [c[0], c[1], 10 ** c[2]]), ["dourado", "#c9a227", 0.1], ["prateado", "#b8bcc2", 0.01]];
const TOL = [["dourado", "#c9a227", "±5%"], ["prateado", "#b8bcc2", "±10%"], ["marrom", "#6b3a1e", "±1%"], ["vermelho", "#c62828", "±2%"]];
let RB = [2, 2, 1, 0]; // 220 Ω
const fmtR = v => v >= 1e6 ? +(v / 1e6).toFixed(2) + " MΩ" : v >= 1e3 ? +(v / 1e3).toFixed(2) + " kΩ" : +v.toFixed(2) + " Ω";
const valorR = () => (CORES[RB[0]][2] * 10 + CORES[RB[1]][2]) * MULT[RB[2]][2];
const LEDS = {vermelho: [2.0, "#ff2a2a"], amarelo: [2.1, "#ffc21a"], verde: [2.2, "#2bff5a"], azul: [3.2, "#2a7bff"], branco: [3.2, "#f4f7ff"]};
const E12 = [100, 150, 220, 330, 470, 680, 1000, 2200, 4700, 10000];
let LS = {cor: "vermelho", v: 5, r: 220};
const MM = {
  off: ["OFF", "", "Multímetro desligado."],
  dcv: ["V⎓ 20", "9.42", "Correto: tensão contínua, pontas em paralelo com a bateria. Bateria nova (~9,4 V)."],
  acv: ["V~ 200", "0.0", "A bateria é corrente contínua: a escala de alternada mostra quase zero. Use V⎓."],
  ohm: ["Ω 2k", "Err", "Errado! Nunca meça resistência em algo energizado: a leitura não vale e pode danificar o ohmímetro."],
  cont: ["🔊", "Err", "Continuidade só com o circuito desligado. Aqui a bateria está fornecendo tensão."],
  a10: ["A 10", "CURTO", "PERIGO: no modo corrente o multímetro tem resistência ≈ 0 Ω. Encostar na bateria assim é um curto-circuito — queima o fusível e esquenta a bateria. Corrente se mede em série!"]
};
let MMsel = "dcv";

function ctlResistor() {
  const sel = (lista, i, lbl) => `<label>${lbl}<select data-i="${i}">${lista.map((c, j) => `<option value="${j}" ${RB[i] === j ? "selected" : ""}>${c[0]}</option>`).join("")}</select></label>`;
  return `<h4>Monte o resistor</h4><div class="selg">${sel(CORES, 0, "1ª faixa")}${sel(CORES, 1, "2ª faixa")}${sel(MULT, 2, "Multiplicador")}${sel(TOL, 3, "Tolerância")}</div><p class="leitura" id="rval"></p>`;
}
function ctlLed() {
  return `<h4>Circuito: fonte + resistor + LED</h4>
  <div class="selg"><label>Cor do LED<select id="lcor">${Object.keys(LEDS).map(c => `<option ${LS.cor === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
  <label>Resistor<select id="lr">${E12.map(r => `<option value="${r}" ${LS.r === r ? "selected" : ""}>${fmtR(r)}</option>`).join("")}<option value="0" ${LS.r === 0 ? "selected" : ""}>sem resistor (0 Ω)</option></select></label></div>
  <label class="rng">Fonte: <b id="lvv">${LS.v} V</b><input type="range" id="lv" min="1" max="12" step="0.5" value="${LS.v}"></label>
  <div class="formula" id="lcalc"></div><p class="leitura" id="lmsg"></p>`;
}
function ctlMM() {
  return `<h4>Chave seletora</h4><p class="mut peq">As pontas estão encostadas numa bateria de 9 V. Escolha o modo:</p><div class="chips">${Object.entries(MM).map(([k, v]) => `<button class="chip mm ${k === MMsel ? "on" : ""}" data-k="${k}">${v[0]}</button>`).join("")}</div><p class="leitura" id="mmsg"></p>`;
}

function vLab() {
  app.innerHTML = `<section class="band labb"><div class="wrap">
    <h2 class="tit">Bancada 3D</h2><p class="mut">Escolha um componente, gire com o dedo ou o mouse e aproxime para ver os detalhes. Resistor, LED e multímetro respondem aos controles.</p>
    <div class="labg">
      <div class="lista" role="group" aria-label="Componentes">${Object.entries(EB.COMP).map(([k, c]) => `<button class="item ${k === pick ? "on" : ""}" data-k="${k}" aria-pressed="${k === pick}">${c.nome}</button>`).join("")}</div>
      <div class="fig palco lab3d" id="lab3d"><div class="load" id="load3d">Carregando modelo 3D…</div></div>
      <div class="info" id="info"></div>
    </div></div></section>`;
  app.querySelectorAll(".item").forEach(b => b.onclick = () => { pick = b.dataset.k; app.querySelectorAll(".item").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); escolhe(); });
  lab(L => { L.lab($("#lab3d")); escolhe(); });
}
function escolhe() {
  const c = EB.COMP[pick], m = MODS.find(x => x.n === c.mod);
  $("#info").innerHTML = `<h3>${c.nome}</h3>${c.sym ? `<div class="symbox">${EB.svgSym(c.sym, 130)}<span>Símbolo</span></div>` : ""}
    <dl><dt>Para que serve</dt><dd>${c.fx}</dd><dt>Como identificar</dt><dd>${c.id}</dd><dt>Como medir/usar</dt><dd>${c.med}</dd></dl>
    <div id="ctl">${c.ctl === "resistor" ? ctlResistor() : c.ctl === "led" ? ctlLed() : c.ctl === "multimetro" ? ctlMM() : ""}</div>
    <a class="btn sec" href="#modulo-${m.n}">Estudar no Módulo ${m.n}</a>`;
  lab(L => L.show(pick));
  if (c.ctl === "resistor") { $("#ctl").querySelectorAll("select").forEach(s => s.onchange = () => { RB[+s.dataset.i] = +s.value; atuR(); }); atuR(); }
  if (c.ctl === "led") { ["lcor", "lr", "lv"].forEach(id => $("#" + id).oninput = () => { LS = {cor: $("#lcor").value, r: +$("#lr").value, v: +$("#lv").value}; atuLed(); }); atuLed(); }
  if (c.ctl === "multimetro") { app.querySelectorAll(".mm").forEach(b => b.onclick = () => { MMsel = b.dataset.k; app.querySelectorAll(".mm").forEach(x => x.classList.toggle("on", x === b)); atuMM(); }); atuMM(); }
}
function atuR() {
  const v = valorR();
  $("#rval").innerHTML = `Valor: <b>${fmtR(v)}</b> ${TOL[RB[3]][2]} <span class="mut">· (${CORES[RB[0]][2]}${CORES[RB[1]][2]} × ${MULT[RB[2]][2]})</span>`;
  lab(L => L.setResistor([CORES[RB[0]][1], CORES[RB[1]][1], MULT[RB[2]][1], TOL[RB[3]][1]]));
}
function atuLed() {
  const [vf, cor] = LEDS[LS.cor]; $("#lvv").textContent = LS.v + " V";
  const sobra = Math.max(0, LS.v - vf);
  const I = LS.v <= vf ? 0 : LS.r === 0 ? Infinity : sobra / LS.r;
  const mA = I * 1000, queimou = I > 0.03;
  $("#lcalc").innerHTML = LS.r === 0 ? `I = (${LS.v} − ${vf}) ÷ 0 Ω → sem limite!` : `I = (${LS.v} − ${vf}) ÷ ${LS.r} = ${(isFinite(mA) ? mA : 0).toFixed(1)} mA`;
  const msg = LS.v <= vf ? `A fonte (${LS.v} V) não supera a queda do LED (${vf} V): ele não acende.` : queimou ? `<span class="ruim">LED QUEIMADO!</span> Corrente acima de ~30 mA. Calcule: R = (${LS.v} − ${vf}) ÷ 0,02 = ${Math.round(sobra / 0.02)} Ω → use o comercial acima.` : mA < 3 ? "Acende bem fraquinho: corrente muito baixa." : mA <= 20 ? `<span class="bom">Ótimo!</span> Corrente na faixa segura (até 20 mA). Potência no resistor: ${(sobra * I * 1000).toFixed(0)} mW.` : "Funciona, mas acima de 20 mA: o LED aquece e dura menos.";
  $("#lmsg").innerHTML = msg;
  lab(L => L.setLed({cor, brilho: queimou ? 0 : Math.min(I / 0.02, 1.6), queimou}));
}
function atuMM() { const v = MM[MMsel]; $("#mmsg").innerHTML = (MMsel === "dcv" ? '<span class="bom">✔</span> ' : MMsel === "a10" || MMsel === "ohm" || MMsel === "cont" ? '<span class="ruim">✖</span> ' : "") + v[2]; lab(L => L.setMeter(MMsel, v[1])); }

/* ---------- Oficina 3D ---------- */
let ofiAberto = false, ofiCaso = null;
function vOficina() {
  const okD = Object.keys(EB.OFICINA).filter(k => livre(EB.OFICINA[k].mod));
  if (!okD.length) { app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Oficina 3D</h2><p class="lead">Os módulos da Oficina (9 a 12) ainda não foram liberados para a sua turma.</p></div></section>`; return; }
  if (!okD.includes(pickDev)) pickDev = okD[0];
  app.innerHTML = `<section class="band"><div class="wrap">
    <h2 class="tit">Oficina 3D</h2><p class="mut">Escolha o aparelho. Gire, toque nas peças para saber o que são e abra a vista explodida. Depois resolva os chamados escolhendo o próximo passo certo.</p>
    <div class="chips devs" role="group" aria-label="Aparelho">${Object.entries(EB.OFICINA).filter(([k, d]) => livre(d.mod)).map(([k, d]) => `<button class="chip dev ${k === pickDev ? "on" : ""}" data-k="${k}" aria-pressed="${k === pickDev}">${d.nome}</button>`).join("")}</div>
    <div class="ofg">
      <div><div class="fig palco ofi3d" id="ofi3d"><div class="load">Carregando o aparelho…</div></div>
        <div class="ofb"><button class="btn sec" id="abre">Abrir o aparelho</button><button class="btn sec" id="gira">Girar</button><span class="mut peq" id="dica">Toque numa peça para ver o que ela faz.</span></div></div>
      <div class="ofp" id="ofp"></div>
    </div></div></section>`;
  app.querySelectorAll(".dev").forEach(b => b.onclick = () => { pickDev = b.dataset.k; ofiCaso = null; app.querySelectorAll(".dev").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); carrega(); });
  $("#abre").onclick = () => { ofiAberto = !ofiAberto; $("#abre").textContent = ofiAberto ? "Fechar o aparelho" : "Abrir o aparelho"; lab(L => L.abrir(ofiAberto)); };
  let gira = false; $("#gira").onclick = () => { gira = !gira; $("#gira").textContent = gira ? "Parar de girar" : "Girar"; lab(L => L.girar(gira)); };
  lab(L => { L.oficina($("#ofi3d"), p => peca(p)); carrega(); });
}
function carrega() { ofiAberto = false; const b = $("#abre"); if (b) b.textContent = "Abrir o aparelho"; lab(L => L.aparelho(pickDev, "ok")); painelCasos(); }
function peca(p) {
  const d = EB.OFICINA[pickDev].pecas[p]; if (!d) return;
  lab(L => L.destacar(p));
  $("#dica").innerHTML = `<b>${d[0]}:</b> ${d[1]}`;
}
function painelCasos() {
  const D = EB.OFICINA[pickDev], m = MODS.find(x => x.n === D.mod);
  $("#ofp").innerHTML = `<h3>Chamados · ${D.nome}</h3><p class="mut peq">Cada chamado vale até 3 estrelas. Errou? Você perde uma estrela, lê a explicação e tenta de novo.</p>
    <div class="casos">${D.casos.map((c, i) => { const k = `m${m.n}-o${i}`, st = P["st:" + k] || 0; return `<button class="caso ${P[k] ? "feito" : ""}" data-i="${i}"><b>${c.t}</b><span>${c.sint}</span><em aria-label="${st} estrelas">${"★".repeat(st)}${"☆".repeat(3 - st)}</em></button>`; }).join("")}</div>
    <h4>Peças do ${D.nome.toLowerCase()}</h4><div class="chips">${Object.entries(D.pecas).map(([k, v]) => `<button class="chip pc" data-p="${k}">${v[0]}</button>`).join("")}</div>
    <p><a href="#modulo-${m.n}">Estudar a teoria no Módulo ${m.n}</a></p>`;
  app.querySelectorAll(".caso").forEach(b => b.onclick = () => joga(+b.dataset.i));
  app.querySelectorAll(".pc").forEach(b => b.onclick = () => peca(b.dataset.p));
}
function joga(i) {
  const D = EB.OFICINA[pickDev], c = D.casos[i], m = MODS.find(x => x.n === D.mod); let passo = 0, est = 3;
  lab(L => { L.tela(c.tela); L.destacar(""); });
  const mostra = (fb, ok) => {
    if (passo >= c.passos.length) {
      const k = `m${m.n}-o${i}`; if ((P["st:" + k] || 0) < est) { P["st:" + k] = est; salvar(); } marca(k); refreshPg(m);
      lab(L => L.tela("resolvido"));
      $("#ofp").innerHTML = `<div class="fim"><p class="kick">Chamado resolvido</p><h3>${c.t}</h3><p class="estrelas" aria-label="${est} de 3 estrelas">${"★".repeat(est)}${"☆".repeat(3 - est)}</p><p>${fb ? fb : ""}</p><p>Você ganhou <b>30 pontos</b>${est === 3 ? " e acertou tudo de primeira!" : ". Tente de novo para fazer 3 estrelas."}</p><div class="chips"><button class="btn" id="vol">Outros chamados</button><button class="btn sec" id="rep">Jogar de novo</button></div></div>`;
      $("#vol").onclick = () => { lab(L => { L.tela("ok"); L.destacar(""); }); painelCasos(); }; $("#rep").onclick = () => joga(i);
      return;
    }
    const s = c.passos[passo];
    $("#ofp").innerHTML = `<p class="kick">Chamado · passo ${passo + 1} de ${c.passos.length} · ${"★".repeat(est)}${"☆".repeat(3 - est)}</p><h3>${c.t}</h3>
      <div class="cliente"><b>Cliente:</b> ${c.sint}</div>
      ${fb ? `<div class="resp ${ok ? "" : "errado"}">${fb}</div>` : ""}
      <p class="perg">${s.p}</p><div class="ops">${s.ops.map((o, j) => `<button class="op" data-j="${j}">${o.t}</button>`).join("")}</div>
      <button class="chip" id="sair">Sair do chamado</button>`;
    $("#sair").onclick = () => { lab(L => { L.tela("ok"); L.destacar(""); }); painelCasos(); };
    app.querySelectorAll(".op").forEach(b => b.onclick = () => {
      const o = s.ops[+b.dataset.j];
      if (o.ok) { if (o.parte) { lab(L => L.destacar(o.parte)); const pp = D.pecas[o.parte]; if (pp) $("#dica").innerHTML = `<b>${pp[0]}:</b> ${pp[1]}`; } passo++; mostra("✔ " + o.fb, true); }
      else { est = Math.max(1, est - 1); mostra("✖ " + o.fb + " Tente outra opção.", false); }
    });
  };
  mostra("", true);
}

/* ---------- Bancada de Placas 3D ---------- */
const MODOS = {v: "V⎓ Tensão", r: "Ω Resistência", c: "🔊 Continuidade", d: "⊳| Diodo"};
let B = {};
function vPlacas() {
  const okP = Object.keys(EB.PLACAS).filter(k => livre(EB.PLACAS[k].mod));
  if (!okP.length) { app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Bancada de Placas 3D</h2><p class="lead">Os módulos de reparo eletrônico (13 a 16) ainda não foram liberados para a sua turma.</p></div></section>`; return; }
  if (!okP.includes(pickPlaca)) pickPlaca = okP[0];
  app.innerHTML = `<section class="band"><div class="wrap">
    <h2 class="tit">Bancada de Placas 3D</h2><p class="mut">Escolha a placa e um defeito. Energize para medir tensão; desligue para medir resistência, continuidade e modo diodo. A ponta preta já está no GND — toque nos pontos de teste (TP) e nos componentes.</p>
    <div class="chips devs" role="group" aria-label="Placa">${Object.entries(EB.PLACAS).filter(([k, d]) => livre(d.mod)).map(([k, d]) => `<button class="chip pl ${k === pickPlaca ? "on" : ""}" data-k="${k}" aria-pressed="${k === pickPlaca}">${d.nome}</button>`).join("")}</div>
    <div class="ofg">
      <div><div class="fig palco ofi3d" id="pl3d"><div class="load">Carregando a placa…</div></div>
        <div class="bancada">
          <div class="lcd" aria-live="polite"><span class="lcd-m" id="lcdm">V⎓</span><b id="lcdv">——</b><span class="lcd-p" id="lcdp">escolha um ponto</span></div>
          <div class="chips"><button class="btn" id="energ" aria-pressed="false">⚡ Ligar alimentação</button><button class="btn sec" id="term" aria-pressed="false">🌡 Câmera térmica</button></div>
          <div class="chips" role="group" aria-label="Modo do multímetro">${Object.entries(MODOS).map(([k, v]) => `<button class="chip modo ${k === "v" ? "on" : ""}" data-m="${k}" aria-pressed="${k === "v"}">${v}</button>`).join("")}</div>
          <div class="chips" role="group" aria-label="Pontos de teste" id="tps"></div>
          <p class="mut peq" id="pinfo">Toque num componente para inspecionar.</p>
        </div></div>
      <div class="ofp" id="plp"></div>
    </div></div></section>`;
  app.querySelectorAll(".pl").forEach(b => b.onclick = () => { pickPlaca = b.dataset.k; app.querySelectorAll(".pl").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); abrePlaca(null); });
  app.querySelectorAll(".modo").forEach(b => b.onclick = () => { B.modo = b.dataset.m; app.querySelectorAll(".modo").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); $("#lcdm").textContent = MODOS[B.modo].split(" ")[0]; if (B.tp) medir(B.tp); });
  $("#energ").onclick = () => { B.energ = !B.energ; atuEnerg(); if (B.tp) medir(B.tp); };
  $("#term").onclick = () => termica();
  lab(L => { L.bancada($("#pl3d"), id => id.startsWith("p:") ? medir(id.slice(2)) : clicaComp(id.slice(2))); abrePlaca(null); });
}
function abrePlaca(ci) {
  const P = EB.PLACAS[pickPlaca], caso = ci === null ? null : P.casos[ci];
  B = {modo: B.modo || "v", energ: false, tp: null, caso, ci, est: 3, apontar: false, log: []};
  lab(L => { L.placa(pickPlaca, caso); L.ponteira(null); });
  $("#tps").innerHTML = Object.entries(P.pts).map(([k, p]) => `<button class="chip tp" data-t="${k}">${k} · ${p.n}</button>`).join("");
  app.querySelectorAll(".tp").forEach(b => b.onclick = () => medir(b.dataset.t));
  $("#lcdv").textContent = "——"; $("#lcdp").textContent = "escolha um ponto"; $("#pinfo").textContent = "Toque num componente para inspecionar.";
  atuEnerg(); painelPlaca();
}
function atuEnerg() { const e = $("#energ"); e.textContent = B.energ ? "⏻ Desligar alimentação" : "⚡ Ligar alimentação"; e.setAttribute("aria-pressed", B.energ); e.classList.toggle("sec", B.energ); $("#term").setAttribute("aria-pressed", false); lab(L => L.termica([])); }
function penal(msg) { if (B.caso) B.est = Math.max(1, B.est - 1); aviso(msg); }
function aviso(msg) { const a = $("#aviso"); if (a) { a.hidden = false; a.innerHTML = msg; } else $("#pinfo").innerHTML = msg; }
function medir(tp) {
  const P = EB.PLACAS[pickPlaca], pt = P.pts[tp]; B.tp = tp; lab(L => L.ponteira(tp));
  const L0 = Object.assign({}, P.normal[tp], B.caso && B.caso.muda && B.caso.muda[tp]);
  let out = "——";
  if (B.modo === "v") {
    if (!B.energ) out = "0,00 V";
    else if (pt.prim) { penal("<b>Perigo!</b> No primário, só meça com a fonte <b>desligada</b> e o capacitor descarregado. Você perdeu uma estrela."); out = "—"; }
    else out = L0.v;
  } else {
    if (B.energ) { penal("<b>Atenção:</b> resistência, continuidade e diodo só com a placa <b>desligada</b>. Desligue a alimentação. Você perdeu uma estrela."); out = "Err"; }
    else if (B.modo === "r") out = L0.r;
    else if (B.modo === "d") out = L0.d;
    else { const n = parseFloat(String(L0.r).replace(",", ".")); out = /\d\s*Ω/.test(L0.r) && !/[kM]Ω/.test(L0.r) && n < 2 ? "BIP · " + L0.r : "sem bip"; }
  }
  $("#lcdv").textContent = out; $("#lcdp").textContent = tp + " · " + pt.n;
  if (out !== "Err" && out !== "—") { B.log.push([tp, MODOS[B.modo].split(" ")[0], out, B.energ ? "ligada" : "desligada"]); atuLog(); }
}
function termica() {
  const on = $("#term").getAttribute("aria-pressed") !== "true";
  if (on && !B.energ) { aviso("A câmera térmica precisa da placa <b>energizada</b> (em curto, use fonte de bancada com corrente limitada)."); return; }
  $("#term").setAttribute("aria-pressed", on);
  const q = on && B.caso && B.caso.quente ? B.caso.quente : [];
  lab(L => L.termica(on ? q : []));
  if (on) aviso(q.length ? `🌡 Ponto quente: <b>${q.join(", ")}</b> a ≈ 68 °C (o resto da placa está a ≈ 31 °C).` : "🌡 Nenhum ponto anormalmente quente.");
}
function clicaComp(id) {
  const P = EB.PLACAS[pickPlaca], c = P.comps[id]; if (!c) return;
  lab(L => L.destacar("c:" + id));
  if (B.apontar && B.caso) return julga(id);
  const v = B.caso && B.caso.vis && B.caso.vis[id];
  $("#pinfo").innerHTML = `<b>${c.nome}</b> — ${c.f}${v ? `<br>🔍 <i>${v}</i>` : ""}`;
}
function julga(id) {
  const P = EB.PLACAS[pickPlaca], c = B.caso;
  if (id !== c.culpado) { B.est = Math.max(1, B.est - 1); aviso(`✖ <b>${P.comps[id].nome}</b> não é o culpado. Volte às medições: onde a tensão “some” ou onde há curto? Você perdeu uma estrela.`); return; }
  const m = MODS.find(x => x.n === P.mod), k = `m${m.n}-b${pickPlaca}${B.ci}`;
  if ((P2("st:" + k) || 0) < B.est) Pset("st:" + k, B.est);
  marca(k); refreshPg(m); B.apontar = false;
  $("#plp").innerHTML = `<div class="fim"><p class="kick">Defeito encontrado</p><h3>${P.comps[id].nome}</h3><p class="estrelas" aria-label="${B.est} de 3 estrelas">${"★".repeat(B.est)}${"☆".repeat(3 - B.est)}</p><p style="text-align:left">${c.exp}</p><p>Você ganhou <b>40 pontos</b>.</p><div class="chips"><button class="btn" id="vol">Outros defeitos</button><button class="btn sec" id="rep">Fazer de novo</button></div></div>`;
  $("#vol").onclick = () => abrePlaca(null); $("#rep").onclick = () => abrePlaca(B.ci);
}
const P2 = k => P[k]; const Pset = (k, v) => { P[k] = v; salvar(); };
function atuLog() { const t = $("#log"); if (!t) return; t.innerHTML = B.log.slice(-8).reverse().map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("") || `<tr><td colspan="4" class="mut">Nenhuma medição ainda.</td></tr>`; }
function painelPlaca() {
  const P = EB.PLACAS[pickPlaca], m = MODS.find(x => x.n === P.mod), c = B.caso;
  if (!c) {
    $("#plp").innerHTML = `<h3>${P.nome}</h3><p class="mut peq">Modo livre: a placa está <b>boa</b>. Meça os pontos para conhecer os valores normais — você vai comparar com eles nos defeitos.</p>${P.perigo ? `<p class="resp errado"><b>Área perigosa:</b> o lado hachurado em vermelho é o primário, ligado à rede. Na vida real, meça desligado, com o capacitor descarregado e com supervisão.</p>` : ""}
      <h4>Defeitos para resolver</h4><div class="casos">${P.casos.map((cc, i) => { const k = `m${m.n}-b${pickPlaca}${i}`, st = P2("st:" + k) || 0; return `<button class="caso ${P2(k) ? "feito" : ""}" data-i="${i}"><b>${cc.t}</b><span>${cc.sint}</span><em aria-label="${st} estrelas">${"★".repeat(st)}${"☆".repeat(3 - st)}</em></button>`; }).join("")}</div>
      <p><a href="#modulo-${m.n}">Estudar a teoria no Módulo ${m.n}</a></p>`;
    app.querySelectorAll(".caso").forEach(b => b.onclick = () => abrePlaca(+b.dataset.i));
    return;
  }
  $("#plp").innerHTML = `<p class="kick">Defeito · ${"★".repeat(B.est)}${"☆".repeat(3 - B.est)}</p><h3>${c.t}</h3><div class="cliente"><b>Cliente:</b> ${c.sint}</div>
    <div class="resp" id="aviso" hidden></div>
    <h4>Caderno de bancada</h4><div class="scroll"><table class="tab"><thead><tr><th>Ponto</th><th>Modo</th><th>Leitura</th><th>Placa</th></tr></thead><tbody id="log"></tbody></table></div>
    <p class="mut peq">Dica: compare com os valores da placa boa (modo livre). Onde a tensão some? Alguma linha em curto (BIP, perto de 0 Ω)?</p>
    <div class="chips"><button class="btn" id="apt">🎯 Apontar o componente com defeito</button><button class="chip" id="sair">Sair</button></div>
    <div class="chips" id="lcomp" hidden>${Object.entries(P.comps).map(([k, v]) => `<button class="chip cp" data-c="${k}">${k}</button>`).join("")}</div>`;
  atuLog();
  $("#apt").onclick = () => { B.apontar = true; $("#lcomp").hidden = false; aviso("Toque no componente culpado na placa 3D ou escolha na lista abaixo."); };
  app.querySelectorAll(".cp").forEach(b => b.onclick = () => julga(b.dataset.c));
  $("#sair").onclick = () => abrePlaca(null);
}

/* ---------- Calculadoras ---------- */
function vCalc() {
  app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Calculadoras de bancada</h2><p class="mut">Faça a conta no caderno primeiro; use a calculadora para conferir.</p>
  <div class="calcs">
    <div class="calc"><h3>Lei de Ohm</h3><p class="mut peq">Preencha dois campos e deixe um vazio.</p>
      <label>Tensão (V)<input id="ov" inputmode="decimal"></label><label>Resistência (Ω)<input id="or" inputmode="decimal"></label><label>Corrente (mA)<input id="oi" inputmode="decimal"></label>
      <button class="btn" id="obt">Calcular</button><div class="res" id="ores">—</div></div>
    <div class="calc"><h3>Resistor do LED</h3>
      <label>Fonte (V)<input id="lf" value="5" inputmode="decimal"></label><label>Queda do LED (V)<input id="ld" value="2" inputmode="decimal"></label><label>Corrente (mA)<input id="li" value="15" inputmode="decimal"></label>
      <div class="res" id="lres"></div></div>
    <div class="calc"><h3>Divisor de tensão</h3>
      <label>Vin (V)<input id="dv" value="5" inputmode="decimal"></label><label>R1 (Ω)<input id="d1" value="10000" inputmode="decimal"></label><label>R2 (Ω)<input id="d2" value="20000" inputmode="decimal"></label>
      <div class="res" id="dres"></div></div>
    <div class="calc"><h3>Série e paralelo</h3><label>Resistores (Ω), separados por vírgula<input id="sp" value="1000, 2200, 4700"></label><div class="res" id="spres"></div></div>
  </div></div></section>`;
  const n = id => parseFloat(($("#" + id).value || "").replace(",", "."));
  $("#obt").onclick = () => {
    const V = n("ov"), R = n("or"), I = n("oi") / 1000; let t;
    if (isNaN(V) && R > 0 && I > 0) t = `V = R × I = <b>${+(R * I).toFixed(3)} V</b>`;
    else if (isNaN(R) && V >= 0 && I > 0) t = `R = V ÷ I = <b>${fmtR(V / I)}</b>`;
    else if (isNaN(I) && V >= 0 && R > 0) t = `I = V ÷ R = <b>${+(V / R * 1000).toFixed(2)} mA</b>`;
    else t = "Preencha exatamente dois campos com números válidos.";
    if (!t.startsWith("Preencha")) { const vv = isNaN(V) ? R * I : V, ii = isNaN(I) ? V / R : I; t += `<br>Potência: <b>${+(vv * ii * 1000).toFixed(1)} mW</b>`; }
    $("#ores").innerHTML = t;
  };
  const e12 = x => { const s = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82]; for (let d = 1; d <= 1e6; d *= 10) for (const v of s) if (v * d >= x) return v * d; return x; };
  const led = () => { const f = n("lf"), d = n("ld"), i = n("li") / 1000; if (!(f > d && i > 0)) return $("#lres").innerHTML = "A fonte precisa ser maior que a queda do LED."; const r = (f - d) / i, c = e12(r), p = (f - d) * (f - d) / c; $("#lres").innerHTML = `Calculado: <b>${fmtR(r)}</b><br>Comercial (E12, acima): <b>${fmtR(c)}</b> → ${((f - d) / c * 1000).toFixed(1)} mA<br>Potência: ${(p * 1000).toFixed(0)} mW → use ${p * 2 <= 0.25 ? "1/4 W" : p * 2 <= 0.5 ? "1/2 W" : "1 W ou mais"}`; };
  const div = () => { const v = n("dv"), a = n("d1"), b = n("d2"); $("#dres").innerHTML = a + b > 0 ? `Vout = ${v} × ${b} ÷ (${a} + ${b}) = <b>${+(v * b / (a + b)).toFixed(3)} V</b><br>Corrente no divisor: ${+(v / (a + b) * 1000).toFixed(3)} mA` : "—"; };
  const sp = () => { const rs = $("#sp").value.split(/[,;\s]+/).map(x => parseFloat(x.replace(",", "."))).filter(x => x > 0); if (!rs.length) return $("#spres").textContent = "—"; $("#spres").innerHTML = `Série: <b>${fmtR(rs.reduce((a, b) => a + b, 0))}</b><br>Paralelo: <b>${fmtR(1 / rs.reduce((a, b) => a + 1 / b, 0))}</b>`; };
  ["lf", "ld", "li"].forEach(i => $("#" + i).oninput = led); ["dv", "d1", "d2"].forEach(i => $("#" + i).oninput = div); $("#sp").oninput = sp;
  led(); div(); sp();
}

/* ---------- Linha do tempo ---------- */
function vTempo() {
  app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Linha do tempo da eletrônica</h2><p class="mut">De uma pilha de discos metálicos ao Arduino na sala de aula. Toque num marco para ler.</p>
  <div class="tl-nav"><button class="btn sec" id="tlp" aria-label="Anterior">←</button><div class="tl" id="tl">${EB.TEMPO.map((e, i) => `<button class="tlm" data-i="${i}"><b>${e.a}</b><span>${e.t}</span></button>`).join("")}</div><button class="btn sec" id="tln" aria-label="Próximo">→</button></div>
  <div class="tld" id="tld"></div></div></section>`;
  let at = 0; const ms = app.querySelectorAll(".tlm");
  const vai = i => { at = Math.max(0, Math.min(EB.TEMPO.length - 1, i)); ms.forEach((m, j) => m.classList.toggle("on", j === at)); ms[at].scrollIntoView({behavior: "smooth", inline: "center", block: "nearest"}); const e = EB.TEMPO[at]; $("#tld").innerHTML = `<p class="ano">${e.a}</p><h3>${e.t}</h3><p>${e.d}</p>`; };
  ms.forEach(m => m.onclick = () => vai(+m.dataset.i)); $("#tlp").onclick = () => vai(at - 1); $("#tln").onclick = () => vai(at + 1);
  $("#tl").onkeydown = e => { if (e.key === "ArrowRight") vai(at + 1); if (e.key === "ArrowLeft") vai(at - 1); };
  vai(0);
}

/* ---------- Mapa conceitual ---------- */
function vMapa() {
  app.innerHTML = `<section class="band"><div class="wrap"><h2 class="tit">Mapa conceitual</h2><p class="mut">Como os temas se ligam. Toque em um ramo para ver o resumo e ir ao módulo.</p>
  <div class="mapa-g"><div class="fig mapa"><svg id="mapa" role="group" aria-label="Mapa conceitual da eletrônica básica"></svg></div><div class="mapa-d" id="mapad"><p class="mut">Escolha um ramo do mapa.</p></div></div></div></section>`;
  const s = $("#mapa"); let sel = null;
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight, cx = W / 2, cy = H / 2, R = Math.min(W, H) * .36, peq = W < 520;
    const nos = EB.MAPA.map((n, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / EB.MAPA.length; return {...n, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, a}; });
    s.innerHTML = nos.map(n => `<path d="M${cx} ${cy} L${n.x} ${n.y}" class="tr ${sel === n.id ? "on" : ""}"/>`).join("") +
      `<circle cx="${cx}" cy="${cy}" r="${peq ? 38 : 52}" class="centro"/><text x="${cx}" y="${cy - 3}" text-anchor="middle" class="ct" style="font-size:${peq ? 14 : 20}px">Eletrônica</text><text x="${cx}" y="${cy + (peq ? 12 : 16)}" text-anchor="middle" class="ct" style="font-size:${peq ? 14 : 20}px">básica</text>` +
      nos.map(n => `<g class="no ${sel === n.id ? "on" : ""}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.t)}"><circle cx="${n.x}" cy="${n.y}" r="${peq ? 30 : 46}" style="--c:${MODS[n.m - 1].cor}"/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle" style="font-size:${peq ? (n.t.length > 8 ? 9.5 : 12) : n.t.length > 10 ? 12.5 : 15}px">${esc(n.t)}</text></g>`).join("");
    s.querySelectorAll(".no").forEach(g => { const f = () => { sel = g.dataset.id; draw(); det(); }; g.onclick = f; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") f(); }; });
  };
  const det = () => { const n = EB.MAPA.find(x => x.id === sel), m = MODS[n.m - 1]; $("#mapad").innerHTML = `<p class="kick">Módulo ${m.n}</p><h3>${n.t}</h3><p>${n.d}</p><div class="chips">${n.f.map(f => `<span class="chip">${esc(f)}</span>`).join("")}</div><p><a class="btn" href="#modulo-${m.n}">Estudar: ${m.titulo}</a></p>`; };
  const ro = new ResizeObserver(draw); ro.observe(s);
}

/* ---------- roteador ---------- */
function rota() {
  lab(L => L.parar());
  const h = location.hash.slice(1) || "inicio";
  document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + h || (h.startsWith("modulo-") && a.getAttribute("href") === "#modulos")));
  const mm = h.match(/^modulo-(\d)$/);
  if (mm) vModulo(+mm[1]); else ({modulos: vModulos, laboratorio: vLab, oficina: vOficina, placas: vPlacas, calculadoras: vCalc, "linha-do-tempo": vTempo, mapa: vMapa}[h] || vInicio)();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", rota);
atualizaXP(); rota();
}
