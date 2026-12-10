/* Login, menu de disciplinas e progresso da turma \u2014 Prof. Eber Santana
 * Quem n\u00e3o fez login v\u00ea a tela de entrada, que ocupa a p\u00e1gina inteira. O site aparece depois do login.
 * O aluno escolhe a turma, toca no pr\u00f3prio nome e digita o PIN. O login vale em todos os materiais.
 * A lista de alunos fica na aba Turmas da planilha do professor (nunca neste reposit\u00f3rio).
 * Depois de entrar, o bot\u00e3o no canto vira o menu com as disciplinas do curso do aluno.
 * O progresso vai para a planilha do professor (App da Web definido em config.js).
 *
 * Para mudar quais disciplinas pertencem a cada curso, edite a lista CURSOS logo abaixo.
 * Para abrir uma p\u00e1gina sem login (ex.: modo professor), acrescente ?professor ao endere\u00e7o.
 *
 * Em uma p\u00e1gina de material, defina antes deste script:
 *   window.PROGRESSO_ID = "id-do-material";
 *   window.PROGRESSO_DADOS = () => ({ feitas, total, pontos, detalhe });
 * e chame window.progressoMudou() sempre que o aluno avan\u00e7ar.
 */
(function () {
  // O nome do curso aqui precisa ser igual \u00e0 coluna "curso" da aba Turmas da planilha.
  /* Disciplinas por curso conforme os PPCs (veja cursos-ppc.js). Ao publicar uma disciplina nova, inclua a pasta aqui. */
  var BASE_INT = "Integrado em Desenvolvimento de Sistemas", BASE_SUB = "Subsequente em Inform\u00e1tica";
  var D = {
    p1: ["Programa\u00e7\u00e3o 1", "programacao-1"], oc: ["Organiza\u00e7\u00e3o de Computadores", "organizacao-de-computadores"],
    so: ["Fundamentos de Sistemas Operacionais", "sistemas-operacionais"], ib: ["Inform\u00e1tica B\u00e1sica", "informatica-basica"],
    cs1: ["Constru\u00e7\u00e3o de Sites 1", "construcao-de-sites-1"], pw: ["Programa\u00e7\u00e3o Web (back-end)", "programacao-web"],
    bd: ["Banco de Dados", "banco-de-dados"], es: ["Engenharia de Software", "engenharia-de-software"],
    rc: ["Redes de Computadores", "redes-de-computadores"], pr: ["Projeto de Redes", "projeto-de-redes"],
    si: ["Seguran\u00e7a da Informa\u00e7\u00e3o", "seguranca-da-informacao"],
    pi: ["Projeto Integrador", "projeto-integrador"] };
  function L() { return Array.prototype.map.call(arguments, function (k) { return D[k]; }); }
  /* Disciplinas de cada turma conforme os ement\u00e1rios (Integrado: TDS-INT, Subsequente: INF-SUB).
     O nome do curso precisa come\u00e7ar com BASE_INT ou BASE_SUB e terminar com "\u00b7 1\u00ba ano" ou "\u00b7 1\u00ba per\u00edodo". */
  var CURSOS = [
    { nome: BASE_INT + " \u00b7 1\u00ba ano", disciplinas: L("cs1", "oc", "so", "ib") },
    { nome: BASE_INT + " \u00b7 2\u00ba ano", disciplinas: L("bd", "es", "pi") },
    { nome: BASE_INT + " \u00b7 3\u00ba ano", disciplinas: L("rc", "si", "pr", "pi") },
    { nome: BASE_SUB + " \u00b7 1\u00ba per\u00edodo", disciplinas: L("oc", "so", "ib") },
    { nome: BASE_SUB + " \u00b7 2\u00ba per\u00edodo", disciplinas: L("bd", "cs1") },
    { nome: BASE_SUB + " \u00b7 3\u00ba per\u00edodo", disciplinas: L("es") },
    { nome: BASE_SUB + " \u00b7 4\u00ba per\u00edodo", disciplinas: L("rc", "pr", "si", "pi") },
    /* turma do Subsequente sem per\u00edodo no nome: enxerga as disciplinas de todos os per\u00edodos */
    { nome: BASE_SUB, disciplinas: L("oc", "so", "ib", "bd", "cs1", "es", "rc", "pr", "si", "pi") },
    { nome: "T\u00e9cnico em Inform\u00e1tica", disciplinas: L("rc", "pr", "si", "so") }
  ];
  /* M\u00f3dulos comuns a todos os cursos: ficam ocultos at\u00e9 o professor liberar (painel > Liberar conte\u00fado). */
  var COMUNS = [["Eletrônica Básica 3D · Manutenção e Reparo", "eletronica-basica"], ["PyNetSec \u00b7 Python, Redes e Seguran\u00e7a", "pynetsec"], ["Programa\u00e7\u00e3o para Iniciantes \u00b7 Blockly + Python", "blocklypy"], ["ArduNet Lab \u00b7 Projeto de Redes com Arduino", "ardunet-lab"], ["Fundamentos para Sistemas de Informa\u00e7\u00e3o", "fundamentos-de-sistemas-de-informacao"], ["Mapas Mentais de TI", "mapas-mentais"], ["Cloud, DevOps e Containers", "cloud-devops-containers"], ["Governan\u00e7a, Gest\u00e3o e Projetos de TI", "governanca-gestao-projetos-ti"], ["LGPD, TI P\u00fablica e Contrata\u00e7\u00f5es", "lgpd-ti-publica-contratacoes"], ["IA e Tecnologias Emergentes", "ia-tecnologias-emergentes"], ["Algoritmos e L\u00f3gica com Python", "algoritmos-logica-python"], ["Laborat\u00f3rio 3D", "laboratorio-3d"], ["Recursos de aula", "recursos-de-aula"]];
  function ehComum(p) { for (var i = 0; i < COMUNS.length; i++) if (COMUNS[i][1] === p) return true; return false; }
  var NIVEIS = {}; NIVEIS[BASE_INT] = ["1\u00ba ano", "2\u00ba ano", "3\u00ba ano"]; NIVEIS[BASE_SUB] = ["1\u00ba per\u00edodo", "2\u00ba per\u00edodo", "3\u00ba per\u00edodo", "4\u00ba per\u00edodo"];
  function baseDe(t) { t = String(t || ""); return /integrado/i.test(t) ? BASE_INT : /subsequente|t[e\u00e9]cnico em inform/i.test(t) ? BASE_SUB : ""; }
  function nivelDe(t) { var m = /([1-4])\s*[\u00ba\u00b0o]?\s*(ano|per[i\u00ed]odo)/i.exec(String(t || "")); return m ? +m[1] : 0; }
  /* Dados para o painel do professor (professor.html carrega este arquivo com PORTAL_SO_DADOS = true). */
  window.PORTAL_DADOS = { cursos: CURSOS, comuns: COMUNS, niveis: NIVEIS, base: baseDe, nivel: nivelDe, BASE_INT: BASE_INT, BASE_SUB: BASE_SUB };
  if (window.PORTAL_SO_DADOS) return;
  var TKEY = "pt-ultima-turma", LKEY = "pt-turmas-v2";

  var URL_ = String(window.RANKING_URL || "").trim();
  var ID = window.PROGRESSO_ID || "";
  var DADOS = typeof window.PROGRESSO_DADOS === "function" ? window.PROGRESSO_DADOS : null;
  var PKEY = "perfil:aluno";
  var LIVRE = /[?&]professor\b/.test(location.search);
  var me = document.currentScript;
  var BASE = me && me.src ? me.src.replace(/[^\/]*$/, "") : "";
  var root = document.documentElement;

  function cursoDe(nome) { for (var i = 0; i < CURSOS.length; i++) if (CURSOS[i].nome === nome) return CURSOS[i]; return null; }
  /* Curso do aluno: pelo ano/per\u00edodo escrito no curso ou no nome da turma; sem isso, pelo nome exato do curso. */
  function cursoDoPerfil(p) {
    if (!p) return null;
    var b = baseDe(p.curso) || baseDe(p.turma), n = nivelDe(p.curso) || nivelDe(p.turma) || (b === BASE_SUB ? 1 : 0), c = null;
    if (b && n && NIVEIS[b][n - 1]) c = cursoDe(b + " \u00b7 " + NIVEIS[b][n - 1]);
    return c || cursoDe(p.curso) || (b ? cursoDe(b) : null);
  }
  function lerPerfil() {
    try { var p = JSON.parse(localStorage.getItem(PKEY) || "null"); return p && p.id && p.pin && p.nome ? p : null; } catch (e) { return null; }
  }
  var perfil = lerPerfil();

  if (!document.querySelector('link[href*="Barlow+Condensed"]')) {
    var fl = document.createElement("link");
    fl.rel = "stylesheet";
    fl.href = "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Source+Sans+3:wght@400;600&family=JetBrains+Mono:wght@400&display=swap";
    document.head.appendChild(fl);
  }

  var F = "'Source Sans 3','Segoe UI',system-ui,sans-serif", FD = "'Barlow Condensed','Arial Narrow',sans-serif", FM = "'JetBrains Mono',ui-monospace,monospace";
  var css = document.createElement("style");
  css.textContent =
    /* tela de entrada */
    "html.pt-gate,html.pt-gate body{overflow:hidden!important}" +
    "html.pt-gate body>*:not(.pt-screen){visibility:hidden!important}" +
    ".pt-screen{position:fixed;inset:0;z-index:10000;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);background:#EEF2F0;color:#0B1F3B;font:16px/1.55 " + F + ";overflow:auto;-webkit-font-smoothing:antialiased}" +
    ".pt-screen[hidden]{display:none}" +
    ".pt-screen :is(button,input,select,a,[tabindex]):focus-visible,.pt-menu a:focus-visible,.pt-fab:focus-visible{outline:3px solid #0B6BCB!important;outline-offset:2px}" +
    ".pt-hero{background:linear-gradient(150deg,#F2FBF4 0%,#E3F7E8 45%,#9BE8B6 78%,#3CCB6E 100%);color:#0F172A;padding:clamp(28px,6vw,72px);display:flex;flex-direction:column;justify-content:center;gap:18px;position:relative;overflow:hidden}" +
    ".pt-hero::after{content:'';position:absolute;right:-120px;bottom:-120px;width:360px;height:360px;border-radius:50%;border:56px solid rgba(255,255,255,.35);pointer-events:none}" +
    ".pt-eyebrow{font:12px/1.4 " + FM + ";letter-spacing:.12em;text-transform:uppercase;color:#0B5C2E;position:relative;z-index:1}.pt-logo{width:min(340px,80%);height:auto;position:relative;z-index:1}.pt-lema{font-size:clamp(18px,1.8vw,22px)!important;color:#1E293B!important;font-weight:600;line-height:1.35}.pt-ilus{width:min(520px,100%);height:auto;align-self:center;position:relative;z-index:1}" +
    ".pt-hero h1{margin:0;font:700 clamp(40px,6vw,68px)/1 " + FD + ";color:#fff;text-wrap:balance}" +
    ".pt-hero p{margin:0;max-width:44ch;color:#334155;font-size:17px;position:relative;z-index:1}" +
    ".pt-feats{position:relative;z-index:1;list-style:none;margin:8px 0 0;padding:0;display:grid;gap:12px;max-width:46ch}" +
    ".pt-feats li{display:flex;gap:12px;align-items:flex-start;color:#1E293B;font-weight:600}" +
    ".pt-feats b{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--pt-acc,#00A844);color:var(--pt-ink,#fff);font:700 14px/1 " + FM + "}" +
    ".pt-side{display:flex;align-items:center;justify-content:center;padding:clamp(20px,5vw,56px)}" +
    ".pt-card{width:100%;max-width:440px;background:#fff;border:1px solid #D5DBE3;border-radius:16px;padding:clamp(20px,4vw,32px);box-shadow:0 12px 40px rgba(21,33,43,.08)}" +
    ".pt-card h2{margin:0 0 4px;font:700 32px/1.1 " + FD + "}" +
    ".pt-card .pt-sub{margin:0 0 14px;color:#3F4F5B;font-size:15px}" +
    ".pt-card label{display:block;font-size:14px;font-weight:600;margin:12px 0 4px}" +
    ".pt-card input,.pt-card select{width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border-radius:10px;border:1px solid #B8C6CD;background:#fff;color:#0B1F3B;font:16px " + F + "}" +
    ".pt-card input,.pt-card select{margin-top:2px}.pt-card input:focus,.pt-card select:focus{outline:2px solid var(--pt-acc,#007A35);outline-offset:1px;border-color:var(--pt-acc,#007A35)}" +
    ".pt-step[hidden]{display:none}" +
    ".pt-list{display:grid;gap:8px;margin-top:6px;max-height:min(52vh,460px);overflow:auto;padding:2px}" +
    ".pt-nomes{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}" +
    ".pt-opt{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;min-height:52px;padding:10px 14px;border:1px solid #D5DBE3;border-radius:12px;background:#fff;color:#0B1F3B;font:600 16px/1.25 " + F + ";text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
    ".pt-opt[disabled]{opacity:.5;cursor:default}.pt-opt[hidden]{display:none}.pt-opt:hover,.pt-opt:focus-visible{border-color:var(--pt-acc,#007A35);outline:none;background:rgba(0,122,53,.06)}" +
    ".pt-opt small{font:400 13px/1.3 " + F + ";color:#5B6871}" +
    ".pt-back{border:0;background:none;padding:6px 0;margin:0 0 6px;color:#00662B;font:600 15px/1 " + F + ";cursor:pointer}" +
    ".pt-busca{margin-bottom:4px}" +
    ".pt-two{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}" +
    ".pt-go{width:100%;min-height:50px;margin-top:20px;border:0;border-radius:10px;background:var(--pt-acc,#007A35);color:var(--pt-ink,#fff);font:700 17px/1 " + F + ";cursor:pointer}" +
    ".pt-go:hover{background:#00662B}.pt-go:focus-visible{outline:3px solid #0B1F3B;outline-offset:2px}.pt-go[disabled]{opacity:.7;cursor:wait}" +
    ".pt-note{margin:12px 0 0;font-size:13px;color:#5B6871}" +
      ".pt-esqueci{display:block;margin:14px auto 0;padding:8px 12px;border:0;background:none;color:var(--pt-acc,#007A35);font:inherit;font-size:15px;font-weight:700;text-decoration:underline;cursor:pointer}.pt-esqueci:disabled{opacity:.5;cursor:default}" +
    ".pt-priv{margin:12px 0 0;font-size:14px}.pt-priv summary{cursor:pointer;font-weight:600;color:#00662B;min-height:24px}.pt-priv p{margin:8px 0 0;color:#3F4F5B;font-size:14px}" +
    ".pt-msg{margin-top:10px;font-size:14px}.pt-msg:empty{margin:0}" +
    ".pt-msg.bad{color:#B3261E}.pt-msg.good{color:#0B7A49}" +
    "@media (max-width:820px){.pt-screen{grid-template-columns:1fr;grid-template-rows:auto auto;align-content:start}.pt-hero{padding:28px 20px 26px;gap:10px;overflow:visible;flex-shrink:0}.pt-hero::after{display:none}.pt-hero h1{font-size:40px}.pt-hero p{font-size:15.5px}.pt-feats{display:none}.pt-ilus{display:none}.pt-logo{width:220px}.pt-side{padding:18px 16px 32px;align-items:flex-start}}" +
    "@media (max-width:380px){.pt-two{grid-template-columns:1fr}}" +
    /* bot\u00e3o e menu depois do login */
    ".pt-fab{position:fixed;right:16px;bottom:16px;z-index:9998;border:0;border-radius:999px;padding:12px 18px;font:600 15px/1.2 " + F + ";background:var(--pt-acc,#007A35);color:var(--pt-ink,#fff);box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;max-width:calc(100vw - 32px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
    ".pt-fab,.pt-box button,.pt-box a,.pt-go{-webkit-tap-highlight-color:transparent}" +
    ".pt-fab[hidden]{display:none}" +
    "@media (min-width:1025px){.pt-fab{height:36px;padding:0 14px;border-radius:10px;font-size:13px;display:inline-flex;align-items:center;box-shadow:0 1px 2px rgba(0,0,0,.12),0 6px 18px rgba(0,0,0,.14)}.pt-fab .pt-dot{width:7px;height:7px;margin-right:7px}}" +
    "@media (max-width:1024px){.pt-fab{bottom:calc(20px + env(safe-area-inset-bottom,0px))}}" +
    "html[data-a11y-pintar]{--pt-acc:var(--accent);--pt-ink:var(--accent-ink)}" +
    "html.pt-logado .a11y-ap-dock{display:none!important}html.pt-sem-fab .pt-fab{display:none!important}" +
    ".pt-fab:focus-visible{outline:3px solid #0B1F3B;outline-offset:2px}" +
    ".pt-fab .pt-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px;background:#7CF0B0;vertical-align:middle}" +
    ".pt-box{position:fixed;right:16px;bottom:72px;z-index:9999;width:min(380px,calc(100vw - 32px));max-height:calc(100vh - 100px);overflow:auto;border-radius:14px;padding:18px;font:15px/1.5 " + F + ";background:#fff;color:#0B1F3B;border:1px solid #D5DBE3;box-shadow:0 10px 30px rgba(0,0,0,.25);text-align:left}" +
    ".pt-box[hidden]{display:none}" +
    ".pt-box textarea{display:block;width:100%;box-sizing:border-box;min-height:88px;resize:vertical;padding:10px 12px;border:2px solid #8FA39A;border-radius:10px;background:#fff;color:#0B1F3B;font:15px/1.45 " + F + "}" +
    ".pt-box textarea:focus-visible{outline:3px solid #0B6BCB;outline-offset:2px}.pt-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    ".pt-close{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:10px;background:transparent;color:inherit;font:400 28px/1 " + F + ";cursor:pointer;opacity:.7}.pt-close:hover,.pt-close:focus-visible{opacity:1;background:rgba(127,127,127,.15);outline:none}" +
    ".pt-box h3{margin:0 0 4px;padding-right:40px;font:700 24px/1.1 " + FD + ";color:inherit}" +
    ".pt-box h4{margin:14px 0 6px;font:700 12px/1.2 " + FM + ";letter-spacing:.08em;text-transform:uppercase;color:#00662B}" +
    ".pt-box p{margin:0 0 10px;color:#3F4F5B;font-size:14px}" +
    ".pt-row{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}" +
    ".pt-btn{display:inline-flex;align-items:center;min-height:38px;border:1px solid var(--pt-acc,#007A35);background:var(--pt-acc,#007A35);color:var(--pt-ink,#fff);border-radius:8px;padding:0 14px;font:600 14px/1 " + F + ";cursor:pointer;text-decoration:none}" +
    ".pt-btn.sec{background:transparent;color:#00662B}" +
    ".pt-menu{display:grid;gap:6px;margin:0;padding:0;list-style:none}" +
    ".pt-menu a,.pt-menu button{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;min-height:44px;padding:0 12px;border:1px solid #D5DBE3;border-radius:10px;background:none;color:inherit;text-decoration:none;font:inherit;font-weight:600;cursor:pointer}.pt-atalhos{margin-top:14px}" +
    ".pt-menu a:hover,.pt-menu a:focus-visible{border-color:var(--pt-acc,#007A35);outline:none}" +
    ".pt-menu a[aria-current]{border-color:var(--pt-acc,#007A35);background:rgba(0,122,53,.08)}" +
    ".pt-menu a span{color:var(--pt-acc,#007A35)}" +
    ".pt-stat{font-family:" + FM + ";font-size:13px;color:#5B6871}" +
    ".pt-rank{margin:8px 0 0;padding:0;list-style:none;font-size:14px}" +
    ".pt-rank li{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px solid #E3E9E6}" +
    ".pt-rank li.me{font-weight:700}" +
    "@media (prefers-color-scheme:dark){" +
      ".pt-priv summary{color:var(--pt-acc,#3BE37A)}.pt-priv p{color:#B8C6CD}.pt-screen{background:#071225;color:#E4ECEF}.pt-hero{background:linear-gradient(150deg,#0F2A1F 0%,#0E3A27 50%,#0E6B3A 85%,#16A34A 100%);color:#F1F5F9}.pt-hero .pt-logo{content:url(" + BASE + "img/logo-hub-escuro.png)}.pt-lema{color:#E2E8F0!important}.pt-feats li{color:#E2E8F0}.pt-eyebrow{color:var(--pt-acc,#3BE37A)}" +
      ".pt-card{background:#0F1E36;border-color:#22324D;box-shadow:none}.pt-card .pt-sub{color:#B8C6CD}.pt-note{color:#8699A4}" +
      ".pt-card input,.pt-card select{background:#071225;color:#E4ECEF;border-color:#3A4C58}" +
      ".pt-opt{background:#071225;color:#E4ECEF;border-color:#22324D}.pt-opt small{color:#8699A4}.pt-back{color:var(--pt-acc,#3BE37A)}" +
      ".pt-box textarea{background:#071225;color:#E4ECEF;border-color:#5C7280}.pt-box{background:#0F1E36;color:#E4ECEF;border-color:#22324D}.pt-box p{color:#B8C6CD}.pt-box h4{color:var(--pt-acc,#3BE37A)}" +
      ".pt-btn.sec{color:var(--pt-acc,#3BE37A);border-color:var(--pt-acc,#3BE37A)}.pt-menu a,.pt-menu button{border-color:#22324D}.pt-menu a span,.pt-menu button span{color:var(--pt-acc,#3BE37A)}.pt-rank li{border-color:#22324D}" +
      ".pt-msg.bad{color:#FF8174}.pt-msg.good{color:#4FD899}.pt-esqueci{color:var(--pt-acc,#3BE37A)}}" +
    "@media print{.pt-fab,.pt-box,.pt-screen{display:none}}";
  document.head.appendChild(css);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function primeiroNome() { return perfil ? perfil.nome.trim().split(/\s+/)[0] : ""; }
  function dados() { return DADOS ? DADOS() : null; }
  function corpo(d) {
    return { aparelho: aparelhoGeral(), disciplina: ID || "portal", turma: perfil.turma, id: perfil.id, pin: perfil.pin, nome: perfil.nome, apelido: perfil.apelido,
      curso: perfil.curso, turno: perfil.turno, pontos: d.pontos, feitas: d.feitas, total: d.total, detalhe: d.detalhe || {} };
  }
  function avisar() { try { window.dispatchEvent(new CustomEvent("perfil:mudou", { detail: perfil })); } catch (e) {} }
  /* Restri\u00e7\u00e3o por turma: o aluno s\u00f3 abre as disciplinas do pr\u00f3prio curso. Recursos de aula e Laborat\u00f3rio 3D s\u00e3o de todos. */
  function todasDisc() {
    var m = {}; CURSOS.forEach(function (x) { x.disciplinas.forEach(function (d) { m[d[1]] = d; }); }); return m;
  }
  /* Disciplinas do aluno: a lista da turma (config.js) ou, se n\u00e3o houver, a do curso. */
  /* Visibilidade definida pelo professor no painel (aba "Liberar conte\u00fado"), guardada na planilha.
     Regras: { "pasta": "o" | "v" | "aaaa-mm-dd", "pasta#n": ... } (n = m\u00f3dulo de uma disciplina interativa).
     As regras da turma valem sobre as de "todas as turmas". Ficam em cache neste aparelho para funcionar sem internet. */
  var VKEY = "pt-visib";
  function lerVis() { try { var o = JSON.parse(localStorage.getItem(VKEY) || "null"); return o && perfil && o.turma === perfil.turma ? o.r || {} : null; } catch (e) { return null; } }
  var VIS = null;
  function regra(k) {
    if (LIVRE || !perfil) return "v";
    if (VIS === null) VIS = lerVis() || {};
    var v = VIS[k];
    if (v === undefined && /^ext-/.test(k)) return "o"; /* laborat\u00f3rios externos: ocultos at\u00e9 o professor liberar */
    if (v === undefined && k.indexOf("#") < 0 && ehComum(k) && k !== "laboratorio-3d" && k !== "eletronica-basica") return "o"; /* s\u00f3 a disciplina; m\u00f3dulo avulso (#n) herda dela */ /* Laborat\u00f3rios j\u00e1 nascem liberados */
    if (v === "o") return "o";
    if (/^\d{4}-\d{2}-\d{2}$/.test(v || "")) return dia() >= v ? "v" : v;
    return "v";
  }
  function dataBR(d) { return d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4); }
  /* Escopo do painel "Liberar conte\u00fado" por curso e per\u00edodo: c:int1..3 (Integrado) e c:sub1..4 (Subsequente). */
  function escopoCurso(p) {
    var b = baseDe(p.curso) || baseDe(p.turma), n = nivelDe(p.curso) || nivelDe(p.turma) || (b === BASE_SUB ? 1 : 0);
    return b && n ? "c:" + (b === BASE_INT ? "int" : "sub") + n : "";
  }
  function atualizarVis() {
    if (!URL_ || !perfil || LIVRE || navigator.onLine === false) return;
    var cl = escopoCurso(perfil), pega = function (t) { return fetch(URL_ + "?acao=visibilidade&turma=" + encodeURIComponent(t)).then(function (x) { return x.json(); }); };
    Promise.all([pega(perfil.turma), cl ? pega(cl).catch(function () { return null; }) : Promise.resolve(null)]).then(function (rs) {
      var j = rs[0], jc = rs[1];
      if (!j || !j.ok) return;
      /* ordem: todas as turmas < curso/per\u00edodo < turma */
      var m = {}, k; for (k in (j.todas || {})) m[k] = j.todas[k]; if (jc && jc.ok) for (k in (jc.turma || {})) m[k] = jc.turma[k]; for (k in (j.turma || {})) m[k] = j.turma[k];
      var antes = JSON.stringify(lerVis() || {}), agora = JSON.stringify(m);
      try { localStorage.setItem(VKEY, JSON.stringify({ turma: perfil.turma, r: m, ts: Date.now() })); } catch (e) {}
      VIS = m;
      if (antes !== agora) { avisar(); try { window.dispatchEvent(new CustomEvent("visib:mudou")); } catch (e) {} var bq = document.getElementById("pt-bloq"); if (bq) { bq.remove(); root.style.overflow = ""; } bloquear(); }
    }).catch(function () {});
  }
  function minhas() {
    var c = cursoDoPerfil(perfil); if (!c) return null;
    var o = window.DISCIPLINAS_POR_TURMA && window.DISCIPLINAS_POR_TURMA[perfil.turma];
    var l = c.disciplinas;
    if (o && o.length) { var t = todasDisc(); l = o.filter(function (f) { return t[f]; }).map(function (f) { return t[f]; }); }
    var tem = {}; l.forEach(function (d) { tem[d[1]] = 1; });
    var extras = []; var t = todasDisc(); for (var f in t) if (!tem[f] && !ehComum(f) && liberadaPeloProfessor(f)) extras.push(t[f]);
    var visto = {}; return l.concat(extras, comunsLiberados()).filter(function (d) { if (visto[d[1]]) return false; visto[d[1]] = 1; return regra(d[1]) !== "o"; });
  }
  /* Disciplina fora do ementário da turma que o professor marcou como "Visível" (ou com data já alcançada). */
  function liberadaPeloProfessor(p) {
    if (VIS === null) VIS = lerVis() || {};
    var v = VIS[p]; return v === "v" || (/^\d{4}-\d{2}-\d{2}$/.test(v || "") && dia() >= v);
  }
  /* M\u00f3dulos comuns que o professor liberou para esta turma. */
  function comunsLiberados() { return COMUNS.filter(function (d) { return regra(d[1]) !== "o"; }); }
  function permitida(pasta) {
    if (LIVRE || !perfil) return true;
    if (regra(pasta) === "o") return false;
    var ms = minhas(); if (!ms) return true;
    if (pasta === "office-visual-img") pasta = "informatica-basica";
    if (ehComum(pasta)) return true;
    if (!todasDisc()[pasta]) return true;
    return ms.some(function (d) { return d[1] === pasta; });
  }
  /* Libera\u00e7\u00e3o por data: devolve "dd/mm/aaaa" se a p\u00e1gina ainda n\u00e3o abriu, sen\u00e3o "". */
  function aindaFechada(rel) {
    if (LIVRE || !rel) return "";
    var pasta = rel.split("/")[0], rg = regra(pasta), mm = /^[^\/]+\/modulo-(\d+)\.html$/.exec(rel);
    if (rg !== "v" && rg !== "o") return dataBR(rg);
    if (mm) { var rm = regra(pasta + "#" + mm[1]); if (rm !== "v" && rm !== "o") return dataBR(rm); }
    var L = window.LIBERACAO || {}, d = L[rel] || L[pasta];
    if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d) || dia() >= d) return "";
    return d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4);
  }
  /* Estudo do aluno: \u00faltima p\u00e1gina aberta, sequ\u00eancia de dias e anota\u00e7\u00f5es (tudo guardado neste aparelho). */
  function uid() { return perfil ? perfil.id : "anon"; }
  function lerLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function gravarLS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function relAtual() { return BASE && location.href.indexOf(BASE) === 0 ? location.href.slice(BASE.length).split(/[?#]/)[0] : ""; }
  function dia(d) { var x = d || new Date(); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  function dias() { try { return JSON.parse(lerLS("pt-dias:" + uid()) || "[]") || []; } catch (e) { return []; } }
  function sequencia() {
    var ds = dias(), n = 0, d = new Date();
    if (ds.indexOf(dia(d)) < 0) d.setDate(d.getDate() - 1); /* ainda n\u00e3o estudou hoje: a sequ\u00eancia de ontem continua valendo */
    while (ds.indexOf(dia(d)) >= 0) { n++; d.setDate(d.getDate() - 1); }
    return { dias: n, hoje: ds.indexOf(dia()) >= 0, total: ds.length };
  }
  function ultima() { try { return JSON.parse(lerLS("pt-ultima:" + uid()) || "null"); } catch (e) { return null; } }
  function registrarVisita() {
    var rel = relAtual(); if (!perfil || !rel || rel.indexOf("/") < 1 || !permitida(pastaAtual())) return;
    var titulo = (document.title || rel).replace(/\s*[\u00b7|\u2013-]\s*(Ambientes de estudo|Prof\..*)$/, "");
    gravarLS("pt-ultima:" + uid(), JSON.stringify({ u: rel, t: titulo, ts: Date.now() }));
    var ds = dias(), h = dia();
    if (ds.indexOf(h) < 0) { ds.push(h); ds = ds.slice(-366); gravarLS("pt-dias:" + uid(), JSON.stringify(ds)); }
    var vs = visitas(), c = codigo(rel);
    if (vs.indexOf(c) < 0) { vs.push(c); gravarLS("pt-vis:" + uid(), JSON.stringify(vs.slice(-500))); }
  }
  /* C\u00f3digo curto e est\u00e1vel de uma p\u00e1gina ("redes-de-computadores/" = "redes-de-computadores/index.html"). */
  function codigo(rel) {
    rel = String(rel || "").split(/[?#]/)[0]; if (/\/$/.test(rel)) rel += "index.html";
    var h = 2166136261; for (var i = 0; i < rel.length; i++) { h ^= rel.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h.toString(36);
  }
  function visitas() { try { return JSON.parse(lerLS("pt-vis:" + uid()) || "[]") || []; } catch (e) { return []; } }
  /* Progresso de cada material com pontos (cache neste aparelho; o servidor completa em jornada()). */
  function materiais() {
    var o = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i), pre = "pt-mat:" + uid() + ":"; if (k && k.indexOf(pre) === 0) o[k.slice(pre.length)] = JSON.parse(localStorage.getItem(k)); } } catch (e) {}
    return o;
  }
  function guardarMat(id, m) {
    if (!id || !m) return; var k = "pt-mat:" + uid() + ":" + id, v = null;
    try { v = JSON.parse(lerLS(k) || "null"); } catch (e) {}
    if (!v || (m.f || 0) >= (v.f || 0) || (m.em || 0) > (v.em || 0)) gravarLS(k, JSON.stringify({ f: m.f || 0, t: m.t || 0, p: m.p || 0, em: m.em || Date.now() }));
  }
  /* Junta o que est\u00e1 neste aparelho com o que est\u00e1 na planilha (outros aparelhos) e devolve tudo. */
  /* Jogos da Trilha Rali neste aparelho: melhor resultado de cada sala (gravado pelos jogos em hub-jogos:<id>). */
  function jogos() { try { return (JSON.parse(lerLS("hub-jogos:" + uid()) || "null") || {}).salas || {}; } catch (e) { return {}; } }
  function guardarJogos(srv) {
    if (!srv || typeof srv !== "object") return; var sl = jogos(), mudou = false;
    Object.keys(srv).forEach(function (k) { var n = srv[k] || {}; if (!sl[k] || (n.xp || 0) > (sl[k].xp || 0)) { sl[k] = n; mudou = true; } });
    if (mudou) gravarLS("hub-jogos:" + uid(), JSON.stringify({ salas: sl }));
  }
  /* extra (opcional): { xp } com o XP total calculado na página Conquistas. */
  function jornada(extra) {
    var local = function (sync) { return { visitas: visitas(), dias: dias(), materiais: materiais(), jogos: jogos(), sync: sync }; };
    if (!URL_ || !perfil) return Promise.resolve(local("sem-conta"));
    if (navigator.onLine === false) return Promise.resolve(local("offline"));
    var c = { acao: "jornada", aparelho: aparelhoGeral(), turma: perfil.turma, id: perfil.id, pin: perfil.pin, visitas: visitas(), dias: dias(), jogos: jogos() };
    if (extra && isFinite(extra.xp)) c.xp = Math.max(0, Math.floor(extra.xp));
    return fetch(URL_, { method: "POST", body: JSON.stringify(c) }).then(function (r) { return r.json(); }).then(function (r) {
      var j = r && r.ok && r.jornada; if (!j) return local(r && r.ok ? "servidor-antigo" : "erro");
      var vs = visitas(); (j.visitas || []).forEach(function (x) { if (vs.indexOf(x) < 0) vs.push(x); }); gravarLS("pt-vis:" + uid(), JSON.stringify(vs.slice(-500)));
      var ds = dias(); (j.dias || []).forEach(function (x) { if (ds.indexOf(x) < 0) ds.push(x); }); ds.sort(); gravarLS("pt-dias:" + uid(), JSON.stringify(ds.slice(-366)));
      (j.materiais || []).forEach(function (m) { guardarMat(m.m, m); });
      guardarJogos(j.jogos);
      return local("ok");
    }).catch(function () { return local("erro"); });
  }
  function notaChave() { return "pt-nota:" + uid() + ":" + relAtual(); }
  /* Tipo de aparelho em linhas gerais (ex.: "Android \u00b7 Chrome"), s\u00f3 para o professor saber onde o aluno estuda. */
  function aparelhoGeral() {
    var u = navigator.userAgent || "", so = /iPad|iPhone|iPod/.test(u) ? "iOS" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac OS X|Macintosh/.test(u) ? (navigator.maxTouchPoints > 1 ? "iPadOS" : "Mac") : /CrOS/.test(u) ? "ChromeOS" : /Linux/.test(u) ? "Linux" : "Outro";
    var nav = /Edg\//.test(u) ? "Edge" : /OPR\/|Opera/.test(u) ? "Opera" : /SamsungBrowser/.test(u) ? "Samsung" : /Firefox|FxiOS/.test(u) ? "Firefox" : /Chrome|CriOS/.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : "Outro";
    return so + " \u00b7 " + nav;
  }
  function tela(titulo, texto) {
    var escuro = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
    var el = document.createElement("div"); el.id = "pt-bloq"; el.setAttribute("role", "alertdialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "pt-bloq-t");
    el.style.cssText = "position:fixed;inset:0;z-index:10001;display:grid;place-items:center;padding:24px;overflow:auto;background:" + (escuro ? "#071225" : "#EEF2F0") + ";color:" + (escuro ? "#E4ECEF" : "#0B1F3B") + ";font:16px/1.55 " + F;
    el.style.placeItems = "start center"; el.style.paddingTop = "0";
    var topo = '<header style="position:sticky;top:0;width:100vw;margin:0 -24px 12vh;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 24px;background:' + (escuro ? "#0F1E36" : "#FFFFFF") + ";border-bottom:1px solid " + (escuro ? "#22324D" : "#D5DBE3") + '">' +
      '<a href="' + esc(BASE) + '" aria-label="Trilha Rali HUB, p\u00e1gina inicial"><img src="' + esc(BASE + (escuro ? "img/logo-hub-escuro.png" : "img/logo-hub.png")) + '" alt="Trilha Rali HUB" width="120" height="40" style="display:block;height:40px;width:auto"></a>' +
      '<a href="' + esc(BASE) + '" style="font-weight:600;text-decoration:underline;color:' + (escuro ? "#E4ECEF" : "#0B1F3B") + '">Minhas disciplinas</a></header>';
    el.innerHTML = topo + '<div style="max-width:460px"><h1 id="pt-bloq-t" style="font:700 30px/1.15 ' + FD + ';margin:0 0 10px;color:inherit">' + titulo + "</h1>" +
      '<p style="margin:0 0 12px">' + texto + "</p>" +
      '<p style="margin:0 0 18px;font-size:14.5px;opacity:.85">Acha que isso \u00e9 um engano? Fale com o professor.</p>' +
      '<a href="' + esc(BASE + "index.html") + '" style="display:inline-block;padding:13px 20px;border-radius:10px;background:' + (escuro ? "var(--pt-acc,#6BAA68)" : "var(--pt-acc,#007A35)") + ";color:" + (escuro ? "#0B1F3B" : "#fff") + ';font-weight:600;text-decoration:none">Ir para as minhas disciplinas</a></div>';
    document.body.appendChild(el); root.style.overflow = "hidden";
    var lk = el.querySelector("div > a"); if (lk) lk.focus();
  }
  function bloquear() {
    var rel = relAtual(), pasta = pastaAtual();
    if (document.getElementById("pt-bloq")) return;
    if (regra(pasta) === "o") { tela("Ainda n\u00e3o liberada", "O professor ainda n\u00e3o liberou esta disciplina para a sua turma. Ela aparece nas suas disciplinas assim que for liberada."); return; }
    var mo = /^[^\/]+\/modulo-(\d+)\.html$/.exec(rel);
    if (mo && regra(pasta + "#" + mo[1]) === "o") { tela("M\u00f3dulo ainda n\u00e3o liberado", "O professor ainda n\u00e3o liberou este m\u00f3dulo para a sua turma. Continue pelos m\u00f3dulos liberados."); return; }
    if (!permitida(pasta)) { tela("Esta disciplina \u00e9 de outra turma", "Voc\u00ea est\u00e1 em <b>" + esc(perfil.curso) + "</b>. Voc\u00ea tem acesso \u00e0s disciplinas da sua turma e aos m\u00f3dulos que o professor liberar."); return; }
    var d = aindaFechada(rel);
    if (d) tela("Ainda n\u00e3o est\u00e1 dispon\u00edvel", "Este material abre em <b>" + d + "</b>. Volte nessa data para estudar.");
  }
  /* Endereço de cada pasta; ambientes externos ao portal têm o seu. */
  var EXTERNOS = { pynetsec: "../PyNetSec/", blocklypy: "../BlocklyPy/", "ardunet-lab": "../ArduNet-Lab/", "eletronica-basica": "laboratorio-3d/eletronica-basica/" };
  function urlPasta(p) { return BASE + (EXTERNOS[p] || p + "/"); }
  function pastaAtual() {
    if (window.PORTAL_PASTA) return String(window.PORTAL_PASTA); /* ambiente fora da pasta do portal (ex.: PyNetSec) */
    if (!BASE || location.href.indexOf(BASE) !== 0) return "";
    return location.href.slice(BASE.length).split(/[\/?#]/)[0];
  }
  /* Fila de envio: sem internet, o progresso fica guardado (um item por disciplina, sempre o mais recente)
     e \u00e9 enviado sozinho quando a conex\u00e3o volta. */
  var FILA = "pt-fila";
  function lerFila() { try { return JSON.parse(localStorage.getItem(FILA) || "{}") || {}; } catch (e) { return {}; } }
  function tamFila() { return Object.keys(lerFila()).length; }
  function avisaFila(enviado) { try { window.dispatchEvent(new CustomEvent("pt:fila", { detail: { n: tamFila(), enviado: !!enviado } })); } catch (e) {} }
  function guardarNaFila(c) {
    try { var f = lerFila(); f[c.id + "|" + c.disciplina] = c; localStorage.setItem(FILA, JSON.stringify(f)); } catch (e) {}
    avisaFila(false);
  }
  function esvaziarFila() {
    if (!URL_ || navigator.onLine === false) return Promise.resolve();
    var f = lerFila(), chaves = Object.keys(f);
    return Promise.all(chaves.map(function (k) {
      return fetch(URL_, { method: "POST", body: JSON.stringify(f[k]) }).then(function (r) { return r.json(); }).then(function (r) {
        if (r && (r.ok || /n\u00e3o encontrado|PIN errado|bloquead/i.test(r.erro || ""))) {
          var g = lerFila(); delete g[k]; try { localStorage.setItem(FILA, JSON.stringify(g)); } catch (e) {}
          return !!r.ok;
        }
        return false;
      }).catch(function () { return false; });
    })).then(function (rs) {
      if (chaves.length) avisaFila(tamFila() === 0 && rs.some(Boolean));
    });
  }
  window.PT_FILA = { n: tamFila, enviarAgora: function () { return (DADOS && perfil ? enviar(dados()) : Promise.resolve()).then(esvaziarFila); } };
  function enviar(d) {
    if (perfil && d && ID) guardarMat(ID, { f: d.feitas, t: d.total, p: d.pontos, em: Date.now() });
    if (!URL_ || !perfil || !d) return Promise.resolve({ ok: false, erro: "sem configura\u00e7\u00e3o" });
    var c = corpo(d);
    if (navigator.onLine === false) { guardarNaFila(c); return Promise.resolve({ ok: false, offline: true, erro: "Sem internet. Seu progresso est\u00e1 salvo e ser\u00e1 enviado quando a conex\u00e3o voltar." }); }
    return fetch(URL_, { method: "POST", body: JSON.stringify(c) })
      .then(function (r) { return r.json(); })
      .catch(function () { guardarNaFila(c); return { ok: false, offline: true, erro: "Sem conex\u00e3o. Seu progresso est\u00e1 salvo e ser\u00e1 enviado quando a internet voltar." }; });
  }
  window.addEventListener("online", esvaziarFila);

  /* ---------- tela de entrada ---------- */
  var screen = document.createElement("div");
  screen.className = "pt-screen";
  screen.hidden = true;
  screen.setAttribute("role", "dialog");
  screen.setAttribute("aria-modal", "true");
  screen.setAttribute("aria-labelledby", "pt-title");
  screen.innerHTML =
    '<section class="pt-hero">' +
      '<img class="pt-logo" src="' + BASE + 'img/logo-hub.png" alt="Trilha Rali HUB" width="520" height="172">' +
      '<p class="pt-lema">Aprenda, pratique e evolua com desafios gamificados de tecnologia.</p>' +
      '<ul class="pt-feats">' +
        "<li><b>01</b><span>Disciplinas com laborat\u00f3rios visuais, simuladores, flashcards e PBL.</span></li>" +
        "<li><b>02</b><span>Jogos e desafios: Rali NFC, CTF, Cruzada, Desvendando e Quem sou eu?.</span></li>" +
        "<li><b>03</b><span>Seu progresso fica salvo e conta pontos no ranking da turma.</span></li>" +
      "</ul>" +
      '<img class="pt-ilus" src="' + BASE + 'img/hub-hero.webp" alt="" width="900" height="458">' +
      '<span class="pt-eyebrow">Prof. Eber Santana \u00b7 IFS Campus Tobias Barreto</span>' +
    "</section>" +
    '<section class="pt-side"><div class="pt-card">' +
      '<div class="pt-step" data-step="1">' +
        '<button class="pt-back pt-back1" type="button" hidden>\u2190 Voltar</button>' +
        '<h2 id="pt-title">Entrar</h2>' +
        '<p class="pt-sub pt-sub1">Escolha o seu curso.</p>' +
        '<div class="pt-list pt-turmas"></div>' +
        '<div class="pt-msg" role="status" aria-live="polite"></div>' +
        '<p class="pt-note">Primeira vez? Veja o <a href="' + esc(BASE + "como-usar.html") + '">Como usar o portal</a>.</p>' +
        '<p class="pt-note">S\u00f3 quer jogar? <a href="https://ebersantana.github.io/TrilhaRali/">Ir para os Jogos</a> \u00b7 <a href="' + esc(BASE + "professor.html") + '">\u00c1rea do professor</a></p>' +
        '<details class="pt-priv"><summary>Como seus dados s\u00e3o usados</summary><p>Guardamos o seu nome, a sua turma, o seu PIN, o seu progresso e pontos, o dia do \u00faltimo acesso e o tipo de aparelho (por exemplo, \u201cAndroid \u00b7 Chrome\u201d). Isso serve s\u00f3 para o professor acompanhar a sua aprendizagem e montar o ranking, que mostra apenas o primeiro nome e a inicial do sobrenome.</p><p>Nada \u00e9 vendido ou compartilhado, e n\u00e3o usamos an\u00fancios nem rastreadores. Voc\u00ea pode pedir ao professor para ver, corrigir ou apagar os seus dados (LGPD, Lei n\u00ba 13.709/2018).</p></details>' +
      "</div>" +
      '<div class="pt-step" data-step="2" hidden>' +
        '<button class="pt-back" type="button" data-volta="1">\u2190 Trocar turma</button>' +
        "<h2>Quem \u00e9 voc\u00ea?</h2>" +
        '<p class="pt-sub pt-turma-nome"></p>' +
        '<input class="pt-busca" type="search" placeholder="Procurar o seu nome" aria-label="Procurar o seu nome" autocomplete="off" hidden>' +
        '<div class="pt-list pt-nomes"></div>' +
        '<div class="pt-msg" role="status" aria-live="polite"></div>' +
        '<p class="pt-note">N\u00e3o achou o seu nome? Fale com o professor. <a href="' + esc(BASE + "como-usar.html") + '">Como usar o portal</a></p>' +
      "</div>" +
      '<form class="pt-step" data-step="3" novalidate hidden>' +
        '<button class="pt-back" type="button" data-volta="2">\u2190 N\u00e3o sou eu</button>' +
        '<h2 class="pt-ola"></h2>' +
        '<p class="pt-sub pt-pin-dica"></p>' +
        '<label for="pt-p">PIN de 4 n\u00fameros</label><input id="pt-p" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off">' +
        '<div class="pt-p2" hidden><label for="pt-p2">Repita o PIN</label><input id="pt-p2" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off"></div>' +
        '<button class="pt-go" type="submit">Entrar</button>' +
        '<div class="pt-msg" role="status" aria-live="polite"></div>' +
        '<p class="pt-note pt-pin-nota"></p>' +
        '<button class="pt-esqueci" type="button" hidden>Esqueci o PIN</button>' +
      "</form>" +
    "</div></section>";
  document.body.appendChild(screen);
  var passo = 1, turmaSel = null, alunoSel = null, turmasCache = null, autoFeito = false;
  function q(sel) { return screen.querySelector(sel); }
  function gmsg(t, cl) { var m = screen.querySelector('.pt-step[data-step="' + passo + '"] .pt-msg'); if (m) { m.textContent = t || ""; m.className = "pt-msg " + (cl || ""); } }
  function irPara(n) {
    passo = n;
    Array.prototype.forEach.call(screen.querySelectorAll(".pt-step"), function (el) { el.hidden = +el.getAttribute("data-step") !== n; });
    screen.scrollTop = 0;
    gmsg("");
  }
  function getJSON(params) {
    return fetch(URL_ + (URL_.indexOf("?") >= 0 ? "&" : "?") + params).then(function (r) { return r.json(); });
  }
  function opcao(html, onClick) {
    var b = document.createElement("button"); b.type = "button"; b.className = "pt-opt"; b.innerHTML = html; b.onclick = onClick; return b;
  }
  function carregarTurmas() {
    var box1 = q(".pt-turmas");
    if (!URL_) { box1.innerHTML = ""; gmsg("O portal ainda n\u00e3o est\u00e1 ligado \u00e0 planilha da turma. Avise o professor.", "bad"); return; }
    var guardadas = null;
    if (!turmasCache) { try { guardadas = JSON.parse(localStorage.getItem(LKEY) || "null"); } catch (e) {} }
    if (turmasCache || (guardadas && guardadas.length)) desenharTurmas({ ok: true, turmas: turmasCache || guardadas });
    else box1.innerHTML = '<p class="pt-note">Carregando turmas\u2026</p>';
    if (turmasCache) return;
    getJSON("acao=turmas").then(function (r) {
      if (!r.ok || !r.turmas) throw 0;
      try { localStorage.setItem(LKEY, JSON.stringify(r.turmas)); } catch (e) {}
      var mudou = JSON.stringify(r.turmas) !== JSON.stringify(guardadas);
      turmasCache = r.turmas;
      if (turmaSel) r.turmas.forEach(function (t) { if (t.turma === turmaSel.turma) turmaSel.lista = t.lista; });
      if (passo === 1 && (mudou || !guardadas)) desenharTurmas(r);
      else if (passo === 2 && mudou && turmaSel) desenharNomes(turmaSel);
    }).catch(function () {
      if (guardadas && guardadas.length) return;
      box1.innerHTML = "";
      var b = opcao("<b>Tentar de novo</b><small>N\u00e3o foi poss\u00edvel carregar as turmas. Confira a internet.</small>", carregarTurmas);
      box1.appendChild(b);
    });
  }
  /* Entrada em tr\u00eas toques: curso, depois ano/per\u00edodo, depois a turma (a lista vem da planilha). */
  var nav = { curso: "", nivel: 0 }, listaTurmas = [];
  function classe(t) { return { base: baseDe(t.curso) || baseDe(t.turma) || "", n: nivelDe(t.curso) || nivelDe(t.turma) || (baseDe(t.curso) === BASE_SUB || baseDe(t.turma) === BASE_SUB ? 1 : 0) }; }
  function opcaoTurma(t) { return opcao("<b>" + esc(t.turma) + "</b><small>" + esc(t.curso) + (t.turno ? " \u00b7 " + esc(t.turno) : "") + "</small>", function () { nav.nivel = 0; escolherTurma(t); }); }
  function desenharTurmas(r) {
    listaTurmas = r.turmas || [];
    if (!listaTurmas.length) { q(".pt-turmas").innerHTML = ""; gmsg("Nenhuma turma cadastrada ainda. Avise o professor.", "bad"); return; }
    autoFeito = true;
    desenharEscolha();
  }
  function desenharEscolha() {
    var box1 = q(".pt-turmas"), sub = q(".pt-sub1"), voltar = q(".pt-back1");
    box1.innerHTML = "";
    var cl = listaTurmas.map(function (t) { return { t: t, c: classe(t) }; });
    voltar.hidden = !nav.curso;
    voltar.onclick = function () { if (nav.nivel) nav.nivel = 0; else nav.curso = ""; desenharEscolha(); };
    if (!nav.curso) {
      sub.textContent = "Escolha o seu curso.";
      [BASE_INT, BASE_SUB].forEach(function (b) {
        var n = cl.filter(function (x) { return x.c.base === b; }).length;
        box1.appendChild(opcao("<b>" + esc(b) + "</b><small>" + (b === BASE_INT ? "1\u00ba, 2\u00ba e 3\u00ba ano" : "1\u00ba ao 4\u00ba per\u00edodo") + "</small>", function () { nav.curso = b; desenharEscolha(); }));
      });
      var outras = cl.filter(function (x) { return !x.c.base; });
      if (outras.length) box1.appendChild(opcao("<b>Outras turmas</b><small>" + outras.length + " turma(s)</small>", function () { nav.curso = "outras"; desenharEscolha(); }));
      return;
    }
    if (nav.curso === "outras") {
      sub.textContent = "Escolha a sua turma.";
      cl.filter(function (x) { return !x.c.base; }).forEach(function (x) { box1.appendChild(opcaoTurma(x.t)); });
      return;
    }
    var daBase = cl.filter(function (x) { return x.c.base === nav.curso; });
    if (!nav.nivel) {
      sub.textContent = nav.curso === BASE_INT ? "Escolha o seu ano." : "Escolha o seu per\u00edodo.";
      NIVEIS[nav.curso].forEach(function (rot, i) {
        var n = daBase.filter(function (x) { return x.c.n === i + 1; }).length;
        var b = opcao("<b>" + esc(rot) + "</b><small>" + esc(nav.curso) + (n ? "" : " \u00b7 sem turma cadastrada") + "</small>", function () {
          var ts = daBase.filter(function (x) { return x.c.n === i + 1; });
          if (ts.length === 1) { escolherTurma(ts[0].t); return; }
          nav.nivel = i + 1; desenharEscolha();
        });
        if (!n) { b.disabled = true; b.onclick = null; }
        box1.appendChild(b);
      });
      return;
    }
    sub.textContent = "Escolha a sua turma.";
    daBase.filter(function (x) { return nav.nivel === -1 ? !x.c.n : x.c.n === nav.nivel; }).forEach(function (x) { box1.appendChild(opcaoTurma(x.t)); });
  }
  function escolherTurma(t) {
    turmaSel = t;
    try { localStorage.setItem(TKEY, t.turma); } catch (e) {}
    irPara(2);
    q(".pt-turma-nome").textContent = t.turma;
    var lista = q(".pt-nomes"), busca = q(".pt-busca");
    busca.value = ""; busca.hidden = true;
    if (t.lista) return desenharNomes(t);
    lista.innerHTML = '<p class="pt-note">Carregando nomes\u2026</p>';
    getJSON("acao=alunos&turma=" + encodeURIComponent(t.turma)).then(function (r) {
      if (!r.ok || !r.alunos) throw 0;
      t.lista = r.alunos; desenharNomes(t);
    }).catch(function () {
      lista.innerHTML = "";
      lista.appendChild(opcao("<b>Tentar de novo</b><small>N\u00e3o foi poss\u00edvel carregar os nomes. Confira a internet.</small>", function () { escolherTurma(t); }));
    });
  }
  function desenharNomes(t) {
    var lista = q(".pt-nomes"), busca = q(".pt-busca");
    lista.innerHTML = "";
    if (!t.lista.length) { lista.innerHTML = '<p class="pt-note">Nenhum aluno cadastrado nesta turma ainda. Avise o professor.</p>'; busca.hidden = true; return; }
    t.lista.forEach(function (a) {
      var b = opcao("<b>" + esc(a.nome) + "</b>", function () { escolherAluno(a); });
      b.setAttribute("data-nome", a.nome.toLowerCase());
      lista.appendChild(b);
    });
    busca.hidden = t.lista.length <= 12;
    if (busca.value) busca.dispatchEvent(new Event("input"));
  }
  function semAcento(s) { return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s; }
  q(".pt-busca").addEventListener("input", function () {
    var v = semAcento(this.value.trim().toLowerCase());
    Array.prototype.forEach.call(q(".pt-nomes").children, function (b) { b.hidden = v && semAcento(b.getAttribute("data-nome") || "").indexOf(v) < 0; });
  });
  function escolherAluno(a) {
    alunoSel = a;
    irPara(3);
    q(".pt-ola").textContent = "Ol\u00e1, " + a.nome.split(" ")[0] + "!";
    q("#pt-p").value = ""; q("#pt-p2").value = "";
    q(".pt-p2").hidden = a.temPin;
    q(".pt-pin-dica").textContent = a.temPin ? "Digite o seu PIN para entrar." : "\u00c9 o seu primeiro acesso. Crie um PIN de 4 n\u00fameros e guarde: voc\u00ea vai usar sempre para entrar.";
    q(".pt-go").textContent = a.temPin ? "Entrar" : "Criar PIN e entrar";
    q(".pt-pin-nota").textContent = a.temPin ? "" : "N\u00e3o use datas f\u00e1ceis, como o seu anivers\u00e1rio.";
    q(".pt-pin-nota").hidden = a.temPin; q(".pt-esqueci").hidden = !a.temPin; q(".pt-esqueci").disabled = false;
    if (matchMedia("(pointer: fine)").matches) setTimeout(function () { q("#pt-p").focus({ preventScroll: true }); }, 30);
  }
  /* Esqueci o PIN: o pedido vai para o painel do professor, que zera o PIN; depois o aluno cria um novo aqui. */
  q(".pt-esqueci").onclick = function () {
    var b = this; if (!alunoSel || !turmaSel) return;
    b.disabled = true; gmsg("Enviando o pedido\u2026");
    fetch(URL_, { method: "POST", body: JSON.stringify({ acao: "pedirPin", turma: turmaSel.turma, id: alunoSel.id }) })
      .then(function (r) { return r.json(); }).catch(function () { return { ok: false, erro: "Sem conex\u00e3o com a internet. Tente de novo." }; })
      .then(function (r) {
        if (r && r.ok && r.semPin) { alunoSel.temPin = false; escolherAluno(alunoSel); return gmsg("Seu PIN j\u00e1 foi liberado. Crie um PIN novo: digite duas vezes.", "good"); }
        if (!r || !r.ok) { b.disabled = false; return gmsg(/desconhecid|servidor/i.test((r && r.erro) || "") || !r ? "Pe\u00e7a ao professor para liberar um PIN novo." : r.erro, "bad"); }
        gmsg("Pedido enviado ao professor. Quando ele liberar, volte aqui, toque no seu nome e crie um PIN novo.", "good");
      });
  };
  Array.prototype.forEach.call(screen.querySelectorAll(".pt-back"), function (b) {
    b.onclick = function () { var n = +b.getAttribute("data-volta"); if (n === 1) { turmaSel = null; nav.nivel = 0; irPara(1); carregarTurmas(); } else irPara(n); };
  });

  function setInert(on) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el === screen) return;
      if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert");
    });
  }
  function mostrarEntrada() {
    root.classList.add("pt-gate");
    screen.hidden = false;
    fab.hidden = true; box.hidden = true;
    root.classList.remove("pt-logado");
    setInert(true);
    turmaSel = null; alunoSel = null;
    irPara(1);
    carregarTurmas();
  }
  function esconderEntrada() {
    root.classList.remove("pt-gate");
    screen.hidden = true;
    setInert(false);
    fab.hidden = false;
    /* Menu \u00fanico: logado, os ajustes de apar\u00eancia ficam dentro deste menu (sem um segundo bal\u00e3o flutuante). */
    root.classList.add("pt-logado");
    if (window.PORTAL_SEM_FAB) root.classList.add("pt-sem-fab");
  }

  q('form.pt-step').addEventListener("submit", function (ev) {
    ev.preventDefault();
    var p = q("#pt-p").value.trim(), p2 = q("#pt-p2").value.trim();
    if (!/^\d{4}$/.test(p)) { gmsg("O PIN precisa ter 4 n\u00fameros.", "bad"); q("#pt-p").focus(); return; }
    if (!alunoSel.temPin && p !== p2) { gmsg("Os dois PINs n\u00e3o s\u00e3o iguais. Digite de novo.", "bad"); q("#pt-p2").focus(); return; }
    var btn = q(".pt-go"), txt = btn.textContent;
    btn.disabled = true; btn.textContent = "Entrando\u2026"; gmsg("");
    fetch(URL_, { method: "POST", body: JSON.stringify({ aparelho: aparelhoGeral(), acao: "entrar", turma: turmaSel.turma, id: alunoSel.id, pin: p, criarPin: !alunoSel.temPin }) })
      .then(function (r) { return r.json(); })
      .catch(function () { return { ok: false, erro: "Sem conex\u00e3o com a internet. Tente de novo." }; })
      .then(function (r) {
        btn.disabled = false; btn.textContent = txt;
        if (!r.ok || !r.perfil) {
          q("#pt-p").value = ""; q("#pt-p2").value = "";
          turmasCache = null; try { localStorage.removeItem(LKEY); } catch (e) {}
          if (/n\u00e3o tem PIN/.test(r.erro || "") && alunoSel.temPin) { alunoSel.temPin = false; escolherAluno(alunoSel); return gmsg("Crie um PIN novo: digite duas vezes.", "bad"); }
          return gmsg(r.erro || "N\u00e3o foi poss\u00edvel entrar.", "bad");
        }
        perfil = r.perfil; perfil.pin = p;
        try { localStorage.setItem(PKEY, JSON.stringify(perfil)); } catch (err) {}
        try { sessionStorage.setItem("pt-sync", perfil.id); } catch (err) {}
        if (window.A11Y_AP) window.A11Y_AP.recarregar();
        if (DADOS) enviar(dados());
        VIS = null; paintFab(); esconderEntrada(); avisar(); atualizarVis();
      });
  });

  /* ---------- bot\u00e3o e menu depois do login ---------- */
  var fab = document.createElement("button");
  fab.className = "pt-fab";
  fab.type = "button";
  fab.hidden = true;
  fab.setAttribute("aria-expanded", "false");
  fab.setAttribute("aria-controls", "pt-box");
  var box = document.createElement("div");
  box.className = "pt-box";
  box.id = "pt-box";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Minhas disciplinas");
  document.body.appendChild(box);
  document.body.appendChild(fab);

  function paintFab() {
    fab.innerHTML = '<span class="pt-dot" aria-hidden="true"></span>Minhas disciplinas';
    fab.setAttribute("aria-label", "Minhas disciplinas, " + primeiroNome());
  }
  function bmsg(t, cl) { var m = box.querySelector(".pt-msg"); if (m) { m.textContent = t; m.className = "pt-msg " + (cl || ""); } }

  /* Curso e turma costumam dizer a mesma coisa (ex.: "Integrado em Desenvolvimento de Sistemas \u00b7 1\u00ba ano" e "Integrado Des. Sistemas \u00b7 1\u00ba ano"). Mostra s\u00f3 uma vez. */
  function linhaPerfil() {
    var c = String(perfil.curso || ""), t = String(perfil.turma || ""), u = String(perfil.turno || "");
    var igual = !c || !t || c.toLowerCase() === t.toLowerCase() || (baseDe(c) && baseDe(c) === baseDe(t) && nivelDe(c) && nivelDe(c) === nivelDe(t));
    var l1 = esc(c || t);
    return igual ? l1 + (u ? " \u00b7 " + esc(u) : "") : l1 + "<br>" + esc(t) + (u ? " \u00b7 " + esc(u) : "");
  }

  function painel() {
    var d = dados(), c = cursoDoPerfil(perfil) ? { disciplinas: (minhas() || cursoDoPerfil(perfil).disciplinas).filter(function (x) { return !ehComum(x[1]); }) } : { disciplinas: [].concat.apply([], CURSOS.map(function (x) { return x.disciplinas; })).filter(function (x, i, a) { return a.map(function (y) { return y[1]; }).indexOf(x[1]) === i; }) }, atual = pastaAtual();
    box.innerHTML =
      '<button class="pt-close" id="pt-x" type="button" aria-label="Fechar">\u00d7</button>' +
      "<h3>Ol\u00e1, " + esc(primeiroNome()) + "</h3>" +
      '<p class="pt-stat">' + linhaPerfil() + "</p>" +
      "<h4>Suas disciplinas</h4>" +
      '<ul class="pt-menu">' + c.disciplinas.map(function (x) {
        return '<li><a href="' + esc(urlPasta(x[1])) + '"' + (atual === x[1] ? ' aria-current="page"' : "") + ">" + esc(x[0]) + "<span>\u2192</span></a></li>";
      }).join("") + "</ul>" +
      (relAtual().indexOf("/") > 0 ? '<h4>Minhas anota\u00e7\u00f5es desta p\u00e1gina</h4><label for="pt-nota" class="pt-sr">Anota\u00e7\u00f5es desta p\u00e1gina</label><textarea id="pt-nota" rows="4" placeholder="Escreva aqui o que quiser lembrar."></textarea><p class="pt-note" id="pt-nota-st">Fica salvo s\u00f3 neste aparelho, tamb\u00e9m sem internet.</p>' : "") +
      (comunsLiberados().length ? "<h4>Liberados pelo professor</h4>" : "") +
      '<ul class="pt-menu">' + comunsLiberados().map(function (x) {
        return '<li><a href="' + esc(urlPasta(x[1])) + '"' + (atual === x[1] ? ' aria-current="page"' : "") + ">" + esc(x[0]) + "<span>\u2192</span></a></li>";
      }).join("") + "</ul>" +
      (d ? "<h4>Este material</h4>" + '<p class="pt-stat">' + d.feitas + " de " + d.total + " feitas \u00b7 " + d.pontos + " pontos</p>" +
        (URL_ ? "<p>O progresso \u00e9 enviado sozinho enquanto voc\u00ea estuda.</p>" : "<p>O envio para o professor ainda n\u00e3o foi ativado. Seu progresso fica salvo neste aparelho.</p>") : "") +
      '<ul class="pt-menu pt-atalhos"><li><a href="' + esc(BASE + "#conquistas") + '">Conquistas e ranking<span>\u2192</span></a></li>' +
      (window.A11Y_AP ? '<li><button type="button" id="pt-ap">Apar\u00eancia e acessibilidade<span>\u2192</span></button></li>' : "") + "</ul>" +
      '<div class="pt-row">' + (d && URL_ ? '<button class="pt-btn" id="pt-s" type="button">Enviar agora</button>' : "") +
      '<a class="pt-btn sec" href="' + esc(BASE) + '">P\u00e1gina inicial</a>' +
      '<button class="pt-btn sec" id="pt-out" type="button">Sair</button></div>' +
      '<div class="pt-msg" role="status"></div>' + (d && URL_ ? '<ol class="pt-rank" aria-label="Ranking da turma"></ol>' : "");
    box.querySelector("#pt-x").onclick = fechar;
    var ap = box.querySelector("#pt-ap"); if (ap) ap.onclick = function () { fechar(); window.A11Y_AP.abrir(); };
    var nt = box.querySelector("#pt-nota"), nst = box.querySelector("#pt-nota-st"), tn = null;
    if (nt) {
      nt.value = lerLS(notaChave()) || "";
      nt.oninput = function () { clearTimeout(tn); tn = setTimeout(function () { gravarLS(notaChave(), nt.value); if (nst) nst.textContent = "Salvo neste aparelho."; }, 400); };
    }
    var s = box.querySelector("#pt-s");
    if (s) s.onclick = function () { bmsg("Enviando\u2026"); enviar(dados()).then(function (r) { bmsg(r.ok ? "Progresso salvo." : r.erro || "Falha no envio.", r.ok ? "good" : "bad"); if (r.ok) ranking(); }); };
    box.querySelector("#pt-out").onclick = function () {
      perfil = null; VIS = null; try { localStorage.removeItem(PKEY); } catch (e) {}
      if (window.A11Y_AP) window.A11Y_AP.recarregar();
      fechar(); avisar(); mostrarEntrada();
    };
    ranking();
  }

  function ranking() {
    var ol = box.querySelector(".pt-rank");
    if (!ol || !URL_ || !perfil) return;
    fetch(URL_ + (URL_.indexOf("?") >= 0 ? "&" : "?") + "disciplina=" + encodeURIComponent(ID) + "&turma=" + encodeURIComponent(perfil.turma))
      .then(function (r) { return r.json(); })
      .then(function (v) {
        if (!v.ok || !v.lista || !v.lista.length) return;
        ol.innerHTML = v.lista.slice(0, 15).map(function (x, i) {
          var eu = String(x.apelido).toLowerCase() === perfil.apelido.toLowerCase();
          return '<li class="' + (eu ? "me" : "") + '"><span>' + (i + 1) + "\u00ba " + esc(x.apelido) + "</span><span>" + x.pontos + " pts</span></li>";
        }).join("");
        ol.insertAdjacentHTML("beforebegin", "<h4>Ranking da turma</h4>");
      })
      .catch(function () {});
  }

  function abrir() { box.hidden = false; box.style.display = ""; fab.setAttribute("aria-expanded", "true"); painel(); var f = box.querySelector("a,button"); if (f) f.focus(); }
  function fechar() { box.hidden = true; box.style.display = "none"; fab.setAttribute("aria-expanded", "false"); }
  fab.onclick = function (ev) { ev.stopPropagation(); box.hidden ? abrir() : fechar(); };
  document.addEventListener("click", function (ev) { if (!box.hidden && !box.contains(ev.target) && ev.target !== fab && !fab.contains(ev.target)) fechar(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) { fechar(); fab.focus(); } });

  /* ---------- envio autom\u00e1tico do progresso ---------- */
  var timer = null;
  window.progressoMudou = function () {
    if (perfil && DADOS && ID) { var dd = dados(); if (dd) guardarMat(ID, { f: dd.feitas, t: dd.total, p: dd.pontos, em: Date.now() }); }
    if (!URL_ || !perfil || !DADOS) return;
    clearTimeout(timer);
    timer = setTimeout(function () { timer = null; enviar(dados()); }, 4000);
  };
  window.addEventListener("pagehide", function () {
    if (!URL_ || !perfil || !DADOS || !timer) return;
    if (navigator.onLine === false) { guardarNaFila(corpo(dados())); return; }
    try { navigator.sendBeacon(URL_, JSON.stringify(corpo(dados()))); } catch (e) {}
  });

  // Para a p\u00e1gina inicial organizar as disciplinas pelo curso do aluno
  window.PORTAL_ALUNO = { perfil: function () { return perfil; }, cursos: CURSOS, comuns: COMUNS, meuCurso: function () { return cursoDoPerfil(perfil); }, comunsLiberados: comunsLiberados, permitida: permitida, ultima: ultima, sequencia: sequencia, minhas: minhas, entrar: mostrarEntrada,
    dias: dias, visitas: visitas, codigo: codigo, materiais: materiais, jogos: jogos, jornada: jornada, regra: regra };

  // Quem entrou quando o envio ainda n\u00e3o estava ligado \u00e9 cadastrado na planilha agora (uma vez por visita).
  function sincronizar() {
    if (!URL_ || !perfil) return;
    try { if (sessionStorage.getItem("pt-sync") === perfil.id) return; } catch (e) {}
    enviar(DADOS ? dados() : { feitas: 0, total: 0, pontos: 0 }).then(function (r) {
      if (r && r.ok) { try { sessionStorage.setItem("pt-sync", perfil.id); } catch (e) {} }
    });
  }

  if (perfil) { paintFab(); esconderEntrada(); bloquear(); registrarVisita(); sincronizar(); esvaziarFila(); atualizarVis(); }
  else if (LIVRE) { root.classList.remove("pt-gate"); }
  else { mostrarEntrada(); }
  avisar();
})();
