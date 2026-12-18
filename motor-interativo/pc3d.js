/* Laboratório 3D de hardware (Informática Básica e Organização de Computadores) · Prof. Eber Santana (@prof.ebersantana)
 * Simuladores do motor interativo (FSI.sim):
 *   pc3d-montar  monte um computador peça por peça (modo guiado ou desafio)
 *   pc3d-pecas   explore as peças, veja a vista explodida e faça o quiz
 *   perif3d      classifique os periféricos em entrada, saída ou entrada e saída
 * A cena usa three.js (MIT), em ../vendor/, carregado só quando o simulador abre.
 * Representação didática, fora de escala. */
(function () {
  "use strict";
  if (!window.FSI) return;
  var BASE = (document.currentScript && document.currentScript.src) || location.href;
  var pThree = null;
  function three() { return pThree || (pThree = import(new URL("../vendor/three.module.min.js", BASE).href)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function gira(m, eixo, v) { m.rotation[eixo] = v; return m; }
  function temGL() { try { var c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }

  /* ---------- estilos ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".p3{display:grid;gap:12px}",
    ".p3-palco{position:relative;height:min(62vh,500px);min-height:340px;border-radius:14px;overflow:hidden;background:linear-gradient(#eef3f8,#dde6ee);border:1px solid var(--line)}",
    ".p3-palco canvas{display:block;width:100%;height:100%;cursor:grab;outline:none;touch-action:none}.p3-palco canvas:active{cursor:grabbing}",
    ".p3-palco canvas:focus-visible{box-shadow:inset 0 0 0 3px var(--accent)}",
    ".p3-dica{position:absolute;left:10px;bottom:10px;right:10px;padding:8px 12px;border-radius:10px;background:rgba(15,23,29,.86);color:#fff;font-size:14px;line-height:1.35;pointer-events:none}",
    ".p3-toast{position:absolute;left:50%;top:54px;transform:translateX(-50%);max-width:min(92%,560px);padding:10px 14px;border-radius:12px;font-size:15px;line-height:1.35;box-shadow:0 6px 20px rgba(0,0,0,.2);pointer-events:none;transition:opacity .3s}",
    ".p3-toast.ok{background:#E7F6EC;color:#14532D;border:2px solid #22A05A}.p3-toast.bad{background:#FDECEC;color:#7F1D1D;border:2px solid #DC2626}.p3-toast.info{background:#fff;color:#16261C;border:2px solid var(--accent)}",
    ".p3-vista{position:absolute;right:10px;top:10px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}",
    ".p3-vista button{min-height:34px;padding:0 10px;border-radius:9px;border:1.5px solid #16261C;background:#fff;color:#16261C;font:600 13px system-ui,sans-serif;cursor:pointer}",
    ".p3-passo{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px}",
    ".p3-topo{display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:space-between;margin-bottom:6px}",
    ".p3-num{font:700 12px 'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}",
    ".p3-barra{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin:6px 0 10px}.p3-barra i{display:block;height:100%;background:var(--accent);transition:width .4s}",
    ".p3-passo h4{margin:0 0 6px;font-size:19px}",
    ".p3-passo p{margin:6px 0}",
    ".p3-porque{border-left:4px solid var(--accent);background:var(--accent-soft);padding:8px 12px;border-radius:0 10px 10px 0;margin:8px 0}",
    ".p3-modo{display:inline-flex;border:1.5px solid var(--accent);border-radius:10px;overflow:hidden}",
    ".p3-modo button{border:0;background:transparent;color:var(--accent);font:600 14px system-ui,sans-serif;padding:6px 12px;cursor:pointer;min-height:36px}",
    ".p3-modo button[aria-pressed=true]{background:var(--accent);color:var(--panel)}",
    ".p3-bandeja{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}",
    ".p3-peca{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 12px;border-radius:11px;border:1.5px solid var(--line);background:var(--panel);color:var(--ink);font:600 15px system-ui,sans-serif;cursor:pointer}",
    ".p3-peca .ic{font-size:20px;line-height:1}",
    ".p3-peca.dica{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft);animation:p3pulso 1.4s infinite}",
    ".p3-peca.sel{background:var(--accent);border-color:var(--accent);color:var(--panel)}",
    ".p3-peca[disabled]{opacity:.45;cursor:default;text-decoration:line-through;animation:none;box-shadow:none}",
    "@keyframes p3pulso{50%{box-shadow:0 0 0 6px var(--accent-soft)}}",
    "@media (prefers-reduced-motion:reduce){.p3-peca.dica{animation:none}}",
    ".p3-acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}",
    ".p3-lista{list-style:none;padding:0;margin:8px 0;display:grid;gap:6px}",
    ".p3-lista li{display:flex;gap:8px;align-items:center}.p3-lista li .ck{width:22px;height:22px;border-radius:50%;border:2px solid var(--line);display:inline-grid;place-items:center;font-size:13px;font-weight:700}",
    ".p3-lista li.ok .ck{background:var(--accent);border-color:var(--accent);color:var(--panel)}",
    ".p3-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px}",
    ".p3-card h4{margin:0 0 6px;font-size:19px}.p3-tag{display:inline-block;border-radius:99px;padding:1px 10px;font-size:13px;font-weight:700;margin-right:6px;color:#fff}",
    ".p3-classes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}",
    ".p3-classes button{min-height:44px;padding:0 14px;border-radius:11px;border:2px solid;font:700 15px system-ui,sans-serif;cursor:pointer;background:var(--panel)}",
    ".p3-placar{display:flex;flex-wrap:wrap;gap:12px;font-size:15px;color:var(--ink-2)}.p3-placar b{color:var(--ink)}"
  ].join("\n");
  document.head.appendChild(css);

  /* ---------- palco 3D comum ---------- */
  function palco(T, host, o) {
    o = o || {};
    var wrap = el("div", { class: "p3-palco" }); host.appendChild(wrap);
    var cv = el("canvas", { role: "img", tabindex: "0", "aria-label": o.rotulo || "Cena 3D. Arraste para girar, use a roda ou dois dedos para aproximar e toque nas peças." });
    wrap.appendChild(cv);
    var dica = el("div", { class: "p3-dica" }, o.dica || "Arraste para girar · roda ou dois dedos para aproximar · toque nas peças"); wrap.appendChild(dica);
    var toast = el("div", { class: "p3-toast info", role: "status", "aria-live": "polite" }); toast.style.opacity = 0; wrap.appendChild(toast);
    var r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.outputColorSpace = T.SRGBColorSpace;
    var sc = new T.Scene();
    var cam = new T.PerspectiveCamera(40, 1, 0.5, 3000);
    sc.add(new T.HemisphereLight(0xffffff, 0x8a94a3, 1.7));
    var d1 = new T.DirectionalLight(0xffffff, 1.5); d1.position.set(60, 140, 100); sc.add(d1);
    var d2 = new T.DirectionalLight(0xffffff, 0.55); d2.position.set(-90, 60, -40); sc.add(d2);
    var st = {
      T: T, sc: sc, cam: cam, r: r, cv: cv, wrap: wrap, dicaEl: dica,
      alvo: new T.Vector3().fromArray(o.alvo || [0, 10, 0]), alvoDest: null,
      orb: { th: o.th != null ? o.th : -0.3, ph: o.ph || 1.0, raio: o.raio || 150 }, pick: [], ticks: [], vivo: true, visivel: true, onPick: null, relogio: new T.Clock()
    };
    st.orbAlvo = { th: st.orb.th, ph: st.orb.ph, raio: st.orb.raio };
    st.foco = function (a, th, ph, raio) { st.alvoDest = new T.Vector3().fromArray(a); if (th != null) st.orbAlvo.th = th; if (ph != null) st.orbAlvo.ph = ph; if (raio != null) st.orbAlvo.raio = raio; };
    var tt = null;
    st.aviso = function (html, tipo, ms) { toast.className = "p3-toast " + (tipo || "info"); toast.innerHTML = html; toast.style.opacity = 1; clearTimeout(tt); tt = setTimeout(function () { toast.style.opacity = 0; }, ms || 3800); };
    /* girar e aproximar */
    var ptrs = new Map(), arrasto = 0, d0 = 0, r0 = 0;
    cv.addEventListener("pointerdown", function (e) { cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); arrasto = 0; if (ptrs.size === 2) { var v = Array.from(ptrs.values()); d0 = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); r0 = st.orbAlvo.raio; } });
    cv.addEventListener("pointermove", function (e) {
      var p = ptrs.get(e.pointerId); if (!p) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (ptrs.size === 1) { arrasto += Math.abs(dx) + Math.abs(dy); st.orbAlvo.th -= dx * 0.008; st.orbAlvo.ph = Math.min(1.5, Math.max(0.2, st.orbAlvo.ph - dy * 0.006)); }
      else if (ptrs.size === 2) { var v = Array.from(ptrs.values()); var d = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); if (d0) st.orbAlvo.raio = Math.min(320, Math.max(25, r0 * d0 / d)); arrasto = 99; }
    });
    function fim(e) { var n = ptrs.size; ptrs.delete(e.pointerId); if (n === 1 && arrasto < 6 && e.type === "pointerup") clique(e); }
    cv.addEventListener("pointerup", fim); cv.addEventListener("pointercancel", fim);
    cv.addEventListener("wheel", function (e) { e.preventDefault(); st.orbAlvo.raio = Math.min(320, Math.max(25, st.orbAlvo.raio * (1 + Math.sign(e.deltaY) * 0.1))); }, { passive: false });
    cv.addEventListener("keydown", function (e) {
      var k = e.key, a = st.orbAlvo;
      if (k === "ArrowLeft") a.th += 0.12; else if (k === "ArrowRight") a.th -= 0.12;
      else if (k === "ArrowUp") a.ph = Math.max(0.2, a.ph - 0.08); else if (k === "ArrowDown") a.ph = Math.min(1.5, a.ph + 0.08);
      else if (k === "+" || k === "=") a.raio = Math.max(25, a.raio * 0.9); else if (k === "-") a.raio = Math.min(320, a.raio * 1.1);
      else return; e.preventDefault();
    });
    var ray = new T.Raycaster();
    function clique(e) {
      var b = cv.getBoundingClientRect();
      var v = new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      ray.setFromCamera(v, cam);
      var vis = st.pick.filter(function (m) { var ok = m.visible; var p = m.parent; while (ok && p) { ok = p.visible; p = p.parent; } return ok; });
      var h = ray.intersectObjects(vis, false)[0];
      if (st.onPick) st.onPick(h ? h.object : null);
    }
    function ajusta() {
      var w = wrap.clientWidth || 600, h = wrap.clientHeight || 420;
      r.setSize(w, h, false); cam.aspect = w / h;
      var hf = 2 * Math.atan(Math.tan(20 * Math.PI / 180) * 1.6);
      cam.fov = Math.max(40, Math.min(85, 2 * Math.atan(Math.tan(hf / 2) / cam.aspect) * 180 / Math.PI));
      cam.updateProjectionMatrix();
    }
    ajusta();
    var ro = new ResizeObserver(ajusta); ro.observe(wrap);
    var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { st.visivel = es[0].isIntersecting; }) : null; if (io) io.observe(wrap);
    function laco() {
      if (!st.vivo) return;
      if (!wrap.isConnected) { st.vivo = false; ro.disconnect(); if (io) io.disconnect(); sc.traverse(function (o2) { if (o2.geometry) o2.geometry.dispose(); if (o2.material) [].concat(o2.material).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }); r.dispose(); return; }
      requestAnimationFrame(laco);
      var dt = Math.min(0.05, st.relogio.getDelta()), t = st.relogio.elapsedTime;
      for (var i = st.ticks.length - 1; i >= 0; i--) { if (st.ticks[i](dt, t) === false) st.ticks.splice(i, 1); }
      if (!st.visivel || document.hidden) return;
      var ob = st.orb, a = st.orbAlvo, k = 1 - Math.pow(0.002, dt);
      ob.th += (a.th - ob.th) * k; ob.ph += (a.ph - ob.ph) * k; ob.raio += (a.raio - ob.raio) * k;
      if (st.alvoDest) st.alvo.lerp(st.alvoDest, k);
      cam.position.set(st.alvo.x + ob.raio * Math.sin(ob.ph) * Math.sin(ob.th), st.alvo.y + ob.raio * Math.cos(ob.ph), st.alvo.z + ob.raio * Math.sin(ob.ph) * Math.cos(ob.th));
      cam.lookAt(st.alvo);
      r.render(sc, cam);
    }
    laco();
    return st;
  }

  /* ---------- peças (geometria simples, fora de escala) ---------- */
  function fab(T) {
    function mat(c, o) { return new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o || {})); }
    function cx(w, h, d, c, o) { return new T.Mesh(new T.BoxGeometry(w, h, d), mat(c, o)); }
    function ci(rt, rb, h, c, seg, o) { return new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 24), mat(c, o)); }
    function em(g, x, y, z) { g.position.set(x, y, z); return g; }
    return { mat: mat, cx: cx, ci: ci, em: em };
  }

  /* Monta a cena do computador. Devolve as peças e onde cada uma fica quando instalada. */
  function cenaPC(T, st, opt) {
    var F = fab(T), cx = F.cx, ci = F.ci, em = F.em, mat = F.mat, sc = st.sc;
    var P = {}, alvos = {};
    /* bancada */
    if (opt.bancada) {
      var mesa = cx(190, 2, 90, 0xd8c6a4, { roughness: 0.9 }); mesa.position.set(0, -1, 4); sc.add(mesa);
      var tapete = cx(70, 0.2, 44, 0x2f3e46, { roughness: 1 }); tapete.position.set(-34, 0.1, 10); sc.add(tapete);
    }
    /* gabinete (lado aberto voltado para a câmera, frente à direita) */
    var gab = new T.Group(); gab.position.set(opt.bancada ? 34 : 0, 0, 0); sc.add(gab);
    var cGab = 0x1f2937;
    gab.add(em(cx(46, 46, 0.5, 0x64748b), 0, 23, -10.5));
    gab.add(em(cx(46, 0.6, 21, cGab), 0, 46, 0));
    gab.add(em(cx(46, 0.6, 21, cGab), 0, 0.3, 0));
    var tras = em(cx(0.6, 46, 21, 0x273445), -23, 23, 0); gab.add(tras);
    gab.add(em(cx(0.2, 8, 3, 0x9ca3af), -23.2, 37, -7));
    gab.add(em(cx(0.2, 6, 14, 0x111827), -23.2, 4.5, -2));
    var frente = em(cx(1, 46, 21, 0x111827), 23, 23, 0); gab.add(frente);
    for (var i = 0; i < 3; i++) gab.add(gira(em(ci(5.6, 5.6, 0.3, 0x374151, 30), 22.3, 13 + i * 12, 0), "z", Math.PI / 2));
    var botao = em(ci(1.1, 1.1, 0.8, 0x9ca3af, 20), 23.7, 43, 4); botao.rotation.z = Math.PI / 2; gab.add(botao);
    var ledP = em(cx(0.3, 0.5, 1.6, 0x334155, { emissive: 0x000000 }), 23.6, 43, 7); gab.add(ledP);
    var gaiola = em(cx(9, 0.4, 16, 0x4b5563), 16.5, 13, 0); gab.add(gaiola);
    P.gab = gab;
    var metal = gab.children.slice(0, 6);
    /* tampa de vidro */
    var tampa = cx(46, 46, 0.35, 0x93c5fd, { transparent: true, opacity: 0.25, roughness: 0.05, metalness: 0.2 });
    P.tampa = tampa;

    /* placa-mãe (componentes na face +z) */
    var mb = new T.Group();
    mb.add(cx(30.5, 24.4, 0.25, 0x10261d));
    var soq = em(cx(4.8, 4.8, 0.35, 0xb8bec6, { metalness: 0.5, roughness: 0.35 }), -4, 5, 0.3); mb.add(soq);
    mb.add(em(cx(0.5, 0.5, 0.36, 0xd4a017), -6.1, 7.1, 0.34));
    mb.add(em(cx(5.5, 1.6, 1.2, 0x334155), -4, 9.6, 0.7));
    mb.add(em(cx(1.6, 5.5, 1.2, 0x334155), -8.6, 5, 0.7));
    var slots = [];
    [2.4, 3.5, 4.9, 6.0].forEach(function (x, k) { var s = em(cx(0.55, 13, 0.7, k % 2 ? 0x6b7280 : 0x111827), x, 5, 0.45); mb.add(s); slots.push(s); });
    var pcie = em(cx(9, 0.75, 0.75, 0x111827), -8.5, -4, 0.45); mb.add(pcie);
    mb.add(em(cx(9, 0.75, 0.75, 0x111827), -8.5, -9, 0.45));
    var m2 = em(cx(1.2, 2.3, 0.5, 0x111827), -1.4, -1.2, 0.35); mb.add(m2);
    mb.add(gira(em(ci(0.25, 0.25, 0.5, 0xc0c6cc, 10), -9.4, -1.2, 0.35), "x", Math.PI / 2));
    var p24 = em(cx(1.4, 5.4, 1.6, 0xf3f4f6), 14, 2, 0.9); mb.add(p24);
    var p8 = em(cx(2.6, 1.3, 1.6, 0xf3f4f6), -12, 11.3, 0.9); mb.add(p8);
    mb.add(em(cx(2.6, 9, 3, 0xc0c6cc, { metalness: 0.5 }), -14, 6.5, 1.6));
    mb.add(em(cx(4.6, 4.6, 0.9, 0x475569, { metalness: 0.4 }), 6.5, -7, 0.55));
    var sata = em(cx(1.4, 3.2, 1.2, 0x2563eb), 14, -7, 0.7); mb.add(sata);
    var fpan = em(cx(3, 0.7, 1, 0x111827), 11, -11.4, 0.6); mb.add(fpan);
    mb.add(em(cx(0.9, 0.5, 0.8, 0xf3f4f6), 1.2, 10.8, 0.5));
    P.mb = mb;

    /* peças */
    var cpu = new T.Group();
    cpu.add(cx(4, 4, 0.25, 0x14532d));
    cpu.add(em(cx(3.2, 3.2, 0.25, 0xd1d5db, { metalness: 0.7, roughness: 0.25 }), 0, 0, 0.25));
    var tri = new T.Mesh(new T.CylinderGeometry(0.42, 0.42, 0.06, 3), mat(0xd4a017, { metalness: 0.8, roughness: 0.2 })); tri.rotation.x = Math.PI / 2; tri.position.set(-1.65, 1.65, 0.14); cpu.add(tri);
    P.cpu = cpu;
    var pasta = new T.Group();
    var ser = ci(0.5, 0.5, 6, 0xe5e7eb, 16, { transparent: true, opacity: 0.9 }); ser.rotation.z = Math.PI / 2; pasta.add(ser);
    pasta.add(gira(em(ci(0.15, 0.3, 1.2, 0x9ca3af, 12), 3.6, 0, 0), "z", -Math.PI / 2));
    P.pasta = pasta;
    var gota = ci(0.45, 0.45, 0.12, 0x9ca3af, 16); gota.rotation.x = Math.PI / 2; P.gota = gota;
    var cooler = new T.Group();
    cooler.add(em(cx(5, 5, 0.8, 0xb87333, { metalness: 0.7, roughness: 0.3 }), 0, 0, 0.4));
    for (var f = 0; f < 9; f++) cooler.add(em(cx(9, 0.25, 3.6, 0xc0c6cc, { metalness: 0.6, roughness: 0.3 }), 0, -4 + f, 2.6));
    cooler.add(em(cx(9.4, 9.4, 1.4, 0x111827), 0, 0, 5.1));
    var helice = new T.Group(); helice.position.z = 5.9;
    for (var hh = 0; hh < 7; hh++) { var pa = cx(3.6, 1.2, 0.15, 0x475569); pa.position.x = 2; var piv = new T.Group(); piv.rotation.z = hh * Math.PI * 2 / 7; piv.add(pa); helice.add(piv); }
    helice.add(gira(ci(1.2, 1.2, 0.3, 0x1f2937, 20), "x", Math.PI / 2));
    cooler.add(helice); P.cooler = cooler; P.helice = helice;
    function pente() { var g = new T.Group(); g.add(em(cx(0.15, 13.3, 3, 0x14532d), 0, 0, 1.5)); g.add(em(cx(0.4, 12.6, 2.6, 0x1e3a8a, { metalness: 0.4 }), 0, 0, 1.9)); g.add(em(cx(0.42, 12.6, 0.3, 0x60a5fa, { emissive: 0x1d4ed8, emissiveIntensity: 0.2 }), 0, 0, 3.3)); return g; }
    P.ram1 = pente(); P.ram2 = pente();
    var ssd = new T.Group(); ssd.add(cx(8, 2.2, 0.15, 0x0f3d2e)); ssd.add(em(cx(2.2, 1.6, 0.25, 0x111827), -1.6, 0, 0.2)); ssd.add(em(cx(2.2, 1.6, 0.25, 0x111827), 1.4, 0, 0.2)); ssd.add(em(cx(2, 2.1, 0.05, 0xf8fafc), 1.4, 0, 0.34));
    P.m2 = ssd;
    var fonte = new T.Group();
    fonte.add(cx(15, 8.6, 14, 0x111827));
    fonte.add(em(ci(5.4, 5.4, 0.3, 0x374151, 30), 0, -4.4, 0));
    fonte.add(em(cx(0.2, 2, 3, 0x111827), -7.6, 2.5, 3));
    fonte.add(em(cx(3, 2, 2, 0x111827), 7.4, 2, -2));
    P.fonte = fonte;
    var gpu = new T.Group();
    gpu.add(em(cx(26, 4, 11, 0x1f2937), 0, 0, 0));
    [-6.5, 6.5].forEach(function (x) { var v = ci(4.2, 4.2, 0.4, 0x374151, 28); v.position.set(x, -2.2, 0); gpu.add(v); });
    gpu.add(em(cx(0.4, 5, 11.6, 0xc0c6cc, { metalness: 0.6 }), -13.2, 0.4, 0));
    gpu.add(em(cx(1.6, 1, 1.2, 0x111827), 9, 2.4, 5.2));
    gpu.add(em(cx(18, 0.15, 0.9, 0x22c55e, { emissive: 0x16a34a, emissiveIntensity: 0.0 }), 0, 2.1, -5.3));
    P.gpu = gpu;
    var hd = new T.Group(); hd.add(cx(14.7, 2.6, 10.2, 0x9ca3af, { metalness: 0.6, roughness: 0.35 })); hd.add(em(cx(9, 0.05, 6, 0xd1d5db, { metalness: 0.8 }), -1, 1.33, 0));
    P.hd = hd;
    var pulseira = new T.Group();
    var anel = new T.Mesh(new T.TorusGeometry(1.8, 0.45, 10, 28), mat(0x2563eb)); anel.rotation.x = Math.PI / 2; anel.position.y = 0.45; pulseira.add(anel);
    pulseira.add(em(cx(1.2, 0.6, 1.2, 0xc0c6cc, { metalness: 0.7 }), 1.8, 0.5, 0));
    var fio = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(2.4, 0.5, 0), new T.Vector3(6, 0.4, 2), new T.Vector3(9, 0.4, -1), new T.Vector3(12, 0.5, 1)]), 20, 0.15, 6), mat(0x2563eb));
    pulseira.add(fio); pulseira.add(em(cx(1.4, 0.8, 0.6, 0xdc2626), 12.6, 0.5, 1)); P.pulseira = pulseira;
    var maco = new T.Group(); [0xf3f4f6, 0x111827, 0xeab308, 0xdc2626].forEach(function (c, k) { var a = new T.Mesh(new T.TorusGeometry(2.4 - k * 0.35, 0.25, 6, 26), mat(c)); a.rotation.x = Math.PI / 2; a.position.y = 0.3 + k * 0.4; maco.add(a); }); P.cabos = maco;

    /* onde cada peça fica instalada: pai, posição, rotação */
    var PLACA_GAB = { pai: gab, pos: [-6.5, 31.4, -9.4], rot: [0, 0, 0] };
    var PLACA_BANC = { pai: sc, pos: [-34, 0.45, 10], rot: [-Math.PI / 2, 0, 0] };
    var FINAL = {
      cpu: { pai: mb, pos: [-4, 5, 0.48], rot: [0, 0, 0] },
      gota: { pai: mb, pos: [-4, 5, 1.0], rot: [Math.PI / 2, 0, 0] },
      cooler: { pai: mb, pos: [-4, 5, 0.75], rot: [0, 0, 0] },
      ram1: { pai: mb, pos: [3.5, 5, 0.6], rot: [0, 0, 0] },
      ram2: { pai: mb, pos: [6.0, 5, 0.6], rot: [0, 0, 0] },
      m2: { pai: mb, pos: [-5.7, -1.2, 0.62], rot: [0, 0, 0] },
      fonte: { pai: gab, pos: [-14.6, 5, 0], rot: [0, 0, 0] },
      gpu: { pai: mb, pos: [-2, -6.3, 6.1], rot: [0, 0, 0] },
      hd: { pai: gab, pos: [15.6, 14.6, 0], rot: [0, 0, 0] },
      tampa: { pai: gab, pos: [0, 23, 10.7], rot: [0, 0, 0] }
    };
    var BANDEJA = {
      pulseira: [-74, 0.1, 30], cpu: [-60, 0.2, 32], pasta: [-50, 0.6, 32], cooler: [-38, 0.1, 33], ram1: [-26, 0.3, 33], ram2: [-22, 0.3, 33],
      m2: [-12, 0.2, 33], fonte: [0, 4.3, 32], gpu: [22, 2.1, 32], hd: [44, 1.3, 32], cabos: [58, 0.1, 33], tampa: [34, 23, -26]
    };
    function poe(obj, d) { d.pai.add(obj); obj.position.fromArray(d.pos); obj.rotation.set(d.rot[0], d.rot[1], d.rot[2]); }
    P.poe = poe; P.FINAL = FINAL; P.PLACA_GAB = PLACA_GAB; P.PLACA_BANC = PLACA_BANC; P.BANDEJA = BANDEJA;
    P.slots = slots; P.metal = metal; P.botao = botao; P.ledP = ledP;
    P.con = { p24: p24, p8: p8, sata: sata, fpan: fpan, pcie: pcie, m2: m2, soq: soq };

    /* alvos de encaixe (caixas verdes translúcidas) */
    function alvo(nome, pai, w, h, d, pos) {
      var m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.35, depthWrite: false }));
      m.position.fromArray(pos); m.visible = false; m.userData.alvo = nome; pai.add(m); alvos[nome] = m; st.pick.push(m); return m;
    }
    alvo("soquete", mb, 5.6, 5.6, 1.2, [-4, 5, 0.6]);
    alvo("cpuTopo", mb, 4.4, 4.4, 1.2, [-4, 5, 1.0]);
    ["A1", "A2", "B1", "B2"].forEach(function (n, k) { alvo("slot" + n, mb, 1.0, 13.6, 2.4, [[2.4, 3.5, 4.9, 6.0][k], 5, 1.4]); });
    alvo("slotM2", mb, 9.2, 2.8, 1.0, [-5.4, -1.2, 0.6]);
    alvo("bandejaGab", gab, 31, 25, 1.5, [-6.5, 31.4, -9.4]);
    alvo("baiaFonte", gab, 16, 9.6, 15, [-14.6, 5, 0]);
    alvo("slotPcie", mb, 10, 1.6, 1.6, [-8.5, -4, 0.8]);
    alvo("baiaHd", gab, 15.6, 3.4, 11, [15.6, 14.6, 0]);
    alvo("ladoAberto", gab, 46, 46, 1, [0, 23, 10.6]);
    alvo("power", gab, 1.5, 3, 3, [24, 43, 4]);
    alvo("metal", gab, 1.2, 40, 20, [-23.5, 23, 0]);
    alvo("c24", mb, 2.4, 6.4, 2.6, [14, 2, 1.2]);
    alvo("c8", mb, 3.6, 2.3, 2.6, [-12, 11.3, 1.2]);
    alvo("cSata", mb, 2.4, 4.2, 2.4, [14, -7, 1.0]);
    alvo("cPainel", mb, 4, 1.7, 2, [11, -11.4, 1.0]);
    alvo("cGpu", mb, 3, 2.4, 2.4, [7, -3.9, 11.4]);
    P.alvos = alvos;
    return P;
  }

  /* voo suave de uma peça até o lugar final */
  function voa(T, st, obj, d, dur, cb) {
    st.sc.attach(obj);
    var p0 = obj.position.clone(), q0 = obj.quaternion.clone();
    d.pai.updateMatrixWorld(true);
    var tmp = new T.Object3D(); d.pai.add(tmp); tmp.position.fromArray(d.pos); tmp.rotation.set(d.rot[0], d.rot[1], d.rot[2]); tmp.updateMatrixWorld(true);
    var p1 = new T.Vector3(), q1 = new T.Quaternion(), s1 = new T.Vector3(); tmp.matrixWorld.decompose(p1, q1, s1); d.pai.remove(tmp);
    var alto = Math.max(p0.y, p1.y) + 14, t = 0;
    st.ticks.push(function (dt) {
      t = Math.min(1, t + dt / dur);
      var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      obj.position.lerpVectors(p0, p1, e); obj.position.y += Math.sin(Math.PI * e) * (alto - Math.max(p0.y, p1.y)) * 0.6;
      obj.quaternion.slerpQuaternions(q0, q1, e);
      if (t >= 1) { d.pai.attach(obj); obj.position.fromArray(d.pos); obj.rotation.set(d.rot[0], d.rot[1], d.rot[2]); if (cb) cb(); return false; }
    });
  }

  function cabo(T, st, de, para, cor, raio) {
    st.sc.updateMatrixWorld(true);
    var a = de.clone(), b = para.clone();
    var m1 = a.clone().lerp(b, 0.33), m2 = a.clone().lerp(b, 0.66); m1.z += 7; m2.z += 7;
    var tubo = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([a, m1, m2, b]), 40, raio || 0.55, 8), new T.MeshStandardMaterial({ color: cor, roughness: 0.6 }));
    tubo.scale.set(1, 1, 1); st.sc.add(tubo); return tubo;
  }
  function mundo(obj, x, y, z) { obj.updateMatrixWorld(true); return obj.localToWorld(new obj.position.constructor(x, y, z)); }

  /* ================= 1) MONTE O COMPUTADOR ================= */
  var PASSOS = [
    { id: "pulseira", peca: "pulseira", nome: "Pulseira antiestática", ic: "🖐️", alvos: ["metal"], foco: "bancada",
      t: "Descarregue a eletricidade estática", como: "Coloque a pulseira antiestática e <b>toque na parte de metal do gabinete</b> (a traseira, em verde).",
      pq: "Seu corpo acumula eletricidade estática. Um choque que você nem sente pode queimar um chip. A pulseira ligada ao metal descarrega essa energia com segurança.",
      cedo: "Antes de pegar qualquer peça, descarregue a eletricidade estática do corpo." },
    { id: "cpu", peca: "cpu", nome: "Processador (CPU)", ic: "🔲", alvos: ["soquete"], foco: "placa", gira: true,
      t: "Encaixe o processador no soquete", como: "Gire o processador até o <b>triângulo dourado</b> ficar no mesmo canto da marca dourada do soquete. Depois toque no soquete. Não force: ele cai no lugar sozinho.",
      pq: "O processador é o “cérebro”: a <b>Unidade de Controle</b> organiza o trabalho e a <b>ULA</b> faz as contas. Os pinos só encaixam numa posição; forçar entorta os contatos.",
      cedo: "O processador vai no soquete da placa-mãe, que ainda está na bancada. É um dos primeiros passos." },
    { id: "pasta", peca: "pasta", nome: "Pasta térmica", ic: "💧", alvos: ["cpuTopo"], foco: "placa", requer: "cpu",
      t: "Aplique a pasta térmica", como: "Toque em cima do processador para pôr <b>uma gotinha do tamanho de um grão de arroz</b> no centro.",
      pq: "A pasta preenche os microespaços entre o processador e o cooler e ajuda o calor a passar. Pouca demais esquenta; muita demais escorre.",
      cedo: "A pasta térmica vai em cima do processador. Primeiro instale o processador." },
    { id: "cooler", peca: "cooler", nome: "Cooler", ic: "🌀", alvos: ["cpuTopo"], foco: "placa", requer: "pasta",
      t: "Instale o cooler do processador", como: "Toque em cima do processador para assentar o cooler. Na vida real, aperte os parafusos em X e ligue o fio do ventilador no conector <b>CPU_FAN</b>.",
      pq: "O processador esquenta muito. O dissipador de metal tira o calor e o ventilador joga esse calor para fora. Sem cooler, o PC desliga em segundos.",
      cedo: "O cooler vai em cima do processador, depois da pasta térmica." },
    { id: "ram", peca: "ram1", nome: "Memória RAM (2 pentes)", ic: "▮▮", alvos: ["slotA2", "slotB2"], escolhe: ["slotA1", "slotA2", "slotB1", "slotB2"], foco: "placa", dois: true,
      t: "Encaixe os dois pentes de memória RAM", como: "Com dois pentes, use o <b>2º e o 4º slot</b> a partir do processador (A2 e B2). Toque em cada slot certo. Na vida real, alinhe o chanfro e empurre até as travas fecharem.",
      pq: "A RAM é a <b>mesa de trabalho</b>: guarda o que está aberto agora e apaga tudo quando o PC desliga (é <b>volátil</b>). Em A2 e B2 os pentes trabalham em <b>dual channel</b>, mais rápido.",
      cedo: "A memória RAM é mais fácil de encaixar com a placa-mãe ainda na bancada." },
    { id: "m2", peca: "m2", nome: "SSD M.2", ic: "▭", alvos: ["slotM2"], foco: "placa",
      t: "Instale o SSD M.2", como: "Toque no slot M.2 (entre o processador e o slot da placa de vídeo). Na vida real, encaixe inclinado e prenda com o parafusinho.",
      pq: "O SSD é o <b>armário</b>: guarda o sistema e seus arquivos mesmo desligado (memória <b>não volátil</b>). Não tem peças móveis e é muito mais rápido que o HD.",
      cedo: "O SSD M.2 se encaixa direto na placa-mãe, antes de ela ir para o gabinete." },
    { id: "placa", peca: "placa", nome: "Placa-mãe", ic: "🟩", alvos: ["bandejaGab"], foco: "gabinete", requer: "m2",
      t: "Coloque a placa-mãe no gabinete", como: "Toque na área verde do gabinete. Na vida real, a placa apoia nos <b>espaçadores</b> e as portas traseiras entram no espelho (I/O shield).",
      pq: "A placa-mãe é o <b>prédio</b> que liga tudo: processador, memória, armazenamento e placas conversam por ela. Os espaçadores evitam que ela encoste no metal e dê curto.",
      cedo: "Antes de levar a placa-mãe ao gabinete, instale nela o processador, o cooler, a memória e o SSD M.2." },
    { id: "fonte", peca: "fonte", nome: "Fonte de alimentação", ic: "⚡", alvos: ["baiaFonte"], foco: "gabinete", requer: "placa",
      t: "Instale a fonte de alimentação", como: "Toque no espaço embaixo, atrás do gabinete. Na vida real, o ventilador da fonte fica para baixo, puxando ar de fora.",
      pq: "A fonte transforma a energia da tomada (corrente alternada, 127/220 V) nas tensões baixas e contínuas que as peças usam (12 V, 5 V e 3,3 V).",
      cedo: "Primeiro a placa-mãe vai ao gabinete; depois a fonte, para os cabos chegarem bem." },
    { id: "gpu", peca: "gpu", nome: "Placa de vídeo", ic: "🎮", alvos: ["slotPcie"], foco: "gabinete", requer: "placa",
      t: "Encaixe a placa de vídeo", como: "Toque no slot <b>PCI Express x16</b> (o comprido, logo abaixo do processador). Na vida real, abra a trava do slot e parafuse o espelho na traseira.",
      pq: "A placa de vídeo (GPU) desenha as imagens do monitor. Tem processador e memória próprios, ótimos para jogos, vídeo e inteligência artificial.",
      cedo: "A placa de vídeo é grande: só é encaixada com a placa-mãe já presa no gabinete." },
    { id: "hd", peca: "hd", nome: "HD (disco rígido)", ic: "💽", alvos: ["baiaHd"], foco: "gabinete", requer: "placa",
      t: "Coloque o HD na baia", como: "Toque na baia de discos, na frente do gabinete.",
      pq: "O HD guarda muitos dados por pouco dinheiro, mas é mais lento: tem disco girando e cabeça de leitura. Bom para fotos, vídeos e backup.",
      cedo: "O HD vai na baia do gabinete. Primeiro coloque a placa-mãe no lugar." },
    { id: "cabos", peca: "cabos", nome: "Cabos", ic: "🔌", alvos: ["c24", "c8", "cGpu", "cSata", "cPainel"], foco: "gabinete", todos: true, requer: ["fonte", "gpu", "hd"],
      t: "Ligue os cabos", como: "Toque em cada conector verde: <b>24 pinos</b> (energia da placa-mãe), <b>8 pinos</b> (energia do processador), <b>PCIe</b> (energia da placa de vídeo), <b>SATA</b> (dados do HD) e <b>painel frontal</b> (botão liga).",
      pq: "Sem os cabos de energia nada liga, e sem o cabo de dados o HD não aparece. O painel frontal liga o botão de ligar do gabinete à placa-mãe.",
      cedo: "Os cabos são ligados quando as peças já estão no lugar: fonte, placa de vídeo e HD." },
    { id: "tampa", peca: "tampa", nome: "Tampa lateral", ic: "🪟", alvos: ["ladoAberto"], foco: "gabinete", requer: "cabos",
      t: "Feche o gabinete", como: "Toque no lado aberto do gabinete para pôr a tampa de vidro.",
      pq: "A tampa protege as peças e ajuda o ar a circular na direção certa, da frente para trás.",
      cedo: "Só feche o gabinete depois de ligar todos os cabos." },
    { id: "ligar", peca: null, nome: "Ligar", ic: "⏻", alvos: ["power"], foco: "frente", requer: "tampa",
      t: "Ligue o computador!", como: "Toque no botão de ligar, no alto da frente do gabinete.",
      pq: "Ao ligar, o firmware da placa-mãe (<b>BIOS/UEFI</b>, gravado em memória <b>ROM</b>) faz o <b>POST</b>: testa processador, memória e vídeo. Se estiver tudo certo, dá um bip curto e procura o sistema operacional no SSD." }
  ];
  var CABOS = { c24: ["24 pinos da placa-mãe", 0xf8fafc], c8: ["8 pinos do processador", 0xeab308], cGpu: ["PCIe da placa de vídeo", 0x111827], cSata: ["SATA de dados do HD", 0xdc2626], cPainel: ["Painel frontal", 0x7c3aed] };

  FSI.sim("pc3d-montar", function (host, cfg, api) {
    if (!temGL()) { host.innerHTML = '<p class="instr">Este navegador não abre gráficos 3D. Use as lições de hardware deste módulo e tente em outro navegador.</p>'; return; }
    host.innerHTML = '<p class="instr">Carregando a bancada 3D…</p>';
    three().then(function (T) {
      host.innerHTML = "";
      var box = el("div", { class: "p3" }); host.appendChild(box);
      var st = palco(T, box, { alvo: [-6, 4, 14], th: -0.12, ph: 0.92, raio: 128, rotulo: "Bancada 3D com a placa-mãe, o gabinete e as peças para montar o computador." });
      var vista = el("div", { class: "p3-vista" }, '<button type="button" data-v="bancada">Bancada</button><button type="button" data-v="placa">Placa-mãe</button><button type="button" data-v="gabinete">Gabinete</button>');
      st.wrap.appendChild(vista);
      var P = cenaPC(T, st, { bancada: true });
      var painel = el("div", { class: "p3-passo" }); box.appendChild(painel);
      var S, ESTADO;
      var VISTAS = {
        bancada: [[-6, 4, 14], -0.12, 0.92, 128], placa: [[-34, 2, 10], -0.05, 0.55, 52],
        gabinete: [[30, 24, 0], -0.12, 1.25, 96], frente: [[52, 34, 4], 0.75, 1.15, 70]
      };
      function vai(v) { var a = VISTAS[v]; if (a) st.foco(a[0], a[1], a[2], a[3]); }
      vista.addEventListener("click", function (e) { var b = e.target.closest("[data-v]"); if (b) vai(b.getAttribute("data-v")); });

      function reset(modo) {
        /* limpa cabos e reposiciona tudo */
        (ESTADO && ESTADO.fios || []).forEach(function (m) { st.sc.remove(m); m.geometry.dispose(); });
        S = { modo: modo || (ESTADO && ESTADO.modo) || "guiado", i: 0, erros: 0, sel: null, giro: 1, feitos: {}, ramOk: {}, cabosOk: {}, fios: [], ligado: false, inicio: Date.now(), log: [] };
        ESTADO = S;
        P.poe(P.mb, P.PLACA_BANC);
        ["pulseira", "cpu", "pasta", "cooler", "ram1", "ram2", "m2", "fonte", "gpu", "hd", "cabos", "tampa"].forEach(function (k) {
          var o = P[k]; st.sc.add(o); o.position.fromArray(P.BANDEJA[k]); o.rotation.set(0, 0, 0); o.visible = true;
          if (k === "cpu") o.rotation.set(-Math.PI / 2, 0, 0);
          if (k === "ram1" || k === "ram2") o.rotation.set(0, 0, Math.PI / 2);
          if (k === "m2") o.rotation.set(-Math.PI / 2, 0, 0);
          if (k === "cooler") o.rotation.set(-Math.PI / 2, 0, 0);
          if (k === "gpu") o.rotation.set(0, 0, 0);
          if (k === "fonte") o.rotation.set(0, 0, 0);
          if (k === "hd") o.rotation.set(0, 0, 0);
        });
        if (P.gota.parent) P.gota.parent.remove(P.gota);
        P.ledP.material.emissive.setHex(0x000000);
        P.gpu.children[P.gpu.children.length - 1].material.emissiveIntensity = 0;
        [P.ram1, P.ram2].forEach(function (r) { r.children[2].material.emissiveIntensity = 0.2; });
        Object.keys(P.alvos).forEach(function (k) { P.alvos[k].visible = false; });
        vai("bancada");
        mostra();
      }
      function passo() { return PASSOS[S.i]; }
      function pecaPronta(id) { return !!S.feitos[id]; }

      function mostra() {
        var p = passo(), tot = PASSOS.length;
        Object.keys(P.alvos).forEach(function (k) { P.alvos[k].visible = false; });
        if (!p) return fim();
        var h = '<div class="p3-topo"><span class="p3-num">Passo ' + (S.i + 1) + " de " + tot + " · erros: " + S.erros + '</span><div class="p3-modo" role="group" aria-label="Modo"><button type="button" data-m="guiado" aria-pressed="' + (S.modo === "guiado") + '">Guiado</button><button type="button" data-m="desafio" aria-pressed="' + (S.modo === "desafio") + '">Desafio</button></div></div>';
        h += '<div class="p3-barra" aria-hidden="true"><i style="width:' + Math.round(100 * S.i / tot) + '%"></i></div>';
        if (S.modo === "guiado") {
          h += "<h4>" + p.ic + " " + p.t + "</h4><p>" + p.como + '</p><div class="p3-porque"><b>Por quê?</b> ' + p.pq + "</div>";
        } else {
          h += "<h4>Qual é a próxima peça?</h4><p>No <b>modo desafio</b> você decide a ordem: escolha a peça certa na bandeja e encaixe no lugar certo. Errou? A explicação aparece.</p>";
        }
        h += '<div class="p3-bandeja" role="group" aria-label="Bandeja de peças"></div>';
        if (p.id === "cabos") h += '<ul class="p3-lista">' + p.alvos.map(function (a) { return '<li class="' + (S.cabosOk[a] ? "ok" : "") + '"><span class="ck" aria-hidden="true">' + (S.cabosOk[a] ? "✓" : "") + "</span>" + CABOS[a][0] + "</li>"; }).join("") + "</ul>";
        h += '<div class="p3-acoes"></div>';
        painel.innerHTML = h;
        var band = painel.querySelector(".p3-bandeja");
        PASSOS.forEach(function (q) {
          var nome = q.id === "ligar" ? "Botão ligar" : q.nome;
          var b = el("button", { type: "button", class: "p3-peca", "data-p": q.id }, '<span class="ic" aria-hidden="true">' + q.ic + "</span>" + esc(nome));
          if (pecaPronta(q.id)) b.disabled = true;
          if (S.sel === q.id) b.classList.add("sel");
          if (S.modo === "guiado" && q.id === p.id && S.sel !== q.id) b.classList.add("dica");
          b.onclick = function () { escolhe(q.id); };
          band.appendChild(b);
        });
        painel.querySelectorAll("[data-m]").forEach(function (b) { b.onclick = function () { if (b.getAttribute("data-m") !== S.modo) reset(b.getAttribute("data-m")); }; });
        var ac = painel.querySelector(".p3-acoes");
        if (S.sel && passo().id === S.sel) {
          if (p.gira) { var g = el("button", { type: "button", class: "btn sec" }, "↻ Girar o processador 90°"); g.onclick = gira; ac.appendChild(g); }
          var alvosAt = p.escolhe || p.alvos;
          alvosAt.forEach(function (a) { if ((p.dois && S.ramOk[a]) || (p.todos && S.cabosOk[a])) return; P.alvos[a].visible = true; });
          var tecl = el("button", { type: "button", class: "btn sec" }, p.escolhe ? "Escolher slot pelo teclado" : "Encaixar (sem mouse)");
          tecl.onclick = function () {
            if (p.escolhe) { var nome = prompt("Qual slot? Digite A1, A2, B1 ou B2", "A2"); if (nome) toca("slot" + nome.trim().toUpperCase()); }
            else { var prox = p.alvos.filter(function (a) { return !(p.todos && S.cabosOk[a]); })[0]; toca(prox); }
          };
          ac.appendChild(tecl);
        }
        var rs = el("button", { type: "button", class: "btn sec" }, "Recomeçar"); rs.onclick = function () { reset(S.modo); }; ac.appendChild(rs);
        if (S.modo === "guiado" && !S.sel) st.dicaEl.innerHTML = "Toque em <b>" + esc(p.nome) + "</b> na bandeja abaixo (ou na peça na bancada).";
      }

      function escolhe(id) {
        var p = passo(); if (!p) return;
        if (pecaPronta(id)) return;
        if (id !== p.id) {
          S.erros++;
          var q = PASSOS.filter(function (x) { return x.id === id; })[0];
          S.log.push({ t: "Passo " + (S.i + 1) + ": escolher a próxima peça", voce: "pegou " + esc(q.nome), certo: "a vez era de " + esc(p.nome), pq: (q.cedo || "") + " <br><b>Por que " + esc(p.nome.toLowerCase()) + " vem antes?</b> " + p.pq });
          st.aviso("<b>Ainda não é a vez de: " + esc(q.nome) + ".</b> " + (q.cedo || ""), "bad", 5200);
          mostra(); return;
        }
        S.sel = id;
        if (p.gira) { S.giro = 1 + Math.floor(Math.random() * 3); mostraCpuNaMao(); }
        vai(p.foco);
        st.dicaEl.innerHTML = p.gira ? "Gire o processador até o <b>triângulo dourado</b> coincidir com a marca do soquete e toque no soquete." : "Agora toque no <b>lugar verde</b> onde a peça encaixa.";
        mostra();
      }
      function mostraCpuNaMao() {
        P.poe(P.cpu, { pai: P.mb, pos: [-4, 5, 7], rot: [0, 0, -S.giro * Math.PI / 2] });
      }
      function gira() { S.giro = (S.giro + 1) % 4; mostraCpuNaMao(); st.aviso(S.giro === 0 ? "Triângulo alinhado com a marca dourada. Agora toque no soquete." : "Continue girando: o triângulo dourado precisa ficar no canto da marca.", S.giro === 0 ? "ok" : "info", 2600); }

      st.onPick = function (obj) {
        if (!obj) return;
        if (obj.userData.alvo) { toca(obj.userData.alvo); return; }
        /* tocar numa peça da bandeja */
        var o = obj; while (o && o.parent && o.parent !== st.sc) o = o.parent;
        var mapa = { pulseira: P.pulseira, cpu: P.cpu, pasta: P.pasta, cooler: P.cooler, ram: P.ram1, m2: P.m2, fonte: P.fonte, gpu: P.gpu, hd: P.hd, cabos: P.cabos, tampa: P.tampa, placa: P.mb };
        Object.keys(mapa).forEach(function (k) { if (mapa[k] === o || (k === "ram" && o === P.ram2)) { if ((k === "placa" && passo() && passo().id !== "placa") || (S.feitos[k])) return; escolhe(k); } });
      };
      /* peças da bancada também respondem ao toque */
      [P.pulseira, P.cpu, P.pasta, P.cooler, P.ram1, P.ram2, P.m2, P.fonte, P.gpu, P.hd, P.cabos, P.tampa, P.mb].forEach(function (g) { g.traverse(function (m) { if (m.isMesh && !m.userData.alvo) st.pick.push(m); }); });

      function toca(nome) {
        var p = passo(); if (!p || S.sel !== p.id) { if (p) st.aviso("Primeiro escolha a peça na bandeja.", "info"); return; }
        if (p.escolhe) {
          if (p.alvos.indexOf(nome) < 0) { S.erros++; S.log.push({ t: "Passo " + (S.i + 1) + ": encaixar os pentes de memória", voce: "slot " + nome.replace("slot", ""), certo: "slots A2 e B2", pq: "Com dois pentes, o manual da placa-mãe indica o 2º e o 4º slot (A2 e B2). Assim cada pente fica em um canal e a memória trabalha em <b>dual channel</b>, com o dobro de caminhos para os dados." }); st.aviso("<b>Esse não é o slot recomendado.</b> Com dois pentes, o manual da placa-mãe indica o <b>2º e o 4º slot</b> (A2 e B2) para ativar o dual channel.", "bad", 5600); mostra(); return; }
          if (S.ramOk[nome]) return;
          S.ramOk[nome] = 1;
          var qual = !S.r1 ? P.ram1 : P.ram2; var dest = nome === "slotA2" ? P.FINAL.ram1 : P.FINAL.ram2;
          if (!S.r1) S.r1 = 1; else S.r2 = 1;
          P.alvos[nome].visible = false;
          voa(T, st, qual, dest, 0.9, function () { if (S.ramOk.slotA2 && S.ramOk.slotB2) concluido(p); });
          return;
        }
        if (p.alvos.indexOf(nome) < 0) { S.erros++; S.log.push({ t: "Passo " + (S.i + 1) + ": encaixar " + esc(p.nome), voce: "tocou num lugar errado", certo: p.como, pq: p.pq }); st.aviso("<b>Lugar errado.</b> " + p.como, "bad", 5200); mostra(); return; }
        if (p.gira && S.giro !== 0) { S.erros++; S.log.push({ t: "Passo " + (S.i + 1) + ": encaixar o processador", voce: "tentou encaixar com o triângulo desalinhado", certo: "girar até o triângulo dourado coincidir com a marca do soquete", pq: "O processador só entra numa posição. Forçar em outra posição entorta os pinos do soquete e pode estragar a placa-mãe." }); st.aviso("<b>Cuidado!</b> O triângulo dourado do processador não está alinhado com a marca do soquete. Forçar entorta os pinos. Gire antes de encaixar.", "bad", 5600); mostra(); return; }
        P.alvos[nome].visible = false;
        var acoes = {
          pulseira: function () { voa(T, st, P.pulseira, { pai: P.gab, pos: [-26, 18, 6], rot: [0, 0, Math.PI / 2] }, 0.9, function () { concluido(p); }); },
          cpu: function () { voa(T, st, P.cpu, P.FINAL.cpu, 0.7, function () { concluido(p); }); },
          pasta: function () { voa(T, st, P.pasta, { pai: P.mb, pos: [-4, 5, 5], rot: [0, Math.PI / 2, 0] }, 0.6, function () { P.poe(P.gota, P.FINAL.gota); setTimeout(function () { st.sc.add(P.pasta); P.pasta.position.fromArray(P.BANDEJA.pasta); P.pasta.rotation.set(0, 0, 0); concluido(p); }, 500); }); },
          cooler: function () { voa(T, st, P.cooler, P.FINAL.cooler, 0.9, function () { concluido(p); }); },
          m2: function () { voa(T, st, P.m2, P.FINAL.m2, 0.8, function () { concluido(p); }); },
          placa: function () { voa(T, st, P.mb, P.PLACA_GAB, 1.4, function () { concluido(p); }); },
          fonte: function () { voa(T, st, P.fonte, P.FINAL.fonte, 1.0, function () { concluido(p); }); },
          gpu: function () { voa(T, st, P.gpu, P.FINAL.gpu, 1.0, function () { concluido(p); }); },
          hd: function () { voa(T, st, P.hd, P.FINAL.hd, 1.0, function () { concluido(p); }); },
          tampa: function () { voa(T, st, P.tampa, P.FINAL.tampa, 1.2, function () { concluido(p); }); },
          ligar: function () { liga(p); },
          cabos: function () {
            if (S.cabosOk[nome]) return;
            S.cabosOk[nome] = 1;
            var pf = mundo(P.fonte, 6, 4.4, 4);
            var alvoM = P.alvos[nome]; alvoM.updateMatrixWorld(true); var pa = alvoM.getWorldPosition(new T.Vector3());
            if (nome === "cSata") pa = mundo(P.hd, -7.4, 0, 3);
            S.fios.push(cabo(T, st, pf, pa, CABOS[nome][1], nome === "cPainel" ? 0.3 : 0.55));
            if (nome === "cSata") { var pb = mundo(P.mb, 14, -7, 1); S.fios.push(cabo(T, st, mundo(P.hd, -7.4, 0, -2), pb, 0xdc2626, 0.3)); }
            st.aviso("✓ " + CABOS[nome][0] + " ligado.", "ok", 1800);
            if (p.alvos.every(function (a) { return S.cabosOk[a]; })) { P.cabos.visible = false; concluido(p); } else mostra();
          }
        };
        acoes[p.id === "ram" ? "ram" : p.id]();
      }
      function concluido(p) {
        S.feitos[p.id] = 1; S.sel = null; api.ev("pc3d:passo:" + p.id);
        if (p.id !== "ligar") st.aviso("<b>✓ " + esc(p.nome) + "</b> no lugar!", "ok", 2200);
        S.i++;
        var prox = passo();
        if (prox && S.modo === "guiado") vai(prox.foco);
        mostra();
      }
      function liga(p) {
        S.ligado = true; P.ledP.material.emissive.setHex(0x22c55e); P.ledP.material.emissiveIntensity = 1.2;
        P.gpu.children[P.gpu.children.length - 1].material.emissiveIntensity = 1.2;
        [P.ram1, P.ram2].forEach(function (r) { r.children[2].material.emissiveIntensity = 1.4; });
        st.ticks.push(function (dt) { if (!S.ligado) return false; P.helice.rotation.z += dt * 18; });
        try { var ac = new (window.AudioContext || window.webkitAudioContext)(), o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.value = 0.06; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.18); } catch (e) {}
        st.aviso("<b>Bip!</b> O POST passou: processador, memória e vídeo testados. Procurando o sistema operacional no SSD…", "ok", 4500);
        vai("gabinete");
        setTimeout(function () { concluido(p); }, 1600);
      }
      function fim() {
        var seg = Math.round((Date.now() - S.inicio) / 1000), min = Math.floor(seg / 60);
        api.ev("pc3d:montado"); if (S.modo === "desafio") { api.ev("pc3d:desafio"); if (!S.erros) api.ev("pc3d:desafio-perfeito"); }
        painel.innerHTML = '<div class="sim-out ok"><p><b>Computador montado e funcionando!</b> Modo ' + (S.modo === "guiado" ? "guiado" : "desafio") + " · " + S.erros + " erro(s) · " + (min ? min + " min " : "") + (seg % 60) + ' s.</p><p>Ordem que você usou: pulseira → processador → pasta → cooler → memória → SSD → placa-mãe no gabinete → fonte → placa de vídeo → HD → cabos → tampa → ligar.</p>' + (S.modo === "guiado" ? "<p>Agora tente o <b>modo desafio</b>: sem as dicas, você decide a ordem.</p>" : (S.erros ? "<p>Tente de novo para montar sem nenhum erro.</p>" : "<p>Montagem perfeita! Você está pronto para a bancada de verdade.</p>")) + '</div>' + FSI.revisao(S.log, { titulo: "Revise os erros da montagem", vazio: "Nenhum erro na montagem. Excelente!" }) + '<div class="p3-acoes"><button type="button" class="btn" data-n="desafio">Modo desafio</button><button type="button" class="btn sec" data-n="guiado">Montar de novo (guiado)</button></div>';
        painel.querySelectorAll("[data-n]").forEach(function (b) { b.onclick = function () { S.ligado = false; reset(b.getAttribute("data-n")); }; });
        st.dicaEl.innerHTML = "Gire o computador montado e confira cada peça no lugar.";
      }
      reset(cfg.modo || "guiado");
    }).catch(function (e) { host.innerHTML = '<p class="instr">Não foi possível carregar a bancada 3D. Verifique a conexão ou baixe a disciplina para uso offline.</p>'; if (window.console) console.error(e); });
  });

  /* ================= 2) EXPLORE AS PEÇAS ================= */
  var INFO = {
    cpu: { n: "Processador (CPU)", cat: "Processamento", cor: "#1F7A45", f: "Executa as instruções dos programas. A <b>Unidade de Controle</b> organiza o trabalho e a <b>ULA</b> faz as contas e as comparações.", a: "No escritório, é o funcionário que faz o trabalho.", ex: "Intel Core i5, AMD Ryzen 5" },
    cooler: { n: "Cooler", cat: "Refrigeração", cor: "#0E7490", f: "Tira o calor do processador: o dissipador de metal absorve o calor e o ventilador joga para fora.", a: "É o ar-condicionado da sala do funcionário.", ex: "Cooler box, cooler torre, water cooler" },
    ram1: { n: "Memória RAM", cat: "Memória principal", cor: "#2563EB", f: "Guarda os programas e arquivos abertos <b>agora</b>. É rápida e <b>volátil</b>: apaga tudo quando o PC desliga.", a: "É a mesa de trabalho: cabe pouco, mas está à mão.", ex: "8 GB, 16 GB DDR4/DDR5" },
    m2: { n: "SSD M.2", cat: "Armazenamento", cor: "#7C3AED", f: "Guarda o sistema operacional e os arquivos mesmo desligado (<b>não volátil</b>). Sem peças móveis: muito rápido.", a: "É o armário bem organizado, perto da mesa.", ex: "SSD NVMe de 512 GB" },
    hd: { n: "HD (disco rígido)", cat: "Armazenamento", cor: "#7C3AED", f: "Guarda muitos dados por pouco dinheiro, mas é mais lento: tem disco girando e cabeça de leitura.", a: "É o arquivo-morto no fundo do escritório: cabe muito, mas demora a achar.", ex: "HD de 1 TB, 7200 rpm" },
    mb: { n: "Placa-mãe", cat: "Conexão", cor: "#B45309", f: "Liga todas as peças: tem o soquete do processador, os slots de memória e de placas, os conectores e o chipset. Guarda o firmware <b>BIOS/UEFI</b> numa memória ROM.", a: "É o prédio do escritório, com corredores e tomadas.", ex: "ATX, micro-ATX" },
    fonte: { n: "Fonte de alimentação", cat: "Energia", cor: "#DC2626", f: "Converte a energia da tomada (127/220 V, alternada) em 12 V, 5 V e 3,3 V contínuos para as peças.", a: "É a entrada de energia do prédio.", ex: "Fonte de 500 W 80 Plus" },
    gpu: { n: "Placa de vídeo (GPU)", cat: "Processamento gráfico", cor: "#1F7A45", f: "Gera as imagens do monitor. Tem processador e memória próprios, muito usada em jogos, edição de vídeo e IA.", a: "É o desenhista do escritório.", ex: "Placa de vídeo dedicada ou integrada ao processador" },
    gab: { n: "Gabinete", cat: "Estrutura", cor: "#475569", f: "Caixa que protege e organiza as peças e guia o fluxo de ar, da frente para trás.", a: "São as paredes do prédio.", ex: "Torre média ATX" }
  };
  var QUIZ = [
    ["Toque na peça que <b>executa as instruções</b> dos programas.", "cpu"],
    ["Toque na memória que <b>apaga tudo quando o PC desliga</b>.", "ram1"],
    ["Toque na peça que guarda o sistema operacional e é <b>a mais rápida</b> para armazenar.", "m2"],
    ["Toque na peça que tem <b>disco girando</b> lá dentro.", "hd"],
    ["Toque na peça que <b>liga todas as outras</b> e guarda a BIOS/UEFI.", "mb"],
    ["Toque na peça que <b>converte a energia da tomada</b>.", "fonte"],
    ["Toque na peça que <b>gera as imagens</b> do monitor.", "gpu"],
    ["Toque na peça que <b>tira o calor</b> do processador.", "cooler"]
  ];
  FSI.sim("pc3d-pecas", function (host, cfg, api) {
    if (!temGL()) { host.innerHTML = '<p class="instr">Este navegador não abre gráficos 3D.</p>'; return; }
    host.innerHTML = '<p class="instr">Carregando o computador 3D…</p>';
    three().then(function (T) {
      host.innerHTML = "";
      var box = el("div", { class: "p3" }); host.appendChild(box);
      var st = palco(T, box, { alvo: [0, 24, 0], th: -0.35, ph: 1.2, raio: 110, rotulo: "Computador montado em 3D, com o lado aberto. Toque numa peça para ver o que ela faz." });
      var P = cenaPC(T, st, { bancada: false });
      P.poe(P.mb, P.PLACA_GAB);
      ["cpu", "cooler", "ram1", "ram2", "m2", "fonte", "gpu", "hd"].forEach(function (k) { P.poe(P[k], P.FINAL[k]); });
      var base = new T.Mesh(new T.CylinderGeometry(42, 42, 1, 48), new T.MeshStandardMaterial({ color: 0xd9e2ea })); base.position.y = -0.6; st.sc.add(base);
      var dono = new Map();
      function marca(g, id) { g.traverse(function (m) { if (m.isMesh) { dono.set(m, id); st.pick.push(m); } }); }
      ["cpu", "cooler", "ram1", "m2", "fonte", "gpu", "hd"].forEach(function (k) { marca(P[k], k); }); marca(P.ram2, "ram1");
      P.mb.children.forEach(function (m) { if (m.isMesh && !m.userData.alvo) { dono.set(m, "mb"); st.pick.push(m); } });
      P.gab.children.forEach(function (m) { if (m.isMesh && !m.userData.alvo) { dono.set(m, "gab"); st.pick.push(m); } });
      /* vista explodida: cada peça se afasta da placa */
      var EXP = { cooler: [0, 0, 30], cpu: [0, 0, 18], ram1: [0, 0, 20], ram2: [0, 0, 24], m2: [0, 0, 14], gpu: [0, -6, 26], fonte: [0, -2, 34], hd: [10, 0, 30] };
      var base0 = {}; Object.keys(EXP).forEach(function (k) { base0[k] = P[k].position.clone(); });
      var expl = 0, explAlvo = 0;
      st.ticks.push(function (dt, t) {
        expl += (explAlvo - expl) * Math.min(1, dt * 5);
        Object.keys(EXP).forEach(function (k) { var e = EXP[k]; P[k].position.set(base0[k].x + e[0] * expl, base0[k].y + e[1] * expl, base0[k].z + e[2] * expl); });
        P.helice.rotation.z += dt * 10;
      });
      var painel = el("div", { class: "p3-card" }); box.appendChild(painel);
      var Q = null, marcado = [];
      function realce(id) {
        marcado.forEach(function (m) { m.material.emissive.setHex(m.userData.em0); }); marcado = [];
        if (!id) return;
        dono.forEach(function (v, m) { if (v === id && m.material.emissive) { if (m.userData.em0 === undefined) m.userData.em0 = m.material.emissive.getHex(); m.material.emissive.setHex(0x335533); marcado.push(m); } });
      }
      function base_html() {
        return '<div class="p3-acoes" style="margin-top:0"><button type="button" class="btn sec" data-a="expl">' + (explAlvo ? "Juntar as peças" : "Vista explodida") + '</button><button type="button" class="btn" data-a="quiz">' + (Q ? "Sair do quiz" : "Fazer o quiz das peças") + "</button></div>";
      }
      function liga() {
        painel.querySelectorAll("[data-a]").forEach(function (b) { b.onclick = function () { var a = b.getAttribute("data-a"); if (a === "expl") { explAlvo = explAlvo ? 0 : 1; st.foco([0, 20, explAlvo ? 14 : 0], explAlvo ? -0.5 : -0.35, explAlvo ? 1.12 : 1.2, explAlvo ? 112 : 110); desenha(); } else { Q ? (Q = null) : inicia(); desenha(); } }; });
      }
      var atual = null;
      function desenha() {
        var h = base_html();
        if (Q) {
          if (Q.i >= Q.lista.length) { h += '<div class="sim-out ' + (Q.certas === Q.lista.length ? "ok" : "") + '" style="margin-top:10px"><p><b>Quiz concluído: ' + Q.certas + " de " + Q.lista.length + " de primeira.</b> " + (Q.certas === Q.lista.length ? "Perfeito!" : "Faça de novo para fixar.") + "</p></div>" + FSI.revisao(Q.log, { titulo: "Revise as peças que você confundiu", vazio: "Você não confundiu nenhuma peça!" }); api.ev("pecas3d:fim"); if (Q.certas === Q.lista.length) api.ev("pecas3d:perfeito"); }
          else h += '<p class="p3-num" style="margin-top:10px">Pergunta ' + (Q.i + 1) + " de " + Q.lista.length + " · acertos: " + Q.certas + '</p><h4 style="margin:4px 0">' + Q.lista[Q.i][0] + "</h4><p>Gire o computador e toque na peça. Use a vista explodida se precisar.</p>";
        } else if (atual) {
          var I = INFO[atual];
          h += '<div style="margin-top:12px"><span class="p3-tag" style="background:' + I.cor + '">' + I.cat + "</span><h4 style=\"display:inline\">" + I.n + "</h4><p>" + I.f + '</p><div class="p3-porque"><b>Analogia:</b> ' + I.a + "</div><p><b>Exemplo:</b> " + I.ex + "</p></div>";
        } else h += "<p style=\"margin-top:10px\">Toque numa peça do computador para ver o nome, a função e uma analogia. Abra a <b>vista explodida</b> para separar as peças.</p>";
        painel.innerHTML = h; liga();
      }
      function inicia() { var l = QUIZ.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } Q = { lista: l, i: 0, certas: 0, erro: false, log: [] }; realce(null); }
      st.onPick = function (m) {
        var id = m ? dono.get(m) : null; if (!id) return;
        realce(id);
        if (Q && Q.i < Q.lista.length) {
          if (id === Q.lista[Q.i][1]) { if (!Q.erro) Q.certas++; st.aviso("<b>✓ Isso mesmo:</b> " + INFO[id].n + ".", "ok", 2200); Q.i++; Q.erro = false; }
          else {
            Q.erro = true; var alvoQ = Q.lista[Q.i][1];
            Q.log.push({ t: Q.lista[Q.i][0].replace(/^Toque na /, "Achar a "), voce: INFO[id].n, certo: INFO[alvoQ].n, pq: INFO[alvoQ].f + " <br><b>E a peça que você tocou?</b> " + INFO[id].n + ": " + INFO[id].f });
            st.aviso("Isso é: <b>" + INFO[id].n + "</b>. " + INFO[id].f + " <br>Não é o que a pergunta pede. Tente de novo.", "bad", 5200);
          }
          desenha(); return;
        }
        atual = id; api.ev("pecas3d:ver"); desenha();
      };
      desenha();
    }).catch(function (e) { host.innerHTML = '<p class="instr">Não foi possível carregar o computador 3D.</p>'; if (window.console) console.error(e); });
  });

  /* ================= 3) PERIFÉRICOS ================= */
  var PER = [
    { id: "monitor", n: "Monitor", c: "S", e: "Mostra a imagem que o computador gera: a informação sai do computador para você." },
    { id: "teclado", n: "Teclado", c: "E", e: "Você digita e a informação entra no computador." },
    { id: "mouse", n: "Mouse", c: "E", e: "Os movimentos e cliques entram no computador." },
    { id: "webcam", n: "Webcam", c: "E", e: "Captura a imagem e manda para o computador." },
    { id: "microfone", n: "Microfone", c: "E", e: "Capta o som e manda para o computador." },
    { id: "caixas", n: "Caixas de som", c: "S", e: "O som sai do computador para você ouvir." },
    { id: "impressora", n: "Impressora", c: "S", e: "Leva para o papel o que está no computador." },
    { id: "scanner", n: "Scanner", c: "E", e: "Digitaliza um papel e manda a imagem para o computador." },
    { id: "headset", n: "Headset (fone com microfone)", c: "ES", e: "O fone é saída (som) e o microfone é entrada (voz): é um periférico híbrido." },
    { id: "pendrive", n: "Pen drive", c: "ES", e: "Grava (o computador envia dados) e lê (o computador recebe dados): entrada e saída." },
    { id: "touch", n: "Tela sensível ao toque", c: "ES", e: "Mostra a imagem (saída) e recebe o toque do dedo (entrada)." },
    { id: "projetor", n: "Projetor", c: "S", e: "Projeta na parede a imagem que sai do computador." }
  ];
  var CLS = { E: ["Entrada", "#2563EB"], S: ["Saída", "#EA580C"], ES: ["Entrada e saída", "#7C3AED"] };
  FSI.sim("perif3d", function (host, cfg, api) {
    if (!temGL()) { host.innerHTML = '<p class="instr">Este navegador não abre gráficos 3D.</p>'; return; }
    host.innerHTML = '<p class="instr">Carregando a mesa 3D…</p>';
    three().then(function (T) {
      host.innerHTML = "";
      var box = el("div", { class: "p3" }); host.appendChild(box);
      var st = palco(T, box, { alvo: [0, 8, 4], th: 0, ph: 1.0, raio: 120, rotulo: "Mesa 3D com periféricos. Toque em cada um e diga se é de entrada, saída ou entrada e saída." });
      var F = fab(T), cx = F.cx, ci = F.ci, em = F.em, mat = F.mat;
      var mesa = cx(120, 2, 56, 0xc8a97e, { roughness: 0.85 }); mesa.position.set(0, -1, 6); st.sc.add(mesa);
      var G = {};
      function g(id, x, z) { var gg = new T.Group(); gg.position.set(x, 0, z); st.sc.add(gg); G[id] = gg; return gg; }
      var a;
      a = g("monitor", -6, -8); a.add(em(cx(30, 18, 1.2, 0x111827), 0, 14, 0)); a.add(em(cx(28, 16, 0.2, 0x2f6fb0, { emissive: 0x1d4f86, emissiveIntensity: 0.5 }), 0, 14, 0.7)); a.add(em(cx(2.5, 5, 2, 0x111827), 0, 3, -0.6)); a.add(em(cx(10, 0.6, 7, 0x111827), 0, 0.3, 0));
      a = g("teclado", -6, 12); a.add(em(cx(26, 1.2, 9, 0x1f2937), 0, 0.6, 0)); for (var r = 0; r < 4; r++) for (var c = 0; c < 12; c++) a.add(em(cx(1.6, 0.5, 1.6, 0xe5e7eb), -10.5 + c * 1.9, 1.4, -2.9 + r * 1.95));
      a = g("mouse", 14, 13); var mo = new T.Mesh(new T.SphereGeometry(2.2, 20, 14), mat(0x374151)); mo.scale.set(1, 0.55, 1.6); mo.position.y = 0.9; a.add(mo);
      a = g("webcam", -6, -8); a.position.y = 23.5; a.add(em(cx(6, 2.2, 2.4, 0x111827), 0, 0.9, 0.4)); a.add(gira(em(ci(0.8, 0.8, 0.4, 0x3b82f6, 18), 0, 0.9, 1.7), "x", Math.PI / 2));
      a = g("microfone", -34, 4); a.add(em(ci(2.6, 3, 0.8, 0x111827, 20), 0, 0.4, 0)); a.add(em(ci(0.25, 0.25, 7, 0x6b7280, 10), 0, 4, 0)); var cab = new T.Mesh(new T.CapsuleGeometry(1.3, 2.6, 6, 14), mat(0x9ca3af, { metalness: 0.5 })); cab.position.y = 9; a.add(cab);
      a = g("caixas", 22, -8); [-4, 4].forEach(function (x) { a.add(em(cx(5, 10, 5, 0x1f2937), x, 5, 0)); a.add(gira(em(ci(1.6, 1.6, 0.3, 0x6b7280, 20), x, 6, 2.6), "x", Math.PI / 2)); });
      a = g("impressora", 44, -6); a.add(em(cx(18, 8, 13, 0xe5e7eb), 0, 4, 0)); a.add(em(cx(12, 0.3, 5, 0xffffff), 0, 6, 8)); a.add(em(cx(14, 1, 3, 0x6b7280), 0, 8.5, -4));
      a = g("scanner", 44, 14); a.add(em(cx(16, 3, 11, 0x9ca3af), 0, 1.5, 0)); a.add(em(cx(14, 0.2, 9, 0x93c5fd, { transparent: true, opacity: 0.6 }), 0, 3.1, 0));
      a = g("headset", -36, 16); var arco = new T.Mesh(new T.TorusGeometry(4, 0.5, 8, 24, Math.PI), mat(0x111827)); arco.position.y = 5; a.add(arco); [-4, 4].forEach(function (x) { a.add(gira(em(ci(1.8, 1.8, 1.2, 0x111827, 20), x, 4.6, 0), "z", Math.PI / 2)); }); a.add(gira(em(ci(0.2, 0.2, 5, 0x374151, 8), -3.2, 2.6, 1.6), "x", Math.PI / 3));
      a = g("pendrive", 26, 16); a.add(em(cx(5, 0.8, 1.8, 0x2563eb), 0, 0.4, 0)); a.add(em(cx(1.6, 0.5, 1.2, 0xc0c6cc, { metalness: 0.7 }), 3.2, 0.4, 0));
      a = g("touch", -50, -6); var tab = new T.Group(); tab.rotation.x = -0.35; tab.position.y = 7; tab.add(cx(16, 11, 0.8, 0x111827)); tab.add(em(cx(15, 10, 0.1, 0x60a5fa, { emissive: 0x2563eb, emissiveIntensity: 0.3 }), 0, 0, 0.45)); a.add(tab); a.add(em(cx(6, 0.6, 6, 0x111827), 0, 0.3, -2));
      a = g("projetor", 8, -24); a.add(em(cx(12, 4, 10, 0xf3f4f6), 0, 2, 0)); a.add(gira(em(ci(1.8, 1.8, 1, 0x111827, 20), 3, 2, 5.4), "x", Math.PI / 2));
      var dono = new Map(); Object.keys(G).forEach(function (k) { G[k].traverse(function (m) { if (m.isMesh) { dono.set(m, k); st.pick.push(m); } }); });
      var S = { cls: {}, erros: 0, sel: null, errou: {}, log: [] };
      var painel = el("div", { class: "p3-card" }); box.appendChild(painel);
      function anel(id, cor) {
        var gg = G[id]; var b = new T.Box3().setFromObject(gg); var c = b.getCenter(new T.Vector3()); var s = b.getSize(new T.Vector3());
        var ring = new T.Mesh(new T.RingGeometry(Math.min(Math.max(s.x, s.z) / 2, 14) + 0.6, Math.min(Math.max(s.x, s.z) / 2, 14) + 1.6, 40), new T.MeshBasicMaterial({ color: cor, side: T.DoubleSide }));
        ring.rotation.x = -Math.PI / 2; ring.position.set(c.x, 0.15, c.z); st.sc.add(ring);
      }
      function desenha(msg) {
        var n = Object.keys(S.cls).length;
        var h = '<div class="p3-placar"><span>Classificados: <b>' + n + " de " + PER.length + "</b></span><span>Erros: <b>" + S.erros + '</b></span><span><span class="p3-tag" style="background:#2563EB">Entrada</span><span class="p3-tag" style="background:#EA580C">Saída</span><span class="p3-tag" style="background:#7C3AED">Entrada e saída</span></span></div>';
        if (msg) h += msg;
        if (n === PER.length) {
          h += '<div class="sim-out ok" style="margin-top:10px"><p><b>Todos os periféricos classificados!</b> ' + (S.erros ? "Você errou " + S.erros + ". Jogue de novo para acertar tudo de primeira." : "Sem nenhum erro. Excelente!") + '</p></div>' + FSI.revisao(S.log, { titulo: "Revise as classificações erradas", vazio: "Você classificou todos de primeira!" }) + '<div class="p3-acoes"><button type="button" class="btn sec" data-r="1">Jogar de novo</button></div>';
          api.ev("perif3d:ok"); if (!S.erros) api.ev("perif3d:perfeito");
        } else if (S.sel) {
          var it = PER.filter(function (p) { return p.id === S.sel; })[0];
          h += '<h4 style="margin:12px 0 4px">' + it.n + '</h4><p>Este periférico é de…</p><div class="p3-classes">' + Object.keys(CLS).map(function (k) { return '<button type="button" data-c="' + k + '" style="border-color:' + CLS[k][1] + ";color:" + CLS[k][1] + '">' + CLS[k][0] + "</button>"; }).join("") + "</div>";
        } else h += '<p style="margin-top:10px">Toque num periférico da mesa (ou escolha na lista) e diga se ele é de <b>entrada</b>, de <b>saída</b> ou de <b>entrada e saída</b>.</p>';
        if (n < PER.length) h += '<div class="p3-bandeja" style="margin-top:12px">' + PER.filter(function (p) { return !S.cls[p.id]; }).map(function (p) { return '<button type="button" class="p3-peca' + (S.sel === p.id ? " sel" : "") + '" data-p="' + p.id + '">' + esc(p.n) + "</button>"; }).join("") + "</div>";
        painel.innerHTML = h;
        painel.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { escolhe(b.getAttribute("data-p")); }; });
        painel.querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () { responde(b.getAttribute("data-c")); }; });
        var rr = painel.querySelector("[data-r]"); if (rr) rr.onclick = function () { S.cls = {}; S.erros = 0; S.sel = null; S.log = []; st.sc.children.filter(function (o) { return o.geometry && o.geometry.type === "RingGeometry"; }).forEach(function (o) { st.sc.remove(o); }); desenha(); };
      }
      function escolhe(id) { if (S.cls[id]) return; S.sel = id; var gg = G[id]; var p = gg.getWorldPosition(new T.Vector3()); st.foco([p.x, p.y + 6, p.z], null, 0.95, 80); desenha(); var b = painel.querySelector("[data-c]"); if (b) b.focus(); }
      function responde(c) {
        var it = PER.filter(function (p) { return p.id === S.sel; })[0]; if (!it) return;
        if (c === it.c) {
          S.cls[it.id] = c; anel(it.id, new T.Color(CLS[c][1])); S.sel = null;
          st.aviso("<b>✓ " + esc(it.n) + ": " + CLS[c][0] + ".</b> " + it.e, "ok", 4200);
          desenha();
        } else {
          S.erros++;
          var PQ = { E: "de <b>entrada</b>, a informação teria de ir de você para o computador", S: "de <b>saída</b>, a informação teria de ir do computador para você", ES: "de <b>entrada e saída</b>, a informação teria de ir nos dois sentidos" };
          var nm = esc(it.n.toLowerCase());
          var dica = it.c === "ES" ? "Você acertou metade: esse sentido existe, mas o " + nm + " também faz o caminho contrário. Pense nos dois sentidos." :
            c === "ES" ? "O " + nm + " não faz os dois caminhos: a informação vai num sentido só. Qual?" :
            "Para ser " + PQ[c] + ". Olhe o " + nm + " de novo: o que ele recebe e o que ele entrega?";
          S.log.push({ t: esc(it.n), voce: CLS[c][0], certo: CLS[it.c][0], pq: it.e });
          st.aviso("<b>Não é " + CLS[c][0].toLowerCase() + ".</b> " + dica, "bad", 6000);
          desenha();
        }
      }
      st.onPick = function (m) { var id = m ? dono.get(m) : null; if (id) escolhe(id); };
      desenha();
    }).catch(function (e) { host.innerHTML = '<p class="instr">Não foi possível carregar a mesa 3D.</p>'; if (window.console) console.error(e); });
  });
})();
