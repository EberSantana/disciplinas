/* Simuladores dos laboratórios — Prof. Eber Santana
 * Cada simulador recebe (host, cfg, api). api.ev("nome-do-evento") avisa o motor de que o aluno fez algo;
 * as missões do módulo (d.lab.missoes) dizem qual evento cumpre cada missão.
 */
(function () {
  "use strict";
  var U = FSI.util, $ = U.$, $$ = U.$$, esc = U.esc, el = U.el, embaralha = U.embaralha;
  function num(v, d) { var x = parseFloat(String(v).replace(",", ".")); return isNaN(x) ? d : x; }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }

  /* ===================== genéricos ===================== */

  /* Cenários de decisão: o aluno escolhe a melhor opção e recebe a explicação. */
  FSI.sim("cenarios", function (host, cfg, api) {
    var itens, i, certos, med, log;
    function inicio() { itens = cfg.embaralhar === false ? cfg.itens.slice() : embaralha(cfg.itens); i = 0; certos = 0; log = []; med = cfg.medidor ? cfg.medidor.ini || 50 : null; mostra(); }
    function medidor() { return med == null ? "" : '<div class="medidor"><span>' + esc(cfg.medidor.nome) + '</span><div class="bar" role="progressbar" aria-label="' + esc(cfg.medidor.nome) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + med + '"><i style="width:' + med + '%"></i></div><b>' + med + "%</b></div>"; }
    function mostra() {
      var it = itens[i];
      host.innerHTML = '<div class="cen">' + medidor() + '<div class="nq eb">' + esc(cfg.rotulo || "Cenário") + " " + (i + 1) + " de " + itens.length + " · acertos: " + certos + '</div><p class="enun" style="font-size:18px;font-weight:600;margin:6px 0 8px">' + it.t + '</p><div class="ops"></div><div class="sim-out" aria-live="polite" hidden></div><div class="row"></div></div>';
      var ops = $(".ops", host);
      it.ops.forEach(function (o, k) {
        var b = el("button", { type: "button", class: "btn sec op" }, o[0]);
        b.onclick = function () {
          $$(".op", host).forEach(function (x, kk) { x.disabled = true; if (it.ops[kk][1]) x.classList.add("certo"); });
          var ok = !!o[1]; if (!ok) b.classList.add("errado");
          if (ok) { certos++; api.ev(cfg.id + ":acertos:" + certos); }
          else { var bo = it.ops.filter(function (x) { return x[1]; })[0]; log.push({ t: it.t, voce: o[0], certo: bo ? bo[0] : "", pq: (o[2] || "") + (bo && bo[2] ? " <br><b>A melhor opção:</b> " + bo[2] : "") + (it.expl ? " <br>" + it.expl : "") }); }
          if (med != null) med = Math.max(0, Math.min(100, med + (ok ? 15 : -10)));
          var out = $(".sim-out", host); out.hidden = false; out.className = "sim-out " + (ok ? "ok" : "bad");
          out.innerHTML = "<p><b>" + (ok ? "Boa escolha!" : "Não é a melhor opção.") + "</b> " + (o[2] || "") + "</p>" + (it.expl ? "<p>" + it.expl + "</p>" : "");
          if (med != null) { var m = $(".medidor", host); m.outerHTML = medidor(); if (med >= 80) api.ev(cfg.id + ":medidor80"); }
          var nx = el("button", { type: "button", class: "btn" }, i < itens.length - 1 ? "Próximo cenário →" : "Ver resultado");
          nx.onclick = function () { i++; if (i < itens.length) mostra(); else fim(); };
          $(".row", host).appendChild(nx); nx.focus();
        };
        ops.appendChild(b);
      });
    }
    function fim() {
      api.ev(cfg.id + ":fim"); if (certos === itens.length) api.ev(cfg.id + ":perfeito");
      host.innerHTML = '<div class="sim-out ' + (certos === itens.length ? "ok" : "") + '"><p><b>Resultado: ' + certos + " de " + itens.length + " cenários.</b> " + (certos === itens.length ? "Perfeito!" : "Jogue de novo: a ordem muda e você fixa o raciocínio.") + "</p>" + (med != null ? "<p>" + esc(cfg.medidor.nome) + ": <b>" + med + "%</b></p>" : "") + '</div>' + (FSI.revisao ? FSI.revisao(log, { titulo: "Revise os cenários em que errou", vazio: "Você escolheu a melhor opção em todos os cenários!" }) : "") + '<button class="btn" type="button">Jogar de novo</button>';
      $("button", host).onclick = inicio;
    }
    inicio();
  });

  /* Montar e rodar um sistema: encaixe as peças nas etapas (entrada, processamento...) e veja funcionar. */
  FSI.sim("fluxo", function (host, cfg, api) {
    var pecas = embaralha(cfg.pecas.map(function (p, i) { return { t: p[0], c: p[1], i: i }; })), pos = {}, selI = null, montado = false, tentF = 0;
    host.innerHTML = '<div class="chips" data-pecas></div><div class="slots" data-slots></div><div class="row"><button class="btn" type="button" data-conf>Conferir montagem</button><button class="btn sec" type="button" data-ref>Recomeçar</button><button class="btn sec" type="button" data-run disabled>▶ Rodar o sistema</button></div><div class="sim-out" aria-live="polite">Toque em uma peça e depois na etapa em que ela se encaixa.</div><div class="fluxo-run" data-run-area hidden></div>';
    var P = $("[data-pecas]", host), SL = $("[data-slots]", host), out = $(".sim-out", host);
    function desenha(conf) {
      P.innerHTML = ""; SL.innerHTML = "";
      pecas.forEach(function (p) { if (pos[p.i] != null) return; var b = el("button", { type: "button", "aria-pressed": selI === p.i ? "true" : "false" }, esc(p.t)); if (selI === p.i) b.classList.add("sel"); b.onclick = function () { selI = p.i; desenha(); }; P.appendChild(b); });
      if (!P.children.length) P.innerHTML = '<span class="instr">Todas as peças estão nas etapas. Confira a montagem.</span>';
      cfg.etapas.forEach(function (e, ei) {
        var col = el("div"), cab = el("button", { type: "button", class: "cab" }, esc(e.t));
        cab.setAttribute("aria-label", "Colocar a peça selecionada em " + e.t);
        cab.onclick = function () { if (selI == null) { out.textContent = "Escolha uma peça primeiro."; return; } pos[selI] = ei; selI = null; desenha(); };
        var ul = el("ul"), todasOk = true, alguma = false;
        pecas.forEach(function (p) { if (pos[p.i] !== ei) return; alguma = true; var li = el("li", { tabindex: "0", title: "Clique para devolver" }, esc(p.t)); if (conf && p.c !== ei) { li.className = "bad"; todasOk = false; } li.onclick = function () { delete pos[p.i]; desenha(); }; li.onkeydown = function (ev) { if (ev.key === "Enter") { delete pos[p.i]; desenha(); } }; ul.appendChild(li); });
        if (conf && alguma && todasOk) col.className = "ok";
        col.appendChild(cab); col.appendChild(ul); SL.appendChild(col);
      });
    }
    desenha();
    $("[data-ref]", host).onclick = function () { pos = {}; selI = null; montado = false; $("[data-run]", host).disabled = true; out.textContent = "Toque em uma peça e depois na etapa em que ela se encaixa."; out.className = "sim-out"; desenha(); };
    $("[data-conf]", host).onclick = function () {
      if (Object.keys(pos).length < pecas.length) { out.textContent = "Coloque todas as peças antes de conferir."; return; }
      var erros = pecas.filter(function (p) { return pos[p.i] !== p.c; });
      desenha(true);
      if (!erros.length) { montado = true; out.className = "sim-out ok"; out.innerHTML = "<b>Sistema montado!</b> Agora clique em <b>Rodar o sistema</b> para ver a informação circulando."; $("[data-run]", host).disabled = false; api.ev(cfg.id + ":montou"); }
      else {
        tentF++; out.className = "sim-out bad";
        out.innerHTML = "<b>" + erros.length + " peça(s) fora do lugar</b> (marcadas em vermelho). Clique nelas para devolver e tente de novo." + (FSI.revisao ? FSI.revisao(erros.map(function (p) {
          var et = cfg.etapas[p.c];
          return { t: esc(p.t), voce: "colocou em " + esc(cfg.etapas[pos[p.i]].t), certo: tentF >= 2 ? "vai em " + esc(et.t) : "<i>tente de novo; na 2ª conferência a resposta aparece</i>", pq: tentF >= 2 ? (et.d || (cfg.rodar && cfg.rodar[p.c] ? "Na etapa <b>" + esc(et.t) + "</b>: " + cfg.rodar[p.c] : "Releia o que acontece em cada etapa do sistema.")) : "Pense no que acontece em cada etapa e em qual delas essa peça entra em ação." };
        }), { titulo: "Por que estão fora do lugar" }) : "");
      }
    };
    $("[data-run]", host).onclick = function () {
      if (!montado) return;
      var area = $("[data-run-area]", host); area.hidden = false; area.innerHTML = cfg.etapas.map(function (e, i) { return "<div><b>" + esc(e.t) + "</b><span>" + (cfg.rodar[i] || "") + "</span></div>"; }).join("");
      var k = 0, divs = $$("div", area); divs.forEach(function (d) { d.classList.remove("on"); });
      (function passo() { divs.forEach(function (d, j) { d.classList.toggle("on", j === k); }); out.innerHTML = "<b>" + esc(cfg.etapas[k].t) + ":</b> " + (cfg.rodar[k] || ""); k++; if (k < divs.length) setTimeout(passo, 1500); else { api.ev(cfg.id + ":rodou"); setTimeout(function () { out.innerHTML += "<br><b>Ciclo completo.</b> " + (cfg.fim || ""); }, 400); } })();
    };
  });

  /* Do dado à informação: filtrar, resumir e ordenar uma tabela para responder perguntas de gestão. */
  FSI.sim("dadosinfo", function (host, cfg, api) {
    var C = cfg.colunas, txt = C.map(function (c, i) { return c.tipo === "num" ? null : i; }).filter(function (x) { return x != null; }), nums = C.map(function (c, i) { return c.tipo === "num" ? i : null; }).filter(function (x) { return x != null; });
    var filtro = null, ord = null, grupo = null, respondidas = {};
    function opts(lista, sel) { return lista.map(function (i) { return '<option value="' + i + '"' + (sel === i ? " selected" : "") + ">" + esc(C[i].n) + "</option>"; }).join(""); }
    host.innerHTML = '<div class="sim-bar"><label>Filtrar <select data-fc>' + opts(txt) + '</select></label><label>igual a <select data-fv></select></label><button class="btn sec" type="button" data-f>Filtrar</button></div>' +
      '<div class="sim-bar"><label>Agrupar por <select data-gc>' + opts(txt) + '</select></label><label>e somar <select data-gs>' + opts(nums) + '</select></label><button class="btn sec" type="button" data-g>Resumir</button></div>' +
      '<div class="sim-bar"><label>Ordenar por <select data-oc></select></label><label><input type="checkbox" data-od checked> do maior para o menor</label><button class="btn sec" type="button" data-o>Ordenar</button><button class="btn sec" type="button" data-l>Limpar tudo</button></div>' +
      '<p class="instr" data-estado></p><div class="tbl-wrap" data-tab></div><h4 style="font:700 22px Barlow Condensed,sans-serif;margin:14px 0 4px">Perguntas do gerente</h4><div data-perg></div>';
    function valores(ci) { var s = {}; cfg.linhas.forEach(function (l) { s[l[ci]] = 1; }); return Object.keys(s); }
    function enchVal() { var ci = +$("[data-fc]", host).value; $("[data-fv]", host).innerHTML = valores(ci).map(function (v) { return "<option>" + esc(v) + "</option>"; }).join(""); }
    enchVal(); $("[data-fc]", host).onchange = enchVal;
    function dadosAtuais() {
      var L = cfg.linhas.filter(function (l) { return !filtro || String(l[filtro[0]]) === filtro[1]; }), cols = C.map(function (c, i) { return i; });
      if (grupo) { var m = {}; L.forEach(function (l) { var k = l[grupo[0]]; m[k] = (m[k] || 0) + l[grupo[1]]; }); L = Object.keys(m).map(function (k) { return [k, Math.round(m[k] * 100) / 100]; }); cols = null; }
      if (ord) L = L.slice().sort(function (a, b) { var x = a[ord[0]], y = b[ord[0]]; var r = typeof x === "number" ? x - y : String(x).localeCompare(String(y), "pt-BR"); return ord[1] ? -r : r; });
      return { L: L, cab: grupo ? [C[grupo[0]], { n: "Total de " + C[grupo[1]].n.toLowerCase(), tipo: "num" }] : C };
    }
    function desenha() {
      var D = dadosAtuais();
      $("[data-oc]", host).innerHTML = D.cab.map(function (c, i) { return '<option value="' + i + '">' + esc(c.n) + "</option>"; }).join("");
      $("[data-tab]", host).innerHTML = '<table class="tbl"><thead><tr>' + D.cab.map(function (c) { return '<th class="' + (c.tipo === "num" ? "num" : "") + '" scope="col">' + esc(c.n) + "</th>"; }).join("") + "</tr></thead><tbody>" + D.L.map(function (l) { return "<tr>" + l.map(function (v, i) { return '<td class="' + (D.cab[i].tipo === "num" ? "num" : "") + '">' + esc(typeof v === "number" ? v.toLocaleString("pt-BR") : v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
      $("[data-estado]", host).textContent = (D.L.length + " linha(s)") + (filtro ? " · filtro: " + C[filtro[0]].n + " = " + filtro[1] : "") + (grupo ? " · resumido por " + C[grupo[0]].n.toLowerCase() : "") + (ord ? " · ordenado" : "") + (!filtro && !grupo && !ord ? " · dados brutos, sem tratamento" : "");
    }
    $("[data-f]", host).onclick = function () { filtro = [+$("[data-fc]", host).value, $("[data-fv]", host).value]; desenha(); api.ev(cfg.id + ":filtrou"); };
    $("[data-g]", host).onclick = function () { grupo = [+$("[data-gc]", host).value, +$("[data-gs]", host).value]; ord = null; desenha(); api.ev(cfg.id + ":resumiu"); };
    $("[data-o]", host).onclick = function () { ord = [+$("[data-oc]", host).value, $("[data-od]", host).checked]; desenha(); api.ev(cfg.id + ":ordenou"); };
    $("[data-l]", host).onclick = function () { filtro = grupo = ord = null; desenha(); };
    var PG = $("[data-perg]", host);
    cfg.perguntas.forEach(function (q, qi) {
      var d = el("div", { class: "q", style: "padding:12px 14px" }, '<label for="dq' + cfg.id + qi + '"><b>' + (qi + 1) + ".</b> " + q.p + '</label><div class="gin" style="margin-top:6px"><input id="dq' + cfg.id + qi + '" type="text" autocomplete="off" placeholder="Sua resposta"><button class="btn" type="button">Conferir</button></div><div class="gfb" aria-live="polite"></div>');
      var inp = $("input", d), fb = $(".gfb", d), tent = 0;
      function conf() {
        var ok = (Array.isArray(q.r) ? q.r : [q.r]).some(function (r) { return typeof r === "number" ? Math.abs(num(inp.value.replace(/\./g, "").replace(",", "."), NaN) - r) < 0.01 || Math.abs(num(inp.value, NaN) - r) < 0.01 : norm(inp.value) === norm(r); });
        if (ok) { fb.innerHTML = '<span style="color:var(--ok)"><b>✔ Certo!</b></span> ' + (q.expl || ""); inp.disabled = true; respondidas[qi] = 1; api.ev(cfg.id + ":resp:" + Object.keys(respondidas).length); if (Object.keys(respondidas).length === cfg.perguntas.length) api.ev(cfg.id + ":todas"); }
        else { tent++; fb.innerHTML = "<b>Ainda não.</b> " + (q.dica || "") + (tent >= 2 ? " <i>Resposta: " + esc(Array.isArray(q.r) ? q.r[0] : q.r) + "</i>" : ""); }
      }
      $("button", d).onclick = conf; inp.onkeydown = function (e) { if (e.key === "Enter") conf(); };
      PG.appendChild(d);
    });
    desenha();
  });

  /* Matriz de risco: probabilidade × impacto, comparação com o especialista e tratamento. */
  FSI.sim("risco", function (host, cfg, api) {
    var A = cfg.ameacas, R = A.map(function () { return { p: 0, i: 0, t: "" }; }), TR = ["Mitigar", "Transferir", "Evitar", "Aceitar"];
    function nivel(r) { return r === 0 ? ["—", ""] : r <= 4 ? ["Baixo", "nv-b"] : r <= 9 ? ["Médio", "nv-m"] : r <= 16 ? ["Alto", "nv-a"] : ["Crítico", "nv-c"]; }
    function sel(nome, val, k) { var h = '<select data-' + nome + '="' + k + '" aria-label="' + (nome === "p" ? "Probabilidade" : "Impacto") + " de " + esc(A[k].t) + '"><option value="0">—</option>'; for (var v = 1; v <= 5; v++) h += '<option value="' + v + '"' + (val === v ? " selected" : "") + ">" + v + "</option>"; return h + "</select>"; }
    host.innerHTML = '<p class="instr">Probabilidade e impacto vão de 1 (muito baixo) a 5 (muito alto). Risco = probabilidade × impacto.</p><div class="tbl-wrap" data-t></div><div class="row"><button class="btn sec" type="button" data-cmp>Comparar com a análise do especialista</button><button class="btn" type="button" data-trt>Conferir tratamentos</button></div><div class="sim-out" aria-live="polite" hidden></div><h4 style="font:700 22px Barlow Condensed,sans-serif;margin:12px 0 0">Matriz de calor</h4><div class="matriz" data-m aria-label="Matriz de risco: linhas são impacto, colunas são probabilidade"></div>';
    function desenha(cmp) {
      $("[data-t]", host).innerHTML = '<table class="tbl"><thead><tr><th>#</th><th>Ameaça</th><th>Prob.</th><th>Impacto</th><th class="num">Risco</th><th>Nível</th><th>Tratamento</th>' + (cmp ? "<th>Especialista</th>" : "") + "</tr></thead><tbody>" + A.map(function (a, k) {
        var r = R[k].p * R[k].i, nv = nivel(r), ref = a.p * a.i;
        return "<tr><td>" + (k + 1) + "</td><td>" + esc(a.t) + "</td><td>" + sel("p", R[k].p, k) + "</td><td>" + sel("i", R[k].i, k) + '</td><td class="num">' + (r || "—") + '</td><td class="' + nv[1] + '">' + nv[0] + '</td><td><select data-tr="' + k + '" aria-label="Tratamento de ' + esc(a.t) + '"><option value="">—</option>' + TR.map(function (t) { return "<option" + (R[k].t === t ? " selected" : "") + ">" + t + "</option>"; }).join("") + "</select></td>" + (cmp ? "<td>P" + a.p + " × I" + a.i + " = <b class='" + nivel(ref)[1] + "'>" + ref + " (" + nivel(ref)[0] + ")</b></td>" : "") + "</tr>";
      }).join("") + "</tbody></table>";
      $$("select", host).forEach(function (s) {
        s.onchange = function () {
          var k = +(s.getAttribute("data-p") || s.getAttribute("data-i") || s.getAttribute("data-tr"));
          if (s.hasAttribute("data-p")) R[k].p = +s.value; else if (s.hasAttribute("data-i")) R[k].i = +s.value; else R[k].t = s.value;
          desenha(cmp); if (R.every(function (x) { return x.p && x.i; })) api.ev(cfg.id + ":avaliou");
          var f = $('[data-' + (s.hasAttribute("data-p") ? "p" : s.hasAttribute("data-i") ? "i" : "tr") + '="' + k + '"]', host); if (f) f.focus();
        };
      });
      var m = ""; for (var i = 5; i >= 1; i--) { m += '<div class="ax">I' + i + "</div>"; for (var p = 1; p <= 5; p++) { var r = i * p, cl = r <= 4 ? "r1" : r <= 9 ? "r2" : r <= 16 ? "r3" : "r4", dentro = ""; R.forEach(function (x, k) { if (x.p === p && x.i === i) dentro += "<i>" + (k + 1) + "</i>"; }); m += '<div class="' + cl + '">' + dentro + "</div>"; } }
      m += '<div class="ax"></div>' + [1, 2, 3, 4, 5].map(function (p) { return '<div class="ax">P' + p + "</div>"; }).join("");
      $("[data-m]", host).innerHTML = m;
    }
    desenha(false);
    $("[data-cmp]", host).onclick = function () {
      desenha(true); var out = $(".sim-out", host); out.hidden = false; out.className = "sim-out";
      var dif = A.filter(function (a, k) { return R[k].p && R[k].i && Math.abs(R[k].p * R[k].i - a.p * a.i) >= 6; }).length;
      out.innerHTML = "<p>A coluna <b>Especialista</b> mostra a análise de referência. " + (dif ? dif + " ameaça(s) ficaram bem longe da referência: releia o cenário e discuta com a turma — análise de risco também é argumentação." : "Sua análise ficou próxima da referência.") + "</p>";
      api.ev(cfg.id + ":comparou");
    };
    $("[data-trt]", host).onclick = function () {
      var out = $(".sim-out", host); out.hidden = false;
      if (R.some(function (x) { return !x.t; })) { out.className = "sim-out bad"; out.textContent = "Escolha um tratamento para cada ameaça antes de conferir."; return; }
      var ok = 0, h = "<ul>";
      A.forEach(function (a, k) { var c = R[k].t === a.trat; if (c) ok++; h += "<li><b>" + (k + 1) + ". " + (c ? "✔" : "✘ esperado: " + a.trat) + "</b> — " + a.fb + "</li>"; });
      out.className = "sim-out " + (ok === A.length ? "ok" : ""); out.innerHTML = "<p><b>" + ok + " de " + A.length + " tratamentos alinhados à referência.</b></p>" + h + "</ul>";
      api.ev(cfg.id + ":tratou"); if (ok === A.length) api.ev(cfg.id + ":tratou-certo");
    };
  });

  /* ===================== Sistemas Operacionais ===================== */
  function gantt(linhas, total) {
    var esc_ = ""; for (var t = 0; t < total; t++) esc_ += "<span>" + (t % Math.max(1, Math.ceil(total / 20)) === 0 ? t : "") + "</span>";
    return '<div class="gantt">' + linhas.map(function (l) {
      return '<div class="gl"><b>' + esc(l.nome) + '</b><div class="gt">' + l.seg.map(function (s) { var w = (100 * (s.f - s.i)) / total; return '<span class="' + (s.c || "ocioso") + '" style="width:' + w + '%" title="' + esc(s.t) + " de " + s.i + " a " + s.f + '">' + (w > 4 ? esc(s.r || s.t) : "") + "</span>"; }).join("") + "</div></div>";
    }).join("") + '<div class="gescala"><span></span><div>' + esc_ + "</div></div></div>";
  }
  function junta(seg) { var r = []; seg.forEach(function (s) { var u = r[r.length - 1]; if (u && u.t === s.t && u.f === s.i) u.f = s.f; else r.push({ i: s.i, f: s.f, t: s.t, c: s.c, r: s.r }); }); return r; }

  /* Mono x multiprogramação: o que a CPU faz enquanto um programa espera a E/S. */
  FSI.sim("multiprog", function (host, cfg, api) {
    var base = cfg.progs.map(function (p) { return { n: p.n, r: p.r.slice() }; }), progs = base.map(function (p) { return { n: p.n, r: p.r.slice() }; }), feitos = {};
    host.innerHTML = '<div class="tbl-wrap" data-p></div><div class="row"><button class="btn" type="button" data-m="mono">▶ Monoprogramação</button><button class="btn" type="button" data-m="multi">▶ Multiprogramação</button><button class="btn sec" type="button" data-add="io">+ Programa I/O-bound</button><button class="btn sec" type="button" data-add="cpu">+ Programa CPU-bound</button><button class="btn sec" type="button" data-rst>Restaurar</button></div><div data-g></div><div class="sim-out" aria-live="polite">Cada programa alterna rajadas de <b>CPU</b> (cálculo) e de <b>E/S</b> (espera do disco, da rede, do teclado). Rode os dois modos e compare o uso da CPU.</div>';
    function tabela() { $("[data-p]", host).innerHTML = '<table class="tbl"><thead><tr><th>Programa</th><th>Rajadas (CPU, E/S, CPU…) em unidades de tempo</th><th class="num">CPU total</th><th class="num">E/S total</th></tr></thead><tbody>' + progs.map(function (p, k) { var c = 0, e = 0; p.r.forEach(function (x, j) { if (j % 2) e += x; else c += x; }); return '<tr><td><span class="cP' + k + '" style="display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px"></span>' + esc(p.n) + "</td><td>" + p.r.map(function (x, j) { return (j % 2 ? "E/S " : "CPU ") + x; }).join(" → ") + '</td><td class="num">' + c + '</td><td class="num">' + e + "</td></tr>"; }).join("") + "</tbody></table>"; }
    function mono() {
      var t = 0, cpu = [], io = progs.map(function () { return []; });
      progs.forEach(function (p, k) { p.r.forEach(function (x, j) { if (j % 2) { io[k].push({ i: t, f: t + x, t: "E/S", c: "cP" + k, r: "E/S" }); cpu.push({ i: t, f: t + x, t: "ociosa" }); } else cpu.push({ i: t, f: t + x, t: p.n, c: "cP" + k }); t += x; }); });
      return { t: t, cpu: junta(cpu), io: io };
    }
    function multi() {
      var st = progs.map(function (p) { return { j: 0, rest: p.r[0], io: false, fim: false }; }), fila = progs.map(function (p, k) { return k; }), run = -1, t = 0, cpu = [], io = progs.map(function () { return []; });
      while (st.some(function (s) { return !s.fim; }) && t < 500) {
        st.forEach(function (s, k) { if (s.io && s.rest <= 0) { s.io = false; s.j++; if (s.j >= progs[k].r.length) s.fim = true; else { s.rest = progs[k].r[s.j]; fila.push(k); } } });
        if (run < 0 && fila.length) run = fila.shift();
        if (run >= 0) cpu.push({ i: t, f: t + 1, t: progs[run].n, c: "cP" + run }); else cpu.push({ i: t, f: t + 1, t: "ociosa" });
        st.forEach(function (s, k) { if (s.io) { io[k].push({ i: t, f: t + 1, t: "E/S", c: "cP" + k, r: "E/S" }); s.rest--; } });
        if (run >= 0) { var s = st[run]; s.rest--; if (s.rest <= 0) { s.j++; if (s.j >= progs[run].r.length) s.fim = true; else { s.rest = progs[run].r[s.j]; s.io = true; } run = -1; } }
        t++;
      }
      return { t: t, cpu: junta(cpu), io: io.map(junta) };
    }
    function roda(modo) {
      var R = modo === "mono" ? mono() : multi(), ocup = 0; R.cpu.forEach(function (s) { if (s.c) ocup += s.f - s.i; });
      var u = Math.round((100 * ocup) / R.t);
      $("[data-g]", host).innerHTML = "<h4 style='margin:10px 0 0'>" + (modo === "mono" ? "Monoprogramação: um programa de cada vez" : "Multiprogramação: enquanto um espera, outro usa a CPU") + "</h4>" + gantt([{ nome: "CPU", seg: R.cpu }].concat(progs.map(function (p, k) { return { nome: p.n + " E/S", seg: R.io[k] }; })), R.t);
      feitos[modo] = { t: R.t, u: u, n: progs.length };
      var out = $(".sim-out", host), h = "<p><b>" + (modo === "mono" ? "Mono" : "Multi") + ":</b> tempo total " + R.t + " · CPU ocupada " + ocup + " de " + R.t + " → <b>uso da CPU " + u + "%</b>.</p>";
      if (feitos.mono && feitos.multi && feitos.mono.n === feitos.multi.n) { h += "<p>Comparação: a multiprogramação terminou tudo em <b>" + feitos.multi.t + "</b> em vez de <b>" + feitos.mono.t + "</b> e subiu o uso da CPU de " + feitos.mono.u + "% para " + feitos.multi.u + "%. A CPU não ficou de braços cruzados esperando a E/S.</p>"; api.ev(cfg.id + ":comparou"); }
      out.innerHTML = h; api.ev(cfg.id + ":" + modo); if (modo === "multi" && u >= 80) api.ev(cfg.id + ":util80");
    }
    $$("[data-m]", host).forEach(function (b) { b.onclick = function () { roda(b.getAttribute("data-m")); }; });
    $$("[data-add]", host).forEach(function (b) { b.onclick = function () { if (progs.length >= 5) { $(".sim-out", host).textContent = "Máximo de 5 programas."; return; } var io = b.getAttribute("data-add") === "io"; progs.push({ n: (io ? "Chat " : "Render ") + (progs.length + 1), r: io ? [1, 4, 1, 4, 1] : [6, 1, 6] }); feitos = {}; tabela(); $("[data-g]", host).innerHTML = ""; api.ev(cfg.id + ":add"); }; });
    $("[data-rst]", host).onclick = function () { progs = base.map(function (p) { return { n: p.n, r: p.r.slice() }; }); feitos = {}; tabela(); $("[data-g]", host).innerHTML = ""; };
    tabela();
  });

  /* Estados de um processo: dispare os eventos e veja o processo mudar de estado (com PCB). */
  FSI.sim("estados", function (host, cfg, api) {
    var POS = { novo: [70, 104], pronto: [260, 104], executando: [470, 104], terminado: [650, 104], bloqueado: [365, 266] }, NOME = { novo: "Novo", pronto: "Pronto", executando: "Executando", bloqueado: "Bloqueado", terminado: "Terminado" };
    var TR = [["novo", "pronto", "admitir"], ["pronto", "executando", "escalonar"], ["executando", "pronto", "fim do quantum"], ["executando", "bloqueado", "pede E/S"], ["bloqueado", "pronto", "E/S concluída"], ["executando", "terminado", "termina"]];
    var EVT = [["admitir", "Admitir (criar)"], ["escalonar", "Escalonar (dar a CPU)"], ["quantum", "Fim do quantum"], ["es", "Pedir E/S"], ["esok", "E/S concluída"], ["fim", "Encerrar"]];
    var P = (cfg.procs || ["Navegador", "Editor", "Backup"]).map(function (n, k) { return { n: n, pid: 101 + k, e: "novo", pc: 0, ax: 0, arq: [], hist: [] }; }), sel = 0, ultimo = null;
    var svg = '<svg viewBox="0 0 740 336" role="img" aria-label="Diagrama de estados de processo"><defs><marker id="seta-est" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>';
    function linha(a, b, rot, curva, k) { var A = POS[a], B = POS[b], x1 = A[0] + (B[0] > A[0] ? 62 : B[0] < A[0] ? -62 : 0), y1 = A[1] + (B[1] > A[1] ? 26 : B[1] < A[1] ? -26 : 0), x2 = B[0] + (B[0] > A[0] ? -62 : B[0] < A[0] ? 62 : 0), y2 = B[1] + (B[1] > A[1] ? -26 : B[1] < A[1] ? 26 : 0); if (a === "executando" && b === "pronto") { return '<path data-tr="' + k + '" class="tr" style="color:var(--muted)" d="M' + (A[0] - 40) + "," + (A[1] - 26) + " C " + (A[0] - 80) + "," + (A[1] - 80) + " " + (B[0] + 80) + "," + (B[1] - 80) + " " + (B[0] + 40) + "," + (B[1] - 26) + '" marker-end="url(#seta-est)"/><text class="trl" x="' + (A[0] + B[0]) / 2 + '" y="' + (A[1] - 66) + '">' + rot + "</text>"; } if (a === "executando" && b === "bloqueado") { x1 = A[0] - 20; y1 = A[1] + 26; x2 = B[0] + 50; y2 = B[1] - 26; } if (a === "bloqueado" && b === "pronto") { x1 = A[0] - 50; y1 = A[1] - 26; x2 = B[0] + 20; y2 = B[1] + 26; } var mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 8; return '<line data-tr="' + k + '" class="tr" style="color:var(--muted)" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#seta-est)"/><text class="trl" x="' + mx + '" y="' + my + '">' + rot + "</text>"; }
    TR.forEach(function (t, k) { svg += linha(t[0], t[1], t[2], false, k); });
    Object.keys(POS).forEach(function (s) { svg += '<g class="st" data-st="' + s + '"><rect x="' + (POS[s][0] - 62) + '" y="' + (POS[s][1] - 26) + '" width="124" height="52" rx="12"/><text x="' + POS[s][0] + '" y="' + (POS[s][1] - 4) + '">' + NOME[s] + '</text><g class="toks" transform="translate(' + (POS[s][0] - 30) + "," + (POS[s][1] + 14) + ')"></g></g>'; });
    svg += "</svg>";
    host.innerHTML = '<div class="estados sv" tabindex="0" role="region" aria-label="Diagrama de estados">' + svg + '</div><p class="instr"><b>1.</b> Escolha um processo · <b>2.</b> dispare um evento. Só um processo pode estar Executando de cada vez (uma CPU).</p><div class="procs" role="group" aria-label="Processos"></div><div class="procs" role="group" aria-label="Eventos" data-ev></div><div class="sim-out" aria-live="polite"></div><h4 style="margin:8px 0 0">PCB do processo selecionado</h4><div class="pcb" data-pcb></div><div class="log" data-log role="log" aria-label="Histórico de transições"></div>';
    var CORES = ["#1F5135", "#8A5A00", "#7A3E8E", "#1D6B6B"];
    function desenha() {
      $$(".toks", host).forEach(function (g) { g.innerHTML = ""; });
      var por = {}; P.forEach(function (p, k) { (por[p.e] = por[p.e] || []).push(k); });
      Object.keys(por).forEach(function (s) { var g = $('[data-st="' + s + '"] .toks', host); por[s].forEach(function (k, j) { g.innerHTML += '<g class="tok"><circle cx="' + (j * 22) + '" cy="0" r="10" fill="' + CORES[k % 4] + '"/><text x="' + (j * 22) + '" y="4">P' + (k + 1) + "</text></g>"; }); });
      $$(".st", host).forEach(function (g) { g.classList.toggle("cheio", !!por[g.getAttribute("data-st")]); });
      $$(".tr", host).forEach(function (l) { l.classList.toggle("on", ultimo === +l.getAttribute("data-tr")); l.style.color = ultimo === +l.getAttribute("data-tr") ? "var(--accent)" : "var(--muted)"; });
      var pr = $(".procs", host); pr.innerHTML = "";
      P.forEach(function (p, k) { var b = el("button", { type: "button", "aria-pressed": sel === k ? "true" : "false" }, '<i style="background:' + CORES[k % 4] + '"></i>P' + (k + 1) + " · " + esc(p.n) + " <small>(" + NOME[p.e] + ")</small>"); b.onclick = function () { sel = k; desenha(); }; pr.appendChild(b); });
      var p = P[sel];
      $("[data-pcb]", host).innerHTML = "<div><b>PID</b>" + p.pid + "</div><div><b>Estado</b>" + NOME[p.e] + "</div><div><b>Contador de programa</b>0x" + (4096 + p.pc * 4).toString(16).toUpperCase() + "</div><div><b>Registrador AX</b>" + p.ax + "</div><div><b>Prioridade</b>" + (sel + 1) + "</div><div><b>Arquivos abertos</b>" + (p.arq.length ? esc(p.arq.join(", ")) : "nenhum") + "</div>";
    }
    var ev = $("[data-ev]", host);
    EVT.forEach(function (e) { var b = el("button", { type: "button" }, e[1]); b.onclick = function () { dispara(e[0]); }; ev.appendChild(b); });
    function log(t, cl) { var L = $("[data-log]", host); L.insertBefore(el("div", { class: cl || "" }, t), L.firstChild); }
    function erro(msg) { var o = $(".sim-out", host); o.className = "sim-out bad"; o.innerHTML = "<b>Transição proibida.</b> " + msg; log("✘ " + msg, "bad"); api.ev(cfg.id + ":erro"); }
    function vai(p, para, k, msg) {
      var de = p.e; p.e = para; ultimo = TR.findIndex(function (t) { return t[0] === de && t[1] === para; });
      if (de === "executando") { p.pc += 3 + Math.floor(Math.random() * 9); p.ax = Math.floor(Math.random() * 900) + 10; }
      p.hist.push(para); var o = $(".sim-out", host); o.className = "sim-out ok"; o.innerHTML = "<b>P" + (k + 1) + ": " + NOME[de] + " → " + NOME[para] + ".</b> " + msg;
      log("✔ P" + (k + 1) + " " + NOME[de] + " → " + NOME[para], "ok"); api.ev(cfg.id + ":" + de + ">" + para);
      var h = p.hist.slice(-4).join(">"); if (h === "executando>bloqueado>pronto>executando") api.ev(cfg.id + ":ciclo");
      if (para === "terminado") { api.ev(cfg.id + ":terminou"); if (P.every(function (q) { return q.e === "terminado"; })) api.ev(cfg.id + ":todos"); }
      desenha();
    }
    function dispara(e) {
      var p = P[sel], k = sel, exe = P.findIndex(function (q) { return q.e === "executando"; });
      if (e === "admitir") { if (p.e !== "novo") return erro("Só processos <b>novos</b> são admitidos. P" + (k + 1) + " já foi criado e está em " + NOME[p.e] + "."); return vai(p, "pronto", k, "O SO criou o PCB e colocou o processo na fila de prontos."); }
      if (e === "escalonar") { if (p.e === "bloqueado") return erro("Um processo <b>bloqueado</b> não vai direto para a CPU: quando a E/S termina ele volta para <b>Pronto</b> e espera a vez."); if (p.e !== "pronto") return erro("Só processos <b>prontos</b> podem ganhar a CPU. P" + (k + 1) + " está em " + NOME[p.e] + "."); if (exe >= 0) return erro("A CPU já está ocupada por <b>P" + (exe + 1) + "</b>. Com uma CPU, só um processo executa de cada vez: tire-o antes (quantum, E/S ou fim)."); return vai(p, "executando", k, "O escalonador escolheu este processo; o despachante carregou o contexto dele na CPU."); }
      if (e === "quantum") { if (p.e !== "executando") return erro("O fim do quantum só afeta quem está <b>executando</b>."); return vai(p, "pronto", k, "O tempo dele acabou (preempção). Volta para o fim da fila de prontos e o contexto fica salvo no PCB."); }
      if (e === "es") { if (p.e !== "executando") return erro("Só quem está <b>executando</b> pode pedir E/S — é uma instrução do programa."); p.arq.push(["dados.txt", "rede", "teclado"][p.arq.length % 3]); return vai(p, "bloqueado", k, "Pediu E/S e vai esperar o dispositivo. A CPU fica livre para outro processo."); }
      if (e === "esok") { if (p.e !== "bloqueado") return erro("Só um processo <b>bloqueado</b> espera a conclusão de E/S."); return vai(p, "pronto", k, "O dispositivo gerou uma interrupção: a E/S terminou. O processo volta para a fila de prontos (não direto para a CPU)."); }
      if (e === "fim") { if (p.e !== "executando") return erro("O processo encerra executando sua última instrução — precisa estar <b>executando</b>."); p.arq = []; return vai(p, "terminado", k, "O processo terminou; o SO libera memória, arquivos e o PCB."); }
    }
    desenha();
  });

  /* Escalonamento de CPU: FIFO, SJF, prioridade e Round Robin com gráfico de Gantt. */
  function escalona(procs, alg, q) {
    var P = procs.map(function (p, k) { return { k: k, n: p.n, ch: p.ch, d: p.d, pr: p.pr, rest: p.d, fim: 0, ini: null }; }), t = 0, seg = [], feitos = 0, n = P.length;
    if (alg === "rr") {
      var fila = [], chegou = {}, cur = null;
      function chegam(ate) { P.slice().sort(function (a, b) { return a.ch - b.ch || a.k - b.k; }).forEach(function (p) { if (!chegou[p.k] && p.ch <= ate) { chegou[p.k] = 1; fila.push(p); } }); }
      chegam(0);
      while (feitos < n && t < 1000) {
        if (!fila.length) { var prox = Math.min.apply(null, P.filter(function (p) { return !chegou[p.k]; }).map(function (p) { return p.ch; })); seg.push({ i: t, f: prox, t: "ociosa" }); t = prox; chegam(t); continue; }
        cur = fila.shift(); if (cur.ini == null) cur.ini = t; var dt = Math.min(q, cur.rest); seg.push({ i: t, f: t + dt, t: cur.n, c: "cP" + cur.k }); t += dt; cur.rest -= dt;
        chegam(t); if (cur.rest > 0) fila.push(cur); else { cur.fim = t; feitos++; }
      }
    } else {
      while (feitos < n && t < 1000) {
        var disp = P.filter(function (p) { return p.rest > 0 && p.ch <= t; });
        if (!disp.length) { var nx = Math.min.apply(null, P.filter(function (p) { return p.rest > 0; }).map(function (p) { return p.ch; })); seg.push({ i: t, f: nx, t: "ociosa" }); t = nx; continue; }
        disp.sort(function (a, b) { return alg === "sjf" ? a.d - b.d || a.ch - b.ch || a.k - b.k : alg === "prio" ? a.pr - b.pr || a.ch - b.ch || a.k - b.k : a.ch - b.ch || a.k - b.k; });
        var p = disp[0]; p.ini = t; seg.push({ i: t, f: t + p.d, t: p.n, c: "cP" + p.k }); t += p.d; p.rest = 0; p.fim = t; feitos++;
      }
    }
    P.forEach(function (p) { p.ta = p.fim - p.ch; p.es = p.ta - p.d; p.resp = p.ini - p.ch; });
    var med = function (c) { return Math.round((P.reduce(function (s, p) { return s + p[c]; }, 0) / n) * 100) / 100; };
    return { P: P, seg: junta(seg), t: t, mEs: med("es"), mTa: med("ta"), mResp: med("resp"), trocas: seg.filter(function (s) { return s.c; }).length - 1 };
  }
  FSI.escalona = escalona;
  var ALG = { fifo: "FIFO (FCFS)", sjf: "SJF (menor job primeiro)", prio: "Prioridade (menor número = maior prioridade)", rr: "Round Robin (circular)" };
  FSI.sim("escalonamento", function (host, cfg, api) {
    var procs = cfg.procs.map(function (p) { return Object.assign({}, p); });
    host.innerHTML = '<div class="tbl-wrap" data-t></div><div class="row"><button class="btn sec" type="button" data-add>+ Processo</button><button class="btn sec" type="button" data-rm>− Processo</button><button class="btn sec" type="button" data-rst>Restaurar exemplo</button></div><div class="sim-bar"><label>Algoritmo <select data-alg>' + Object.keys(ALG).map(function (k) { return '<option value="' + k + '">' + ALG[k] + "</option>"; }).join("") + '</select></label><label data-ql>Quantum <input type="number" min="1" max="10" value="' + (cfg.quantum || 2) + '" data-q></label><button class="btn" type="button" data-run>▶ Executar</button><button class="btn sec" type="button" data-cmp>Comparar os 4 algoritmos</button></div><div data-g></div><div class="sim-out" aria-live="polite">Escolha um algoritmo e clique em <b>Executar</b>. Tempo de espera = tempo na fila de prontos; turnaround = término − chegada.</div>';
    function tabela() {
      $("[data-t]", host).innerHTML = '<table class="tbl"><thead><tr><th>Processo</th><th>Chegada</th><th>Duração (rajada)</th><th>Prioridade</th></tr></thead><tbody>' + procs.map(function (p, k) { return '<tr><td><span class="cP' + k + '" style="display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px"></span>' + esc(p.n) + '</td><td><input type="number" min="0" max="30" value="' + p.ch + '" data-k="' + k + '" data-c="ch" aria-label="Chegada de ' + p.n + '"></td><td><input type="number" min="1" max="20" value="' + p.d + '" data-k="' + k + '" data-c="d" aria-label="Duração de ' + p.n + '"></td><td><input type="number" min="1" max="9" value="' + p.pr + '" data-k="' + k + '" data-c="pr" aria-label="Prioridade de ' + p.n + '"></td></tr>'; }).join("") + "</tbody></table>";
      $$("input[data-k]", host).forEach(function (i) { i.onchange = function () { var v = Math.max(+i.min, Math.min(+i.max, Math.round(num(i.value, 1)))); i.value = v; procs[+i.getAttribute("data-k")][i.getAttribute("data-c")] = v; api.ev(cfg.id + ":editou"); }; });
    }
    function qVis() { $("[data-ql]", host).style.display = $("[data-alg]", host).value === "rr" ? "" : "none"; }
    $("[data-alg]", host).onchange = qVis;
    $("[data-add]", host).onclick = function () { if (procs.length >= 6) return; procs.push({ n: "P" + (procs.length + 1), ch: procs.length, d: 3, pr: 3 }); tabela(); api.ev(cfg.id + ":editou"); };
    $("[data-rm]", host).onclick = function () { if (procs.length <= 2) return; procs.pop(); tabela(); };
    $("[data-rst]", host).onclick = function () { procs = cfg.procs.map(function (p) { return Object.assign({}, p); }); tabela(); };
    $("[data-run]", host).onclick = function () {
      var a = $("[data-alg]", host).value, q = Math.max(1, Math.round(num($("[data-q]", host).value, 2))), R = escalona(procs, a, q);
      $("[data-g]", host).innerHTML = "<h4 style='margin:8px 0 0'>" + ALG[a] + (a === "rr" ? " · quantum " + q : "") + "</h4>" + gantt([{ nome: "CPU", seg: R.seg }], R.t) +
        '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Processo</th><th class="num">Chegada</th><th class="num">Duração</th><th class="num">Término</th><th class="num">Turnaround</th><th class="num">Espera</th></tr></thead><tbody>' + R.P.map(function (p) { return "<tr><td>" + esc(p.n) + '</td><td class="num">' + p.ch + '</td><td class="num">' + p.d + '</td><td class="num">' + p.fim + '</td><td class="num">' + p.ta + '</td><td class="num">' + p.es + "</td></tr>"; }).join("") + '<tr><th colspan="4">Médias</th><th class="num">' + R.mTa + '</th><th class="num">' + R.mEs + "</th></tr></tbody></table></div>";
      $(".sim-out", host).innerHTML = "<b>Espera média: " + R.mEs + "</b> · turnaround médio: " + R.mTa + " · trocas de contexto: " + R.trocas + "." + (a === "fifo" ? " Repare se algum processo longo na frente fez os curtos esperarem (efeito comboio)." : a === "rr" ? " Diminua o quantum e veja as trocas de contexto aumentarem; aumente muito e o RR vira FIFO." : a === "prio" ? " Processos de prioridade baixa podem esperar muito (inanição); o envelhecimento (aging) resolve." : " O SJF dá a menor espera média, mas exige saber a duração com antecedência.");
      api.ev(cfg.id + ":" + a); if (a === "rr") api.ev(cfg.id + ":rr:q" + q);
    };
    $("[data-cmp]", host).onclick = function () {
      var q = Math.max(1, Math.round(num($("[data-q]", host).value, 2))), R = Object.keys(ALG).map(function (a) { return [a, escalona(procs, a, q)]; }), mx = Math.max.apply(null, R.map(function (r) { return r[1].mEs; })) || 1, best = R.slice().sort(function (a, b) { return a[1].mEs - b[1].mEs; })[0];
      $("[data-g]", host).innerHTML = "<h4 style='margin:8px 0 4px'>Espera média por algoritmo (quantum " + q + " no RR)</h4><div class='barras'>" + R.map(function (r) { return "<div><span>" + ALG[r[0]].split(" (")[0] + '</span><i style="width:' + Math.max(2, (100 * r[1].mEs) / mx) + '%"></i><b>' + r[1].mEs + "</b></div>"; }).join("") + "</div>";
      $(".sim-out", host).innerHTML = "Com estes processos, a menor espera média foi do <b>" + ALG[best[0]].split(" (")[0] + "</b>. Mude as durações ou as chegadas e compare de novo: não existe algoritmo perfeito para tudo.";
      api.ev(cfg.id + ":comparou");
    };
    tabela(); qVis();
  });

  /* Condição de corrida: dois caixas eletrônicos sacando da mesma conta, com e sem trava (mutex). */
  FSI.sim("corrida", function (host, cfg, api) {
    var S0 = cfg.saldo || 500, saques = { A: cfg.a || 100, B: cfg.b || 50 }, st, PASSOS = ["Ler o saldo da conta", "Calcular saldo − saque", "Gravar o novo saldo"];
    host.innerHTML = '<div class="sim-bar"><label><input type="checkbox" data-mx> Usar trava (mutex) na região crítica</label><button class="btn sec" type="button" data-rst>Recomeçar</button></div><div class="dev" data-cx></div><div class="sim-out" aria-live="polite"></div><div class="log" data-log role="log" aria-label="Ordem de execução"></div>';
    function zera() { st = { saldo: S0, A: { p: 0, loc: null }, B: { p: 0, loc: null }, trava: null, ordem: [] }; $("[data-log]", host).innerHTML = ""; $(".sim-out", host).className = "sim-out"; $(".sim-out", host).innerHTML = "Saldo inicial R$ " + S0 + ". Caixa A saca R$ " + saques.A + " e caixa B saca R$ " + saques.B + ". O certo, no fim, é R$ " + (S0 - saques.A - saques.B) + ". Escolha você a ordem dos passos."; desenha(); }
    function desenha() {
      var mx = $("[data-mx]", host).checked;
      $("[data-cx]", host).innerHTML = '<div><b>Conta (memória compartilhada)</b><span style="font:700 26px JetBrains Mono,monospace">R$ ' + st.saldo + "</span>" + (mx ? "<br><small>Trava: " + (st.trava ? "com o caixa " + st.trava : "livre") + "</small>" : "") + "</div>" + ["A", "B"].map(function (c) { var x = st[c]; return "<div><b>Caixa " + c + " · saque R$ " + saques[c] + "</b><small>Variável local: " + (x.loc == null ? "—" : "R$ " + x.loc) + "</small><ol style='padding-left:20px;margin:6px 0'>" + PASSOS.map(function (p, i) { return "<li style='" + (i < x.p ? "color:var(--ok)" : i === x.p ? "font-weight:700" : "color:var(--muted)") + "'>" + p + (i < x.p ? " ✓" : "") + "</li>"; }).join("") + '</ol><button class="btn" type="button" data-c="' + c + '"' + (x.p >= 3 ? " disabled" : "") + ">Próximo passo do caixa " + c + "</button></div>"; }).join("");
      $$("[data-c]", host).forEach(function (b) { b.onclick = function () { passo(b.getAttribute("data-c")); }; });
    }
    function log(t, cl) { $("[data-log]", host).appendChild(el("div", { class: cl || "" }, t)); }
    function passo(c) {
      var x = st[c], mx = $("[data-mx]", host).checked, out = $(".sim-out", host);
      if (x.p === 0) { if (mx && st.trava && st.trava !== c) { out.className = "sim-out bad"; out.innerHTML = "<b>Caixa " + c + " bloqueado:</b> a trava está com o caixa " + st.trava + ". Ele precisa terminar a região crítica (ler → calcular → gravar) primeiro."; log("⏸ " + c + " tentou entrar, mas a trava está com " + st.trava, "bad"); api.ev(cfg.id + ":bloqueou"); return; } if (mx) st.trava = c; x.loc = st.saldo; log(c + ": leu saldo = R$ " + st.saldo); }
      else if (x.p === 1) { x.loc = x.loc - saques[c]; log(c + ": calculou " + (x.loc + saques[c]) + " − " + saques[c] + " = R$ " + x.loc); }
      else { st.saldo = x.loc; log(c + ": gravou saldo = R$ " + st.saldo); if (mx) st.trava = null; }
      x.p++; desenha();
      if (st.A.p === 3 && st.B.p === 3) {
        var certo = S0 - saques.A - saques.B;
        if (st.saldo === certo) { out.className = "sim-out ok"; out.innerHTML = "<b>Saldo final R$ " + st.saldo + " — correto.</b> " + (mx ? "A trava garantiu a exclusão mútua: um caixa só leu o saldo depois que o outro gravou." : "Desta vez deu certo porque um caixa terminou antes do outro começar — sorte da ordem, não garantia."); api.ev(cfg.id + (mx ? ":mutex-ok" : ":sorte")); }
        else { out.className = "sim-out bad"; out.innerHTML = "<b>Saldo final R$ " + st.saldo + " — errado! Deveria ser R$ " + certo + ".</b> Os dois caixas leram o saldo antigo e o último a gravar apagou a atualização do outro: isso é uma <b>condição de corrida</b>. Ligue a trava (mutex) e tente de novo."; api.ev(cfg.id + ":perdeu"); }
      }
    }
    $("[data-rst]", host).onclick = zera; $("[data-mx]", host).onchange = zera;
    zera();
  });

  /* Spooling de impressão: sem spool os programas travam esperando a impressora; com spool, seguem livres. */
  FSI.sim("spool", function (host, cfg, api) {
    var apps = [["Editor de texto", 3], ["Navegador", 2], ["Planilha", 4]], fila = [], imp = null, timer = null, impressos = 0, est = apps.map(function () { return "livre"; });
    host.innerHTML = '<div class="sim-bar"><label><input type="checkbox" data-sp> Spooling ligado (fila no disco)</label><button class="btn sec" type="button" data-rst>Recomeçar</button></div><div class="dev" data-apps></div><div class="dev"><div><b>🖨 Impressora</b><span data-imp>Livre</span></div><div><b>Spool (fila no disco)</b><div class="fila" data-fila aria-live="polite"></div></div></div><div class="sim-out" aria-live="polite">Mande os três programas imprimirem, com o spooling desligado e depois ligado. Observe quem fica travado.</div>';
    var CORES = ["#1F5135", "#8A5A00", "#7A3E8E"];
    function desenha() {
      var sp = $("[data-sp]", host).checked;
      $("[data-apps]", host).innerHTML = apps.map(function (a, k) { return "<div><b>" + a[0] + "</b><span class='" + (est[k] === "travado" ? "st-trav" : "st-ok") + "'>" + (est[k] === "travado" ? "⏸ Travado esperando a impressora" : est[k] === "spool" ? "✓ Livre (job está no spool)" : est[k] === "imprimindo" ? "⏸ Ocupado imprimindo direto" : "✓ Livre") + '</span><br><button class="btn" type="button" data-a="' + k + '"' + (est[k] !== "livre" ? " disabled" : "") + ">Imprimir (" + a[1] + " páginas)</button></div>"; }).join("");
      $$("[data-a]", host).forEach(function (b) { b.onclick = function () { pede(+b.getAttribute("data-a")); }; });
      $("[data-imp]", host).innerHTML = imp ? "Imprimindo <b>" + apps[imp.k][0] + "</b>: página " + imp.feitas + " de " + apps[imp.k][1] : "Livre";
      $("[data-fila]", host).innerHTML = fila.length ? fila.map(function (j) { return '<span style="background:' + CORES[j.k] + '">' + apps[j.k][0] + "</span>"; }).join("") : '<small class="instr">' + (sp ? "vazia" : "desligado") + "</small>";
    }
    function pede(k) {
      var sp = $("[data-sp]", host).checked, out = $(".sim-out", host);
      if (sp) { fila.push({ k: k }); est[k] = "spool"; out.innerHTML = apps[k][0] + " gravou o documento no spool e já está livre para continuar trabalhando."; if (fila.length + (imp ? 1 : 0) >= 3) api.ev(cfg.id + ":fila3"); setTimeout(function () { if (est[k] === "spool") { est[k] = "livre"; desenha(); } }, 900); }
      else if (imp || fila.length) { fila.push({ k: k }); est[k] = "travado"; out.innerHTML = "<b>" + apps[k][0] + " travou:</b> a impressora está ocupada e, sem spool, o programa fica bloqueado até ela liberar."; api.ev(cfg.id + ":travou"); }
      else { fila.push({ k: k }); est[k] = "imprimindo"; }
      roda(); desenha();
    }
    function roda() {
      if (timer) return;
      timer = setInterval(function () {
        if (!imp) { if (!fila.length) { clearInterval(timer); timer = null; desenha(); return; } var j = fila.shift(); imp = { k: j.k, feitas: 0 }; if (!$("[data-sp]", host).checked) est[j.k] = "imprimindo"; }
        imp.feitas++;
        if (imp.feitas >= apps[imp.k][1]) { if (est[imp.k] === "imprimindo") est[imp.k] = "livre"; if ($("[data-sp]", host).checked) { impressos++; if (impressos >= 3) api.ev(cfg.id + ":impressos3"); } imp = null; }
        desenha();
      }, 800);
    }
    $("[data-rst]", host).onclick = function () { clearInterval(timer); timer = null; fila = []; imp = null; impressos = 0; est = apps.map(function () { return "livre"; }); desenha(); };
    $("[data-sp]", host).onchange = function () { $("[data-rst]", host).onclick(); };
    desenha();
  });

  /* Alocação contígua: first-fit, best-fit e worst-fit, fragmentação e compactação. */
  FSI.sim("alocacao", function (host, cfg, api) {
    var ini = cfg.mapa || [["SO", 150], [null, 100], ["A", 80], [null, 500], ["B", 120], [null, 200], ["C", 60], [null, 300], ["D", 90], [null, 600]], mem, novos, cont;
    var COR = { SO: "so", A: "cP5", B: "cP5", C: "cP5", D: "cP5" };
    host.innerHTML = '<div class="sv" tabindex="0" role="region" aria-label="Mapa da memória"><div class="mem" data-mem></div></div><p class="instr" data-st></p><div class="sim-bar"><label>Novo processo de <input type="number" min="10" max="900" value="' + (cfg.tam || 212) + '" data-t> KB</label><label>Estratégia <select data-e><option value="first">First-fit (primeiro que cabe)</option><option value="best">Best-fit (o menor que cabe)</option><option value="worst">Worst-fit (o maior)</option></select></label><button class="btn" type="button" data-al>Alocar</button></div><div class="sim-bar"><label>Liberar <select data-lib></select></label><button class="btn sec" type="button" data-lb>Liberar</button><button class="btn sec" type="button" data-cp>Compactar</button><button class="btn sec" type="button" data-rst>Recomeçar</button></div><div class="sim-out" aria-live="polite">Blocos cinza são <b>livres</b>. Escolha uma estratégia e aloque um processo de 212 KB.</div>';
    function zera() { mem = ini.map(function (b) { return { p: b[0], t: b[1] }; }); novos = []; cont = 0; desenha(); }
    function livres() { return mem.map(function (b, i) { return [b, i]; }).filter(function (x) { return !x[0].p; }); }
    function desenha() {
      var tot = mem.reduce(function (s, b) { return s + b.t; }, 0);
      $("[data-mem]", host).innerHTML = mem.map(function (b) { var cl = !b.p ? "livre" : b.p === "SO" ? "so" : "uso " + (COR[b.p] || "cP" + (1 + (novos.indexOf(b.p) % 4))); return '<div class="' + cl + '" style="width:' + (100 * b.t) / tot + '%" title="' + (b.p || "livre") + " " + b.t + ' KB">' + (b.p ? esc(b.p) : "livre") + "<br>" + b.t + "</div>"; }).join("");
      var L = livres().map(function (x) { return x[0].t; }), soma = L.reduce(function (s, v) { return s + v; }, 0);
      $("[data-st]", host).textContent = "Livre no total: " + soma + " KB em " + L.length + " bloco(s) · maior bloco livre: " + (L.length ? Math.max.apply(null, L) : 0) + " KB.";
      $("[data-lib]", host).innerHTML = novos.length ? novos.map(function (p) { return "<option>" + p + "</option>"; }).join("") : "<option value=''>(nenhum processo novo)</option>";
    }
    $("[data-al]", host).onclick = function () {
      var t = Math.round(num($("[data-t]", host).value, 0)), e = $("[data-e]", host).value, L = livres().filter(function (x) { return x[0].t >= t; }), out = $(".sim-out", host);
      if (t <= 0) return;
      if (!L.length) { var soma = livres().reduce(function (s, x) { return s + x[0].t; }, 0); out.className = "sim-out bad"; if (soma >= t) { out.innerHTML = "<b>Fragmentação externa!</b> Há " + soma + " KB livres no total, mas nenhum bloco contíguo de " + t + " KB. Experimente <b>Compactar</b>."; api.ev(cfg.id + ":fragext"); } else out.innerHTML = "<b>Memória insuficiente:</b> só há " + soma + " KB livres. Libere algum processo."; return; }
      var esc_ = e === "first" ? L[0] : L.slice().sort(function (a, b) { return e === "best" ? a[0].t - b[0].t : b[0].t - a[0].t; })[0], b = esc_[0], i = esc_[1], nome = "P" + (++cont), sobra = b.t - t;
      mem.splice(i, 1, { p: nome, t: t }); if (sobra > 0) mem.splice(i + 1, 0, { p: null, t: sobra }); novos.push(nome);
      out.className = "sim-out ok"; out.innerHTML = "<b>" + nome + " (" + t + " KB)</b> foi para o bloco livre de <b>" + b.t + " KB</b> com " + ({ first: "first-fit: o primeiro que coube", best: "best-fit: o menor que coube", worst: "worst-fit: o maior disponível" })[e] + ". Sobrou um buraco de " + sobra + " KB.";
      desenha(); api.ev(cfg.id + ":" + e);
    };
    function funde() { for (var i = mem.length - 1; i > 0; i--) if (!mem[i].p && !mem[i - 1].p) { mem[i - 1].t += mem[i].t; mem.splice(i, 1); } }
    $("[data-lb]", host).onclick = function () { var p = $("[data-lib]", host).value; if (!p) return; mem.forEach(function (b) { if (b.p === p) b.p = null; }); novos = novos.filter(function (x) { return x !== p; }); funde(); desenha(); $(".sim-out", host).className = "sim-out"; $(".sim-out", host).innerHTML = p + " terminou e liberou a memória; blocos livres vizinhos foram unidos."; api.ev(cfg.id + ":liberou"); };
    $("[data-cp]", host).onclick = function () { var oc = mem.filter(function (b) { return b.p; }), li = mem.filter(function (b) { return !b.p; }).reduce(function (s, b) { return s + b.t; }, 0); mem = oc.concat(li ? [{ p: null, t: li }] : []); desenha(); $(".sim-out", host).className = "sim-out"; $(".sim-out", host).innerHTML = "<b>Compactação:</b> todos os processos foram movidos para o início e os buracos viraram um só bloco de " + li + " KB. Custa caro: o sistema para enquanto copia a memória."; api.ev(cfg.id + ":compactou"); };
    $("[data-rst]", host).onclick = zera;
    zera();
  });

  /* Paginação: traduz endereço lógico em físico, com falta de página. */
  FSI.sim("paginacao", function (host, cfg, api) {
    var T = cfg.tam || 4096, NF = cfg.frames || 8, tab0 = cfg.tabela || [5, 2, null, 7, null, 0, 3, null], tab, carga, n = 0, pend = null;
    host.innerHTML = '<div class="duas" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))"><div><h4 style="margin:4px 0">Tabela de páginas do processo</h4><div class="tbl-wrap" data-tp></div></div><div><h4 style="margin:4px 0">Memória física (RAM) · frames de ' + T + ' bytes</h4><div class="tbl-wrap" data-rf></div></div></div><div class="sim-bar"><label>Endereço lógico (decimal) <input type="text" inputmode="numeric" value="' + (cfg.end || 9000) + '" data-e style="width:120px"></label><button class="btn" type="button" data-tr>Traduzir</button><button class="btn sec" type="button" data-pf disabled>Tratar a falta de página</button><button class="btn sec" type="button" data-rst>Recomeçar</button></div><div class="sim-out" aria-live="polite">Digite um endereço lógico e clique em Traduzir. Tamanho da página: <b>' + T + " bytes</b>; o processo tem " + tab0.length + " páginas (0 a " + (tab0.length - 1) + ").</div>";
    function zera() { tab = tab0.slice(); carga = []; tab.forEach(function (f, p) { if (f != null) carga.push(p); }); pend = null; $("[data-pf]", host).disabled = true; desenha(); }
    function desenha(hp) {
      $("[data-tp]", host).innerHTML = '<table class="tbl"><thead><tr><th class="num">Página</th><th>Frame</th><th>Válida?</th></tr></thead><tbody>' + tab.map(function (f, p) { return "<tr" + (hp === p ? ' style="outline:3px solid var(--accent)"' : "") + '><td class="num">' + p + "</td><td>" + (f == null ? "—" : f) + "</td><td>" + (f == null ? "não (está no disco)" : "sim") + "</td></tr>"; }).join("") + "</tbody></table>";
      var ram = []; for (var f = 0; f < NF; f++) { var dono = tab.indexOf(f); ram.push("<tr><td class='num'>" + f + "</td><td>" + (dono >= 0 ? "página " + dono + " deste processo" : f === 1 || f === 4 ? "outro processo" : "livre") + "</td></tr>"); }
      $("[data-rf]", host).innerHTML = '<table class="tbl"><thead><tr><th class="num">Frame</th><th>Conteúdo</th></tr></thead><tbody>' + ram.join("") + "</tbody></table>";
    }
    $("[data-tr]", host).onclick = function () {
      var E = Math.floor(num($("[data-e]", host).value.replace(/\D/g, ""), -1)), out = $(".sim-out", host);
      if (E < 0) { out.textContent = "Digite um número inteiro."; return; }
      var p = Math.floor(E / T), d = E % T;
      if (p >= tab.length) { out.className = "sim-out bad"; out.innerHTML = "<b>Endereço fora do espaço do processo.</b> " + E + " ÷ " + T + " dá a página " + p + ", mas o processo só tem páginas de 0 a " + (tab.length - 1) + ". A MMU gera uma exceção e o SO encerra o processo (proteção de memória)."; api.ev(cfg.id + ":protecao"); return; }
      var h = "<p><b>1.</b> Página = ⌊" + E + " ÷ " + T + "⌋ = <b>" + p + "</b></p><p><b>2.</b> Deslocamento = " + E + " mod " + T + " = <b>" + d + "</b></p>";
      if (tab[p] == null) { out.className = "sim-out bad"; out.innerHTML = h + "<p><b>3.</b> Tabela: a página " + p + " está marcada como <b>inválida</b> → <b>FALTA DE PÁGINA</b> (page fault). A MMU interrompe e o SO assume.</p>"; pend = { E: E, p: p }; $("[data-pf]", host).disabled = false; desenha(p); api.ev(cfg.id + ":falta"); return; }
      var F = tab[p] * T + d; out.className = "sim-out ok"; out.innerHTML = h + "<p><b>3.</b> Tabela: página " + p + " → <b>frame " + tab[p] + "</b></p><p><b>4.</b> Endereço físico = " + tab[p] + " × " + T + " + " + d + " = <b>" + F + "</b></p>";
      desenha(p); n++; api.ev(cfg.id + ":traduziu"); if (n >= 3) api.ev(cfg.id + ":3");
    };
    $("[data-pf]", host).onclick = function () {
      if (!pend) return;
      var usados = tab.filter(function (f) { return f != null; }).concat([1, 4]), livre = -1, vit = null;
      for (var f = 0; f < NF; f++) if (usados.indexOf(f) < 0) { livre = f; break; }
      if (livre < 0) { vit = carga.shift(); livre = tab[vit]; tab[vit] = null; }
      tab[pend.p] = livre; carga.push(pend.p);
      $(".sim-out", host).className = "sim-out"; $(".sim-out", host).innerHTML = "<b>Falta de página tratada:</b> " + (vit != null ? "não havia frame livre, então a página " + vit + " (a mais antiga, FIFO) voltou para o disco; " : "") + "o SO leu a página " + pend.p + " do disco para o <b>frame " + livre + "</b>, marcou-a como válida e mandou repetir a instrução. Clique em Traduzir de novo.";
      pend = null; $("[data-pf]", host).disabled = true; desenha(); api.ev(cfg.id + ":tratou");
    };
    $("[data-rst]", host).onclick = zera;
    zera();
  });

  /* Substituição de páginas: FIFO, LRU e Ótimo, passo a passo. */
  function substitui(refs, nf, alg) {
    var fr = [], passos = [], faltas = 0, ord = [], uso = {};
    refs.forEach(function (r, i) {
      var hit = fr.indexOf(r) >= 0, vit = null;
      if (!hit) {
        faltas++;
        if (fr.length < nf) { fr.push(r); ord.push(r); }
        else {
          if (alg === "fifo") vit = ord.shift();
          else if (alg === "lru") vit = fr.slice().sort(function (a, b) { return uso[a] - uso[b]; })[0];
          else { var prox = fr.map(function (p) { var k = refs.indexOf(p, i + 1); return [p, k < 0 ? 1e9 : k]; }); vit = prox.sort(function (a, b) { return b[1] - a[1]; })[0][0]; }
          fr[fr.indexOf(vit)] = r; if (alg === "fifo") ord.push(r);
        }
      }
      uso[r] = i; passos.push({ r: r, fr: fr.slice(), hit: hit, vit: vit });
    });
    return { passos: passos, faltas: faltas };
  }
  FSI.substitui = substitui;
  FSI.sim("substituicao", function (host, cfg, api) {
    var NOMES = { fifo: "FIFO", lru: "LRU (menos usada recentemente)", otimo: "Ótimo (a que demora mais a ser usada)" }, k = 0, R = null;
    host.innerHTML = '<div class="sim-bar"><label>Sequência de páginas <input type="text" data-r value="' + esc(cfg.refs || "7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1") + '" style="min-width:260px;flex:1"></label><label>Frames <input type="number" min="1" max="6" value="' + (cfg.frames || 3) + '" data-f></label><label>Algoritmo <select data-a><option value="fifo">FIFO</option><option value="lru">LRU</option><option value="otimo">Ótimo</option></select></label></div><div class="row"><button class="btn" type="button" data-p>Próximo passo</button><button class="btn" type="button" data-t>▶ Rodar tudo</button><button class="btn sec" type="button" data-z>Recomeçar</button><button class="btn sec" type="button" data-c>Comparar os três</button></div><div class="sv" tabindex="0" role="region" aria-label="Quadro de frames" data-g></div><div class="sim-out" aria-live="polite">Cada coluna é um acesso a uma página. Em vermelho, falta de página (a página não estava na RAM).</div>';
    function refs() { return $("[data-r]", host).value.split(/[\s,;]+/).filter(Boolean).map(Number).filter(function (x) { return !isNaN(x); }).slice(0, 30); }
    function calc() { var a = $("[data-a]", host).value, nf = Math.max(1, Math.min(6, Math.round(num($("[data-f]", host).value, 3)))); R = { a: a, nf: nf, rs: refs() }; R.res = substitui(R.rs, nf, a); }
    function desenha() {
      var P = R.res.passos.slice(0, k), n = R.rs.length, h = '<div class="frames" style="--n:' + n + '"><div class="rh">Página</div>' + R.rs.map(function (r, i) { return '<div class="ref" style="' + (i >= k ? "opacity:.45" : "") + '">' + r + "</div>"; }).join("");
      for (var f = 0; f < R.nf; f++) { h += '<div class="rh">Frame ' + f + "</div>"; for (var i = 0; i < n; i++) { var p = P[i]; h += p ? '<div class="' + (!p.hit && p.fr[f] === p.r ? "novo" : "") + '">' + (p.fr[f] != null ? p.fr[f] : "") + "</div>" : "<div></div>"; } }
      h += '<div class="rh">Resultado</div>' + R.rs.map(function (r, i) { var p = P[i]; return p ? '<div class="' + (p.hit ? "acerto" : "falta") + '" title="' + (p.hit ? "acerto" : "falta" + (p.vit != null ? ", saiu a página " + p.vit : "")) + '">' + (p.hit ? "✓" : "F") + "</div>" : "<div></div>"; }).join("") + "</div>";
      $("[data-g]", host).innerHTML = h;
      var f2 = P.filter(function (p) { return !p.hit; }).length, ult = P[P.length - 1];
      $(".sim-out", host).innerHTML = (ult ? "Acesso à página <b>" + ult.r + "</b>: " + (ult.hit ? "já estava na RAM (acerto)." : "falta de página" + (ult.vit != null ? "; o " + NOMES[R.a].split(" (")[0] + " escolheu tirar a página <b>" + ult.vit + "</b>." : "; havia frame livre.")) + "<br>" : "") + "<b>" + NOMES[R.a] + "</b> · faltas até agora: <b>" + f2 + "</b> em " + k + " acessos." + (k === n ? " Total: <b>" + R.res.faltas + " faltas</b>." : "");
    }
    $("[data-p]", host).onclick = function () { if (!R || k >= R.rs.length) { calc(); k = 0; } k++; desenha(); api.ev(cfg.id + ":passo"); if (k === R.rs.length) api.ev(cfg.id + ":" + R.a); };
    $("[data-t]", host).onclick = function () { calc(); k = R.rs.length; desenha(); api.ev(cfg.id + ":" + R.a); };
    $("[data-z]", host).onclick = function () { calc(); k = 0; desenha(); };
    $("[data-c]", host).onclick = function () {
      calc(); var rs = R.rs, nf = R.nf, res = ["fifo", "lru", "otimo"].map(function (a) { return [a, substitui(rs, nf, a).faltas]; }), mx = Math.max.apply(null, res.map(function (r) { return r[1]; }));
      $("[data-g]", host).innerHTML = "<div class='barras'>" + res.map(function (r) { return "<div><span>" + NOMES[r[0]].split(" (")[0] + '</span><i style="width:' + (100 * r[1]) / mx + '%"></i><b>' + r[1] + " faltas</b></div>"; }).join("") + "</div>";
      $(".sim-out", host).innerHTML = "Com " + nf + " frames e " + rs.length + " acessos: o <b>Ótimo</b> é o melhor possível, mas exige saber o futuro (serve de régua). O <b>LRU</b> chega perto usando o passado recente; o <b>FIFO</b> é simples, mas pode tirar uma página muito usada.";
      api.ev(cfg.id + ":comparou");
    };
    calc(); desenha();
  });

  /* Terminal Linux simulado: navegação, arquivos, permissões e processos. */
  FSI.sim("terminal", function (host, cfg, api) {
    function d(f, m) { return { t: "d", m: m || 493, f: f || {} }; }
    function a(c, m) { return { t: "-", m: m || 420, c: c || "" }; }
    var raiz, cwd, hist = [], hi = 0, USER = "aluno";
    function zera() {
      raiz = d({ home: d({ aluno: d({ documentos: d({ "trabalho.txt": a("Trabalho de Sistemas Operacionais\nTema: escalonamento de processos.\n") }), fotos: d({ "praia.jpg": a("(imagem)", 420) }), "script.sh": a("#!/bin/bash\necho \"Olá do script! O SO executou este arquivo.\"\n", 420), "leia-me.txt": a("Bem-vindo ao terminal do laboratório.\nDigite help para ver os comandos.\n") }) }), etc: d({ passwd: a("root:x:0:0:root:/root:/bin/bash\naluno:x:1000:1000:Aluno:/home/aluno:/bin/bash\n", 420), hostname: a("lab-ifs\n") }, 493), tmp: d({}, 1023), bin: d({ ls: a("", 493), bash: a("", 493) }) });
      cwd = ["home", "aluno"];
    }
    zera();
    host.innerHTML = '<div class="term" data-tm role="region" aria-label="Terminal Linux simulado"><div data-out role="log" aria-live="polite"></div><form data-f autocomplete="off"><span class="pr" data-pr></span><label class="sr" for="tin-' + (cfg.id || "t") + '">Comando</label><input id="tin-' + (cfg.id || "t") + '" data-in spellcheck="false" autocapitalize="off"></form></div><p class="instr">Comandos: <code>help</code>, <code>pwd</code>, <code>ls -l</code>, <code>cd</code>, <code>mkdir</code>, <code>touch</code>, <code>cat</code>, <code>echo texto &gt; arquivo</code>, <code>rm</code>, <code>chmod</code>, <code>./script.sh</code>, <code>ps</code>, <code>free -h</code>, <code>uname -a</code>, <code>whoami</code>, <code>clear</code>. Setas ↑ ↓ repetem comandos.</p>';
    var OUT = $("[data-out]", host), IN = $("[data-in]", host);
    function caminho(arr) { return "/" + arr.join("/"); }
    function bonito(arr) { var c = caminho(arr); return c.indexOf("/home/aluno") === 0 ? "~" + c.slice(11) : c; }
    function prompt() { $("[data-pr]", host).textContent = USER + "@lab-ifs:" + bonito(cwd) + "$"; }
    function linha(t, cl) { OUT.appendChild(el("div", { class: "tl " + (cl || "") }, t)); var tm = $("[data-tm]", host); tm.scrollTop = tm.scrollHeight; }
    function resolve(p) { if (!p) return cwd.slice(); var partes = p === "~" || p.indexOf("~/") === 0 ? ["home", "aluno"].concat(p.slice(2).split("/")) : p[0] === "/" ? p.split("/") : cwd.concat(p.split("/")), r = []; partes.forEach(function (x) { if (!x || x === ".") return; if (x === "..") r.pop(); else r.push(x); }); return r; }
    function no(arr) { var n = raiz; for (var i = 0; i < arr.length; i++) { if (!n || n.t !== "d" || !n.f[arr[i]]) return null; n = n.f[arr[i]]; } return n; }
    function pai(arr) { return no(arr.slice(0, -1)); }
    function perm(n) { var s = n.t === "d" ? "d" : "-", m = n.m; ["r", "w", "x", "r", "w", "x", "r", "w", "x"].forEach(function (c, i) { s += (m >> (8 - i)) & 1 ? c : "-"; }); return s; }
    function oct(m) { return ((m >> 6) & 7) + "" + ((m >> 3) & 7) + "" + (m & 7); }
    var CMD = {
      help: function () { return "Comandos disponíveis:\n  pwd            mostra a pasta atual\n  ls [-l] [-a]   lista arquivos (com -l mostra permissões)\n  cd PASTA       entra na pasta (cd .. volta, cd ~ vai para casa)\n  mkdir NOME     cria uma pasta\n  touch NOME     cria um arquivo vazio\n  cat ARQ        mostra o conteúdo\n  echo TXT > ARQ grava texto no arquivo\n  rm ARQ / rmdir PASTA  apagam\n  chmod 754 ARQ  muda permissões (também u+x, g-w, o-r...)\n  ./script.sh    executa um arquivo\n  ps             lista processos e seus estados\n  free -h        memória RAM e swap\n  uname -a       informações do sistema\n  man CMD        explica um comando"; },
      pwd: function () { api.ev("term:pwd"); return caminho(cwd); },
      whoami: function () { return USER; },
      uname: function (ar) { api.ev("term:uname"); return ar.indexOf("-a") >= 0 ? "Linux lab-ifs 6.8.0-ifs #1 SMP x86_64 GNU/Linux" : "Linux"; },
      clear: function () { OUT.innerHTML = ""; return null; },
      history: function () { return hist.map(function (h, i) { return "  " + (i + 1) + "  " + h; }).join("\n"); },
      ls: function (ar) {
        var op = ar.filter(function (x) { return x[0] === "-"; }).join(""), alvo = ar.filter(function (x) { return x[0] !== "-"; })[0], arr = resolve(alvo), n = no(arr);
        if (!n) return { e: "ls: não foi possível acessar '" + alvo + "': Arquivo ou diretório inexistente" };
        var itens = n.t === "d" ? Object.keys(n.f).sort() : [arr[arr.length - 1]], fonte = n.t === "d" ? n.f : { x: n };
        if (op.indexOf("a") >= 0 && n.t === "d") itens = [".", ".."].concat(itens);
        api.ev("term:ls"); if (op.indexOf("l") >= 0) { api.ev("term:ls-l"); return { h: itens.map(function (k) { var x = k === "." || k === ".." ? d() : n.t === "d" ? fonte[k] : n; return esc(perm(x) + " 1 " + USER + " " + USER + " " + String(x.t === "d" ? 4096 : x.c.length).padStart(5) + " nov  8 10:" + String(10 + k.length).slice(-2) + " ") + (x.t === "d" ? '<span class="dir">' + esc(k) + "</span>" : esc(k)); }).join("\n") }; }
        return { h: itens.map(function (k) { var x = n.t === "d" ? fonte[k] : n; return x && x.t === "d" || k === "." || k === ".." ? '<span class="dir">' + esc(k) + "/</span>" : esc(k); }).join("   ") };
      },
      cd: function (ar) { var arr = resolve(ar[0] || "~"), n = no(arr); if (!n) return { e: "cd: " + ar[0] + ": Arquivo ou diretório inexistente" }; if (n.t !== "d") return { e: "cd: " + ar[0] + ": Não é um diretório" }; cwd = arr; api.ev("term:cd"); if (arr.join("/") === "home/aluno/projetos") api.ev("term:cd:projetos"); return null; },
      mkdir: function (ar) { if (!ar[0]) return { e: "mkdir: falta operando" }; var arr = resolve(ar[0]), p = pai(arr), nm = arr[arr.length - 1]; if (!p || p.t !== "d") return { e: "mkdir: não foi possível criar o diretório '" + ar[0] + "'" }; if (p.f[nm]) return { e: "mkdir: não foi possível criar o diretório '" + ar[0] + "': Arquivo existe" }; p.f[nm] = d(); api.ev("term:mkdir:" + nm); return null; },
      touch: function (ar) { if (!ar[0]) return { e: "touch: falta operando" }; var arr = resolve(ar[0]), p = pai(arr), nm = arr[arr.length - 1]; if (!p || p.t !== "d") return { e: "touch: não foi possível tocar '" + ar[0] + "'" }; if (!p.f[nm]) p.f[nm] = a(""); api.ev("term:touch:" + nm); if (arr.slice(0, -1).join("/") === "home/aluno/projetos") api.ev("term:touch-projetos"); return null; },
      cat: function (ar) { var n = no(resolve(ar[0])); if (!n) return { e: "cat: " + ar[0] + ": Arquivo ou diretório inexistente" }; if (n.t === "d") return { e: "cat: " + ar[0] + ": É um diretório" }; if (!((n.m >> 8) & 1)) return { e: "cat: " + ar[0] + ": Permissão negada" }; api.ev("term:cat"); return n.c.replace(/\n$/, ""); },
      rm: function (ar) { var arr = resolve(ar[0]), p = pai(arr), nm = arr[arr.length - 1]; if (!p || !p.f[nm]) return { e: "rm: não foi possível remover '" + ar[0] + "': Arquivo ou diretório inexistente" }; if (p.f[nm].t === "d") return { e: "rm: não foi possível remover '" + ar[0] + "': É um diretório (use rmdir)" }; delete p.f[nm]; api.ev("term:rm"); return null; },
      rmdir: function (ar) { var arr = resolve(ar[0]), p = pai(arr), nm = arr[arr.length - 1]; if (!p || !p.f[nm] || p.f[nm].t !== "d") return { e: "rmdir: falhou em remover '" + ar[0] + "'" }; if (Object.keys(p.f[nm].f).length) return { e: "rmdir: falhou em remover '" + ar[0] + "': Diretório não vazio" }; delete p.f[nm]; return null; },
      chmod: function (ar) {
        var modo = ar[0], arr = resolve(ar[1]), n = no(arr); if (!modo || !ar[1]) return { e: "chmod: falta operando (ex.: chmod 754 script.sh)" }; if (!n) return { e: "chmod: não foi possível acessar '" + ar[1] + "': Arquivo ou diretório inexistente" };
        if (/^[0-7]{3}$/.test(modo)) n.m = parseInt(modo, 8);
        else { var m = /^([ugoa]*)([+\-=])([rwx]+)$/.exec(modo); if (!m) return { e: "chmod: modo inválido: '" + modo + "'" }; var quem = m[1] || "a", bits = 0; m[3].split("").forEach(function (c) { var b = { r: 4, w: 2, x: 1 }[c]; if (/[ua]/.test(quem)) bits |= b << 6; if (/[ga]/.test(quem)) bits |= b << 3; if (/[oa]/.test(quem)) bits |= b; }); n.m = m[2] === "+" ? n.m | bits : m[2] === "-" ? n.m & ~bits : bits; }
        api.ev("term:chmod"); api.ev("term:chmod:" + arr[arr.length - 1] + ":" + oct(n.m)); return "modo de '" + ar[1] + "' agora é " + oct(n.m) + " (" + perm(n) + ")";
      },
      ps: function () { api.ev("term:ps"); return "  PID TTY      STAT   TIME CMD\n    1 ?        Ss     0:02 /sbin/init\n  412 ?        S      0:00 [kworker/u4:2]\n  980 ?        Sl     0:15 /usr/bin/pipewire\n 1207 pts/0    Ss     0:00 bash\n 1388 pts/0    R+     0:00 ps\n\nSTAT: R = executando ou pronto · S = dormindo (bloqueado esperando um evento)\n      D = esperando E/S de disco · T = parado · Z = zumbi (terminou, aguarda o pai)\n      l = multithread · + = em primeiro plano · s = líder de sessão"; },
      free: function () { api.ev("term:free"); return "               total        usada        livre    compart.  buff/cache   disponível\nMem.:          7,7Gi        3,1Gi        1,2Gi       310Mi       3,4Gi        4,3Gi\nSwap:          2,0Gi        128Mi        1,9Gi\n\nSwap = área do disco usada como extensão da RAM (memória virtual)."; },
      man: function (ar) { var M = { ls: "ls — lista o conteúdo de um diretório. -l mostra permissões, dono, tamanho e data; -a inclui ocultos.", cd: "cd — muda o diretório atual.", chmod: "chmod — muda permissões. Octal: r=4, w=2, x=1 somados para dono, grupo e outros (ex.: 754 = rwxr-xr--).", ps: "ps — mostra processos e seus estados (STAT).", mkdir: "mkdir — cria diretórios.", free: "free — mostra uso de memória RAM e swap." }; return M[ar[0]] || "Sem página de manual para '" + (ar[0] || "") + "'. Tente: man ls, man chmod, man ps."; },
      echo: function (ar, bruto) { var m = /^echo\s+(.*?)\s*(>>?)\s*(\S+)$/.exec(bruto); if (!m) return ar.join(" ").replace(/^["']|["']$/g, ""); var arr = resolve(m[3]), p = pai(arr), nm = arr[arr.length - 1]; if (!p || p.t !== "d") return { e: "bash: " + m[3] + ": Arquivo ou diretório inexistente" }; var txt = m[1].replace(/^["']|["']$/g, "") + "\n"; if (!p.f[nm]) p.f[nm] = a(""); p.f[nm].c = m[2] === ">>" ? p.f[nm].c + txt : txt; api.ev("term:echo"); return null; }
    };
    function executa(cmd) {
      var bruto = cmd.trim(); if (!bruto) return; hist.push(bruto); hi = hist.length;
      linha('<span class="pr">' + esc($("[data-pr]", host).textContent) + "</span> " + esc(bruto));
      var partes = bruto.split(/\s+/), nome = partes[0], ar = partes.slice(1), r;
      if (nome.indexOf("./") === 0 || nome[0] === "/") { var arr = resolve(nome), n = no(arr); if (!n) r = { e: "bash: " + nome + ": Arquivo ou diretório inexistente" }; else if (n.t === "d") r = { e: "bash: " + nome + ": É um diretório" }; else if (!((n.m >> 6) & 1)) { r = { e: "bash: " + nome + ": Permissão negada (falta o x de execução para o dono — use chmod)" }; api.ev("term:negado"); } else { var mm = /echo "([^"]*)"/.exec(n.c); r = mm ? mm[1] : "(executado)"; api.ev("term:executou"); } }
      else if (CMD[nome]) r = CMD[nome](ar, bruto);
      else r = { e: nome + ": comando não encontrado. Digite help." };
      if (r == null) { } else if (typeof r === "string") linha(esc(r)); else if (r.e) linha(esc(r.e), "er"); else if (r.h != null) linha(r.h);
      prompt();
    }
    $("[data-f]", host).onsubmit = function (e) { e.preventDefault(); executa(IN.value); IN.value = ""; };
    IN.onkeydown = function (e) { if (e.key === "ArrowUp" && hi > 0) { hi--; IN.value = hist[hi]; e.preventDefault(); } if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); IN.value = hist[hi] || ""; e.preventDefault(); } };
    $("[data-tm]", host).onclick = function (e) { if (e.target === this || e.target === OUT) IN.focus(); };
    linha("Terminal do laboratório (simulado). Nada aqui afeta o seu computador.\nDigite <b>help</b> para começar.".replace(/<b>|<\/b>/g, ""));
    prompt();
  });

  /* ===================== Organização de Computadores ===================== */
  /* Bases numéricas: liga e desliga bits e vê o número em decimal, binário, octal e hexadecimal. */
  FSI.sim("bases", function (host, cfg, api) {
    var NB = cfg.bits || 8, MAX = Math.pow(2, NB) - 1, v = 0, ia = 0, A = cfg.alvos || [], tocou = false;
    function fmt(x, b) { var t = x.toString(b).toUpperCase(); return b === 2 ? ("00000000" + t).slice(-NB).replace(/(\d{4})(?=\d)/g, "$1 ") : t; }
    function alvoTxt(a) { return a.como === "hex" ? "0x" + a.v.toString(16).toUpperCase() + " (hexadecimal)" : a.como === "oct" ? a.v.toString(8) + " (octal)" : a.como === "bin" ? fmt(a.v, 2) + " (binário)" : a.v + " (decimal)"; }
    host.innerHTML = '<p class="instr">Cada botão é um bit. Toque para ligar (1) ou desligar (0). O valor de cada posição é uma potência de 2.</p><div class="bits" data-bits></div>' +
      '<div class="bases-out" aria-live="polite"><div><small>Decimal</small><b data-d></b></div><div><small>Binário</small><b data-b></b></div><div><small>Octal</small><b data-o></b></div><div><small>Hexadecimal</small><b data-h></b></div></div>' +
      '<div class="sim-bar"><label>Ou digite um decimal (0 a ' + MAX + ') <input type="number" min="0" max="' + MAX + '" data-in style="width:110px"></label><button class="btn sec" type="button" data-zero>Zerar</button></div>' +
      (A.length ? '<div class="sim-out" data-alvo></div>' : "");
    var B = $("[data-bits]", host);
    for (var i = NB - 1; i >= 0; i--) (function (i) {
      var p = Math.pow(2, i), b = el("button", { type: "button", class: "bit", "aria-pressed": "false", "aria-label": "Bit de valor " + p }, '<span>0</span><small>' + p + "</small>");
      b.onclick = function () { v ^= p; if (!tocou) { tocou = true; api.ev(cfg.id + ":bit"); } desenha(); };
      B.appendChild(b);
    })(i);
    function desenha() {
      $$(".bit", host).forEach(function (b, k) { var on = (v >> (NB - 1 - k)) & 1; b.setAttribute("aria-pressed", on ? "true" : "false"); b.classList.toggle("on", !!on); $("span", b).textContent = on; });
      $("[data-d]", host).textContent = v; $("[data-b]", host).textContent = fmt(v, 2); $("[data-o]", host).textContent = fmt(v, 8); $("[data-h]", host).textContent = fmt(v, 16);
      var box = $("[data-alvo]", host); if (!box) return;
      if (ia < A.length && v === A[ia].v) { ia++; api.ev(cfg.id + ":alvo:" + ia); if (ia === A.length) api.ev(cfg.id + ":todos"); box.className = "sim-out ok"; box.innerHTML = "<b>Acertou!</b> " + (A[ia - 1].expl || "") + (ia < A.length ? "<br>Próximo desafio: monte <b>" + alvoTxt(A[ia]) + "</b>." : "<br><b>Todos os desafios concluídos.</b>"); return; }
      if (ia < A.length && box.className.indexOf("ok") < 0) { box.className = "sim-out"; box.innerHTML = "Desafio " + (ia + 1) + " de " + A.length + ": monte <b>" + alvoTxt(A[ia]) + "</b> ligando os bits." + (A[ia].dica ? " <i>Dica: " + A[ia].dica + "</i>" : ""); }
      else if (ia < A.length) box.className = "sim-out";
    }
    var IN = $("[data-in]", host);
    IN.onchange = function () { var x = Math.round(num(IN.value, 0)); v = Math.max(0, Math.min(MAX, x)); api.ev(cfg.id + ":digitou"); desenha(); };
    $("[data-zero]", host).onclick = function () { v = 0; desenha(); };
    desenha();
  });

  /* CPU de Von Neumann simplificada: busca, decodificação e execução, fase por fase. */
  FSI.sim("cpu", function (host, cfg, api) {
    var P = cfg.programas, pi = 0, M, PC, IR, ACC, fase, fim, saida, ciclos, editou = false, dest = -1;
    var INFO = { LOAD: "ACC ← memória[x]", ADD: "ACC ← ACC + memória[x]", SUB: "ACC ← ACC − memória[x]", STORE: "memória[x] ← ACC", JMP: "PC ← x (desvio)", JZ: "se ACC = 0, PC ← x", OUT: "mostra o ACC na saída", HALT: "para a execução" };
    host.innerHTML = '<div class="sim-bar"><label>Programa <select data-p>' + P.map(function (p, i) { return '<option value="' + i + '">' + esc(p.nome) + "</option>"; }).join("") + '</select></label></div><p class="instr" data-desc></p>' +
      '<div class="cpu"><div class="cpu-regs"><h4>CPU</h4><div><small>PC · contador de programa</small><b data-pc></b></div><div><small>IR · registrador de instrução</small><b data-ir></b></div><div><small>ACC · acumulador (ULA)</small><b data-acc></b></div><div><small>Próxima fase</small><b data-f></b></div><div><small>Saída</small><b data-out></b></div></div>' +
      '<div class="tbl-wrap"><table class="tbl cpu-mem"><thead><tr><th class="num">End.</th><th>Conteúdo da memória</th></tr></thead><tbody data-m></tbody></table></div></div>' +
      '<div class="row"><button class="btn" type="button" data-fase>Próxima fase</button><button class="btn sec" type="button" data-inst>Instrução inteira</button><button class="btn sec" type="button" data-tudo>Executar até o fim</button><button class="btn sec" type="button" data-rei>Reiniciar</button></div><div class="sim-out" aria-live="polite" data-log></div>';
    function carrega() { var p = P[pi]; M = p.mem.slice(); PC = 0; IR = "—"; ACC = 0; fase = 0; fim = false; saida = []; ciclos = 0; dest = -1; $("[data-desc]", host).innerHTML = p.desc; log("Programa carregado na memória. Clique em <b>Próxima fase</b> para ver o ciclo de instrução."); desenha(); }
    function log(h, cl) { var o = $("[data-log]", host); o.className = "sim-out " + (cl || ""); o.innerHTML = h; }
    function dec(ins) { var m = /^([A-Z]+)\s*(\d+)?$/.exec(String(ins).trim()); return m ? { op: m[1], x: m[2] != null ? +m[2] : null } : null; }
    function desenha() {
      $("[data-pc]", host).textContent = PC; $("[data-ir]", host).textContent = IR; $("[data-acc]", host).textContent = ACC;
      $("[data-f]", host).textContent = fim ? "fim" : ["1 · busca", "2 · decodificação", "3 · execução"][fase]; $("[data-out]", host).textContent = saida.length ? saida.join(", ") : "—";
      $("[data-m]", host).innerHTML = M.map(function (c, k) {
        var ehDado = typeof c === "number";
        return '<tr class="' + (k === PC && !fim ? "pc" : "") + (k === dest ? " dst" : "") + '"><td class="num">' + k + "</td><td>" + (ehDado ? '<input type="number" data-c="' + k + '" value="' + c + '" aria-label="Dado no endereço ' + k + '" style="width:90px">' : esc(c) + (dec(c) && INFO[dec(c).op] ? ' <small style="color:var(--muted)">· ' + esc(INFO[dec(c).op]).replace("x", dec(c).x != null ? dec(c).x : "") + "</small>" : "")) + "</td></tr>";
      }).join("");
      $$("[data-c]", host).forEach(function (inp) { inp.onchange = function () { M[+inp.getAttribute("data-c")] = Math.round(num(inp.value, 0)); if (!editou) { editou = true; api.ev(cfg.id + ":editou"); } }; });
      ["fase", "inst", "tudo"].forEach(function (k) { $("[data-" + k + "]", host).disabled = fim; });
    }
    function umaFase() {
      if (fim) return;
      dest = -1;
      if (fase === 0) { IR = M[PC]; log("<b>Busca:</b> a UC coloca o endereço <b>" + PC + "</b> no barramento de endereços; a memória devolve <b>" + esc(IR) + "</b> pelo barramento de dados e ela vai para o IR. O PC avança para " + (PC + 1) + "."); PC++; fase = 1; api.ev(cfg.id + ":busca"); }
      else if (fase === 1) { var d = dec(IR); if (!d || !INFO[d.op]) { fim = true; log("<b>Erro:</b> “" + esc(IR) + "” não é uma instrução válida. Um dado foi lido como instrução — faltou um HALT?", "bad"); desenha(); return; } log("<b>Decodificação:</b> a unidade de controle interpreta <b>" + esc(IR) + "</b>: " + esc(INFO[d.op]).replace("x", d.x != null ? d.x : "") + "."); fase = 2; }
      else {
        var d2 = dec(IR), x = d2.x, msg = "";
        if (d2.op === "LOAD") { ACC = +M[x] || 0; dest = x; msg = "ACC recebe " + ACC + " (lido do endereço " + x + ")."; }
        else if (d2.op === "ADD") { ACC += +M[x] || 0; dest = x; msg = "A ULA soma: ACC agora vale " + ACC + "."; }
        else if (d2.op === "SUB") { ACC -= +M[x] || 0; dest = x; msg = "A ULA subtrai: ACC agora vale " + ACC + "."; }
        else if (d2.op === "STORE") { M[x] = ACC; dest = x; msg = "O valor " + ACC + " é gravado no endereço " + x + "."; }
        else if (d2.op === "JMP") { PC = x; msg = "O PC passa a " + x + ": a próxima busca será lá."; }
        else if (d2.op === "JZ") { if (ACC === 0) { PC = x; msg = "ACC = 0, então o PC vai para " + x + "."; } else msg = "ACC ≠ 0: segue em frente, sem desviar."; }
        else if (d2.op === "OUT") { saida.push(ACC); msg = "Saída: " + ACC + "."; api.ev(cfg.id + ":out"); }
        else if (d2.op === "HALT") { fim = true; msg = "Fim do programa."; }
        ciclos++; fase = 0; log("<b>Execução:</b> " + msg + (fim ? " " + (P[pi].fim || "") : ""), fim ? "ok" : "");
        if (ciclos === 1) api.ev(cfg.id + ":ciclo");
        if (fim) { api.ev(cfg.id + ":fim:" + P[pi].id); if (editou) api.ev(cfg.id + ":editou-fim"); }
        if (ciclos > 300 && !fim) { fim = true; log("Parei depois de 300 instruções: parece um laço infinito.", "bad"); }
      }
      desenha();
    }
    $("[data-fase]", host).onclick = umaFase;
    $("[data-inst]", host).onclick = function () { do umaFase(); while (fase !== 0 && !fim); };
    $("[data-tudo]", host).onclick = function () { var g = 0; while (!fim && g++ < 1000) umaFase(); };
    $("[data-rei]", host).onclick = carrega;
    $("[data-p]", host).onchange = function () { pi = +this.value; editou = false; carrega(); };
    carrega();
  });

  /* ===================== Banco de Dados ===================== */
  /* Console SQL real (SQLite no navegador, via sql.js): o aluno escreve comandos, vê o resultado e cumpre desafios.
     cfg: { id, setup: "CREATE…; INSERT…", inicial: "SELECT …", desafios: [{ p, ref, verif?, dica, expl }] }
     - desafio de consulta: o resultado da última consulta do aluno é comparado ao de "ref" (num banco novo).
     - desafio de alteração (verif): executa "ref" num banco novo e compara "verif" nos dois bancos. */
  var SQLP = null;
  function carregaSQL() {
    if (SQLP) return SQLP;
    var base = "../motor-interativo/sql/";
    SQLP = new Promise(function (ok, erro) {
      if (window.initSqlJs) return ok();
      var sc = document.createElement("script"); sc.src = base + "sql-wasm.js"; sc.onload = ok; sc.onerror = erro; document.head.appendChild(sc);
    }).then(function () { return window.initSqlJs({ locateFile: function (f) { return base + f; } }); });
    SQLP.catch(function () { SQLP = null; });
    return SQLP;
  }
  FSI.sim("sql", function (host, cfg, api) {
    var SQL = null, db = null, D = cfg.desafios || [], k = 0, erros = 0, ultimo = null, ultSQL = "";
    host.innerHTML = '<div class="sql"><div class="sql-esq"><div class="sql-schema" data-sch aria-live="polite"><small>Carregando o banco…</small></div></div>' +
      '<div class="sql-dir">' + (D.length ? '<div class="sim-out" data-des></div>' : "") +
      '<label class="sr" for="sql-' + cfg.id + '">Comando SQL</label><textarea id="sql-' + cfg.id + '" class="sql-ed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="5" data-ed>' + esc(cfg.inicial || "SELECT * FROM " + (cfg.tabela || "") + ";") + "</textarea>" +
      '<div class="row"><button class="btn" type="button" data-run>Executar (Ctrl+Enter)</button><button class="btn sec" type="button" data-rst>Restaurar o banco</button>' + (D.length ? '<button class="btn sec" type="button" data-sol hidden>Ver uma solução</button>' : "") + "</div>" +
      '<div class="sql-res" data-res aria-live="polite"></div></div></div>';
    var ED = $("[data-ed]", host);
    function novo() { var b = new SQL.Database(); b.run(cfg.setup || ""); return b; }
    function tabela(r) {
      if (!r) return "";
      var linhas = r.values.slice(0, 60);
      return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + r.columns.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        linhas.map(function (l) { return "<tr>" + l.map(function (v) { return v === null ? '<td class="nulo">NULL</td>' : "<td>" + esc(v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>" +
        '<small class="sql-n">' + r.values.length + " linha" + (r.values.length === 1 ? "" : "s") + (r.values.length > 60 ? " (mostrando 60)" : "") + "</small>";
    }
    function schema() {
      var t = db.exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
      var nomes = t.length ? t[0].values.map(function (v) { return v[0]; }) : [];
      $("[data-sch]", host).innerHTML = "<b>Tabelas do banco</b>" + (nomes.length ? nomes.map(function (n) {
        var c = db.exec('PRAGMA table_info("' + n.replace(/"/g, "") + '")'), cn = db.exec('SELECT COUNT(*) FROM "' + n.replace(/"/g, "") + '"');
        return '<details><summary>' + esc(n) + ' <small>' + (cn.length ? cn[0].values[0][0] : 0) + " linhas</small></summary><ul>" + (c.length ? c[0].values.map(function (x) { return "<li>" + esc(x[1]) + " <small>" + esc(x[2] || "") + (x[5] ? " · PK" : "") + "</small></li>"; }).join("") : "") + "</ul></details>";
      }).join("") : "<p><small>Nenhuma tabela.</small></p>");
    }
    function chave(r, ordem) { if (!r || !r.values.length) return "∅"; var ls = r.values.map(function (l) { return JSON.stringify(l.map(function (v) { return typeof v === "number" ? Math.round(v * 1000) / 1000 : v; })); }); if (!ordem) ls.sort(); return r.columns.length + "|" + ls.join("\n"); }
    function desafio() {
      var box = $("[data-des]", host); if (!box) return;
      if (k >= D.length) { box.className = "sim-out ok"; box.innerHTML = "<b>Todos os desafios concluídos!</b> Continue praticando: o banco é seu."; return; }
      box.className = "sim-out"; box.innerHTML = "<b>Desafio " + (k + 1) + " de " + D.length + ":</b> " + D[k].p + (D[k].dica && erros >= 1 ? " <i>Dica: " + D[k].dica + "</i>" : "");
      var sb = $("[data-sol]", host); if (sb) sb.hidden = erros < 2;
    }
    function confere() {
      if (k >= D.length) return;
      var d = D[k], ok = false;
      try {
        var b = novo();
        if (d.exige && ultSQL.toUpperCase().indexOf(d.exige) < 0) ok = false;
        else if (d.verif) { b.run(d.ref); var a = b.exec(d.verif)[0], u = db.exec(d.verif)[0]; ok = chave(a, true) === chave(u, true); }
        else if (ultimo) { b.close(); b = new SQL.Database(db.export()); var r = b.exec(d.ref)[0], ord = /order\s+by/i.test(d.ref); ok = chave(r, ord) === chave(ultimo, ord); }
        b.close();
      } catch (e) { ok = false; }
      if (ok) { k++; erros = 0; api.ev(cfg.id + ":desafio:" + k); if (k === D.length) api.ev(cfg.id + ":todos"); var box = $("[data-des]", host); desafio(); if (box && d.expl) box.innerHTML = "<b>Correto!</b> " + d.expl + (k < D.length ? "<br>Próximo — <b>Desafio " + (k + 1) + ":</b> " + D[k].p : "<br><b>Todos os desafios concluídos!</b>"); if (box) box.className = "sim-out ok"; }
      else { erros++; desafio(); }
    }
    function executa() {
      var sql = ED.value.trim(); if (!sql || !db) return; ultSQL = sql;
      var out = $("[data-res]", host), res;
      try { res = db.exec(sql); }
      catch (e) { if (/\bBEGIN\b/i.test(sql)) { try { db.exec("ROLLBACK"); } catch (e2) {} } out.innerHTML = '<div class="sim-out bad"><b>O SGBD recusou o comando' + (/\bBEGIN\b/i.test(sql) ? ' (a transação foi desfeita)' : '') + ':</b> ' + esc(String(e.message || e).replace(/^Error:\s*/, "")) + "</div>"; api.ev(cfg.id + ":erro"); erros++; desafio(); return; }
      var U2 = sql.toUpperCase();
      api.ev(cfg.id + ":rodou");
      [["SELECT", "select"], ["WHERE", "where"], ["ORDER BY", "order"], ["JOIN", "join"], ["GROUP BY", "group"], ["HAVING", "having"], ["INSERT", "insert"], ["UPDATE", "update"], ["DELETE", "delete"], ["CREATE TABLE", "create"], ["ALTER TABLE", "alter"], ["CREATE VIEW", "view"]].forEach(function (x) { if (U2.indexOf(x[0]) >= 0) api.ev(cfg.id + ":" + x[1]); });
      if (/\b(COUNT|SUM|AVG|MAX|MIN)\s*\(/.test(U2)) api.ev(cfg.id + ":agregou");
      var r = res.length ? res[res.length - 1] : null;
      if (r) ultimo = r; else if (/^\s*(SELECT|WITH)\b/i.test(sql.split(";").filter(function (x) { return x.trim(); }).pop() || "")) ultimo = { columns: [], values: [] };
      out.innerHTML = r ? tabela(r) : ultimo && !ultimo.values.length && ultimo.columns.length === 0 && /^\s*(SELECT|WITH)\b/i.test(sql) ? '<div class="sim-out">A consulta não retornou nenhuma linha.</div>' : '<div class="sim-out ok">Comando executado. ' + db.getRowsModified() + " linha(s) afetada(s).</div>";
      schema(); confere();
    }
    $("[data-run]", host).onclick = executa;
    ED.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); executa(); } });
    $("[data-rst]", host).onclick = function () { if (!SQL) return; if (db) db.close(); db = novo(); ultimo = null; schema(); $("[data-res]", host).innerHTML = '<div class="sim-out">Banco restaurado ao estado inicial.</div>'; };
    var sb = $("[data-sol]", host); if (sb) sb.onclick = function () { if (k < D.length) { ED.value = D[k].ref; ED.focus(); } };
    carregaSQL().then(function (S) { SQL = S; db = novo(); schema(); desafio(); }).catch(function () { $("[data-sch]", host).innerHTML = "<b>Não foi possível carregar o SQLite.</b> <small>Abra esta página com internet uma vez e tente de novo.</small>"; });
  });

  /* ===================== Programação (Python no navegador) ===================== */
  /* Console Python real (Pyodide) num Web Worker: o aluno escreve, executa e cumpre desafios.
     cfg: { id, inicial, entrada, desafios: [{ p, ref, testes?: ["entrada1", …], exige?: ["regex", …], dica, expl }] }
     - o desafio é cumprido quando a saída do código do aluno é igual à da solução "ref" para todas as entradas de "testes". */
  var PYW = null, PYN = 0, PYP = {};
  function pyBase() { return new URL("../python-runtime/", location.href).href; }
  /*PYWEB-INI*/FSI.pyPre = FSI.pyPre || {}; FSI.pyPre.web = "# Mini-Flask didático: roda no navegador (Pyodide) e imita a API do Flask.\n# O aluno escreve \"from flask import Flask, request, jsonify\" como no Flask de verdade.\nimport sys, types, json as _json, re as _re, html as _html, hashlib as _hl, secrets as _sec, base64 as _b64, traceback as _tb\nfrom urllib.parse import urlsplit as _urlsplit, parse_qsl as _parse_qsl, urlencode as _urlencode, quote as _quote\nfrom collections.abc import MutableMapping as _MM\n\nSTATUS = {200: \"OK\", 201: \"Created\", 204: \"No Content\", 301: \"Moved Permanently\", 302: \"Found\", 303: \"See Other\", 304: \"Not Modified\",\n          400: \"Bad Request\", 401: \"Unauthorized\", 403: \"Forbidden\", 404: \"Not Found\", 405: \"Method Not Allowed\", 409: \"Conflict\",\n          415: \"Unsupported Media Type\", 422: \"Unprocessable Entity\", 429: \"Too Many Requests\", 500: \"Internal Server Error\", 503: \"Service Unavailable\"}\n\nclass Markup(str):\n    def __html__(self): return self\ndef escape(s):\n    return s if isinstance(s, Markup) else Markup(_html.escape(str(s), quote=True))\n\nclass HTTPException(Exception):\n    def __init__(self, code=500, description=None):\n        self.code = code; self.description = description or STATUS.get(code, \"Erro\")\n        Exception.__init__(self, \"%d %s: %s\" % (code, STATUS.get(code, \"\"), self.description))\ndef abort(code, description=None): raise HTTPException(code, description)\n\nclass Headers(dict):\n    def __init__(self, d=None):\n        dict.__init__(self); self._m = {}\n        for k, v in (d or {}).items(): self[k] = v\n    def __setitem__(self, k, v): k = k.title(); dict.__setitem__(self, k, v); self._m[k] = [v]\n    def __getitem__(self, k): return dict.__getitem__(self, k.title())\n    def __contains__(self, k): return dict.__contains__(self, k.title())\n    def get(self, k, d=None): return dict.get(self, k.title(), d)\n    def add(self, k, v): k = k.title(); self._m.setdefault(k, []).append(v); dict.__setitem__(self, k, v)\n    def getlist(self, k): return list(self._m.get(k.title(), []))\n\nclass Response:\n    def __init__(self, response=\"\", status=200, headers=None, mimetype=None):\n        self.status_code = status; self.headers = Headers(headers)\n        if isinstance(response, (bytes, bytearray)): self.data = bytes(response)\n        else: self.data = (\"\" if response is None else str(response)).encode(\"utf-8\")\n        if \"Content-Type\" not in self.headers: self.headers[\"Content-Type\"] = (mimetype or \"text/html\") + (\"; charset=utf-8\" if (mimetype or \"text/html\").startswith(\"text/\") else \"\")\n    status = property(lambda s: \"%d %s\" % (s.status_code, STATUS.get(s.status_code, \"\")))\n    text = property(lambda s: s.data.decode(\"utf-8\"))\n    mimetype = property(lambda s: s.headers.get(\"Content-Type\", \"\").split(\";\")[0])\n    location = property(lambda s: s.headers.get(\"Location\"))\n    is_json = property(lambda s: s.mimetype == \"application/json\")\n    def get_data(self, as_text=False): return self.data.decode(\"utf-8\") if as_text else self.data\n    def get_json(self, silent=False):\n        try: return _json.loads(self.data.decode(\"utf-8\"))\n        except Exception:\n            if silent: return None\n            raise\n    json = property(lambda s: s.get_json(silent=True))\n    def set_cookie(self, key, value=\"\", max_age=None, httponly=False, secure=False, samesite=None, path=\"/\"):\n        c = \"%s=%s; Path=%s\" % (key, value, path)\n        if max_age is not None: c += \"; Max-Age=%d\" % max_age\n        if httponly: c += \"; HttpOnly\"\n        if secure: c += \"; Secure\"\n        if samesite: c += \"; SameSite=%s\" % samesite\n        self.headers.add(\"Set-Cookie\", c)\n    def delete_cookie(self, key, path=\"/\"): self.set_cookie(key, \"\", max_age=0, path=path)\n    def __repr__(self): return \"<Response %s>\" % self.status\n\nclass Request:\n    def __init__(self, method, path, args, form, jsn, headers, cookies, raw=None):\n        self.method = method; self.path = path; self.args = args; self.form = form; self._json = jsn\n        self.headers = Headers(headers); self.cookies = cookies; self.data = raw or b\"\"\n        self.url = path; self.is_json = (self.headers.get(\"Content-Type\", \"\") or \"\").startswith(\"application/json\")\n    @property\n    def values(self):\n        d = dict(self.args); d.update(self.form); return d\n    def get_json(self, silent=False, force=False):\n        if self._json is _NOJSON:\n            if silent: return None\n            raise HTTPException(415 if not self.is_json else 400, \"O corpo não é um JSON válido\")\n        return self._json\n    json = property(lambda s: s.get_json())\n_NOJSON = object()\n\nclass _Ctx:\n    req = None; sess = None; app = None; g = None\n_ctx = _Ctx()\nclass _Proxy:\n    def __init__(self, nome): object.__setattr__(self, \"_n\", nome)\n    def _o(self):\n        o = getattr(_ctx, self._n)\n        if o is None: raise RuntimeError(\"Fora de uma requisição: só é possível usar request/session/g dentro de uma view.\")\n        return o\n    def __getattr__(self, k): return getattr(self._o(), k)\n    def __setattr__(self, k, v): setattr(self._o(), k, v)\nrequest = _Proxy(\"req\"); g = _Proxy(\"g\")\nclass _Sess(_MM):\n    def _d(self):\n        if _ctx.app is not None and not _ctx.app.secret_key:\n            raise RuntimeError(\"The session is unavailable because no secret key was set. Set the secret_key on the application to something unique and secret.\")\n        _ctx.mod = True; return _ctx.sess\n    def __getitem__(self, k): return _ctx.sess[k]\n    def __setitem__(self, k, v): self._d()[k] = v\n    def __delitem__(self, k): del self._d()[k]\n    def __iter__(self): return iter(_ctx.sess)\n    def __len__(self): return len(_ctx.sess)\n    def get(self, k, d=None): return _ctx.sess.get(k, d)\n    def __contains__(self, k): return k in _ctx.sess\n    def __repr__(self): return repr(_ctx.sess)\nsession = _Sess()\n\ndef _assina(app, payload): return _hl.sha256((app.secret_key + \"|\" + payload).encode()).hexdigest()[:12]\ndef _cod_sessao(app, d):\n    p = _b64.urlsafe_b64encode(_json.dumps(d, sort_keys=True).encode()).decode().rstrip(\"=\")\n    return p + \".\" + _assina(app, p)\ndef _dec_sessao(app, v):\n    try:\n        p, s = v.rsplit(\".\", 1)\n        if not app.secret_key or s != _assina(app, p): return {}\n        return _json.loads(_b64.urlsafe_b64decode(p + \"=\" * (-len(p) % 4)).decode())\n    except Exception: return {}\n\ndef jsonify(*args, **kw):\n    obj = args[0] if len(args) == 1 and not kw else (list(args) if args else kw)\n    return Response(_json.dumps(obj, sort_keys=True, ensure_ascii=False), mimetype=\"application/json\")\ndef redirect(location, code=302):\n    r = Response(\"\", code); r.headers[\"Location\"] = location; return r\ndef make_response(body=\"\", status=None, headers=None):\n    r = _norm(body)\n    if status: r.status_code = status\n    for k, v in (headers or {}).items(): r.headers[k] = v\n    return r\ndef flash(msg, cat=\"message\"):\n    l = session.get(\"_flashes\", []); session[\"_flashes\"] = l + [[cat, msg]]\ndef get_flashed_messages(with_categories=False):\n    l = _ctx.sess.pop(\"_flashes\", []) if _ctx.sess is not None else []\n    _ctx.mod = True\n    return [tuple(x) for x in l] if with_categories else [x[1] for x in l]\n\n# ---------- templates (subconjunto do Jinja2) ----------\nclass _Und:\n    def __bool__(self): return False\n    def __str__(self): return \"\"\n    def __iter__(self): return iter(())\n    def __getattr__(self, k): return self\n    def __call__(self, *a, **k): return self\n    def __len__(self): return 0\n_UND = _Und()\nclass _D(dict):\n    def __getattr__(self, k):\n        if k in self: return self[k]\n        return _UND\n    def __missing__(self, k): return _UND\ndef _wrap(v):\n    if isinstance(v, dict) and not isinstance(v, _D): return _D({k: _wrap(x) for k, x in v.items()})\n    if isinstance(v, (list, tuple)): return [_wrap(x) for x in v]\n    return v\nclass _Env(dict):\n    def __missing__(self, k): return _UND\n_BI = {\"len\": len, \"range\": range, \"str\": str, \"int\": int, \"float\": float, \"sum\": sum, \"min\": min, \"max\": max, \"sorted\": sorted, \"abs\": abs, \"round\": round, \"enumerate\": enumerate, \"zip\": zip, \"list\": list}\n_FILT = {\"safe\": lambda v: Markup(str(v)), \"upper\": lambda v: str(v).upper(), \"lower\": lambda v: str(v).lower(), \"title\": lambda v: str(v).title(),\n         \"capitalize\": lambda v: str(v).capitalize(), \"length\": lambda v: len(v), \"int\": lambda v: int(v), \"float\": lambda v: float(v),\n         \"default\": lambda v, d=\"\": d if (v is _UND or v in (None, \"\")) else v, \"trim\": lambda v: str(v).strip(), \"reverse\": lambda v: list(reversed(v)),\n         \"join\": lambda v, s=\"\": s.join(str(x) for x in v), \"first\": lambda v: v[0] if v else _UND, \"last\": lambda v: v[-1] if v else _UND,\n         \"round\": lambda v, n=0: round(v, n), \"sum\": lambda v: sum(v), \"string\": lambda v: str(v), \"sort\": lambda v: sorted(v)}\ndef _split_pipe(s):\n    partes, atual, asp = [], \"\", None\n    for i, ch in enumerate(s):\n        if asp:\n            atual += ch\n            if ch == asp: asp = None\n        elif ch in \"\\\"'\": asp = ch; atual += ch\n        elif ch == \"|\" and s[i + 1:i + 2] != \"|\" and s[i - 1:i] != \"|\": partes.append(atual); atual = \"\"\n        else: atual += ch\n    partes.append(atual); return [p.strip() for p in partes]\ndef _eval(src, env):\n    try: return eval(src, {\"__builtins__\": _BI}, env)\n    except (NameError, KeyError, AttributeError, TypeError, IndexError): return _UND\ndef _expr(src, env):\n    partes = _split_pipe(src); v = _eval(partes[0], env)\n    for f in partes[1:]:\n        nome, args = (f.split(\"(\", 1)[0].strip(), _eval(\"(\" + f.split(\"(\", 1)[1][:-1] + \",)\", env)) if \"(\" in f else (f, ())\n        if nome not in _FILT: raise ValueError(\"Filtro desconhecido: \" + nome)\n        v = _FILT[nome](v, *args)\n    return v\n_TOK = _re.compile(r\"(\\{\\{.*?\\}\\}|\\{%.*?%\\}|\\{#.*?#\\})\", _re.S)\ndef _parse(toks, i, fim):\n    out = []\n    while i < len(toks):\n        t = toks[i]\n        if t.startswith(\"{%\"):\n            c = t[2:-2].strip()\n            if c.split(\" \")[0] in fim: return out, i\n            if c.startswith(\"for \"):\n                m = _re.match(r\"for\\s+(.+?)\\s+in\\s+(.+)$\", c)\n                corpo, i = _parse(toks, i + 1, (\"endfor\", \"else\"))\n                outro = []\n                if toks[i][2:-2].strip() == \"else\": outro, i = _parse(toks, i + 1, (\"endfor\",))\n                out.append((\"for\", m.group(1), m.group(2), corpo, outro))\n            elif c.startswith(\"if \"):\n                ramos, cond = [], c[3:]\n                while True:\n                    corpo, i = _parse(toks, i + 1, (\"elif\", \"else\", \"endif\"))\n                    ramos.append((cond, corpo)); fc = toks[i][2:-2].strip()\n                    if fc.startswith(\"elif \"): cond = fc[5:]; continue\n                    if fc == \"else\": corpo, i = _parse(toks, i + 1, (\"endif\",)); ramos.append((None, corpo))\n                    break\n                out.append((\"if\", ramos))\n            elif c.startswith(\"set \"):\n                n, e = c[4:].split(\"=\", 1); out.append((\"set\", n.strip(), e.strip()))\n            else: raise ValueError(\"Comando de template desconhecido: \" + c)\n        elif t.startswith(\"{{\"): out.append((\"e\", t[2:-2].strip()))\n        elif t.startswith(\"{#\"): pass\n        else: out.append((\"t\", t))\n        i += 1\n    return out, i\ndef _run(nos, env):\n    s = []\n    for n in nos:\n        k = n[0]\n        if k == \"t\": s.append(n[1])\n        elif k == \"e\":\n            v = _expr(n[1], env); s.append(v if isinstance(v, Markup) else _html.escape(str(v), quote=True))\n        elif k == \"set\": env[n[1]] = _expr(n[2], env)\n        elif k == \"if\":\n            for cond, corpo in n[1]:\n                if cond is None or _expr(cond, env): s.append(_run(corpo, env)); break\n        elif k == \"for\":\n            seq = list(_expr(n[2], env)) if _expr(n[2], env) is not _UND else []\n            if not seq: s.append(_run(n[4], env)); continue\n            vs = [x.strip() for x in n[1].split(\",\")]\n            for idx, it in enumerate(seq):\n                e2 = _Env(env); e2[\"loop\"] = _D(index=idx + 1, index0=idx, first=idx == 0, last=idx == len(seq) - 1, length=len(seq))\n                if len(vs) == 1: e2[vs[0]] = it\n                else:\n                    for nm, vv in zip(vs, it): e2[nm] = vv\n                s.append(_run(n[3], e2))\n    return \"\".join(s)\ndef _herda(src, loja, prof=0):\n    m = _re.match(r\"\\s*\\{%\\s*extends\\s+[\\\"'](.+?)[\\\"']\\s*%\\}\", src)\n    if not m or prof > 5: return src\n    if m.group(1) not in loja: raise ValueError(\"Template não encontrado: \" + m.group(1))\n    filho = dict(_re.findall(r\"\\{%\\s*block\\s+(\\w+)\\s*%\\}(.*?)\\{%\\s*endblock[^%]*%\\}\", src[m.end():], _re.S))\n    pai = _herda(loja[m.group(1)], loja, prof + 1)\n    return _re.sub(r\"\\{%\\s*block\\s+(\\w+)\\s*%\\}(.*?)\\{%\\s*endblock[^%]*%\\}\", lambda x: filho.get(x.group(1), x.group(2)), pai, flags=_re.S)\ndef render_template_string(src, **ctx):\n    loja = _ctx.app.templates if _ctx.app is not None else {}\n    src = _herda(src, loja)\n    nos, _ = _parse([t for t in _TOK.split(src) if t != \"\"], 0, ())\n    env = _Env({k: _wrap(v) for k, v in ctx.items()})\n    env[\"request\"] = request if _ctx.req is not None else _UND\n    return Markup(_run(nos, env))\ndef render_template(nome, **ctx):\n    if _ctx.app is None or nome not in _ctx.app.templates: raise ValueError(\"TemplateNotFound: \" + str(nome))\n    return render_template_string(_ctx.app.templates[nome], **ctx)\n\n# ---------- rotas ----------\n_CONV = {\"int\": r\"-?\\d+\", \"float\": r\"-?\\d+\\.\\d+\", \"string\": r\"[^/]+\", \"path\": r\".+\"}\nclass _Rota:\n    def __init__(self, rule, endpoint, fn, methods):\n        self.rule = rule; self.endpoint = endpoint; self.fn = fn; self.methods = set(m.upper() for m in methods)\n        self.tipos = {}; pat = \"\"; pos = 0\n        for m in _re.finditer(r\"<(?:(\\w+):)?(\\w+)>\", rule):\n            tp = m.group(1) or \"string\"; self.tipos[m.group(2)] = tp\n            pat += _re.escape(rule[pos:m.start()]) + \"(?P<%s>%s)\" % (m.group(2), _CONV[tp]); pos = m.end()\n        self.re = _re.compile(\"^\" + pat + _re.escape(rule[pos:]) + \"$\")\n    def casa(self, path):\n        m = self.re.match(path)\n        if not m: return None\n        d = m.groupdict()\n        for k, tp in self.tipos.items():\n            if tp == \"int\": d[k] = int(d[k])\n            elif tp == \"float\": d[k] = float(d[k])\n        return d\nclass _Reg:\n    def route(self, rule, methods=None, **kw):\n        def deco(f): self.add_url_rule(rule, kw.get(\"endpoint\") or f.__name__, f, methods); return f\n        return deco\n    def get(self, rule, **kw): return self.route(rule, [\"GET\"], **kw)\n    def post(self, rule, **kw): return self.route(rule, [\"POST\"], **kw)\n    def put(self, rule, **kw): return self.route(rule, [\"PUT\"], **kw)\n    def delete(self, rule, **kw): return self.route(rule, [\"DELETE\"], **kw)\n    def patch(self, rule, **kw): return self.route(rule, [\"PATCH\"], **kw)\nclass Blueprint(_Reg):\n    def __init__(self, name, import_name=None, url_prefix=None):\n        self.name = name; self.url_prefix = url_prefix or \"\"; self.regras = []\n    def add_url_rule(self, rule, endpoint=None, view_func=None, methods=None):\n        self.regras.append((rule, endpoint or view_func.__name__, view_func, methods or [\"GET\"]))\n\ndef _norm(rv):\n    if isinstance(rv, Response): return rv\n    status = headers = None\n    if isinstance(rv, tuple):\n        if len(rv) == 3: rv, status, headers = rv\n        elif len(rv) == 2:\n            if isinstance(rv[1], (dict, list)) and not isinstance(rv[1], int): rv, headers = rv\n            else: rv, status = rv\n        else: raise TypeError(\"A view devolveu uma tupla com tamanho inválido\")\n    if rv is None: raise TypeError(\"The view function did not return a valid response. The function either returned None or ended without a return statement.\")\n    if isinstance(rv, (dict, list)): r = jsonify(rv)\n    elif isinstance(rv, (str, bytes)): r = Response(rv)\n    elif isinstance(rv, Response): r = rv\n    else: raise TypeError(\"The view function did not return a valid response. The return type must be a string, dict, list, tuple, Response instance, or WSGI callable, but it was a %s.\" % type(rv).__name__)\n    if status is not None: r.status_code = status\n    for k, v in (headers or {}).items(): r.headers[k] = v\n    return r\n\nclass Flask(_Reg):\n    def __init__(self, nome=None, **kw):\n        self.rotas = []; self.secret_key = None; self.config = {}; self.templates = {}; self._err = {}; self._antes = []; self._depois = []\n        self.testing = False; self.nome = nome\n    def add_url_rule(self, rule, endpoint=None, view_func=None, methods=None):\n        self.rotas.append(_Rota(rule, endpoint or view_func.__name__, view_func, methods or [\"GET\"]))\n    def errorhandler(self, code):\n        def deco(f): self._err[code] = f; return f\n        return deco\n    def before_request(self, f): self._antes.append(f); return f\n    def after_request(self, f): self._depois.append(f); return f\n    def register_blueprint(self, bp, url_prefix=None):\n        pre = url_prefix if url_prefix is not None else bp.url_prefix\n        for rule, ep, fn, ms in bp.regras: self.add_url_rule(pre + rule, bp.name + \".\" + ep, fn, ms)\n    def test_client(self): return Client(self)\n    def run(self, *a, **k): print(\" * (simulado) Servidor Flask iniciado — use app.test_client() para enviar requisições.\")\n    def _erro(self, code, desc=None):\n        h = self._err.get(code)\n        if h is not None:\n            r = _norm(h(HTTPException(code, desc))); r.status_code = code if r.status_code == 200 else r.status_code; return r\n        return Response(\"<h1>%d %s</h1><p>%s</p>\" % (code, STATUS.get(code, \"\"), _html.escape(desc or STATUS.get(code, \"\"))), code)\n    def processa(self, req, sess):\n        _ctx.req, _ctx.sess, _ctx.app, _ctx.g, _ctx.mod = req, dict(sess), self, _D(), False\n        try:\n            try:\n                casou, outro = None, False\n                for r in self.rotas:\n                    d = r.casa(req.path)\n                    if d is None: continue\n                    if req.method in r.methods or (req.method == \"HEAD\" and \"GET\" in r.methods): casou = (r, d); break\n                    outro = True\n                resp = None\n                for f in self._antes:\n                    v = f()\n                    if v is not None: resp = _norm(v); break\n                if resp is None:\n                    if casou is None: raise HTTPException(405 if outro else 404)\n                    resp = _norm(casou[0].fn(**casou[1]))\n            except HTTPException as e:\n                resp = self._erro(e.code, e.description)\n            except Exception as e:\n                if 500 in self._err: resp = self._erro(500, str(e))\n                else:\n                    sys.stderr.write(\"[servidor] Erro interno em %s %s -> %s: %s\\n\" % (req.method, req.path, type(e).__name__, e)); resp = self._erro(500)\n            for f in self._depois: resp = _norm(f(resp))\n            novo = _ctx.sess if _ctx.mod else None\n            return resp, novo\n        finally:\n            _ctx.req = _ctx.sess = _ctx.app = _ctx.g = None\n\ndef url_for(endpoint, **vals):\n    app = _ctx.app\n    if app is None: raise RuntimeError(\"url_for só funciona dentro de uma requisição\")\n    for r in app.rotas:\n        if r.endpoint == endpoint:\n            url = _re.sub(r\"<(?:\\w+:)?(\\w+)>\", lambda m: _quote(str(vals.pop(m.group(1)))), r.rule)\n            return url + (\"?\" + _urlencode(vals) if vals else \"\")\n    raise ValueError(\"Não existe rota com o endpoint \" + repr(endpoint))\n\nclass Client:\n    def __init__(self, app): self.app = app; self.cookies = {}\n    def set_cookie(self, key, value=\"\", **kw): self.cookies[key] = value\n    def get_cookie(self, key): return self.cookies.get(key)\n    def open(self, method, path, data=None, json=None, headers=None, query_string=None, follow_redirects=False, content_type=None):\n        for _ in range(6):\n            u = _urlsplit(path); args = dict(_parse_qsl(u.query))\n            if query_string: args.update(query_string if isinstance(query_string, dict) else dict(_parse_qsl(query_string)))\n            h = dict(headers or {}); form = {}; jsn = _NOJSON; raw = b\"\"\n            if json is not None:\n                jsn = json; h[\"Content-Type\"] = \"application/json\"; raw = _json.dumps(json).encode()\n            elif data is not None:\n                if isinstance(data, dict): form = {k: str(v) for k, v in data.items()}; h[\"Content-Type\"] = \"application/x-www-form-urlencoded\"\n                else: raw = data if isinstance(data, bytes) else str(data).encode()\n            if content_type: h[\"Content-Type\"] = content_type\n            if jsn is _NOJSON and raw and h.get(\"Content-Type\", \"\") .startswith(\"application/json\"):\n                try: jsn = _json.loads(raw.decode())\n                except Exception: pass\n            sess = _dec_sessao(self.app, self.cookies[\"session\"]) if \"session\" in self.cookies and self.app.secret_key else {}\n            ck = {k: v for k, v in self.cookies.items() if k != \"session\"}\n            if \"session\" in self.cookies: ck[\"session\"] = self.cookies[\"session\"]\n            req = Request(method.upper(), u.path or \"/\", args, form, jsn, h, ck, raw)\n            resp, novo = self.app.processa(req, sess)\n            if novo is not None and self.app.secret_key:\n                v = _cod_sessao(self.app, novo) if novo else \"\"\n                self.cookies[\"session\"] = v\n                resp.headers.add(\"Set-Cookie\", \"session=%s; HttpOnly; Path=/\" % v) if novo else resp.headers.add(\"Set-Cookie\", \"session=; Max-Age=0; Path=/\")\n                if not novo: self.cookies.pop(\"session\", None)\n            for c in resp.headers.getlist(\"Set-Cookie\"):\n                par = c.split(\";\"); k, _, v = par[0].partition(\"=\")\n                if k != \"session\":\n                    if any(p.strip().lower() == \"max-age=0\" for p in par[1:]): self.cookies.pop(k, None)\n                    else: self.cookies[k] = v\n            if follow_redirects and resp.status_code in (301, 302, 303, 307) and resp.location: method, path, data, json = \"GET\", resp.location, None, None; continue\n            return resp\n        return resp\n    def get(self, p, **k): return self.open(\"GET\", p, **k)\n    def post(self, p, **k): return self.open(\"POST\", p, **k)\n    def put(self, p, **k): return self.open(\"PUT\", p, **k)\n    def delete(self, p, **k): return self.open(\"DELETE\", p, **k)\n    def patch(self, p, **k): return self.open(\"PATCH\", p, **k)\n\n# ---------- werkzeug.security (simplificado) ----------\ndef generate_password_hash(senha, method=\"sha256\", salt_length=8):\n    sal = _sec.token_hex(salt_length // 2 + 1)[:salt_length]\n    return \"sha256$%s$%s\" % (sal, _hl.sha256((sal + senha).encode()).hexdigest())\ndef check_password_hash(h, senha):\n    try: _, sal, d = h.split(\"$\"); return _hl.sha256((sal + senha).encode()).hexdigest() == d\n    except Exception: return False\n\ndef _mod(nome, **attrs):\n    m = types.ModuleType(nome); m.__dict__.update(attrs); sys.modules[nome] = m; return m\n_mod(\"flask\", Flask=Flask, request=request, jsonify=jsonify, redirect=redirect, abort=abort, render_template_string=render_template_string,\n     render_template=render_template, session=session, url_for=url_for, make_response=make_response, Blueprint=Blueprint, Response=Response,\n     g=g, flash=flash, get_flashed_messages=get_flashed_messages, escape=escape, Markup=Markup)\n_mod(\"markupsafe\", escape=escape, Markup=Markup)\n_w = _mod(\"werkzeug\"); _w.security = _mod(\"werkzeug.security\", generate_password_hash=generate_password_hash, check_password_hash=check_password_hash)\n_w.exceptions = _mod(\"werkzeug.exceptions\", HTTPException=HTTPException, NotFound=lambda d=None: HTTPException(404, d), BadRequest=lambda d=None: HTTPException(400, d))\n";/*PYWEB-FIM*/
  function pyWorker() {
    if (PYW) return PYW;
    var cod = 'var B=' + JSON.stringify(pyBase()) + ';importScripts(B+"pyodide.js");var py=null,pronto=loadPyodide({indexURL:B}).then(function(p){py=p});' +
      'onmessage=async function(e){var m=e.data;await pronto;var out=[],err=null,ls=String(m.stdin||"").split("\\n"),i=0;' +
      'py.setStdout({batched:function(s){out.push(s)}});py.setStderr({batched:function(s){out.push(s)}});' +
      'py.setStdin({stdin:function(){return i<ls.length?ls[i++]:undefined}});' +
      'try{if(m.pre){var g2=py.runPython("{\'__name__\':\'miniweb\'}");try{py.runPython(m.pre,{globals:g2})}finally{g2.destroy()}}var g=py.runPython("{\'__name__\':\'__main__\'}");try{py.runPython(m.code,{globals:g})}finally{g.destroy()}}' +
      'catch(x){var t=String(x&&x.message||x),k=t.indexOf(\'File "<exec>"\');err=(k>=0?t.slice(k):t).replace(/File "<exec>"/g,"Seu código").replace(/, line (\\d+)/g,", linha $1").trim()}' +
      'postMessage({id:m.id,out:out.join("\\n"),err:err})};postMessage({id:0,pronto:true});';
    PYW = new Worker(URL.createObjectURL(new Blob([cod], { type: "text/javascript" })));
    PYW.onmessage = function (e) { var f = PYP[e.data.id]; if (f) { delete PYP[e.data.id]; clearTimeout(f.t); f.ok(e.data); } };
    PYW.onerror = function () { Object.keys(PYP).forEach(function (k) { var f = PYP[k]; delete PYP[k]; clearTimeout(f.t); f.ok({ out: "", err: "Não foi possível carregar o Python neste navegador." }); }); };
    return PYW;
  }
  function pyRoda(code, stdin, ms, pre) {
    return new Promise(function (ok) {
      var w = pyWorker(), id = ++PYN;
      var t = setTimeout(function () { delete PYP[id]; try { w.terminate(); } catch (e) {} PYW = null; ok({ out: "", err: "O programa demorou demais e foi interrompido. Tem algum laço que nunca termina?", tempo: true }); }, ms || 15000);
      PYP[id] = { ok: ok, t: t };
      w.postMessage({ id: id, code: code, stdin: stdin || "", pre: pre || "" });
    });
  }
  FSI.sim("python", function (host, cfg, api) {
    var D = cfg.desafios || [], k = 0, erros = 0, ocupado = false, PRE = (FSI.pyPre && FSI.pyPre[cfg.pre]) || "";
    host.innerHTML = '<div class="py">' + (D.length ? '<div class="sim-out" data-des></div>' : "") +
      '<label for="py-' + cfg.id + '"><b>Seu código Python</b></label><textarea id="py-' + cfg.id + '" class="sql-ed py-ed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="9" data-ed>' + esc(cfg.inicial || 'print("Olá, mundo!")') + '</textarea>' +
      '<details class="py-in"><summary>Entrada do teclado (uma linha para cada <code>input()</code>)</summary><textarea class="sql-ed" rows="3" spellcheck="false" aria-label="Entrada do programa" data-in>' + esc(cfg.entrada || "") + '</textarea></details>' +
      '<div class="row"><button class="btn" type="button" data-run>▶ Executar (Ctrl+Enter)</button><button class="btn sec" type="button" data-rst>Restaurar o exemplo</button>' + (D.length ? '<button class="btn sec" type="button" data-sol hidden>Ver uma solução</button>' : "") + '</div>' +
      '<div class="sql-res" data-res aria-live="polite"><div class="sim-out"><small>Na primeira vez o Python demora alguns segundos para carregar (e precisa de internet se você nunca abriu esta página).</small></div></div></div>';
    var ED = $("[data-ed]", host), IN = $("[data-in]", host), SAIDA = $("[data-res]", host);
    IN.addEventListener("input", function () { IN.dataset.t = "1"; });
    function desafio(msg) {
      var box = $("[data-des]", host); if (!box) return;
      if (k >= D.length) { box.className = "sim-out ok"; box.innerHTML = "<b>Todos os desafios concluídos!</b> Continue praticando: o editor é seu."; return; }
      box.className = "sim-out"; box.innerHTML = (msg || "") + "<b>Desafio " + (k + 1) + " de " + D.length + ":</b> " + D[k].p + (D[k].dica && erros >= 1 ? " <i>Dica: " + D[k].dica + "</i>" : "");
      var sb = $("[data-sol]", host); if (sb) sb.hidden = erros < 2;
      if (D[k].testes && !IN.dataset.t && IN.value !== D[k].testes[0]) { IN.value = D[k].testes[0]; $(".py-in", host).open = true; }
    }
    function norm(s) { return String(s || "").split("\n").map(function (l) { return l.replace(/\s+$/, ""); }).join("\n").trim(); }
    async function confere(code) {
      if (k >= D.length) return;
      var d = D[k], ok = true, testes = d.testes || [""];
      (d.exige || []).forEach(function (r) { if (!new RegExp(r).test(code)) ok = false; });
      for (var i = 0; ok && i < testes.length; i++) {
        var a = await pyRoda(d.ref, testes[i], 8000, PRE), u = await pyRoda(code, testes[i], 8000, PRE);
        if (u.err || norm(a.out) !== norm(u.out)) ok = false;
      }
      if (ok) {
        k++; erros = 0; api.ev(cfg.id + ":desafio:" + k); if (k === D.length) api.ev(cfg.id + ":todos");
        desafio("<b>Correto!</b> " + (d.expl || "") + (k < D.length ? "<br>Próximo — " : "<br>"));
      } else { erros++; desafio(); }
    }
    async function executa() {
      if (ocupado) return; var code = ED.value; if (!code.trim()) return;
      ocupado = true; $("[data-run]", host).disabled = true;
      SAIDA.innerHTML = '<div class="sim-out">Executando…</div>';
      var r = await pyRoda(code, IN.value, 8000, PRE);
      api.ev(cfg.id + ":rodou");
      var U = code;
      [["for ", "for"], ["while ", "while"], ["if ", "if"], ["def ", "def"], ["class ", "class"], ["input(", "input"], ["import ", "import"], ["[", "lista"], ["{", "dict"]].forEach(function (p) { if (U.indexOf(p[0]) >= 0) api.ev(cfg.id + ":" + p[1]); });
      if (/\bprint\s*\(/.test(U)) api.ev(cfg.id + ":print");
      if (r.err && /EOFError/.test(r.err)) r.err = "O programa pediu uma entrada (input), mas a caixa “Entrada do teclado” não tem linhas suficientes. Abra a caixa, escreva um valor por linha e execute de novo.\n\n" + r.err; 
      SAIDA.innerHTML = (r.out ? '<pre class="py-out" tabindex="0" aria-label="Saída do programa">' + esc(r.out) + "</pre>" : (r.err ? "" : '<div class="sim-out">O programa terminou sem imprimir nada. Use <code>print()</code> para mostrar resultados.</div>')) +
        (r.err ? '<div class="sim-out bad"><b>Erro:</b><pre class="py-out">' + esc(r.err) + "</pre></div>" : "");
      if (k < D.length) await confere(code);
      ocupado = false; $("[data-run]", host).disabled = false;
    }
    $("[data-run]", host).onclick = executa;
    ED.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); executa(); return; }
      if (e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); var s = ED.selectionStart, f = ED.selectionEnd; ED.value = ED.value.slice(0, s) + "    " + ED.value.slice(f); ED.selectionStart = ED.selectionEnd = s + 4; }
    });
    $("[data-rst]", host).onclick = function () { ED.value = cfg.inicial || 'print("Olá, mundo!")'; IN.value = cfg.entrada || ""; SAIDA.innerHTML = ""; };
    var sb = $("[data-sol]", host); if (sb) sb.onclick = function () { if (k < D.length) { ED.value = D[k].ref; ED.focus(); } };
    desafio();
    pyWorker();
  });

  /* ===================== Segurança da Informação ===================== */
  /* Cifra de César: desloca as letras; o aluno cifra, decifra e quebra mensagens.
     cfg: { id, desafios: [{ c: "texto cifrado", k: chave, dica }] } */
  function cesar(t, k) { var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; return String(t).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[A-Z]/g, function (c) { return A[(A.indexOf(c) + k % 26 + 26) % 26]; }); }
  FSI.sim("cifra", function (host, cfg, api) {
    var D = cfg.desafios || [], k = 0;
    host.innerHTML = '<div class="sim-bar"><label>Texto <input type="text" data-t value="' + esc(cfg.texto || "ATAQUE AO AMANHECER") + '" style="min-width:220px;flex:1"></label><label>Chave (deslocamento) <input type="range" min="0" max="25" value="3" data-k> <b data-kv>3</b></label></div>' +
      '<div class="bases-out"><div><small>Texto claro</small><b data-a></b></div><div><small>Texto cifrado</small><b data-c></b></div></div>' +
      (D.length ? '<div class="sim-out" data-des></div><div class="sim-bar"><label>Sua resposta <input type="text" data-r style="min-width:220px;flex:1" autocomplete="off"></label><button class="btn" type="button" data-ok>Conferir</button></div>' : "");
    var T = $("[data-t]", host), K = $("[data-k]", host), cifrou = false, mexeu = false;
    function desenha() { var kk = +K.value; $("[data-kv]", host).textContent = kk; $("[data-a]", host).textContent = cesar(T.value, 0); $("[data-c]", host).textContent = cesar(T.value, kk); }
    function des() { var b = $("[data-des]", host); if (!b) return; if (k >= D.length) { b.className = "sim-out ok"; b.innerHTML = "<b>Todas as mensagens decifradas!</b> Com só 25 chaves possíveis, a cifra de César cai por força bruta — por isso a criptografia moderna usa chaves enormes."; return; } b.className = "sim-out"; b.innerHTML = "<b>Mensagem interceptada " + (k + 1) + " de " + D.length + ":</b> <code>" + esc(D[k].c) + "</code>" + (D[k].dica ? " <i>Dica: " + D[k].dica + "</i>" : "") + "<br>Como quebrar: cole a mensagem no campo <b>Texto</b> e arraste a chave até o resultado virar português. Decifrar uma chave k é cifrar de novo com 26 − k."; }
    T.oninput = function () { if (!cifrou) { cifrou = true; api.ev(cfg.id + ":cifrou"); } desenha(); };
    K.oninput = function () { if (!mexeu) { mexeu = true; api.ev(cfg.id + ":chave"); } desenha(); };
    var OK = $("[data-ok]", host);
    if (OK) OK.onclick = function () { if (k >= D.length) return; var r = norm($("[data-r]", host).value).toUpperCase().replace(/[^A-Z ]/g, ""), cert = cesar(D[k].c, -D[k].k).replace(/[^A-Z ]/g, "");
      var b = $("[data-des]", host);
      if (r.replace(/\s+/g, " ").trim() === cert.replace(/\s+/g, " ").trim()) { k++; api.ev(cfg.id + ":decifrou:" + k); if (k === D.length) api.ev(cfg.id + ":todos"); $("[data-r]", host).value = ""; des(); if (k < D.length) { b.className = "sim-out ok"; b.innerHTML = "<b>Decifrada!</b> A chave era " + D[k - 1].k + ". Próxima: <code>" + esc(D[k].c) + "</code>"; } }
      else { b.className = "sim-out bad"; b.innerHTML = "Ainda não. Mensagem: <code>" + esc(D[k].c) + "</code> — teste outras chaves. " + (D[k].dica ? "<i>Dica: " + D[k].dica + "</i>" : ""); } };
    desenha(); des();
  });

  /* Hash: resumo SHA-256 de um texto; mudar uma letra muda tudo (efeito avalanche). */
  function sha256(t) { if (!(window.crypto && crypto.subtle)) return Promise.resolve("(o navegador não oferece SHA-256 aqui)"); return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }); }
  FSI.sim("hash", function (host, cfg, api) {
    host.innerHTML = '<div class="hashes"><label>Arquivo original <textarea data-a rows="3">' + esc(cfg.a || "Boletim: Ana Souza — Segurança da Informação — nota 7,5") + '</textarea></label><code data-ha></code>' +
      '<label>Arquivo recebido <textarea data-b rows="3">' + esc(cfg.b || cfg.a || "Boletim: Ana Souza — Segurança da Informação — nota 7,5") + '</textarea></label><code data-hb></code></div><div class="sim-out" data-o aria-live="polite"></div>';
    var A = $("[data-a]", host), B = $("[data-b]", host), mudou = false;
    function dif(x, y) { var n = 0; for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) n++; return n; }
    function calc() {
      Promise.all([sha256(A.value), sha256(B.value)]).then(function (h) {
        $("[data-ha]", host).textContent = "SHA-256: " + h[0]; $("[data-hb]", host).textContent = "SHA-256: " + h[1];
        var o = $("[data-o]", host), ig = h[0] === h[1];
        o.className = "sim-out " + (ig ? "ok" : "bad");
        o.innerHTML = ig ? "<b>Os resumos são iguais:</b> o arquivo recebido é íntegro." : "<b>Os resumos são diferentes</b> em " + dif(h[0], h[1]) + " de 64 caracteres: o arquivo foi alterado. Repare que uma mudança mínima muda o resumo inteiro (efeito avalanche).";
        api.ev(cfg.id + ":calculou"); if (!ig && mudou) api.ev(cfg.id + ":detectou");
        if (!ig && A.value.length && B.value.length && Math.abs(A.value.length - B.value.length) <= 1 && dif(A.value, B.value) <= 2) api.ev(cfg.id + ":avalanche");
      });
    }
    A.oninput = B.oninput = function () { mudou = true; calc(); };
    calc();
  });

  /* Força de senhas: estimativa por tamanho e variedade de caracteres e tempo para quebrar por força bruta. */
  FSI.sim("senha", function (host, cfg, api) {
    host.innerHTML = '<div class="sim-bar"><label>Digite uma senha de teste (não use uma senha real!) <input type="text" data-s autocomplete="off" spellcheck="false" style="min-width:240px;flex:1"></label></div><div class="medidor" aria-hidden="true"><i data-bar></i></div><div class="sim-out" data-o aria-live="polite">Digite para ver a análise.</div>';
    var S = $("[data-s]", host), COM = ["123456", "senha", "password", "12345678", "qwerty", "abc123", "111111", "admin", "iloveyou", "brasil"];
    function tempo(s) { var u = [[31536000, "anos"], [86400, "dias"], [3600, "horas"], [60, "minutos"], [1, "segundos"]]; if (s > 31536000 * 1e6) return "mais de um milhão de anos"; for (var i = 0; i < u.length; i++) if (s >= u[i][0]) return Math.round(s / u[i][0]).toLocaleString("pt-BR") + " " + u[i][1]; return "menos de 1 segundo"; }
    S.oninput = function () {
      var v = S.value, a = 0; if (/[a-z]/.test(v)) a += 26; if (/[A-Z]/.test(v)) a += 26; if (/[0-9]/.test(v)) a += 10; if (/[^a-zA-Z0-9]/.test(v)) a += 33;
      var bits = v.length * Math.log2(Math.max(a, 1)), comum = COM.indexOf(v.toLowerCase()) >= 0, seg = Math.pow(2, bits) / 1e10 / 2;
      var nivel = comum || bits < 28 ? 0 : bits < 45 ? 1 : bits < 65 ? 2 : 3, rot = ["Muito fraca", "Fraca", "Boa", "Forte"][nivel];
      $("[data-bar]", host).style.width = Math.min(100, bits * 1.25) + "%"; $("[data-bar]", host).className = "n" + nivel;
      var o = $("[data-o]", host); o.className = "sim-out " + (nivel >= 3 ? "ok" : nivel === 0 ? "bad" : "");
      o.innerHTML = "<b>" + rot + "</b> · " + v.length + " caracteres, alfabeto de " + a + " símbolos ≈ " + Math.round(bits) + " bits. " + (comum ? "Está na lista das senhas mais usadas: cai na primeira tentativa." : "Força bruta a 10 bilhões de tentativas por segundo: cerca de <b>" + tempo(seg) + "</b>.") + (nivel < 3 ? " Dica: aumente o tamanho — uma frase com 4 palavras e um número vale mais que um símbolo no fim." : "");
      api.ev(cfg.id + ":testou"); if (nivel === 0) api.ev(cfg.id + ":fraca"); if (nivel === 3) api.ev(cfg.id + ":forte");
    };
  });

  /* ===================== Redes ===================== */
  /* Calculadora IPv4 com desafios: rede, broadcast, primeiro/último host e quantidade de hosts. */
  function ip2n(ip) { var p = String(ip).trim().split("."); if (p.length !== 4) return null; var n = 0; for (var i = 0; i < 4; i++) { var x = +p[i]; if (!/^\d{1,3}$/.test(p[i]) || x > 255) return null; n = n * 256 + x; } return n; }
  function n2ip(n) { return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join("."); }
  function calcIP(ip, pre) { var n = ip2n(ip); if (n === null || !(pre >= 0 && pre <= 32)) return null; var m = pre === 0 ? 0 : (0xFFFFFFFF << (32 - pre)) >>> 0, r = (n & m) >>> 0, b = (r | (~m >>> 0)) >>> 0; return { rede: n2ip(r), bc: n2ip(b), mask: n2ip(m), pri: pre >= 31 ? n2ip(r) : n2ip(r + 1), ult: pre >= 31 ? n2ip(b) : n2ip(b - 1), hosts: pre >= 31 ? (pre === 31 ? 2 : 1) : Math.pow(2, 32 - pre) - 2, bin: ("00000000000000000000000000000000" + n.toString(2)).slice(-32).replace(/(.{8})(?=.)/g, "$1.") }; }
  FSI.sim("ipv4", function (host, cfg, api) {
    var D = cfg.desafios || [], k = 0, CAMPOS = { rede: "Endereço de rede", bc: "Broadcast", mask: "Máscara", pri: "Primeiro host", ult: "Último host", hosts: "Hosts utilizáveis" };
    host.innerHTML = '<div class="sim-bar"><label>Endereço IP <input type="text" data-ip value="' + esc(cfg.ip || "192.168.10.77") + '" style="width:160px" inputmode="decimal"></label><label>Prefixo / <input type="number" data-pre min="0" max="32" value="' + (cfg.pre || 24) + '" style="width:70px"></label><button class="btn" type="button" data-calc>Calcular</button></div>' +
      '<div class="sim-out" data-res aria-live="polite"></div>' + (D.length ? '<div class="sim-out" data-des></div><div class="sim-bar"><label>Sua resposta <input type="text" data-r style="width:200px" autocomplete="off"></label><button class="btn" type="button" data-ok>Conferir</button></div>' : "");
    function mostra() { var r = calcIP($("[data-ip]", host).value, +$("[data-pre]", host).value), o = $("[data-res]", host); if (!r) { o.className = "sim-out bad"; o.textContent = "Endereço ou prefixo inválido."; return; } o.className = "sim-out"; o.innerHTML = '<div class="tbl-wrap"><table class="tbl"><tbody>' + Object.keys(CAMPOS).map(function (c) { return "<tr><th>" + CAMPOS[c] + "</th><td><code>" + r[c] + "</code></td></tr>"; }).join("") + "<tr><th>IP em binário</th><td><code>" + r.bin + "</code></td></tr></tbody></table></div>"; api.ev(cfg.id + ":calculou"); if (+$("[data-pre]", host).value !== 24) api.ev(cfg.id + ":prefixo"); }
    function des(msg, cl) { var b = $("[data-des]", host); if (!b) return; if (k >= D.length) { b.className = "sim-out ok"; b.innerHTML = (msg || "") + "<b>Todos os desafios resolvidos!</b>"; return; } var d = D[k]; b.className = "sim-out " + (cl || ""); b.innerHTML = (msg || "") + "<b>Desafio " + (k + 1) + " de " + D.length + ":</b> qual é o <b>" + CAMPOS[d.campo].toLowerCase() + "</b> de <code>" + d.ip + "/" + d.pre + "</code>? Resolva no caderno antes de usar a calculadora." + (d.dica ? " <i>Dica: " + d.dica + "</i>" : ""); }
    $("[data-calc]", host).onclick = mostra;
    var OK = $("[data-ok]", host);
    if (OK) OK.onclick = function () { if (k >= D.length) return; var d = D[k], r = calcIP(d.ip, d.pre), v = $("[data-r]", host).value.trim(), cert = String(r[d.campo]);
      if (v === cert || (d.campo === "hosts" && +v === r.hosts)) { k++; $("[data-r]", host).value = ""; api.ev(cfg.id + ":desafio:" + k); if (k === D.length) api.ev(cfg.id + ":todos"); des("Certo: <code>" + cert + "</code>. ", "ok"); }
      else des("Ainda não. ", "bad"); };
    mostra(); des();
  });

  /* Prompt de comando do Windows (simulado): ipconfig, ping, tracert, nslookup, arp, netstat.
     cfg: { id, cenario: { ip, mask, gw, dns, dhcp, mac, falha: "" | "dns" | "dhcp" | "gateway" } } */
  FSI.sim("cmd", function (host, cfg, api) {
    var C = cfg.cenario || {}, ip = C.falha === "dhcp" ? "169.254.33.12" : C.ip || "10.0.1.50", mask = C.mask || "255.255.255.0", gw = C.gw || "10.0.1.1", dns = C.dns || "10.0.1.2", mac = C.mac || "3C-52-82-1A-7F-09";
    host.innerHTML = '<div class="term" role="log" aria-live="polite" data-o></div><div class="term-in"><span>C:\\Users\\aluno&gt;</span><input type="text" data-cin spellcheck="false" autocomplete="off" aria-label="Comando do prompt"></div><p class="instr">Comandos: <code>ipconfig</code>, <code>ipconfig /all</code>, <code>ping &lt;destino&gt;</code>, <code>tracert &lt;destino&gt;</code>, <code>nslookup &lt;nome&gt;</code>, <code>arp -a</code>, <code>netstat -n</code>, <code>ipconfig /release</code>, <code>ipconfig /renew</code>, <code>cls</code>.</p>';
    var O = $("[data-o]", host), I = $("[data-cin]", host), renovou = false;
    function p(t) { O.insertAdjacentHTML("beforeend", "<div>" + esc(t).replace(/\n/g, "<br>") + "</div>"); O.scrollTop = O.scrollHeight; }
    function ping(dest) {
      var semRede = C.falha === "dhcp" && !renovou, semGw = C.falha === "gateway", nome = !/^\d+\.\d+\.\d+\.\d+$/.test(dest);
      if (nome && C.falha === "dns") return "A solicitação ping não pôde encontrar o host " + dest + ". Verifique o nome e tente novamente.";
      if (semRede || (semGw && dest !== ip)) return "Disparando " + dest + ":\nEsgotado o tempo limite do pedido.\nEsgotado o tempo limite do pedido.\nEstatísticas: Enviados = 2, Recebidos = 0, Perdidos = 2 (100% de perda)";
      var alvo = nome ? (dest === "google.com" ? "142.250.79.46" : "200.17.141.20") : dest, t = dest === gw || dest === ip || dest === "127.0.0.1" ? 1 : 18 + (dest.length % 9);
      return "Disparando " + dest + (nome ? " [" + alvo + "]" : "") + " com 32 bytes de dados:\nResposta de " + alvo + ": bytes=32 tempo=" + t + "ms TTL=" + (t < 2 ? 128 : 116) + "\nResposta de " + alvo + ": bytes=32 tempo=" + (t + 1) + "ms TTL=" + (t < 2 ? 128 : 116) + "\nEstatísticas: Enviados = 2, Recebidos = 2, Perdidos = 0 (0% de perda)";
    }
    function exec(c) {
      var a = c.trim(), l = a.toLowerCase(), m;
      p("C:\\Users\\aluno>" + a); if (!a) return;
      if (l === "cls") { O.innerHTML = ""; return; }
      if (l === "ipconfig" || l === "ipconfig /all") {
        var eip = C.falha === "dhcp" && !renovou ? "169.254.33.12" : (C.ip || "10.0.1.50");
        p("Adaptador Ethernet Ethernet:\n   Endereço IPv4. . . . . . . . : " + eip + "\n   Máscara de Sub-rede . . . . : " + (eip.indexOf("169.254") === 0 ? "255.255.0.0" : mask) + "\n   Gateway Padrão. . . . . . . : " + (eip.indexOf("169.254") === 0 ? "" : gw) + (l === "ipconfig /all" ? "\n   Endereço Físico . . . . . . : " + mac + "\n   DHCP Habilitado . . . . . . : Sim\n   Servidor DHCP . . . . . . . : " + (C.dhcp || gw) + "\n   Servidores DNS. . . . . . . : " + dns : ""));
        api.ev(cfg.id + ":ipconfig"); if (l === "ipconfig /all") api.ev(cfg.id + ":all"); if (eip.indexOf("169.254") === 0) api.ev(cfg.id + ":apipa"); return;
      }
      if (l === "ipconfig /release") { p("O adaptador Ethernet liberou o endereço."); api.ev(cfg.id + ":release"); return; }
      if (l === "ipconfig /renew") { renovou = true; p("Endereço IPv4 renovado: " + (C.ip || "10.0.1.50")); api.ev(cfg.id + ":renew"); return; }
      if ((m = /^ping\s+(\S+)/.exec(l))) { p(ping(m[1])); api.ev(cfg.id + ":ping"); if (m[1] === gw) api.ev(cfg.id + ":ping-gw"); if (!/^\d/.test(m[1])) api.ev(cfg.id + ":ping-nome"); if (m[1] === "8.8.8.8") api.ev(cfg.id + ":ping-externo"); return; }
      if ((m = /^tracert\s+(\S+)/.exec(l))) { if (C.falha === "gateway") p("Rastreando a rota para " + m[1] + "\n  1     *        *        *     Esgotado o tempo limite do pedido."); else p("Rastreando a rota para " + m[1] + " com no máximo 30 saltos:\n  1    1 ms  " + gw + "\n  2    4 ms  10.255.0.1   (roteador do campus)\n  3   12 ms  200.143.201.17 (provedor)\n  4   19 ms  72.14.215.85\n  5   20 ms  " + (m[1] === "google.com" ? "142.250.79.46" : m[1]) + "\nRastreamento concluído."); api.ev(cfg.id + ":tracert"); return; }
      if ((m = /^nslookup\s+(\S+)/.exec(l))) { if (C.falha === "dns") p("Servidor: desconhecido\nAddress: " + dns + "\n*** Tempo limite da solicitação esgotado."); else p("Servidor: dns.escola.local\nAddress: " + dns + "\n\nResposta não autoritativa:\nNome: " + m[1] + "\nAddress: " + (m[1] === "google.com" ? "142.250.79.46" : "200.17.141.20")); api.ev(cfg.id + ":nslookup"); return; }
      if (l === "arp -a") { p("Interface: " + ip + "\n  Endereço IP      Endereço físico      Tipo\n  " + gw + "        00-1A-2B-3C-4D-5E    dinâmico\n  " + dns + "        00-1A-2B-77-88-99    dinâmico\n  255.255.255.255  ff-ff-ff-ff-ff-ff    estático"); api.ev(cfg.id + ":arp"); return; }
      if (l === "netstat -n") { p("Conexões ativas\n  Proto  Endereço local        Endereço externo      Estado\n  TCP    " + ip + ":51234    142.250.79.46:443     ESTABELECIDA\n  TCP    " + ip + ":51240    200.17.141.20:80      ESPERANDO_FECHAMENTO\n  UDP    " + ip + ":5353     *:*"); api.ev(cfg.id + ":netstat"); return; }
      p("'" + a.split(" ")[0] + "' não é reconhecido como um comando interno ou externo."); api.ev(cfg.id + ":erro");
    }
    I.addEventListener("keydown", function (e) { if (e.key === "Enter") { exec(I.value); I.value = ""; } });
    p("Microsoft Windows [versão simulada para estudo]\nDigite um comando e pressione Enter.");
  });

  /* ===================== Informática Básica ===================== */
  /* Planilha (estilo Calc/Excel, em português): números, + − * /, referências (B2), intervalos (B2:B5) e
     SOMA, MÉDIA, MÁXIMO, MÍNIMO, SE. Separador de argumentos: ponto e vírgula. Vírgula decimal.
     cfg: { id, colunas: 5, dados: [[...linha 1...], ...], desafios: [{ p, cel: "D6", valor, func, dica }] } */
  FSI.sim("planilha", function (host, cfg, api) {
    var NC = cfg.colunas || 5, DADOS = cfg.dados || [], NL = Math.max(DADOS.length + 2, cfg.linhas || 6), L = "ABCDEFGHIJ", raw = {}, D = cfg.desafios || [], k = 0, sel = "A1";
    DADOS.forEach(function (lin, r) { lin.forEach(function (v, c) { if (v !== "" && v != null) raw[L[c] + (r + 1)] = String(v); }); });
    var h = '<div class="pl-barra"><b data-end>A1</b><span>fx</span><input type="text" data-fx aria-label="Barra de fórmulas" spellcheck="false" autocomplete="off"></div><div class="tbl-wrap"><table class="tbl pl"><thead><tr><th></th>';
    for (var c = 0; c < NC; c++) h += "<th>" + L[c] + "</th>"; h += "</tr></thead><tbody>";
    for (var r = 1; r <= NL; r++) { h += "<tr><th>" + r + "</th>"; for (c = 0; c < NC; c++) h += '<td><button type="button" class="pl-c" data-c="' + L[c] + r + '" aria-label="Célula ' + L[c] + r + '"></button></td>'; h += "</tr>"; }
    host.innerHTML = h + '</tbody></table></div><p class="instr">Clique numa célula, digite na barra de fórmulas e pressione Enter. Fórmulas começam com <code>=</code>: <code>=B2+B3</code>, <code>=SOMA(B2:B5)</code>, <code>=MÉDIA(B2:B5)</code>, <code>=SE(D2&gt;=6;"Aprovado";"Recuperação")</code>.</p>' + (D.length ? '<div class="sim-out" data-des></div>' : "");
    var FX = $("[data-fx]", host);
    function num(v) { if (typeof v === "number") return v; var x = parseFloat(String(v).replace(/\./g, "").replace(",", ".")); return isNaN(x) ? 0 : x; }
    function valor(ref, pilha) {
      pilha = pilha || {}; if (pilha[ref]) throw new Error("referência circular"); var t = raw[ref]; if (t == null || t === "") return 0;
      if (t[0] !== "=") { var n = String(t).replace(",", "."); return /^-?\d+(\.\d+)?$/.test(n) ? +n : t; }
      var p2 = Object.assign({}, pilha); p2[ref] = 1; return avalia(t.slice(1), p2);
    }
    function faixa(a, b, pilha) { var c1 = L.indexOf(a[0]), c2 = L.indexOf(b[0]), r1 = +a.slice(1), r2 = +b.slice(1), out = []; for (var cc = Math.min(c1, c2); cc <= Math.max(c1, c2); cc++) for (var rr = Math.min(r1, r2); rr <= Math.max(r1, r2); rr++) out.push(valor(L[cc] + rr, pilha)); return out; }
    function avalia(f, pilha) {
      var F = { SOMA: function () { return lista(arguments).reduce(function (a, b) { return a + num(b); }, 0); }, MEDIA: function () { var l = lista(arguments); return l.length ? F.SOMA.apply(null, l) / l.length : 0; },
        MAXIMO: function () { return Math.max.apply(null, lista(arguments).map(num)); }, MINIMO: function () { return Math.min.apply(null, lista(arguments).map(num)); }, SE: function (c, a, b) { return c ? a : b; } };
      function lista(args) { var o = []; Array.prototype.forEach.call(args, function (x) { if (Array.isArray(x)) o = o.concat(x); else o.push(x); }); return o; }
      var strs = [], e = String(f).replace(/"([^"]*)"/g, function (m, t) { strs.push(t); return "§" + (strs.length - 1) + "§"; });
      e = e.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      e = e.replace(/([A-J])(\d{1,2}):([A-J])(\d{1,2})/g, function (m, a, b, c2, d) { return "R('" + a + b + "','" + c2 + d + "')"; })
        .replace(/(^|[^'A-Z])([A-J])(\d{1,2})(?![\d'])/g, function (m, p0, a, b) { return p0 + "V('" + a + b + "')"; })
        .replace(/(\d),(\d)/g, "$1.$2").replace(/;/g, ",").replace(/<>/g, "!=").replace(/([^<>!=])=([^=])/g, "$1==$2");
      if (/[^A-Z0-9_().,+\-*/<>=!'§ ]/.test(e.replace(/§\d+§/g, ""))) throw new Error("caractere inválido");
      if (/\b(?!SOMA|MEDIA|MAXIMO|MINIMO|SE|R|V)[A-Z]{2,}\b/.test(e.replace(/'[A-J]\d{1,2}'/g, ""))) throw new Error("função desconhecida");
      e = e.replace(/§(\d+)§/g, function (m, i) { return JSON.stringify(strs[+i]); });
      var fn = new Function("SOMA", "MEDIA", "MAXIMO", "MINIMO", "SE", "R", "V", "return (" + e + ");");
      return fn(F.SOMA, F.MEDIA, F.MAXIMO, F.MINIMO, F.SE, function (a, b) { return faixa(a, b, pilha); }, function (r) { var v = valor(r, pilha); return typeof v === "number" ? v : v; });
    }
    function mostra(v) { if (typeof v === "number") return Math.round(v * 100) / 100 + "" === "NaN" ? "#VALOR!" : String(Math.round(v * 100) / 100).replace(".", ","); return String(v); }
    function desenha() {
      $$(".pl-c", host).forEach(function (b) { var ref = b.getAttribute("data-c"), t = raw[ref], out = ""; if (t != null && t !== "") { try { out = t[0] === "=" ? mostra(valor(ref)) : t; } catch (e) { out = "#ERRO"; } } b.textContent = out; b.classList.toggle("f", !!(t && t[0] === "=")); b.classList.toggle("on", ref === sel); });
      $("[data-end]", host).textContent = sel; if (document.activeElement !== FX) FX.value = raw[sel] || "";
    }
    function des(msg, cl) { var b = $("[data-des]", host); if (!b) return; if (k >= D.length) { b.className = "sim-out ok"; b.innerHTML = (msg || "") + "<b>Todos os desafios concluídos!</b>"; return; } b.className = "sim-out " + (cl || ""); b.innerHTML = (msg || "") + "<b>Desafio " + (k + 1) + " de " + D.length + ":</b> " + D[k].p + (D[k].dica ? " <i>Dica: " + D[k].dica + "</i>" : ""); }
    function confere() {
      if (k >= D.length) return; var d = D[k], t = raw[d.cel] || "", v; try { v = valor(d.cel); } catch (e) { return; }
      var ok = t[0] === "=" && (typeof d.valor === "number" ? Math.abs(num(v) - d.valor) < 0.01 : String(v) === d.valor) && (!d.func || norm(t).toUpperCase().indexOf(d.func) >= 0);
      if (ok) { k++; api.ev(cfg.id + ":desafio:" + k); if (k === D.length) api.ev(cfg.id + ":todos"); des("<b>Certo!</b> " + d.cel + " = " + mostra(v) + ". ", "ok"); }
    }
    function grava() {
      var t = FX.value.trim(); if (t) raw[sel] = t; else delete raw[sel];
      if (t[0] === "=") { var u = norm(t).toUpperCase(); api.ev(cfg.id + ":formula"); if (/[A-J]\d/.test(u)) api.ev(cfg.id + ":ref"); ["SOMA", "MEDIA", "MAXIMO", "MINIMO", "SE"].forEach(function (f) { if (u.indexOf(f + "(") >= 0) api.ev(cfg.id + ":" + f.toLowerCase()); }); try { valor(sel); } catch (e) { api.ev(cfg.id + ":erro"); } }
      desenha(); confere();
    }
    host.addEventListener("click", function (e) { var b = e.target.closest(".pl-c"); if (!b) return; sel = b.getAttribute("data-c"); desenha(); FX.focus(); });
    FX.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); grava(); var r = +sel.slice(1); if (r < NL) { sel = sel[0] + (r + 1); desenha(); FX.value = raw[sel] || ""; } } });
    FX.addEventListener("change", grava);
    desenha(); des();
  });

  /* Treino de atalhos: o aluno pressiona a combinação de teclas pedida. cfg: { id, itens: [{ t: "Copiar", k: "Ctrl+C", d }] } */
  FSI.sim("atalhos", function (host, cfg, api) {
    var I = cfg.itens || [], k = 0, acertos = 0, log = [], tent = [];
    host.innerHTML = '<div class="sim-out" data-p></div><button type="button" class="atalho-alvo" data-a>Clique aqui e pressione a combinação de teclas</button><div class="row"><button class="btn sec" type="button" data-pula>Pular / ver resposta</button></div>';
    var P = $("[data-p]", host), A = $("[data-a]", host);
    function pede(msg) { if (k >= I.length) { P.className = "sim-out ok"; P.innerHTML = (msg || "") + "<b>Fim do treino!</b> " + acertos + " de " + I.length + " na primeira tentativa." + (FSI.revisao ? FSI.revisao(log, { titulo: "Atalhos para revisar", vazio: "Você acertou todos os atalhos de primeira!" }) : "") + '<div class="row"><button class="btn sec" type="button" data-de>Treinar de novo</button></div>'; $("[data-de]", P).onclick = function () { k = 0; acertos = 0; log = []; tent = []; errou = false; pede(); A.focus(); }; api.ev(cfg.id + ":fim"); if (acertos === I.length) api.ev(cfg.id + ":perfeito"); return; } P.className = "sim-out"; P.innerHTML = (msg || "") + "<b>" + (k + 1) + " de " + I.length + ":</b> qual atalho faz <b>" + I[k].t + "</b>?"; }
    var errou = false;
    A.addEventListener("keydown", function (e) {
      if (["Control", "Shift", "Alt", "Meta"].indexOf(e.key) >= 0 || k >= I.length) return;
      e.preventDefault(); var partes = []; if (e.ctrlKey) partes.push("Ctrl"); if (e.altKey) partes.push("Alt"); if (e.shiftKey) partes.push("Shift");
      var tecla = e.key.length === 1 ? e.key.toUpperCase() : e.key === "Delete" ? "Delete" : e.key; partes.push(tecla); var comb = partes.join("+"), alvo = I[k].k;
      api.ev(cfg.id + ":tentou");
      if (comb.toUpperCase() === alvo.toUpperCase()) { if (!errou) acertos++; else log.push({ t: "Atalho para " + I[k].t, voce: tent.map(function (x) { return "<code>" + esc(x) + "</code>"; }).join(", "), certo: "<code>" + esc(alvo) + "</code>", pq: I[k].d || "" }); tent = []; api.ev(cfg.id + ":acertos:" + acertos); var d = I[k].d; k++; errou = false; pede('<span class="ok">Isso! ' + alvo + (d ? " — " + d : "") + "</span><br>"); }
      else { errou = true; if (tent.indexOf(comb) < 0) tent.push(comb); P.className = "sim-out bad"; P.innerHTML = "Você pressionou <code>" + esc(comb) + "</code>. Tente de novo: <b>" + I[k].t + "</b>."; }
    });
    $("[data-pula]", host).onclick = function () { if (k >= I.length) return; var alvo = I[k].k; log.push({ t: "Atalho para " + I[k].t, voce: tent.length ? tent.map(function (x) { return "<code>" + esc(x) + "</code>"; }).join(", ") + " e depois pulou" : "pulou", certo: "<code>" + esc(alvo) + "</code>", pq: I[k].d || "" }); tent = []; k++; errou = false; pede("A resposta era <code>" + alvo + "</code>.<br>"); A.focus(); };
    pede();
  });

  /* ===================== Construção de Sites ===================== */
  /* Editor HTML/CSS com pré-visualização ao vivo e desafios verificados no documento gerado.
     cfg: { id, codigo: "<!doctype html>…", desafios: [{ p, teste: "expressão JS com doc e css(el, prop)", dica, expl }] }
     A pré-visualização não executa scripts (sandbox). */
  FSI.sim("html", function (host, cfg, api) {
    var D = cfg.desafios || [], k = 0, t0 = null, editou = false;
    host.innerHTML = (D.length ? '<div class="sim-out" data-des></div>' : "") + '<div class="ed-html"><div><label class="sr" for="ed-' + cfg.id + '">Código</label><textarea id="ed-' + cfg.id + '" class="sql-ed ed-cod" spellcheck="false" autocapitalize="off" autocomplete="off" data-ed></textarea><div class="row"><button class="btn sec" type="button" data-rst>Voltar ao código inicial</button></div></div>' +
      '<div><small class="ed-rot">Pré-visualização</small><iframe class="ed-prev" title="Pré-visualização da página" sandbox="allow-same-origin" data-prev></iframe></div></div>';
    var ED = $("[data-ed]", host), PV = $("[data-prev]", host); ED.value = cfg.codigo || "";
    function des(msg, cl) { var b = $("[data-des]", host); if (!b) return; if (k >= D.length) { b.className = "sim-out ok"; b.innerHTML = (msg || "") + "<b>Todos os desafios concluídos!</b> Copie o código para um arquivo .html e abra no navegador."; return; } b.className = "sim-out " + (cl || ""); b.innerHTML = (msg || "") + "<b>Desafio " + (k + 1) + " de " + D.length + ":</b> " + D[k].p + (D[k].dica ? " <i>Dica: " + esc(D[k].dica) + "</i>" : ""); }
    function confere() {
      var doc = PV.contentDocument; if (!doc || k >= D.length) return;
      var css = function (el, p) { return el ? PV.contentWindow.getComputedStyle(el).getPropertyValue(p) : ""; }, q = function (s) { return doc.querySelector(s); }, qa = function (s) { return doc.querySelectorAll(s); };
      var msg = "";
      while (k < D.length) {
        var ok = false; try { ok = !!new Function("doc", "q", "qa", "css", "return (" + D[k].teste + ");")(doc, q, qa, css); } catch (e) { ok = false; }
        if (!ok) break;
        var d = D[k]; k++; api.ev(cfg.id + ":desafio:" + k); if (k === D.length) api.ev(cfg.id + ":todos"); msg += "<b>Certo!</b> " + (d.expl || "") + "<br>";
      }
      if (msg) des(msg, "ok");
    }
    function render() { PV.srcdoc = ED.value; }
    PV.addEventListener("load", function () { confere(); });
    ED.addEventListener("input", function () { if (!editou) { editou = true; api.ev(cfg.id + ":editou"); } clearTimeout(t0); t0 = setTimeout(render, 350); });
    ED.addEventListener("keydown", function (e) { if (e.key === "Tab") { e.preventDefault(); var a = ED.selectionStart; ED.value = ED.value.slice(0, a) + "  " + ED.value.slice(ED.selectionEnd); ED.selectionStart = ED.selectionEnd = a + 2; } });
    $("[data-rst]", host).onclick = function () { ED.value = cfg.codigo || ""; render(); };
    render(); des();
  });

  /* ===================== Engenharia de Software ===================== */
  /* Git simulado: init, status, add, commit, log, branch, checkout/switch, merge. Arquivos fictícios são editados com "editar <arquivo>". */
  FSI.sim("git", function (host, cfg, api) {
    var G = null, files = { "index.html": 1, "estilo.css": 1, "README.md": 1 }, mod = { "index.html": 1, "estilo.css": 1, "README.md": 1 }, stage = {};
    host.innerHTML = '<div class="term" role="log" aria-live="polite" data-o></div><div class="term-in"><span>~/projeto$</span><input type="text" data-cin spellcheck="false" autocomplete="off" aria-label="Comando git"></div><p class="instr">Comandos: <code>git init</code>, <code>git status</code>, <code>git add &lt;arquivo&gt;</code> ou <code>git add .</code>, <code>git commit -m "mensagem"</code>, <code>git log</code>, <code>git branch</code>, <code>git checkout -b &lt;nome&gt;</code>, <code>git switch &lt;nome&gt;</code>, <code>git merge &lt;nome&gt;</code>, <code>editar &lt;arquivo&gt;</code>, <code>ls</code>, <code>clear</code>.</p>';
    var O = $("[data-o]", host), I = $("[data-cin]", host), seq = 0;
    function p(t, cl) { O.insertAdjacentHTML("beforeend", '<div class="' + (cl || "") + '">' + esc(t).replace(/\n/g, "<br>") + "</div>"); O.scrollTop = O.scrollHeight; }
    function hash() { seq++; return ((seq * 2654435761) >>> 0).toString(16).slice(0, 7); }
    function exec(c) {
      var a = c.trim(), m; p("~/projeto$ " + a, "pr"); if (!a) return;
      if (a === "clear") { O.innerHTML = ""; return; }
      if (a === "ls") { p(Object.keys(files).join("  ")); return; }
      if ((m = /^editar\s+(\S+)$/.exec(a))) { files[m[1]] = 1; mod[m[1]] = 1; p("(arquivo " + m[1] + " modificado)"); api.ev(cfg.id + ":editou"); return; }
      if (!/^git\b/.test(a)) { p(a.split(" ")[0] + ": comando não encontrado", "er"); return; }
      if (a === "git init") { if (G) { p("Repositório já existe."); return; } G = { br: "main", brs: { main: [] } }; p("Repositório Git vazio criado em ~/projeto/.git/"); api.ev(cfg.id + ":init"); return; }
      if (!G) { p("fatal: não é um repositório git (rode git init)", "er"); return; }
      if (a === "git status") { var st = Object.keys(stage), md = Object.keys(mod).filter(function (f) { return !stage[f]; }); p("No ramo " + G.br + (st.length ? "\nMudanças para o commit:\n" + st.map(function (f) { return "    " + f; }).join("\n") : "") + (md.length ? "\nArquivos modificados/não rastreados:\n" + md.map(function (f) { return "    " + f; }).join("\n") + "\n(use git add para incluir no commit)" : "") + (!st.length && !md.length ? "\nnada para commitar, árvore limpa" : "")); api.ev(cfg.id + ":status"); return; }
      if ((m = /^git add\s+(.+)$/.exec(a))) { var alvo = m[1].trim(); if (alvo === "." || alvo === "-A") Object.keys(mod).forEach(function (f) { stage[f] = 1; }); else if (files[alvo]) stage[alvo] = 1; else { p("fatal: caminho '" + alvo + "' não existe", "er"); return; } api.ev(cfg.id + ":add"); return; }
      if ((m = /^git commit\s+-m\s+["'](.+)["']$/.exec(a))) { var st2 = Object.keys(stage); if (!st2.length) { p("nada adicionado ao commit (use git add)", "er"); return; } var h = hash(); G.brs[G.br].push({ h: h, msg: m[1], arqs: st2 }); st2.forEach(function (f) { delete mod[f]; }); stage = {}; p("[" + G.br + " " + h + "] " + m[1] + "\n " + st2.length + " arquivo(s) alterado(s)", "ok"); api.ev(cfg.id + ":commit"); api.ev(cfg.id + ":commits:" + G.brs[G.br].length); if (G.br !== "main") api.ev(cfg.id + ":commit-ramo"); return; }
      if (/^git commit/.test(a)) { p('use: git commit -m "mensagem que explica a mudança"', "er"); return; }
      if (a === "git log" || a === "git log --oneline") { var l = G.brs[G.br]; p(l.length ? l.slice().reverse().map(function (x) { return x.h + " " + x.msg; }).join("\n") : "nenhum commit ainda"); api.ev(cfg.id + ":log"); return; }
      if (a === "git branch") { p(Object.keys(G.brs).map(function (b) { return (b === G.br ? "* " : "  ") + b; }).join("\n")); return; }
      if ((m = /^git (?:checkout -b|switch -c|branch)\s+(\S+)$/.exec(a))) { if (G.brs[m[1]]) { p("fatal: o ramo '" + m[1] + "' já existe", "er"); return; } G.brs[m[1]] = G.brs[G.br].slice(); if (!/^git branch/.test(a)) G.br = m[1]; p((/^git branch/.test(a) ? "Ramo criado: " : "Mudou para o novo ramo '") + m[1] + (/^git branch/.test(a) ? "" : "'")); api.ev(cfg.id + ":branch"); return; }
      if ((m = /^git (?:checkout|switch)\s+(\S+)$/.exec(a))) { if (!G.brs[m[1]]) { p("erro: ramo '" + m[1] + "' não existe", "er"); return; } G.br = m[1]; p("Mudou para o ramo '" + m[1] + "'"); api.ev(cfg.id + ":switch"); return; }
      if ((m = /^git merge\s+(\S+)$/.exec(a))) { var o = G.brs[m[1]]; if (!o || m[1] === G.br) { p("erro: ramo inválido para merge", "er"); return; } var cur = G.brs[G.br], novos = o.filter(function (x) { return !cur.some(function (y) { return y.h === x.h; }); }); if (!novos.length) { p("Já está atualizado."); return; } G.brs[G.br] = cur.concat(novos); p("Atualizando…\nFast-forward: " + novos.length + " commit(s) de " + m[1] + " trazidos para " + G.br, "ok"); api.ev(cfg.id + ":merge"); return; }
      p("git: comando não reconhecido neste simulador", "er");
    }
    I.addEventListener("keydown", function (e) { if (e.key === "Enter") { exec(I.value); I.value = ""; } });
    p("Pasta ~/projeto com index.html, estilo.css e README.md. Comece com git init.");
  });
  /* ===================== Cloud, DevOps, Gestão e IA (2026-11) ===================== */

  /* Docker simulado: imagens, contêineres, portas, volumes, build de Dockerfile e Compose. */
  FSI.sim("docker", function (host, cfg, api) {
    var HUB = { "hello-world": "latest", nginx: "1.27", alpine: "3.20", python: "3.12-slim", node: "22-alpine", postgres: "16", redis: "7", ubuntu: "24.04", mysql: "8.4", httpd: "2.4" };
    var imgs = {}, cts = [], vols = {}, nets = { bridge: 1, host: 1, none: 1 }, seq = 0;
    var DF = cfg.dockerfile || 'FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nEXPOSE 5000\nCMD ["python", "app.py"]';
    var DC = cfg.compose || 'services:\n  web:\n    image: nginx\n    ports:\n      - "8080:80"\n  banco:\n    image: postgres\n    environment:\n      - POSTGRES_PASSWORD=segredo\n    volumes:\n      - dados:/var/lib/postgresql/data\nvolumes:\n  dados:';
    host.innerHTML = '<div class="dk-tabs sim-bar"><button type="button" class="btn sec" data-tab="t" aria-pressed="true">Terminal</button><button type="button" class="btn sec" data-tab="d" aria-pressed="false">Dockerfile</button><button type="button" class="btn sec" data-tab="c" aria-pressed="false">docker-compose.yml</button></div>' +
      '<div data-pane="t"><div class="term" role="log" aria-live="polite" data-o></div><div class="term-in"><span>~/app$</span><input type="text" data-cin spellcheck="false" autocomplete="off" aria-label="Comando docker"></div></div>' +
      '<div data-pane="d" hidden><label class="instr" for="dk-df-' + cfg.id + '">Edite o Dockerfile e depois, no terminal, rode <code>docker build -t minha-app .</code></label><textarea id="dk-df-' + cfg.id + '" class="dk-ed" spellcheck="false" data-df></textarea></div>' +
      '<div data-pane="c" hidden><label class="instr" for="dk-dc-' + cfg.id + '">Edite o arquivo e rode <code>docker compose up -d</code> no terminal.</label><textarea id="dk-dc-' + cfg.id + '" class="dk-ed" spellcheck="false" data-dc></textarea></div>' +
      '<p class="instr">Comandos: <code>docker pull</code>, <code>run</code> (<code>-d</code>, <code>--name</code>, <code>-p</code>, <code>-e</code>, <code>-v</code>), <code>ps [-a]</code>, <code>images</code>, <code>logs</code>, <code>exec</code>, <code>stop</code>, <code>start</code>, <code>rm [-f]</code>, <code>rmi</code>, <code>build</code>, <code>volume</code>, <code>network</code>, <code>compose up -d</code>/<code>down</code>/<code>ps</code>, <code>curl localhost:PORTA</code>, <code>clear</code>, <code>help</code>.</p>';
    var O = $("[data-o]", host), I = $("[data-cin]", host);
    $("[data-df]", host).value = DF; $("[data-dc]", host).value = DC;
    $$("[data-tab]", host).forEach(function (b) {
      b.onclick = function () { var t = b.getAttribute("data-tab"); $$("[data-tab]", host).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); $$("[data-pane]", host).forEach(function (p) { p.hidden = p.getAttribute("data-pane") !== t; }); };
    });
    function p(t, cl) { O.insertAdjacentHTML("beforeend", '<div class="tl ' + (cl || "") + '">' + esc(t) + "</div>"); O.scrollTop = O.scrollHeight; }
    function hex(n) { seq++; return ((seq * 2654435761 + n * 40503) >>> 0).toString(16).padStart(8, "0") + "a1c3"; }
    function nomeAuto() { var a = ["feliz", "rapido", "sabio", "calmo", "bravo"], b = ["turing", "lovelace", "hopper", "dijkstra", "torvalds"]; return a[seq % 5] + "_" + b[(seq * 3) % 5]; }
    function acha(x) { return cts.filter(function (c) { return c.nome === x || c.id.indexOf(x) === 0; })[0]; }
    function ref(i) { var p2 = i.split(":"); return { n: p2[0], t: p2[1] || (HUB[p2[0]] && i.indexOf(":") < 0 ? "latest" : p2[1] || "latest") }; }
    function temImg(n, t) { return imgs[n + ":" + t] || imgs[n + ":latest"] || (t === "latest" && Object.keys(imgs).some(function (k) { return k.split(":")[0] === n; })); }
    function pull(n, t, quieto) {
      if (!HUB[n] && !imgs[n + ":" + t]) { p("Error response from daemon: pull access denied for " + n + ", repository does not exist", "er"); return false; }
      if (!imgs[n + ":" + t]) { if (!quieto) p("Unable to find image '" + n + ":" + t + "' locally"); p(t + ": Pulling from library/" + n + "\nDigest: sha256:" + hex(3) + hex(4) + "\nStatus: Downloaded newer image for " + n + ":" + t); imgs[n + ":" + t] = { tam: { nginx: "192MB", alpine: "7.8MB", python: "124MB", node: "155MB", postgres: "438MB", redis: "117MB", ubuntu: "78MB", mysql: "583MB", httpd: "148MB", "hello-world": "13kB" }[n] || "100MB", id: hex(5).slice(0, 12) }; api.ev(cfg.id + ":pull"); }
      return true;
    }
    function portaLivre(h) { return !cts.some(function (c) { return c.on && c.portas.some(function (x) { return x[0] === h; }); }); }
    function run(args, origem) {
      var o = { d: false, nome: null, portas: [], env: [], vols: [], rm: false }, k = 0;
      while (k < args.length && /^-/.test(args[k])) {
        var a = args[k];
        if (a === "-d" || a === "--detach") o.d = true;
        else if (a === "--rm") o.rm = true;
        else if (a === "-it" || a === "-i" || a === "-t") o.it = true;
        else if (a === "--name") o.nome = args[++k];
        else if (a === "-p" || a === "--publish") { var pp = (args[++k] || "").split(":"); if (pp.length !== 2 || isNaN(+pp[0]) || isNaN(+pp[1])) { p("invalid publish spec: use -p PORTA_HOST:PORTA_CONTEINER (ex.: -p 8080:80)", "er"); return; } o.portas.push([+pp[0], +pp[1]]); }
        else if (a === "-e" || a === "--env") o.env.push(args[++k]);
        else if (a === "-v" || a === "--volume") o.vols.push(args[++k]);
        else if (a === "--network") o.net = args[++k];
        else { p("unknown flag: " + a, "er"); return; }
        k++;
      }
      var im = args[k]; if (!im) { p('"docker run" requires at least 1 argument. Ex.: docker run -d -p 8080:80 nginx', "er"); return; }
      var r = ref(im); if (!temImg(r.n, r.t) && !pull(r.n, r.t)) return;
      if (o.nome && cts.some(function (c) { return c.nome === o.nome; })) { p('Conflict. The container name "/' + o.nome + '" is already in use.', "er"); return; }
      for (var q = 0; q < o.portas.length; q++) if (!portaLivre(o.portas[q][0])) { p("Error: Bind for 0.0.0.0:" + o.portas[q][0] + " failed: port is already allocated", "er"); return; }
      if (o.net && !nets[o.net]) { p("Error: network " + o.net + " not found", "er"); return; }
      o.vols.forEach(function (v) { var nm = v.split(":")[0]; if (nm && nm[0] !== "/" && nm[0] !== ".") vols[nm] = 1; });
      var c = { id: hex(7), nome: o.nome || nomeAuto(), img: r.n + ":" + r.t, base: r.n, portas: o.portas, env: o.env, vols: o.vols, on: true, logs: [], net: o.net || "bridge", origem: origem || "" };
      if (r.n === "hello-world") { c.on = false; c.logs = ["Hello from Docker!", "This message shows that your installation appears to be working correctly."]; cts.push(c); c.logs.forEach(function (l) { p(l); }); api.ev(cfg.id + ":run"); if (o.rm) cts.splice(cts.indexOf(c), 1); return c; }
      if (r.n === "postgres" && !o.env.some(function (e) { return /^POSTGRES_PASSWORD=/.test(e); })) { c.on = false; c.logs = ["Error: Database is uninitialized and superuser password is not specified.", "You must specify POSTGRES_PASSWORD to a non-empty value for the superuser."]; cts.push(c); if (!o.d) c.logs.forEach(function (l) { p(l, "er"); }); else p(c.id); api.ev(cfg.id + ":run"); return c; }
      c.logs = r.n === "nginx" || r.n === "httpd" ? ["/docker-entrypoint.sh: Configuration complete; ready for start up", "start worker processes"] : r.n === "postgres" ? ["database system is ready to accept connections"] : r.n === "redis" ? ["Ready to accept connections tcp"] : imgs[r.n + ":" + r.t] && imgs[r.n + ":" + r.t].app ? [" * Running on http://0.0.0.0:" + (imgs[r.n + ":" + r.t].expose || 5000)] : ["(processo iniciado)"];
      if (["alpine", "ubuntu", "python", "node"].indexOf(r.n) >= 0 && !o.it && !(imgs[r.n + ":" + r.t] || {}).app) { c.on = false; c.logs = ["(o processo principal terminou na hora: não havia nada para rodar)"]; }
      cts.push(c);
      if (o.d) p(c.id + "e9f0" + hex(8).slice(0, 8)); else c.logs.forEach(function (l) { p(l); });
      if (!c.on && !o.d) p("(o contêiner saiu: um contêiner vive enquanto o processo principal estiver rodando)", "dir");
      api.ev(cfg.id + ":run"); if (o.portas.length) api.ev(cfg.id + ":porta"); if (o.vols.length) api.ev(cfg.id + ":volume"); if (o.env.length) api.ev(cfg.id + ":env");
      return c;
    }
    function tabelaPs(todos) {
      var L = cts.filter(function (c) { return todos || c.on; });
      var h = "CONTAINER ID   IMAGE              STATUS      PORTS                  NAMES";
      L.forEach(function (c) { h += "\n" + c.id.slice(0, 12) + "   " + (c.img + "                 ").slice(0, 17) + "  " + ((c.on ? "Up" : "Exited") + "          ").slice(0, 10) + "  " + (c.portas.map(function (x) { return "0.0.0.0:" + x[0] + "->" + x[1] + "/tcp"; }).join(",") + "                       ").slice(0, 23) + c.nome; });
      p(h);
    }
    function build(tag) {
      var linhas = $("[data-df]", host).value.split("\n").map(function (l) { return l.trim(); }).filter(function (l) { return l && l[0] !== "#"; });
      if (!linhas.length || !/^FROM\s+\S+/i.test(linhas[0])) { p("ERROR: failed to solve: the Dockerfile must begin with a FROM instruction", "er"); return; }
      var base = linhas[0].split(/\s+/)[1], r = ref(base); if (!temImg(r.n, r.t) && !HUB[r.n] && !imgs[base]) { p("ERROR: pull access denied for " + r.n, "er"); return; }
      var ok = ["FROM", "RUN", "COPY", "ADD", "WORKDIR", "ENV", "EXPOSE", "CMD", "ENTRYPOINT", "USER", "ARG", "LABEL", "HEALTHCHECK", "VOLUME"], expose = null, temCmd = false, usuario = null, avisos = [];
      p("[+] Building " + (linhas.length * 0.7).toFixed(1) + "s (" + linhas.length + "/" + linhas.length + ") FINISHED");
      for (var i = 0; i < linhas.length; i++) {
        var ins = linhas[i].split(/\s+/)[0].toUpperCase();
        if (ok.indexOf(ins) < 0) { p(" => ERROR [" + (i + 1) + "/" + linhas.length + "] " + linhas[i] + "\nERROR: unknown instruction: " + ins, "er"); return; }
        if (ins === "EXPOSE") expose = +linhas[i].split(/\s+/)[1];
        if (ins === "CMD" || ins === "ENTRYPOINT") temCmd = true;
        if (ins === "USER") usuario = linhas[i].split(/\s+/)[1];
        if (ins === "COPY" && /COPY\s+\.\s+\./i.test(linhas[i]) && linhas.slice(i + 1).some(function (l) { return /^RUN\s+pip install/i.test(l); })) avisos.push("Você copia todo o código ANTES de instalar as dependências: qualquer mudança no código invalida o cache da camada do pip install.");
        p(" => [" + (i + 1) + "/" + linhas.length + "] " + linhas[i] + (i && i % 3 === 0 ? "   CACHED" : ""));
      }
      if (!temCmd) avisos.push("Sem CMD/ENTRYPOINT: o contêiner não saberá o que executar ao iniciar.");
      if (!usuario) avisos.push("Boa prática: crie um usuário e use USER para não rodar como root.");
      var t = tag.indexOf(":") < 0 ? tag + ":latest" : tag;
      imgs[t] = { tam: (60 + linhas.length * 9) + "MB", id: hex(9).slice(0, 12), app: temCmd, expose: expose };
      p(" => exporting to image\n => => naming to docker.io/library/" + t);
      avisos.forEach(function (a) { p("⚠ " + a, "dir"); });
      api.ev(cfg.id + ":build"); if (usuario) api.ev(cfg.id + ":user");
    }
    function compose(sub) {
      var txt = $("[data-dc]", host).value, sv = {}, atual = null, chave = null, sec = null;
      txt.split("\n").forEach(function (l) {
        if (!l.trim() || /^\s*#/.test(l)) return;
        var ind = l.match(/^\s*/)[0].length, t = l.trim();
        if (ind === 0) { sec = t.replace(":", ""); atual = null; return; }
        if (sec !== "services") return;
        if (ind === 2 && /:$/.test(t)) { atual = t.slice(0, -1); sv[atual] = { portas: [], env: [], vols: [] }; chave = null; return; }
        if (!atual) return;
        if (ind === 4) { var m = t.match(/^(\w+):\s*(.*)$/); if (m) { chave = m[1]; if (m[2]) sv[atual][chave] = m[2].replace(/["']/g, ""); } return; }
        if (ind >= 6 && /^-/.test(t)) { var v = t.slice(1).trim().replace(/["']/g, ""); if (chave === "ports") sv[atual].portas.push(v); else if (chave === "environment") sv[atual].env.push(v); else if (chave === "volumes") sv[atual].vols.push(v); else if (chave === "depends_on") (sv[atual].dep = sv[atual].dep || []).push(v); }
      });
      var nomes = Object.keys(sv);
      if (sub === "up") {
        if (!nomes.length) { p("no service selected: confira a indentação (2 espaços por nível) e a seção services:", "er"); return; }
        var proj = "app", falhou = false;
        nomes.forEach(function (n) { if (!sv[n].image && !sv[n].build) { p("service " + n + " has neither an image nor a build context specified", "er"); falhou = true; } });
        if (falhou) return;
        p("[+] Running " + (nomes.length + 1) + "/" + (nomes.length + 1) + "\n ✔ Network " + proj + "_default  Created"); nets[proj + "_default"] = 1;
        nomes.forEach(function (n) {
          var ja = acha(proj + "-" + n + "-1"); if (ja) { ja.on = true; p(" ✔ Container " + ja.nome + "  Running"); return; }
          var a = ["-d", "--name", proj + "-" + n + "-1", "--network", proj + "_default"];
          sv[n].portas.forEach(function (x) { a.push("-p", x); }); sv[n].env.forEach(function (x) { a.push("-e", x); }); sv[n].vols.forEach(function (x) { a.push("-v", x); });
          a.push(sv[n].image || "minha-app");
          var mudo = O.innerHTML; var c = run(a, "compose"); O.innerHTML = mudo;
          if (c) p(" ✔ Container " + c.nome + "  " + (c.on ? "Started" : "Exited (veja docker compose logs)"));
        });
        api.ev(cfg.id + ":compose");
      } else if (sub === "down") {
        var n0 = cts.length; cts = cts.filter(function (c) { if (c.origem === "compose") { p(" ✔ Container " + c.nome + "  Removed"); return false; } return true; });
        if (n0 === cts.length) p("(nada para remover)"); else { p(" ✔ Network app_default  Removed\n(os volumes nomeados continuam: use down -v para apagá-los)"); delete nets.app_default; api.ev(cfg.id + ":down"); }
      } else if (sub === "ps") tabelaPs(true);
      else p("use: docker compose up -d | docker compose down | docker compose ps", "er");
    }
    function exec(cmd) {
      var a = cmd.trim(), w = a.split(/\s+/), m; p("~/app$ " + a, "pr"); if (!a) return;
      if (a === "clear") { O.innerHTML = ""; return; }
      if (a === "help") { p("Experimente: docker run hello-world · docker run -d --name web -p 8080:80 nginx · curl localhost:8080 · docker ps · docker logs web · docker stop web"); return; }
      if ((m = /^curl\s+(?:http:\/\/)?(?:localhost|127\.0\.0\.1):(\d+)/.exec(a))) {
        var po = +m[1], c = cts.filter(function (x) { return x.on && x.portas.some(function (y) { return y[0] === po; }); })[0];
        if (!c) { p("curl: (7) Failed to connect to localhost port " + po + ": Connection refused", "er"); return; }
        var cp = c.portas.filter(function (y) { return y[0] === po; })[0][1];
        if ((c.base === "nginx" && cp === 80) || (c.base === "httpd" && cp === 80)) { p(c.base === "nginx" ? "<!DOCTYPE html><title>Welcome to nginx!</title> ... If you see this page, the nginx web server is successfully installed." : "<html><body><h1>It works!</h1></body></html>"); api.ev(cfg.id + ":curl"); return; }
        var im = imgs[c.img]; if (im && im.app && (!im.expose || im.expose === cp)) { p("Olá do contêiner " + c.nome + "!"); api.ev(cfg.id + ":curl"); return; }
        p("curl: (56) Recv failure: Connection reset by peer  ← a porta do contêiner (" + cp + ") não é a porta em que o serviço escuta", "er"); return;
      }
      if (w[0] !== "docker") { p(w[0] + ": command not found", "er"); return; }
      var s = w[1];
      if (s === "--version" || s === "version") { p("Docker version 27.3.1 (simulado)"); return; }
      if (s === "pull") { if (!w[2]) { p('"docker pull" requires exactly 1 argument', "er"); return; } var r = ref(w[2]); if (temImg(r.n, r.t) && imgs[r.n + ":" + r.t]) { p(r.t + ": Pulling from library/" + r.n + "\nStatus: Image is up to date for " + r.n + ":" + r.t); return; } pull(r.n, r.t, true); return; }
      if (s === "images" || (s === "image" && w[2] === "ls")) { var ks = Object.keys(imgs); p("REPOSITORY        TAG          IMAGE ID       SIZE" + ks.map(function (k) { var q = k.split(":"); return "\n" + (q[0] + "                 ").slice(0, 17) + " " + (q[1] + "            ").slice(0, 12) + " " + imgs[k].id + "   " + imgs[k].tam; }).join("")); api.ev(cfg.id + ":images"); return; }
      if (s === "run") { run(w.slice(2)); return; }
      if (s === "ps") { tabelaPs(w[2] === "-a" || w[2] === "--all"); api.ev(cfg.id + ":ps"); return; }
      if (s === "logs") { var c1 = acha(w[w.length - 1] || ""); if (!c1) { p("Error: No such container: " + (w[2] || ""), "er"); return; } p(c1.logs.join("\n") || "(sem saída)"); api.ev(cfg.id + ":logs"); return; }
      if (s === "stop" || s === "start" || s === "restart") { var c2 = acha(w[2] || ""); if (!c2) { p("Error: No such container: " + (w[2] || ""), "er"); return; } if (s !== "stop" && c2.portas.some(function (y) { return !portaLivre(y[0]) && !c2.on; })) { p("Error: port is already allocated", "er"); return; } c2.on = s !== "stop" ? !/^(alpine|ubuntu)$/.test(c2.base) && !(c2.base === "postgres" && !c2.env.some(function (e) { return /^POSTGRES_PASSWORD=/.test(e); })) : false; p(w[2]); api.ev(cfg.id + ":" + s); return; }
      if (s === "rm") { var f = w[2] === "-f", alvo = w[f ? 3 : 2], c3 = acha(alvo || ""); if (!c3) { p("Error: No such container: " + (alvo || ""), "er"); return; } if (c3.on && !f) { p("Error response from daemon: cannot remove container \"/" + c3.nome + "\": container is running: stop the container before removing or force remove", "er"); return; } cts.splice(cts.indexOf(c3), 1); p(alvo); api.ev(cfg.id + ":rm"); return; }
      if (s === "rmi") { var ii = w[2] || "", key = ii.indexOf(":") < 0 ? Object.keys(imgs).filter(function (k) { return k.split(":")[0] === ii; })[0] : ii; if (!key || !imgs[key]) { p("Error: No such image: " + ii, "er"); return; } if (cts.some(function (c) { return c.img === key; })) { p("Error response from daemon: conflict: unable to remove repository reference \"" + key + "\" - container is using its referenced image", "er"); return; } delete imgs[key]; p("Untagged: " + key + "\nDeleted: sha256:" + hex(11)); return; }
      if (s === "exec") { var k = 2; while (/^-/.test(w[k] || "")) k++; var c4 = acha(w[k] || ""); if (!c4) { p("Error: No such container: " + (w[k] || ""), "er"); return; } if (!c4.on) { p("Error response from daemon: container " + c4.id.slice(0, 12) + " is not running", "er"); return; } var cc = w.slice(k + 1).join(" "); p(cc === "env" ? ["PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin", "HOSTNAME=" + c4.id.slice(0, 12)].concat(c4.env).join("\n") : cc === "hostname" ? c4.id.slice(0, 12) : /^ls/.test(cc) ? "bin  dev  etc  home  lib  proc  root  sys  tmp  usr  var" : cc === "whoami" ? "root" : /^(sh|bash)$/.test(cc) ? "(um shell interativo abriria aqui; use exec com um comando, ex.: env)" : "(executado: " + cc + ")"); api.ev(cfg.id + ":exec"); return; }
      if (s === "build") { var ti = w.indexOf("-t"); if (ti < 0 || !w[ti + 1] || w[w.length - 1] !== ".") { p('use: docker build -t nome-da-imagem .   (o ponto final é o contexto: a pasta atual)', "er"); return; } build(w[ti + 1]); return; }
      if (s === "volume") { if (w[2] === "create" && w[3]) { vols[w[3]] = 1; p(w[3]); api.ev(cfg.id + ":volume"); return; } if (w[2] === "ls") { p("DRIVER    VOLUME NAME" + Object.keys(vols).map(function (v) { return "\nlocal     " + v; }).join("")); return; } p("use: docker volume create NOME | docker volume ls", "er"); return; }
      if (s === "network") { if (w[2] === "create" && w[3]) { nets[w[3]] = 1; p(hex(12)); api.ev(cfg.id + ":rede"); return; } if (w[2] === "ls") { p("NAME" + Object.keys(nets).map(function (v) { return "\n" + v; }).join("")); return; } p("use: docker network create NOME | docker network ls", "er"); return; }
      if (s === "compose") { compose(w[2] === "up" ? "up" : w[2]); return; }
      p("docker: '" + (s || "") + "' is not a docker command (neste simulador). Digite help.", "er");
    }
    I.addEventListener("keydown", function (e) { if (e.key === "Enter") { exec(I.value); I.value = ""; } });
    p("Docker simulado pronto. Comece com: docker run hello-world");
  });

  /* Kubernetes simulado: deployment, pods em nós, escala, autocura, service, rolling update e HPA. */
  FSI.sim("k8s", function (host, cfg, api) {
    var nos = [{ n: "no-1", ok: true }, { n: "no-2", ok: true }, { n: "no-3", ok: true }], deps = {}, svcs = {}, pods = [], seq = 0, hpa = null, carga = 20;
    host.innerHTML = '<div class="k8s-viz" data-v aria-live="polite"></div><div class="sim-bar"><button type="button" class="btn sec" data-fail>Derrubar o nó 2</button><button type="button" class="btn sec" data-load>Aumentar a carga (+40% CPU)</button><button type="button" class="btn sec" data-calm>Normalizar a carga</button></div>' +
      '<div class="term" role="log" aria-live="polite" data-o></div><div class="term-in"><span>$</span><input type="text" data-cin spellcheck="false" autocomplete="off" aria-label="Comando kubectl"></div>' +
      '<p class="instr">Comandos: <code>kubectl create deployment web --image=nginx:1.26 --replicas=3</code>, <code>get pods|deployments|nodes|services|hpa</code>, <code>scale deployment web --replicas=5</code>, <code>delete pod NOME</code>, <code>expose deployment web --port=80 --type=LoadBalancer</code>, <code>set image deployment/web nginx=nginx:1.27</code>, <code>rollout status|undo deployment/web</code>, <code>autoscale deployment web --min=2 --max=8 --cpu-percent=50</code>, <code>describe pod NOME</code>.</p>';
    var O = $("[data-o]", host), I = $("[data-cin]", host), V = $("[data-v]", host);
    function p(t, cl) { O.insertAdjacentHTML("beforeend", '<div class="tl ' + (cl || "") + '">' + esc(t) + "</div>"); O.scrollTop = O.scrollHeight; }
    function sufixo() { seq++; return ((seq * 2654435761) >>> 0).toString(36).slice(0, 5); }
    function noLivre() { var ok = nos.filter(function (x) { return x.ok; }); ok.sort(function (a, b) { return pods.filter(function (q) { return q.no === a.n; }).length - pods.filter(function (q) { return q.no === b.n; }).length; }); return ok[0]; }
    function cria(d) { var no = noLivre(); var pd = { nome: d.nome + "-" + d.rs + "-" + sufixo(), dep: d.nome, img: d.img, no: no ? no.n : null, st: no ? "ContainerCreating" : "Pending", idade: 0 }; pods.push(pd); return pd; }
    function reconcilia() {
      Object.keys(deps).forEach(function (k) {
        var d = deps[k], meus = pods.filter(function (q) { return q.dep === k && q.st !== "Terminating"; });
        while (meus.length < d.rep) meus.push(cria(d));
        while (meus.length > d.rep) { var x = meus.pop(); x.st = "Terminating"; }
      });
    }
    function tick() {
      pods = pods.filter(function (q) { return q.st !== "Terminating" || (q.idade++ < 1); });
      pods.forEach(function (q) { q.idade++; if (q.st === "ContainerCreating" && q.idade > 1) q.st = "Running"; if (q.st === "Pending") { var no = noLivre(); if (no) { q.no = no.n; q.st = "ContainerCreating"; q.idade = 0; } } });
      Object.keys(deps).forEach(function (k) { var d = deps[k]; if (d.rolando) { var velhos = pods.filter(function (q) { return q.dep === k && q.img !== d.img && q.st !== "Terminating"; }); if (velhos.length) { var nv = cria(d); nv.img = d.img; velhos[0].st = "Terminating"; } else { d.rolando = false; p("deployment \"" + k + "\" successfully rolled out"); api.ev(cfg.id + ":rollout"); } } });
      if (hpa && deps[hpa.dep]) { var d2 = deps[hpa.dep], uso = Math.round(carga * 3 / Math.max(1, d2.rep)) * 10 / 10, alvo = Math.min(hpa.max, Math.max(hpa.min, Math.ceil(d2.rep * uso / hpa.cpu))); hpa.uso = uso; if (alvo !== d2.rep) { p("HPA: uso médio de CPU " + uso + "% (alvo " + hpa.cpu + "%) → réplicas " + d2.rep + " → " + alvo, "dir"); if (alvo > d2.rep) api.ev(cfg.id + ":hpa"); d2.rep = alvo; } }
      reconcilia(); desenha();
    }
    function desenha() {
      V.innerHTML = nos.map(function (no) {
        var ps = pods.filter(function (q) { return q.no === no.n; });
        return '<div class="k8s-no' + (no.ok ? "" : " caido") + '"><b>' + no.n + (no.ok ? "" : " · NotReady") + "</b><div>" + (ps.map(function (q) { return '<span class="k8s-pod st-' + q.st.toLowerCase() + '" title="' + esc(q.nome + " · " + q.img + " · " + q.st) + '">' + esc(q.img.split(":")[1] || "") + "</span>"; }).join("") || '<small>sem pods</small>') + "</div></div>";
      }).join("") + (pods.some(function (q) { return q.st === "Pending"; }) ? '<p class="instr">Pods Pending: nenhum nó disponível.</p>' : "") + (Object.keys(svcs).length ? '<p class="instr">Service ' + Object.keys(svcs).map(function (s) { return "<b>" + esc(s) + "</b> (" + esc(svcs[s].tipo) + ") → " + pods.filter(function (q) { return q.dep === svcs[s].dep && q.st === "Running"; }).length + " pods prontos"; }).join(", ") + "</p>" : "") + (hpa ? '<p class="instr">HPA: carga ' + carga + "% · réplicas " + (deps[hpa.dep] ? deps[hpa.dep].rep : 0) + " (min " + hpa.min + ", máx " + hpa.max + ")</p>" : "");
    }
    function opt(w, nome) { for (var i = 0; i < w.length; i++) { var m = new RegExp("^--" + nome + "=(.+)$").exec(w[i]); if (m) return m[1]; } return null; }
    function exec(cmd) {
      var a = cmd.trim(), w = a.split(/\s+/), m; p("$ " + a, "pr"); if (!a) return;
      if (a === "clear") { O.innerHTML = ""; return; }
      if (w[0] !== "kubectl") { p(w[0] + ": command not found", "er"); return; }
      var v = w[1];
      if (v === "create" && w[2] === "deployment" && w[3]) {
        var img = opt(w, "image"); if (!img) { p("error: required flag(s) \"image\" not set", "er"); return; } if (deps[w[3]]) { p('error: deployments.apps "' + w[3] + '" already exists', "er"); return; }
        deps[w[3]] = { nome: w[3], img: img.indexOf(":") < 0 ? img + ":latest" : img, rep: +(opt(w, "replicas") || 1), rs: sufixo().slice(0, 4), hist: [] }; reconcilia(); p("deployment.apps/" + w[3] + " created"); api.ev(cfg.id + ":create"); desenha(); return;
      }
      if (v === "get") {
        var r = (w[2] || "").replace(/s$/, "");
        if (r === "pod" || r === "po") { p("NAME" + "                         " + "READY   STATUS              NODE" + pods.map(function (q) { return "\n" + (q.nome + "                              ").slice(0, 29) + (q.st === "Running" ? "1/1" : "0/1") + "     " + (q.st + "                    ").slice(0, 20) + (q.no || "<none>"); }).join("")); api.ev(cfg.id + ":getpods"); return; }
        if (r === "deployment" || r === "deploy") { p("NAME   READY   UP-TO-DATE   AVAILABLE" + Object.keys(deps).map(function (k) { var pr = pods.filter(function (q) { return q.dep === k && q.st === "Running"; }).length; return "\n" + k + "    " + pr + "/" + deps[k].rep + "     " + deps[k].rep + "            " + pr; }).join("")); return; }
        if (r === "node" || r === "no") { p("NAME   STATUS" + nos.map(function (x) { return "\n" + x.n + "   " + (x.ok ? "Ready" : "NotReady"); }).join("")); return; }
        if (r === "service" || r === "svc") { p("NAME         TYPE           PORT(S)" + "\nkubernetes   ClusterIP      443/TCP" + Object.keys(svcs).map(function (k) { return "\n" + (k + "           ").slice(0, 12) + " " + (svcs[k].tipo + "              ").slice(0, 14) + " " + svcs[k].porta + (svcs[k].tipo === "ClusterIP" ? "/TCP" : ":3" + (1000 + svcs[k].porta) + "/TCP"); }).join("")); return; }
        if (r === "hpa") { p(hpa ? "NAME   REFERENCE        TARGETS        MINPODS   MAXPODS   REPLICAS\n" + hpa.dep + "    Deployment/" + hpa.dep + "   " + (hpa.uso || 0) + "%/" + hpa.cpu + "%   " + hpa.min + "         " + hpa.max + "         " + (deps[hpa.dep] || {}).rep : "No resources found"); return; }
        p('error: the server doesn\'t have a resource type "' + (w[2] || "") + '"', "er"); return;
      }
      if (v === "scale" && /^deploy/.test(w[2] || "") && w[3]) { var d = deps[w[3]], n = opt(w, "replicas"); if (!d) { p('Error from server (NotFound): deployments.apps "' + w[3] + '" not found', "er"); return; } if (n == null || isNaN(+n)) { p("error: --replicas=COUNT is required", "er"); return; } d.rep = +n; reconcilia(); desenha(); p("deployment.apps/" + w[3] + " scaled"); api.ev(cfg.id + ":scale"); return; }
      if ((m = /^scale\s+deployment\/(\S+)/.exec(w.slice(1).join(" ")))) { exec("kubectl scale deployment " + m[1] + " " + w.slice(3).join(" ")); return; }
      if (v === "delete" && w[2] === "pod" && w[3]) { var pd = pods.filter(function (q) { return q.nome === w[3]; })[0]; if (!pd) { p('Error from server (NotFound): pods "' + w[3] + '" not found', "er"); return; } pd.st = "Terminating"; reconcilia(); desenha(); p('pod "' + w[3] + '" deleted'); p("(o ReplicaSet percebeu que faltou uma réplica e já criou outro pod: autocura)", "dir"); api.ev(cfg.id + ":heal"); return; }
      if (v === "delete" && /^deploy/.test(w[2] || "") && w[3]) { if (!deps[w[3]]) { p("Error from server (NotFound)", "er"); return; } delete deps[w[3]]; pods.forEach(function (q) { if (q.dep === w[3]) q.st = "Terminating"; }); desenha(); p('deployment.apps "' + w[3] + '" deleted'); return; }
      if (v === "expose" && /^deploy/.test(w[2] || "") && w[3]) { if (!deps[w[3]]) { p("Error from server (NotFound)", "er"); return; } var tp = opt(w, "type") || "ClusterIP", pt = +(opt(w, "port") || 80); svcs[w[3]] = { dep: w[3], tipo: tp, porta: pt }; desenha(); p("service/" + w[3] + " exposed" + (tp === "LoadBalancer" ? "\n(o provedor de nuvem cria um balanceador com IP externo)" : tp === "ClusterIP" ? "\n(acessível só de dentro do cluster)" : "")); api.ev(cfg.id + ":expose"); return; }
      if (v === "set" && w[2] === "image" && (m = /^deployment\/(\S+)$/.exec(w[3] || "")) && w[4]) { var d3 = deps[m[1]]; if (!d3) { p("Error from server (NotFound)", "er"); return; } var ni = w[4].split("=")[1]; if (!ni) { p("error: use CONTAINER=IMAGEM, ex.: nginx=nginx:1.27", "er"); return; } d3.hist.push(d3.img); d3.img = ni; d3.rolando = true; p("deployment.apps/" + m[1] + " image updated\n(rolling update: os pods novos sobem um a um antes de os antigos saírem)"); return; }
      if (v === "rollout" && (m = /^deployment\/(\S+)$/.exec(w[3] || ""))) { var d4 = deps[m[1]]; if (!d4) { p("Error from server (NotFound)", "er"); return; } if (w[2] === "status") { p(d4.rolando ? "Waiting for deployment \"" + m[1] + "\" rollout to finish..." : "deployment \"" + m[1] + "\" successfully rolled out"); return; } if (w[2] === "undo") { if (!d4.hist.length) { p("error: no rollout history found", "er"); return; } d4.img = d4.hist.pop(); d4.rolando = true; p("deployment.apps/" + m[1] + " rolled back"); api.ev(cfg.id + ":undo"); return; } }
      if (v === "autoscale" && /^deploy/.test(w[2] || "") && w[3]) { if (!deps[w[3]]) { p("Error from server (NotFound)", "er"); return; } hpa = { dep: w[3], min: +(opt(w, "min") || 1), max: +(opt(w, "max") || 5), cpu: +(opt(w, "cpu-percent") || 80) }; p("horizontalpodautoscaler.autoscaling/" + w[3] + " autoscaled\n(agora use o botão \"Aumentar a carga\")"); desenha(); api.ev(cfg.id + ":autoscale"); return; }
      if (v === "describe" && w[2] === "pod" && w[3]) { var q = pods.filter(function (x) { return x.nome === w[3]; })[0]; if (!q) { p("Error from server (NotFound)", "er"); return; } p("Name: " + q.nome + "\nNode: " + (q.no || "<none>") + "\nImage: " + q.img + "\nStatus: " + q.st + "\nControlled By: ReplicaSet/" + q.dep + "-" + deps[q.dep].rs + "\nEvents: Scheduled → Pulling → Pulled → Created → Started"); return; }
      if (v === "apply") { p("(neste simulador, use os comandos imperativos: create, scale, expose…). Na vida real, prefira arquivos YAML com kubectl apply -f.", "dir"); return; }
      p("error: comando não reconhecido neste simulador", "er");
    }
    $("[data-fail]", host).onclick = function () { var n2 = nos[1]; n2.ok = !n2.ok; this.textContent = n2.ok ? "Derrubar o nó 2" : "Religar o nó 2"; if (!n2.ok) { var afet = pods.filter(function (q) { return q.no === "no-2"; }); afet.forEach(function (q) { q.st = "Terminating"; }); p("no-2 ficou NotReady: " + afet.length + " pod(s) perdidos; o controlador recria nos nós saudáveis.", "dir"); reconcilia(); if (afet.length) api.ev(cfg.id + ":nodefail"); } desenha(); };
    $("[data-load]", host).onclick = function () { carga = Math.min(400, carga + 40); p("Carga de tráfego: " + carga + "% de CPU somada entre os pods", "dir"); };
    $("[data-calm]", host).onclick = function () { carga = 20; p("Carga normalizada (20%)", "dir"); };
    I.addEventListener("keydown", function (e) { if (e.key === "Enter") { exec(I.value); I.value = ""; } });
    var timer = setInterval(function () { if (!document.body.contains(host)) { clearInterval(timer); return; } tick(); }, 1500);
    desenha(); p("Cluster com 3 nós pronto. Comece com: kubectl create deployment web --image=nginx:1.26 --replicas=3");
  });

  /* Caminho crítico (CPM): ida, volta, folgas e "e se". */
  FSI.sim("cpm", function (host, cfg, api) {
    var T = cfg.tarefas.map(function (t) { return { id: t.id, n: t.n, d: t.d, d0: t.d, dep: t.dep || [] }; });
    function calc() {
      var by = {}; T.forEach(function (t) { by[t.id] = t; t.es = t.ef = t.ls = t.lf = null; });
      var feitos = 0, voltas = 0;
      while (feitos < T.length && voltas++ < 50) T.forEach(function (t) { if (t.es != null) return; if (t.dep.every(function (d) { return by[d].ef != null; })) { t.es = t.dep.reduce(function (m, d) { return Math.max(m, by[d].ef); }, 0); t.ef = t.es + t.d; feitos++; } });
      var fim = T.reduce(function (m, t) { return Math.max(m, t.ef); }, 0);
      for (var k = T.length - 1, v2 = 0; v2 < 50; v2++) T.forEach(function (t) { if (t.lf != null) return; var suc = T.filter(function (s) { return s.dep.indexOf(t.id) >= 0; }); if (suc.every(function (s) { return s.ls != null; })) { t.lf = suc.length ? suc.reduce(function (m, s) { return Math.min(m, s.ls); }, Infinity) : fim; t.ls = t.lf - t.d; } });
      T.forEach(function (t) { t.f = t.ls - t.es; });
      return fim;
    }
    host.innerHTML = '<p class="instr"><b>Passo 1 (ida):</b> preencha o início mais cedo (IC) e o término mais cedo (TC) de cada tarefa. IC = maior TC entre as predecessoras (0 se não houver); TC = IC + duração.</p><div class="tbl-wrap"><table class="tbl" data-t></table></div><div class="sim-bar"><button type="button" class="btn" data-ida>Conferir a ida</button><button type="button" class="btn sec" data-crit>Conferir o caminho crítico</button></div><div class="sim-out" data-out aria-live="polite">Preencha e confira.</div><div data-g></div><div class="sim-bar" data-wi hidden><label>E se a tarefa <select data-wt></select> durar <input type="number" min="1" max="60" data-wd> dias?</label><button type="button" class="btn sec" data-wr>Recalcular</button></div>';
    var out = $("[data-out]", host);
    function tabela() {
      $("[data-t]", host).innerHTML = "<thead><tr><th>Tarefa</th><th>Descrição</th><th class=\"num\">Duração</th><th>Depende de</th><th class=\"num\">IC</th><th class=\"num\">TC</th><th>Crítica?</th></tr></thead><tbody>" + T.map(function (t, i) { return "<tr><td><b>" + esc(t.id) + "</b></td><td>" + esc(t.n) + '</td><td class="num">' + t.d + "</td><td>" + (t.dep.join(", ") || "—") + '</td><td><input type="number" min="0" aria-label="IC de ' + esc(t.id) + '" data-es="' + i + '"></td><td><input type="number" min="0" aria-label="TC de ' + esc(t.id) + '" data-ef="' + i + '"></td><td><input type="checkbox" aria-label="' + esc(t.id) + ' é crítica" data-cr="' + i + '"></td></tr>'; }).join("") + "</tbody>";
    }
    function gantt(fim) {
      var esc2 = 100 / fim;
      $("[data-g]", host).innerHTML = '<div class="cpm-g">' + T.map(function (t) { return '<div class="cpm-l"><b>' + esc(t.id) + '</b><div class="cpm-tr"><span class="' + (t.f === 0 ? "crit" : "") + '" style="left:' + (t.es * esc2) + "%;width:" + (t.d * esc2) + '%">' + t.d + "d</span>" + (t.f > 0 ? '<i style="left:' + (t.ef * esc2) + "%;width:" + (t.f * esc2) + '%" title="folga"></i>' : "") + "</div></div>"; }).join("") + '<p class="instr">Duração do projeto: <b>' + fim + " dias</b>. Barras escuras = caminho crítico; listras = folga.</p></div>";
    }
    tabela();
    $("[data-ida]", host).onclick = function () {
      calc(); var err = [];
      T.forEach(function (t, i) { var es = $('[data-es="' + i + '"]', host), ef = $('[data-ef="' + i + '"]', host); var ok = +es.value === t.es && es.value !== "" && +ef.value === t.ef && ef.value !== ""; es.classList.toggle("errado", !ok); ef.classList.toggle("errado", !ok); if (!ok) err.push(t.id); });
      if (err.length) { out.className = "sim-out bad"; out.innerHTML = "Revise: <b>" + err.join(", ") + "</b>. Lembre: com mais de uma predecessora, o IC é o <b>maior</b> TC entre elas."; return; }
      out.className = "sim-out ok"; out.innerHTML = "Ida correta! O projeto termina no dia <b>" + T.reduce(function (m, t) { return Math.max(m, t.ef); }, 0) + "</b>. Agora marque as tarefas críticas (folga zero)."; api.ev(cfg.id + ":ida");
    };
    $("[data-crit]", host).onclick = function () {
      var fim = calc(), err = T.filter(function (t, i) { return $('[data-cr="' + i + '"]', host).checked !== (t.f === 0); });
      if (err.length) { out.className = "sim-out bad"; out.innerHTML = "Ainda não. Crítica é a tarefa cuja folga (TT − TC) é zero: qualquer atraso nela atrasa o projeto inteiro."; return; }
      out.className = "sim-out ok"; out.innerHTML = "Caminho crítico: <b>" + T.filter(function (t) { return t.f === 0; }).map(function (t) { return t.id; }).join(" → ") + "</b>. Teste o “e se” abaixo."; gantt(fim); api.ev(cfg.id + ":critico");
      var wi = $("[data-wi]", host); wi.hidden = false; $("[data-wt]", host).innerHTML = T.map(function (t, i) { return '<option value="' + i + '">' + esc(t.id) + "</option>"; }).join(""); $("[data-wd]", host).value = T[0].d;
    };
    $("[data-wt]", host) && host.addEventListener("change", function (e) { if (e.target.hasAttribute("data-wt")) $("[data-wd]", host).value = T[+e.target.value].d; });
    $("[data-wr]", host).onclick = function () {
      var i = +$("[data-wt]", host).value, antes = calc(), t = T[i], f0 = t.f; t.d = Math.max(1, +$("[data-wd]", host).value || t.d); var fim = calc();
      out.className = "sim-out"; out.innerHTML = "Com " + esc(t.id) + " durando " + t.d + " dias, o projeto passa de " + antes + " para <b>" + fim + " dias</b>. " + (fim === antes ? "Não mudou: a tarefa tinha folga de " + f0 + " dia(s), que absorveu a mudança." : fim > antes ? "Atrasou: a tarefa é (ou passou a ser) crítica." : "Adiantou: encurtar o caminho crítico encurta o projeto (até outro caminho virar crítico).");
      gantt(fim); api.ev(cfg.id + ":whatif");
    };
  });

  /* Perceptron: pesos, viés, fronteira de decisão e treinamento. */
  FSI.sim("perceptron", function (host, cfg, api) {
    var DS = cfg.conjuntos || {
      AND: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]],
      OR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]],
      XOR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]],
      "Aprovação (nota × frequência)": [[0.9, 0.95, 1], [0.7, 0.9, 1], [0.8, 0.6, 1], [0.3, 0.9, 0], [0.5, 0.4, 0], [0.2, 0.3, 0], [0.65, 0.8, 1], [0.4, 0.7, 0], [0.95, 0.5, 1], [0.15, 0.85, 0]]
    }, nomes = Object.keys(DS), atual = nomes[0], w = [0.2, -0.4], b = 0.1, ep = 0;
    host.innerHTML = '<div class="sim-bar"><label>Dados <select data-ds>' + nomes.map(function (n) { return "<option>" + esc(n) + "</option>"; }).join("") + '</select></label></div><div class="pc-g"><svg viewBox="-0.2 -0.2 1.4 1.4" role="img" aria-label="Pontos e fronteira de decisão" data-sv></svg><div><label>w1 <input type="range" min="-2" max="2" step="0.05" data-w1></label><label>w2 <input type="range" min="-2" max="2" step="0.05" data-w2></label><label>viés b <input type="range" min="-2" max="2" step="0.05" data-b></label><p class="instr">Saída = 1 se w1·x1 + w2·x2 + b &gt; 0. A reta é onde a soma vale zero.</p><div class="sim-bar"><button type="button" class="btn" data-tr>Treinar 1 época</button><button type="button" class="btn sec" data-t10>Treinar 10 épocas</button><button type="button" class="btn sec" data-rs>Zerar</button></div></div></div><div class="sim-out" data-out aria-live="polite"></div>';
    var out = $("[data-out]", host), sv = $("[data-sv]", host);
    function pred(x) { return w[0] * x[0] + w[1] * x[1] + b > 0 ? 1 : 0; }
    function desenha() {
      $("[data-w1]", host).value = w[0]; $("[data-w2]", host).value = w[1]; $("[data-b]", host).value = b;
      var D = DS[atual], ac = D.filter(function (x) { return pred(x) === x[2]; }).length, linha = "";
      if (Math.abs(w[1]) > 1e-6) { var y0 = (-b - w[0] * -0.2) / w[1], y1 = (-b - w[0] * 1.2) / w[1]; linha = '<line x1="-0.2" y1="' + (1 - y0) + '" x2="1.2" y2="' + (1 - y1) + '" stroke="var(--accent)" stroke-width="0.02"/>'; }
      else if (Math.abs(w[0]) > 1e-6) { var xv = -b / w[0]; linha = '<line x1="' + xv + '" y1="-0.2" x2="' + xv + '" y2="1.2" stroke="var(--accent)" stroke-width="0.02"/>'; }
      sv.innerHTML = '<rect x="-0.2" y="-0.2" width="1.4" height="1.4" fill="var(--bg)"/><line x1="0" y1="1" x2="1.1" y2="1" stroke="var(--line)" stroke-width="0.008"/><line x1="0" y1="1" x2="0" y2="-0.1" stroke="var(--line)" stroke-width="0.008"/>' + linha + D.map(function (x) { var ok = pred(x) === x[2]; return '<g><circle cx="' + x[0] + '" cy="' + (1 - x[1]) + '" r="0.045" fill="' + (x[2] ? "#1F5BB5" : "#C2410C") + '" stroke="' + (ok ? "none" : "var(--bad)") + '" stroke-width="0.02"/>' + (x[2] ? "" : '<rect x="' + (x[0] - 0.02) + '" y="' + (1 - x[1] - 0.006) + '" width="0.04" height="0.012" fill="#fff"/>') + "</g>"; }).join("");
      out.className = "sim-out" + (ac === D.length ? " ok" : ""); out.innerHTML = "Acertos: <b>" + ac + "/" + D.length + "</b> · w1 = " + w[0].toFixed(2) + ", w2 = " + w[1].toFixed(2) + ", b = " + b.toFixed(2) + (ep ? " · épocas: " + ep : "") + (atual === "XOR" && ep >= 10 && ac < 4 ? '<br>O XOR não é <b>linearmente separável</b>: nenhuma reta separa as classes. Por isso precisamos de redes com camadas ocultas.' : "") + '<br><small>Azul = classe 1 · laranja com traço = classe 0 · contorno vermelho = erro.</small>';
      if (ac === D.length) api.ev(cfg.id + (ep ? ":treinou" : ":manual"));
      if (atual === "XOR" && ep >= 10) api.ev(cfg.id + ":xor");
    }
    function epoca() { var lr = 0.2; DS[atual].forEach(function (x) { var e = x[2] - pred(x); w[0] += lr * e * x[0]; w[1] += lr * e * x[1]; b += lr * e; }); w = w.map(function (v) { return Math.max(-2, Math.min(2, v)); }); b = Math.max(-2, Math.min(2, b)); ep++; }
    ["w1", "w2", "b"].forEach(function (k, i) { $("[data-" + k + "]", host).oninput = function () { var v = +this.value; if (i < 2) w[i] = v; else b = v; ep = 0; desenha(); }; });
    $("[data-ds]", host).onchange = function () { atual = this.value; ep = 0; desenha(); };
    $("[data-tr]", host).onclick = function () { epoca(); desenha(); };
    $("[data-t10]", host).onclick = function () { for (var i = 0; i < 10; i++) epoca(); desenha(); };
    $("[data-rs]", host).onclick = function () { w = [0.2, -0.4]; b = 0.1; ep = 0; desenha(); };
    desenha();
  });

  /* Próximo token: softmax, temperatura e top-p. */
  FSI.sim("tokens", function (host, cfg, api) {
    var C = cfg.cenarios || [{ ctx: "O professor pediu para a turma entregar o", toks: [["trabalho", 3.2], ["relatório", 2.6], ["projeto", 2.4], ["caderno", 1.5], ["celular", 0.4], ["abacaxi", -1.5]] }, { ctx: "Para proteger a senha no banco de dados, use", toks: [["hash", 3.0], ["bcrypt", 2.7], ["criptografia", 2.2], ["texto puro", 0.1], ["post-it", -1.2]] }];
    var ci = 0, T = 1, P = 1, usouT = false;
    host.innerHTML = '<div class="sim-bar"><label>Contexto <select data-c>' + C.map(function (c, i) { return '<option value="' + i + '">' + esc(c.ctx) + " …</option>"; }).join("") + '</select></label></div><div class="sim-bar"><label>Temperatura <input type="range" min="0.1" max="2" step="0.1" value="1" data-t> <b data-tv>1.0</b></label><label>top-p <input type="range" min="0.1" max="1" step="0.05" value="1" data-p> <b data-pv>1.00</b></label></div><div data-bars></div><div class="sim-bar"><button type="button" class="btn" data-g>Gerar 10 continuações</button></div><div class="sim-out" data-out aria-live="polite">O modelo dá uma pontuação (logit) a cada token possível. O softmax transforma as pontuações em probabilidades.</div>';
    function probs() {
      var L = C[ci].toks, mx = Math.max.apply(null, L.map(function (x) { return x[1] / T; })), ex = L.map(function (x) { return Math.exp(x[1] / T - mx); }), s = ex.reduce(function (a, b) { return a + b; }, 0);
      var pr = L.map(function (x, i) { return { t: x[0], p: ex[i] / s }; }).sort(function (a, b) { return b.p - a.p; }), ac = 0;
      pr.forEach(function (x) { x.fora = ac >= P - 1e-9; ac += x.p; });
      var sv = pr.filter(function (x) { return !x.fora; }).reduce(function (a, x) { return a + x.p; }, 0); pr.forEach(function (x) { x.q = x.fora ? 0 : x.p / sv; });
      return pr;
    }
    function desenha() {
      $("[data-tv]", host).textContent = T.toFixed(1); $("[data-pv]", host).textContent = P.toFixed(2);
      $("[data-bars]", host).innerHTML = probs().map(function (x) { return '<div class="tk-l' + (x.fora ? " fora" : "") + '"><span>' + esc(x.t) + '</span><div><i style="width:' + (x.q * 100).toFixed(1) + '%"></i></div><b>' + (x.q * 100).toFixed(1) + "%</b></div>"; }).join("");
    }
    $("[data-c]", host).onchange = function () { ci = +this.value; desenha(); };
    $("[data-t]", host).oninput = function () { T = +this.value; desenha(); if (!usouT) { usouT = true; } if (T <= 0.3 || T >= 1.5) api.ev(cfg.id + ":temp"); };
    $("[data-p]", host).oninput = function () { P = +this.value; desenha(); if (P <= 0.6) api.ev(cfg.id + ":topp"); };
    $("[data-g]", host).onclick = function () {
      var pr = probs(), res = [];
      for (var k = 0; k < 10; k++) { var r = Math.random(), a = 0; for (var j = 0; j < pr.length; j++) { a += pr[j].q; if (r <= a) { res.push(pr[j].t); break; } } if (res.length <= k) res.push(pr[0].t); }
      var dist = {}; res.forEach(function (t) { dist[t] = (dist[t] || 0) + 1; });
      $("[data-out]", host).innerHTML = "<b>" + esc(C[ci].ctx) + "</b> → " + res.map(esc).join(" · ") + "<br><small>" + Object.keys(dist).length + " token(s) diferente(s) em 10 tentativas, com temperatura " + T.toFixed(1) + ". " + (T < 0.5 ? "Temperatura baixa: respostas quase sempre iguais (mais previsível)." : T > 1.3 ? "Temperatura alta: mais variedade, e mais chance de escolhas estranhas." : "Temperatura média: equilíbrio entre variedade e coerência.") + "</small>";
      api.ev(cfg.id + ":gerou");
    };
    desenha();
  });

  /* Blockchain: blocos encadeados por hash, mineração (prova de trabalho) e adulteração. */
  FSI.sim("blockchain", function (host, cfg, api) {
    var DIF = cfg.dificuldade || 3, Z = "0".repeat(DIF), adulterou = false;
    var B = (cfg.blocos || ["Gênese", "Ana paga 10 para Bia", "Bia paga 4 para Caio", "Caio paga 1 para Ana"]).map(function (d, i) { return { n: i + 1, dados: d, nonce: 0, prev: "", hash: "" }; });
    host.innerHTML = '<p class="instr">Cada bloco guarda o hash do anterior. Um bloco é válido quando o seu hash começa com <b>' + Z + '</b> (prova de trabalho). Mine os blocos em ordem; depois altere os dados de um bloco do meio.</p><div class="bc" data-bc></div><div class="sim-out" data-out aria-live="polite"></div>';
    function sha(t) { return crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)).then(function (b) { return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); }); }
    function txt(k) { return B[k].n + "|" + B[k].nonce + "|" + B[k].dados + "|" + B[k].prev; }
    function refaz() { var k = 0; return (function passo() { if (k >= B.length) return Promise.resolve(); B[k].prev = k ? B[k - 1].hash : "0".repeat(64); return sha(txt(k)).then(function (h) { B[k].hash = h; k++; return passo(); }); })(); }
    function valido(k) { return B[k].hash.indexOf(Z) === 0 && (k === 0 || B[k].prev === B[k - 1].hash); }
    function desenha() {
      $("[data-bc]", host).innerHTML = B.map(function (b, k) { var ok = valido(k); return '<div class="bc-b ' + (ok ? "ok" : "ruim") + '"><b>Bloco ' + b.n + (ok ? " ✔" : " ✘") + '</b><label>Dados <input type="text" value="' + esc(b.dados) + '" data-d="' + k + '"></label><small>Nonce: ' + b.nonce + "</small><small>Anterior: <code>" + b.prev.slice(0, 14) + "…</code></small><small>Hash: <code>" + b.hash.slice(0, 14) + '…</code></small><button type="button" class="btn sec" data-m="' + k + '">Minerar</button></div>'; }).join("");
      var todos = B.every(function (b, k) { return valido(k); }), out = $("[data-out]", host);
      out.className = "sim-out" + (todos ? " ok" : ""); out.innerHTML = todos ? (adulterou ? "Cadeia válida de novo, mas só porque você reminerou todos os blocos depois do alterado. Numa rede real, você competiria com milhares de nós honestos: por isso a adulteração é impraticável." : "Cadeia válida!") : "Há blocos inválidos (✘). Um bloco fica inválido se o hash não tiver o prefixo exigido ou se o “anterior” não bater com o hash do bloco de trás.";
      if (todos && adulterou) api.ev(cfg.id + ":reparou");
      $$("[data-d]", host).forEach(function (inp) { inp.onchange = function () { var k = +inp.getAttribute("data-d"); B[k].dados = inp.value; if (k > 0) { adulterou = true; api.ev(cfg.id + ":adulterou"); } refaz().then(desenha); }; });
      $$("[data-m]", host).forEach(function (bt) { bt.onclick = function () { var k = +bt.getAttribute("data-m"); bt.disabled = true; bt.textContent = "Minerando…"; minera(k).then(function (t) { api.ev(cfg.id + ":minerou"); refaz().then(function () { desenha(); $("[data-out]", host).insertAdjacentHTML("afterbegin", "Bloco " + (k + 1) + " minerado em " + t + " tentativas. "); }); }); }; });
    }
    function minera(k) {
      var tent = 0; B[k].prev = k ? B[k - 1].hash : "0".repeat(64); B[k].nonce = 0;
      return new Promise(function (ok) { (function lote() { var fim = tent + 300, ps = []; for (; tent < fim; tent++) ps.push(sha(B[k].n + "|" + tent + "|" + B[k].dados + "|" + B[k].prev)); Promise.all(ps).then(function (hs) { for (var j = 0; j < hs.length; j++) if (hs[j].indexOf(Z) === 0) { B[k].nonce = fim - 300 + j; B[k].hash = hs[j]; ok(fim - 300 + j + 1); return; } if (tent > 200000) { ok(tent); return; } setTimeout(lote, 0); }); })(); });
    }
    refaz().then(desenha);
  });

  /* Teste de mesa (rastreamento): o aluno preenche o valor das variáveis depois de cada passo. */
  FSI.sim("rastreio", function (host, cfg, api) {
    var V = cfg.vars, P = cfg.passos;
    host.innerHTML = '<div class="rs-g"><pre class="rs-cod" aria-label="Código"><code>' + cfg.codigo.split("\n").map(function (l, i) { return '<span data-l="' + (i + 1) + '"><i>' + (i + 1) + "</i>" + esc(l || " ") + "</span>"; }).join("\n") + '</code></pre><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Passo</th><th>Linha</th>' + V.map(function (v) { return "<th><code>" + esc(v) + "</code></th>"; }).join("") + (cfg.saida ? "<th>Saída</th>" : "") + "</tr></thead><tbody>" +
      P.map(function (p, i) { return '<tr data-p="' + i + '"><td>' + (i + 1) + '</td><td class="num">' + p.l + "</td>" + V.map(function (v) { return '<td><input type="text" aria-label="Valor de ' + esc(v) + " no passo " + (i + 1) + '" data-c="' + i + "|" + esc(v) + '" spellcheck="false" autocomplete="off"></td>'; }).join("") + (cfg.saida ? '<td><input type="text" aria-label="Saída no passo ' + (i + 1) + '" data-c="' + i + '|_out" spellcheck="false" autocomplete="off"></td>' : "") + "</tr>"; }).join("") +
      '</tbody></table></div></div><p class="instr">Escreva o valor de cada variável <b>depois</b> que a linha do passo é executada. Deixe em branco a variável que ainda não existe. ' + (cfg.saida ? "Na coluna Saída, escreva o que o print mostra naquele passo (ou deixe em branco)." : "") + '</p><div class="sim-bar"><button type="button" class="btn" data-ok>Conferir</button><button type="button" class="btn sec" data-ver>Mostrar o passo a passo</button></div><div class="sim-out" data-out aria-live="polite">Siga a execução linha por linha, como o computador faria.</div>';
    var out = $("[data-out]", host);
    function norm(x) { x = String(x == null ? "" : x).trim(); if (!/^\[|^\(|^\{/.test(x)) x = x.replace(/^["']|["']$/g, "").replace(/^(-?\d+),(\d+)$/, "$1.$2"); return x.replace(/\s+/g, "").replace(/"/g, "'").toLowerCase(); }
    function realce(i) { $$("[data-l]", host).forEach(function (s) { s.classList.toggle("on", i != null && +s.getAttribute("data-l") === P[i].l); }); $$("tr[data-p]", host).forEach(function (r) { r.classList.toggle("on", +r.getAttribute("data-p") === i); }); }
    host.addEventListener("focusin", function (e) { var c = e.target.getAttribute && e.target.getAttribute("data-c"); if (c) realce(+c.split("|")[0]); });
    $("[data-ok]", host).onclick = function () {
      var erros = 0, primeiro = null;
      P.forEach(function (p, i) { V.concat(cfg.saida ? ["_out"] : []).forEach(function (v) { var inp = $('[data-c="' + i + "|" + v + '"]', host), esp = v === "_out" ? (p.out || "") : (p.v[v] == null ? "" : p.v[v]), ok = norm(inp.value) === norm(esp); inp.classList.toggle("errado", !ok); if (!ok) { erros++; if (primeiro === null) primeiro = i; } }); });
      if (erros) { out.className = "sim-out bad"; out.innerHTML = erros + " célula(s) diferente(s). Comece revendo o passo <b>" + (primeiro + 1) + "</b> (linha " + P[primeiro].l + ")." + (P[primeiro].dica ? " Dica: " + esc(P[primeiro].dica) : ""); realce(primeiro); return; }
      out.className = "sim-out ok"; out.innerHTML = "Teste de mesa perfeito! " + (cfg.fim || ""); realce(null); api.ev(cfg.id + ":ok");
    };
    $("[data-ver]", host).onclick = function () {
      P.forEach(function (p, i) { V.forEach(function (v) { $('[data-c="' + i + "|" + v + '"]', host).value = p.v[v] == null ? "" : p.v[v]; }); if (cfg.saida) $('[data-c="' + i + '|_out"]', host).value = p.out || ""; });
      out.className = "sim-out"; out.innerHTML = "Resposta revelada. Apague e tente refazer sem olhar."; api.ev(cfg.id + ":viu");
    };
  });

})();
