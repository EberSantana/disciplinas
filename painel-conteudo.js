/* Painel do professor · aba "Liberar conteúdo".
 * O professor escolhe, para todas as turmas ou para uma turma, quais disciplinas e quais módulos das
 * disciplinas interativas aparecem para os alunos: visível, oculto ou liberado a partir de uma data.
 * As regras ficam na aba "Visibilidade" da planilha (Apps Script, ação "visibilidade") e são lidas pelo
 * progresso-turma.js (portal e apostilas) e pelo motor das disciplinas interativas.
 * Formato: { "pasta": "o" | "v" | "aaaa-mm-dd", "pasta#n": ... }. Sem chave = segue o padrão. */
(function () {
  var PPC = window.PPC, URL_ = String(window.RANKING_URL || "").trim();
  var host = null, S = null, UID = 0;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chave() { try { return sessionStorage.getItem("pt-prof-chave") || ""; } catch (e) { return ""; } }
  function br(d) { return d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4); }
  function hoje() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function copia(o) { return JSON.parse(JSON.stringify(o || {})); }
  var NOMES = {}; /* nomes das pastas: cursos-ppc.js + complementares */
  var COMPL = { "ardunet-lab": "ArduNet Lab \u00b7 Projeto de Redes com Arduino", "blocklypy": "Programa\u00e7\u00e3o para Iniciantes \u00b7 Blockly + Python", "pynetsec": "PyNetSec · Python, Redes e Segurança (laboratório)", "fundamentos-de-sistemas-de-informacao": "Fundamentos para Sistemas de Informação", "mapas-mentais": "Mapas Mentais de TI", "cloud-devops-containers": "Cloud, DevOps e Containers", "governanca-gestao-projetos-ti": "Governança, Gestão e Projetos de TI", "lgpd-ti-publica-contratacoes": "LGPD, TI Pública e Contratações", "ia-tecnologias-emergentes": "IA e Tecnologias Emergentes", "algoritmos-logica-python": "Algoritmos e Lógica com Python", "laboratorio-3d": "Laboratório 3D", "recursos-de-aula": "Recursos de aula" };
  var MODS = {}; /* pasta -> [nomes dos módulos] (carregados sob demanda) */
  var CAMINHO = { "eletronica-basica": "laboratorio-3d/eletronica-basica" }; /* pastas que ficam dentro de outra */
  /* Disciplinas de cada curso e ano: a mesma lista que o portal usa (progresso-turma.js). */
  var PD = window.PORTAL_DADOS || { cursos: [], niveis: {}, base: function () { return ""; }, nivel: function () { return 0; } };
  var NOMEPD = {}; PD.cursos.forEach(function (c) { c.disciplinas.forEach(function (d) { NOMEPD[d[1]] = d[0]; }); });
  function cursoNivel(nome) { var m = /^(.*) \u00b7 (.+)$/.exec(nome); return m ? { base: m[1], nivel: m[2] } : null; }
  /* Escopo por curso e per\u00edodo: "c:int1".."c:int3" (Integrado, ano) e "c:sub1".."c:sub4" (Subsequente, per\u00edodo). */
  var CLASSES = [["int", 3, "ano"], ["sub", 4, "per\u00edodo"]];
  function baseDeCod(c) { return c === "int" ? PD.BASE_INT : PD.BASE_SUB; }
  function ehClasse(k) { return /^c:(int|sub)[1-4]$/.test(k || ""); }
  function rotuloClasse(k) { var m = /^c:(int|sub)([1-4])$/.exec(k); return m ? baseDeCod(m[1]) + " \u00b7 " + m[2] + "\u00ba " + (m[1] === "int" ? "ano" : "per\u00edodo") : k; }
  function classeDaTurma(t) {
    var c = cursoDaTurma(t) || "", b = PD.base(c) || PD.base(t), n = PD.nivel(c) || PD.nivel(t) || (b && b === PD.BASE_SUB ? 1 : 0);
    return b && n ? "c:" + (b === PD.BASE_INT ? "int" : "sub") + n : "";
  }
  function ementarioDeClasse(k) {
    var m = /^c:(int|sub)([1-4])$/.exec(k); if (!m) return null;
    var nome = rotuloClasse(k), cur = PD.cursos.filter(function (x) { return x.nome === nome; })[0];
    return { nome: nome, pastas: cur ? cur.disciplinas.map(function (d) { return d[1]; }) : [] };
  }
  function heranca() { return S.escopo === "*" ? [] : ehClasse(S.escopo) ? ["*"] : (classeDaTurma(S.escopo) ? [classeDaTurma(S.escopo), "*"] : ["*"]); }
  function herdado(k) { var h = heranca(); for (var i = 0; i < h.length; i++) { var v = (S.rascunho[h[i]] || {})[k]; if (v) return v; } return ""; }
  function ementarioDaTurma(t) {
    if (ehClasse(t)) return ementarioDeClasse(t);
    var c = cursoDaTurma(t) || "", b = PD.base(c) || PD.base(t), n = PD.nivel(c) || PD.nivel(t) || (b && b === PD.BASE_SUB ? 1 : 0); /* Subsequente sem per\u00edodo no nome = 1\u00ba per\u00edodo */
    if (!b || !n || !PD.niveis[b] || !PD.niveis[b][n - 1]) return null;
    var nome = b + " \u00b7 " + PD.niveis[b][n - 1], cur = PD.cursos.filter(function (x) { return x.nome === nome; })[0];
    return cur ? { nome: nome, pastas: cur.disciplinas.map(function (d) { return d[1]; }) } : null;
  }

  function ehComum(k) { var b = String(k).split("#")[0]; return b !== "laboratorio-3d" && b !== "eletronica-basica" && (PPC.complementares || []).indexOf(b) >= 0; } /* Laborat\u00f3rios j\u00e1 nascem liberados */
  function nivelTurma(t) { var m = /([1-4])\s*[\u00ba\u00b0o]?\s*(ano|per[i\u00ed]odo)/i.exec(cursoDaTurma(t) + " " + t); return m ? +m[1] : 0; }
  function rotulo(v) { return !v ? "" : v === "o" ? "Oculta" : v === "v" ? "Visível" : "Abre em " + br(v); }
  function efetivo(k) { var d = S.rascunho[S.escopo] || {}; if (d[k]) return d[k]; return S.escopo !== "*" ? herdado(k) : ""; }
  function situacao(v) { if (v === "o") return "o"; if (/^\d{4}-\d{2}-\d{2}$/.test(v || "") && v > hoje()) return "d"; return "v"; }

  function cursoDaTurma(t) { for (var i = 0; i < S.alunos.length; i++) if (S.alunos[i].turma === t) return S.alunos[i].curso || ""; return ""; }
  function cursos() {
    if (S.escopo === "*") return PPC.cursos;
    var c = cursoDaTurma(S.escopo), l = PPC.cursos.filter(function (x) { return c.indexOf(x.curto) === 0 || c === x.nome; });
    return l.length ? l : PPC.cursos;
  }

  /* ---------- controle de uma linha (disciplina ou módulo) ---------- */
  function controle(k, nome, sub, oculto) {
    var d = S.rascunho[S.escopo] || {}, v = d[k] || "", her = S.escopo !== "*" ? herdado(k) : "";
    var sel = v === "" ? "" : v === "o" ? "o" : v === "v" ? "v" : "d", id = "c-" + k.replace(/[^a-z0-9]/g, "-") + "-" + (++UID);
    var cm = oculto === undefined ? ehComum(k) : oculto, pad = cm ? "Oculta" : "Vis\u00edvel";
    var padrao = S.escopo === "*" ? pad + " (padr\u00e3o)" : (ehClasse(S.escopo) ? "Igual a todos os cursos" : "Igual ao curso/todas") + (her ? " \u00b7 " + rotulo(her) : " \u00b7 " + pad);
    var ef = situacao(efetivo(k) || (cm ? "o" : ""));
    return '<div class="lc-row' + (sub ? " sub" : "") + '" data-k="' + esc(k) + '"><span class="lc-st ' + ef + '" aria-hidden="true"></span>' +
      '<label class="lc-nome" for="' + id + '">' + nome + "</label>" +
      '<select id="' + id + '" data-sel>' +
      '<option value=""' + (sel === "" ? " selected" : "") + ">" + esc(padrao) + "</option>" +
      (S.escopo !== "*" || cm ? '<option value="v"' + (sel === "v" ? " selected" : "") + ">Visível</option>" : "") +
      '<option value="o"' + (sel === "o" ? " selected" : "") + ">Oculta</option>" +
      '<option value="d"' + (sel === "d" ? " selected" : "") + ">Liberar a partir de…</option></select>" +
      '<input type="date" data-dt aria-label="Data de liberação de ' + esc(nome.replace(/<[^>]+>/g, "")) + '"' + (sel === "d" ? ' value="' + esc(v) + '"' : " hidden") + "></div>";
  }

  function linhaPasta(p, vistos, oculto) {
    if (vistos[p]) return ""; vistos[p] = 1;
    var d = PPC.disc[p] || { nome: COMPL[p] || NOMEPD[p] || p, st: "mat" }, nome = NOMEPD[p] || d.nome || COMPL[p] || p;
    NOMES[p] = nome;
    if (d.st === "breve") return '<div class="lc-row breve"><span class="lc-st b" aria-hidden="true"></span><span class="lc-nome">' + esc(nome) + '</span><span class="lc-tag">em produção</span></div>';
    var h = controle(p, esc(nome) + (d.st === "int" ? ' <span class="lc-tag int">interativa</span>' : ""), false, oculto);
    if (d.st === "int") h += '<details class="lc-mods" data-p="' + esc(p) + '"' + (S.abertos[p] ? " open" : "") + '><summary>Módulos de ' + esc(nome) + "</summary><div data-ml>" + (MODS[p] ? modulos(p) : '<p class="lc-dica">Carregando módulos…</p>') + "</div></details>";
    return h;
  }
  function modulos(p) {
    return MODS[p].map(function (n, i) { return controle(p + "#" + (i + 1), "Módulo " + (i + 1) + " · " + esc(n), true); }).join("") +
      '<div class="lc-acoes"><button type="button" class="btn" data-lote="' + esc(p) + '" data-v="seq">Liberar um módulo por semana…</button></div>';
  }
  function carregaMods(p) {
    if (MODS[p]) return Promise.resolve();
    var dir = CAMINHO[p] || p;
    return fetch(dir + "/disciplina.json").then(function (r) { return r.json(); }).then(function (cfg) {
      var n = cfg.modulos || 0, nomes = [];
      var ps = []; for (var i = 1; i <= n; i++) ps.push(fetch(dir + "/dados/m" + i + ".js").then(function (r) { return r.text(); }));
      return Promise.all(ps).then(function (txts) {
        txts.forEach(function (t) { try { new Function("FSI", "EB", t)({ modulo: function (d) { nomes[d.n - 1] = d.nome; } }, { mod: function (d) { nomes[d.n - 1] = d.titulo; } }); } catch (e) {} });
        for (var j = 0; j < n; j++) if (!nomes[j]) nomes[j] = "Módulo " + (j + 1);
        MODS[p] = nomes;
      });
    }).catch(function () { MODS[p] = []; });
  }

  /* ---------- desenho ---------- */
  function contaAlteracoes() {
    var a = JSON.stringify(S.rascunho[S.escopo] || {}), b = JSON.stringify(S.salvo[S.escopo] || {});
    return a !== b;
  }
  function desenha() {
    var turmas = {}; S.alunos.forEach(function (a) { if (a.turma) turmas[a.turma] = a.curso || ""; });
    var gClasses = CLASSES.map(function (g) { var b = baseDeCod(g[0]), o = ""; for (var i = 1; i <= g[1]; i++) { var k = "c:" + g[0] + i; o += '<option value="' + k + '"' + (S.escopo === k ? " selected" : "") + ">" + esc(b) + " \u00b7 " + i + "\u00ba " + g[2] + "</option>"; } return '<optgroup label="' + esc(b) + '">' + o + "</optgroup>"; }).join("");
    var opts = '<option value="*">Todas as turmas</option>' + gClasses + '<optgroup label="S\u00f3 uma turma (opcional)">' + Object.keys(turmas).sort().map(function (t) { return '<option value="' + esc(t) + '"' + (S.escopo === t ? " selected" : "") + ">" + esc(t) + (turmas[t] ? " · " + esc(turmas[t]) : "") + "</option>"; }).join("") + "</optgroup>";
    var vistos = {}, corpo = "";
    if (S.escopo === "*") {
      var porBase = {};
      PD.cursos.forEach(function (c) { var cn = cursoNivel(c.nome); if (!cn || !PD.niveis[cn.base]) return; (porBase[cn.base] = porBase[cn.base] || []).push({ t: cn.nivel, c: c }); });
      corpo = Object.keys(porBase).map(function (b) {
        return '<section class="lc-curso"><h3>' + esc(b) + "</h3>" + porBase[b].map(function (g) {
          var vis = {}; /* a mesma disciplina pode estar em dois anos: mostra nos dois */
          return '<h4 class="lc-per">' + esc(g.t) + "</h4>" + g.c.disciplinas.map(function (d) { return linhaPasta(d[1], vis); }).join("");
        }).join("") + "</section>";
      }).join("");
    } else {
      var em = ementarioDaTurma(S.escopo);
      if (em) {
        corpo += '<section class="lc-curso"><h3>Disciplinas de ' + esc(em.nome) + '</h3><p class="lc-dica">Do ementário: ficam <b>visíveis</b> por padrão. Escolha “Oculta” para bloquear.</p>' + em.pastas.map(function (p) { return linhaPasta(p, vistos, false); }).join("") + "</section>";
        var outras = []; PD.cursos.forEach(function (c) { c.disciplinas.forEach(function (d) { if (outras.indexOf(d[1]) < 0 && em.pastas.indexOf(d[1]) < 0 && !ehComum(d[1])) outras.push(d[1]); }); });
        if (outras.length) corpo += '<section class="lc-curso"><h3>Liberar outras disciplinas para esta turma</h3><p class="lc-dica">Fora do ementário: ficam <b>ocultas</b>. Escolha “Visível” para liberar.</p>' + outras.map(function (p) { return linhaPasta(p, vistos, true); }).join("") + "</section>";
      } else corpo += '<p class="lc-dica cartao">Não consegui saber o ano ou período desta turma. Escreva-o na coluna <b>curso</b> da aba Turmas (ex.: “Integrado em Desenvolvimento de Sistemas · 2º ano”).</p>';
    }
    var comp = (PPC.complementares || []).map(function (p) { return linhaPasta(p, vistos); }).join("");
    var ext = (window.LABS_EXT || []).map(function (l) { COMPL[l[0]] = l[1] + " \u00b7 " + l[3]; return linhaPasta(l[0], vistos, true); }).join("");
    if (comp) corpo += '<section class="lc-curso"><h3>M\u00f3dulos comuns a todos os cursos</h3><p class="lc-dica">Ficam <b>ocultos</b> at\u00e9 voc\u00ea liberar. Escolha \u201cVis\u00edvel\u201d em \u201cTodas as turmas\u201d ou s\u00f3 na turma que precisar.</p>' + comp + "</section>";
    if (ext) corpo += '<section class="lc-curso"><h3>Laborat\u00f3rios externos (sites de terceiros)</h3><p class="lc-dica">Aparecem na p\u00e1gina <b>Laborat\u00f3rios</b> do aluno. Ficam <b>ocultos</b> at\u00e9 voc\u00ea escolher \u201cVis\u00edvel\u201d. S\u00e3o sites de terceiros: ocultar tira o cart\u00e3o do portal, mas n\u00e3o bloqueia quem j\u00e1 tem o endere\u00e7o.</p>' + ext + "</section>";
    var ocultas = 0, agend = 0, d = S.rascunho[S.escopo] || {};
    Object.keys(d).forEach(function (k) { var s = situacao(d[k]); if (s === "o") ocultas++; else if (s === "d") agend++; });
    host.innerHTML =
      '<div class="lc-topo cartao"><div class="lc-esc"><label for="lc-escopo">Aplicar a</label><select id="lc-escopo">' + opts.replace('value="*">', 'value="*"' + (S.escopo === "*" ? " selected" : "") + ">") + "</select></div>" +
      '<p class="lc-dica">' + (S.escopo === "*" ? "Estas regras valem para <b>todas as turmas</b>. Para ajustar uma turma específica, escolha-a acima: o que você definir para ela vale por cima destas regras." : (ehClasse(S.escopo) ? "Regras para <b>todos os alunos de " + esc(rotuloClasse(S.escopo)) + "</b>, hoje e nos próximos semestres. Disciplinas do ementário já ficam visíveis; as optativas (módulos comuns) ficam ocultas até você liberar." : "Regras só da turma <b>" + esc(S.escopo) + "</b>. “Igual ao curso/todas” segue o que foi definido para o curso e para todas as turmas. Aparecem só as disciplinas do curso dessa turma.")) +
      " Itens <b>ocultos</b> somem do portal e da disciplina; itens com <b>data</b> aparecem com cadeado até o dia escolhido.</p>" +
      '<p class="lc-res"><span><i class="lc-st v"></i>Visível</span><span><i class="lc-st o"></i>Oculta · ' + ocultas + '</span><span><i class="lc-st d"></i>Agendada · ' + agend + "</span></p>" +
      '<div class="lc-acoes"><button type="button" class="btn" data-tudo="">Voltar tudo ao padrão</button><button type="button" class="btn" data-tudo="o">Ocultar todas as disciplinas</button></div></div>' +
      '<div class="lc-lista">' + corpo + "</div>" +
      '<div class="lc-salvar" role="region" aria-label="Salvar alterações"><span id="lc-st" role="status" aria-live="polite">' + (contaAlteracoes() ? "Há alterações não salvas." : S.msg || "Tudo salvo.") + '</span><button type="button" class="btn pri" id="lc-salva"' + (contaAlteracoes() ? "" : " disabled") + ">Salvar para " + (S.escopo === "*" ? "todas as turmas" : esc(ehClasse(S.escopo) ? rotuloClasse(S.escopo) : S.escopo)) + "</button></div>";
  }
  function marca(k, v) {
    var d = S.rascunho[S.escopo] = S.rascunho[S.escopo] || {};
    if (v) d[k] = v; else delete d[k];
    S.msg = "";
  }
  function atualizaRodape() {
    var alt = contaAlteracoes(), b = document.getElementById("lc-salva"), st = document.getElementById("lc-st");
    if (b) b.disabled = !alt; if (st) st.textContent = alt ? "Há alterações não salvas." : S.msg || "Tudo salvo.";
  }
  function liga() {
    host.addEventListener("change", function (e) {
      var t = e.target;
      if (t.id === "lc-escopo") { S.escopo = t.value; desenha(); abreMods(); return; }
      var row = t.closest(".lc-row"); if (!row) return; var k = row.getAttribute("data-k");
      var sel = row.querySelector("[data-sel]"), dt = row.querySelector("[data-dt]");
      if (t === sel) {
        if (sel.value === "d") { dt.hidden = false; if (!dt.value) { var a = new Date(); a.setDate(a.getDate() + 7); dt.value = a.toISOString().slice(0, 10); } marca(k, dt.value); dt.focus(); }
        else { dt.hidden = true; marca(k, sel.value); }
      } else if (t === dt) { if (/^\d{4}-\d{2}-\d{2}$/.test(dt.value)) marca(k, dt.value); }
      row.querySelector(".lc-st").className = "lc-st " + situacao(efetivo(k) || (ehComum(k) ? "o" : ""));
      atualizaRodape();
    });
    host.addEventListener("toggle", function (e) {
      var dt = e.target; if (!dt.matches || !dt.matches("details.lc-mods")) return;
      var p = dt.getAttribute("data-p"); S.abertos[p] = dt.open;
      if (dt.open && !MODS[p]) carregaMods(p).then(function () { var l = dt.querySelector("[data-ml]"); if (l) l.innerHTML = modulos(p); });
    }, true);
    host.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.id === "lc-salva") return salvar();
      if (b.hasAttribute("data-tudo")) {
        var v = b.getAttribute("data-tudo");
        if (v === "") S.rascunho[S.escopo] = {};
        else host.querySelectorAll(".lc-row[data-k]").forEach(function (r) { var k = r.getAttribute("data-k"); if (k.indexOf("#") < 0) marca(k, "o"); });
        desenha(); abreMods(); return;
      }
      if (b.hasAttribute("data-lote")) {
        var p = b.getAttribute("data-lote"), ini = new Date(), n = (MODS[p] || []).length;
        var dw = (8 - ini.getDay()) % 7 || 7; ini.setDate(ini.getDate() + dw); /* próxima segunda-feira */
        for (var i = 1; i <= n; i++) { if (i === 1) marca(p + "#1", ""); else { var d = new Date(ini); d.setDate(ini.getDate() + 7 * (i - 2)); marca(p + "#" + i, d.toISOString().slice(0, 10)); } }
        S.abertos[p] = true; desenha(); abreMods();
        S.msg = ""; var st = document.getElementById("lc-st"); if (st) st.textContent = "Módulo 1 liberado agora e os demais um por semana, às segundas. Confira e salve.";
      }
    });
  }
  function abreMods() { Object.keys(S.abertos).forEach(function (p) { if (S.abertos[p] && !MODS[p]) carregaMods(p).then(function () { var dt = host.querySelector('details[data-p="' + p + '"] [data-ml]'); if (dt) dt.innerHTML = modulos(p); }); }); }
  function salvar() {
    var b = document.getElementById("lc-salva"), st = document.getElementById("lc-st"), esc0 = S.escopo, reg = copia(S.rascunho[esc0]);
    if (S.demo) { S.salvo[esc0] = reg; S.msg = "Modo demonstração: as regras não foram enviadas à planilha."; atualizaRodape(); return; }
    if (!URL_) { st.textContent = "O portal não está ligado à planilha (config.js)."; return; }
    b.disabled = true; st.textContent = "Salvando…";
    fetch(URL_, { method: "POST", body: JSON.stringify({ acao: "visibilidade", chave: chave(), turma: esc0, regras: reg }) }).then(function (r) { return r.json(); }).then(function (r) {
      if (!r || !r.ok) { st.textContent = (r && r.erro) || "Não foi possível salvar. Confira se o Apps Script foi atualizado."; b.disabled = false; return; }
      S.salvo = copia(r.regras); S.rascunho[esc0] = copia(S.salvo[esc0]);
      S.msg = "Salvo às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + ". Os alunos veem a mudança na próxima vez que abrirem o portal.";
      atualizaRodape();
    }).catch(function () { st.textContent = "Sem conexão com a planilha. Tente de novo."; b.disabled = false; });
  }

  window.PAINEL_CONTEUDO = function (dados, demo) {
    host = document.getElementById("aba-lib"); if (!host || !PPC) return;
    var esc0 = S ? S.escopo : "*", ab = S ? S.abertos : {};
    var vis = dados.visibilidade || (demo ? { "*": { "topicos-especiais-2": "o", "organizacao-de-computadores#5": "2026-12-01" } } : {});
    S = { escopo: esc0, alunos: dados.alunos || [], demo: !!demo, salvo: copia(vis), rascunho: copia(vis), abertos: ab, msg: dados.visibilidade || demo ? "" : "Para salvar, atualize o Apps Script (ação “visibilidade”)." };
    if (!host.getAttribute("data-ligado")) { liga(); host.setAttribute("data-ligado", "1"); }
    desenha(); abreMods();
  };
})();
