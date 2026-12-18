/* Curso de digitação no teclado ABNT2 · Prof. Eber Santana (@prof.ebersantana)
 * Simulador do motor interativo: FSI.sim("digitacao").
 * Lições progressivas (linha base → teclas novas → maiúsculas → acentos → números → pontuação → frases),
 * teclado virtual com a cor de cada dedo, mãos com o dedo certo destacado, PPM, precisão,
 * estrelas e teste de velocidade de 1 minuto. O progresso fica no estado do módulo (api.S.dig). */
(function () {
  "use strict";
  if (!window.FSI) return;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function el(t, a, h) { var e = document.createElement(t); if (a) for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }

  /* ---------- teclado ABNT2 ---------- */
  var LINHAS = [
    [["'", '"'], ["1", "!"], ["2", "@"], ["3", "#"], ["4", "$"], ["5", "%"], ["6", "¨"], ["7", "&"], ["8", "*"], ["9", "("], ["0", ")"], ["-", "_"], ["=", "+"], ["⌫", null, 2]],
    [["Tab", null, 1.5], ["q"], ["w"], ["e"], ["r"], ["t"], ["y"], ["u"], ["i"], ["o"], ["p"], ["´", "`"], ["[", "{"], ["Enter", null, 1.5]],
    [["Caps", null, 1.8], ["a"], ["s"], ["d"], ["f"], ["g"], ["h"], ["j"], ["k"], ["l"], ["ç"], ["~", "^"], ["]", "}"], ["", null, 1.2]],
    [["Shift", null, 1.3, "shiftE"], ["\\", "|"], ["z"], ["x"], ["c"], ["v"], ["b"], ["n"], ["m"], [",", "<"], [".", ">"], [";", ":"], ["/", "?"], ["Shift", null, 1.7, "shiftD"]],
    [["espaço", null, 7, "espaco"]]
  ];
  /* dedos: 0 mínimo E, 1 anelar E, 2 médio E, 3 indicador E, 4 polegares, 5 indicador D, 6 médio D, 7 anelar D, 8 mínimo D */
  var DEDO = {};
  ("' 1 q a z \\ shiftE").split(" ").forEach(function (k) { DEDO[k] = 0; });
  "2 w s x".split(" ").forEach(function (k) { DEDO[k] = 1; });
  "3 e d c".split(" ").forEach(function (k) { DEDO[k] = 2; });
  "4 5 r t f g v b".split(" ").forEach(function (k) { DEDO[k] = 3; });
  DEDO.espaco = 4;
  "6 7 y u h j n m".split(" ").forEach(function (k) { DEDO[k] = 5; });
  "8 i k ,".split(" ").forEach(function (k) { DEDO[k] = 6; });
  "9 o l .".split(" ").forEach(function (k) { DEDO[k] = 7; });
  "0 - = p ´ [ ç ~ ] ; / shiftD".split(" ").forEach(function (k) { DEDO[k] = 8; });
  var NOME_DEDO = ["mínimo esquerdo", "anelar esquerdo", "médio esquerdo", "indicador esquerdo", "polegar", "indicador direito", "médio direito", "anelar direito", "mínimo direito"];
  var COR_DEDO = ["#F9A8D4", "#FDBA74", "#FDE047", "#86EFAC", "#CBD5E1", "#67E8F9", "#A5B4FC", "#C4B5FD", "#F0ABFC"];
  /* tecla(s) para produzir um caractere */
  var SHIFTED = {};
  LINHAS.forEach(function (l) { l.forEach(function (k) { if (k[1]) SHIFTED[k[1]] = k[0]; }); });
  var ACENTO = { "á": ["´", "a"], "é": ["´", "e"], "í": ["´", "i"], "ó": ["´", "o"], "ú": ["´", "u"], "ã": ["~", "a"], "õ": ["~", "o"], "â": ["^", "a"], "ê": ["^", "e"], "ô": ["^", "o"], "à": ["`", "a"],
    "Á": ["´", "A"], "É": ["´", "E"], "Í": ["´", "I"], "Ó": ["´", "O"], "Ú": ["´", "U"], "Ã": ["~", "A"], "Õ": ["~", "O"], "Â": ["^", "A"], "Ê": ["^", "E"], "Ô": ["^", "O"], "À": ["`", "A"] };
  function teclasDe(ch) {
    if (ch === " ") return [["espaco"]];
    if (ACENTO[ch]) { var a = ACENTO[ch]; return teclasDe(a[0]).concat(teclasDe(a[1])); }
    var low = ch.toLowerCase();
    if (/[a-zç]/.test(low) && ch !== low) return [[low, "shift"]];
    if (SHIFTED[ch]) return [[SHIFTED[ch], "shift"]];
    return [[ch]];
  }
  function shiftPara(k) { return DEDO[k] <= 3 ? "shiftD" : "shiftE"; }

  /* ---------- lições ---------- */
  var PAL = ("a as asa ala fala sala salsa casa lado dado gado fada saga gala jaula sal sol mal mel fel dia ideia dedo sede seda lua rua sua tua cada nada tudo todo dois seis sete oito nove dez pai filho amigo amiga escola aula aluno aluna prova nota livro lista tela teclado mouse rede dados senha email site link arquivo pasta texto tabela slide foto jogo mundo vida tempo hora agora hoje ontem cedo tarde noite semana ano ideia forte firme leve devagar certo errado sim pois para pela pelo com sem sobre entre onde quando como porque qual quem isso isto aquilo esse este aquele grande pequeno novo velho bom bem mal melhor pior mais menos muito pouco outro outra mesmo mesma lugar casa porta janela mesa cadeira papel caneta caderno regra dica passo meta foco sorte festa feira fruta suco leite arroz bolo doce sopa prato garfo faca copo dedo mao perna olho boca nariz sapato roupa camisa chuva vento terra fogo luz sombra mar rio lago ilha praia serra campo cidade bairro rua estrada carro moto trem barco viagem destino caminho porta chave programa sistema janela menu cursor clique digitar salvar abrir fechar copiar colar desfazer imprimir enviar baixar subir trocar mudar fazer ler ver dar ter ser estar ir vir sair entrar usar criar somar sentar levar trazer saber poder querer falar dizer pedir ouvir sentir pensar olhar achar deixar ficar passar chegar partir voltar seguir correr andar pular nadar jogar ganhar perder treinar estudar aprender ensinar escrever").split(" ");
  var FRASES = [
    "O teclado e o mouse são dispositivos de entrada.",
    "Salve o arquivo antes de fechar o programa.",
    "A memória RAM guarda o que está aberto agora.",
    "Use senhas fortes e diferentes em cada site.",
    "Digitar sem olhar para o teclado economiza tempo.",
    "O processador executa as instruções dos programas.",
    "Organize seus arquivos em pastas com nomes claros.",
    "Faça backup dos trabalhos da escola toda semana.",
    "Na planilha, toda fórmula começa com o sinal de igual.",
    "Você já sabe usar Ctrl+C e Ctrl+V para copiar e colar?",
    "A internet liga milhões de computadores no mundo inteiro.",
    "Mantenha a postura: costas retas e pulsos relaxados.",
    "O SSD é muito mais rápido do que o HD.",
    "Antes de imprimir, confira a visualização da página.",
    "Treine um pouco todos os dias e a velocidade vem sozinha.",
    "Não clique em links estranhos recebidos por mensagem.",
    "O monitor e a impressora são dispositivos de saída.",
    "Informática Básica é a porta de entrada para o curso técnico."
  ];
  var LICOES = [
    { t: "Linha base: mão esquerda", novas: "asdf", tipo: "drill", dica: "Apoie os dedos em <b>A S D F</b>. O indicador fica no <b>F</b>, que tem um risquinho para achar sem olhar." },
    { t: "Linha base: mão direita", novas: "jklç", tipo: "drill", dica: "Apoie os dedos em <b>J K L Ç</b>. O indicador fica no <b>J</b>, que também tem um risquinho. Os polegares ficam no espaço." },
    { t: "Linha base completa", novas: "", tipo: "palavras", dica: "Use as duas mãos e o polegar no espaço. Depois de cada tecla, o dedo volta para a linha base." },
    { t: "G e H", novas: "gh", tipo: "mix", dica: "O <b>G</b> é do indicador esquerdo e o <b>H</b> do indicador direito: estique o dedo e volte." },
    { t: "E e I", novas: "ei", tipo: "mix", dica: "Suba o dedo médio: <b>E</b> com o médio esquerdo e <b>I</b> com o médio direito." },
    { t: "R e U", novas: "ru", tipo: "mix", dica: "Os indicadores sobem: <b>R</b> (esquerdo) e <b>U</b> (direito)." },
    { t: "T e Y", novas: "ty", tipo: "mix", dica: "Ainda os indicadores, esticando um pouco mais: <b>T</b> e <b>Y</b>." },
    { t: "W e O", novas: "wo", tipo: "mix", dica: "Anelares sobem: <b>W</b> (esquerdo) e <b>O</b> (direito)." },
    { t: "Q e P", novas: "qp", tipo: "mix", dica: "Mínimos sobem: <b>Q</b> (esquerdo) e <b>P</b> (direito)." },
    { t: "Linha de baixo: C V B N M", novas: "cvbnm", tipo: "mix", dica: "Os dedos descem: <b>C</b> é do médio esquerdo, <b>V B</b> do indicador esquerdo, <b>N M</b> do indicador direito." },
    { t: "Z X , . ;", novas: "zx,.;", tipo: "mix", dica: "<b>Z</b> (mínimo E), <b>X</b> (anelar E), <b>,</b> (médio D), <b>.</b> (anelar D) e <b>;</b> (mínimo D)." },
    { t: "Maiúsculas com Shift", novas: "", tipo: "maiusc", dica: "Segure o <b>Shift da mão contrária</b>: para uma letra da mão esquerda, Shift direito; para uma da mão direita, Shift esquerdo." },
    { t: "Acentos: á é í ó ú ã õ â ê ô", novas: "áéíóúãõâêôç", tipo: "acento", dica: "No ABNT2 o acento vem <b>antes</b> da letra: aperte <b>´</b> e depois <b>e</b> para formar <b>é</b>; <b>~</b> e depois <b>a</b> para <b>ã</b>; <b>Shift + ~</b> faz o <b>^</b>." },
    { t: "Números", novas: "1234567890", tipo: "numeros", dica: "Cada número fica acima da letra do mesmo dedo: <b>4 e 5</b> do indicador esquerdo, <b>6 e 7</b> do indicador direito." },
    { t: "Pontuação: ? ! :", novas: "?!:", tipo: "pontos", dica: "<b>?</b> é Shift + <b>/</b>, <b>!</b> é Shift + <b>1</b> e <b>:</b> é Shift + <b>;</b>." },
    { t: "Frases de verdade", novas: "", tipo: "frases", dica: "Agora é texto de verdade, com maiúsculas, acentos e pontuação. Mantenha o ritmo constante: precisão primeiro, velocidade depois." }
  ];
  var BASE = "asdfjklç";
  function letrasAte(i) { var s = BASE; for (var k = 0; k <= i; k++) s += LICOES[k].novas.replace(/[^a-zç]/g, ""); return s; }
  function aleat(a) { return a[Math.floor(Math.random() * a.length)]; }
  function embaralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gera(i) {
    var L = LICOES[i], ok = letrasAte(i), out = [];
    var cabe = function (w) { for (var c = 0; c < w.length; c++) if (ok.indexOf(w[c]) < 0) return false; return true; };
    var pal = PAL.filter(cabe);
    if (L.tipo === "drill") {
      var n = L.novas.split("");
      n.forEach(function (c) { out.push(c + c + c); });
      for (var k = 0; k < 6; k++) out.push(embaralha(n).join(""));
      for (var k2 = 0; k2 < 4; k2++) out.push(aleat(n) + aleat(n) + aleat(n) + aleat(n));
      if (i === 1) { var tudo = BASE.split(""); for (var k3 = 0; k3 < 3; k3++) out.push(embaralha(tudo).slice(0, 4).join("")); }
      return out.join(" ");
    }
    if (L.tipo === "palavras") { var p0 = pal.length ? pal : ["asa", "sala", "falsa"]; while (out.join(" ").length < 70) out.push(aleat(p0.concat(["asdf", "jklç", "fdsa", "çlkj"]))); return out.join(" "); }
    if (L.tipo === "mix") {
      var nv = L.novas.replace(/[^a-zç]/g, "").split(""), pu = L.novas.replace(/[a-zç]/g, "").split("");
      nv.forEach(function (c) { out.push(c + c + c); });
      var comNova = pal.filter(function (w) { return nv.some(function (c) { return w.indexOf(c) >= 0; }); });
      while (out.join(" ").length < 80) { var w = comNova.length && Math.random() < 0.7 ? aleat(comNova) : aleat(pal.length ? pal : ["asa"]); if (pu.length && Math.random() < 0.35) w += aleat(pu); out.push(w); }
      return out.join(" ");
    }
    if (L.tipo === "maiusc") { while (out.join(" ").length < 75) { var w2 = aleat(pal); out.push(Math.random() < 0.6 ? w2.charAt(0).toUpperCase() + w2.slice(1) : w2); } return out.join(" "); }
    if (L.tipo === "acento") {
      var AC = ["você", "está", "é", "já", "só", "até", "também", "não", "são", "então", "informação", "computação", "página", "número", "código", "máquina", "lápis", "fácil", "rápido", "música", "vídeo", "três", "mês", "pôr", "avô", "avó", "mãe", "irmão", "pão", "lição", "ações", "botões", "atenção", "à", "é", "café", "água", "férias", "você", "português"];
      while (out.join(" ").length < 80) out.push(aleat(AC)); return out.join(" ");
    }
    if (L.tipo === "numeros") { var nums = ["123", "456", "789", "100", "2026", "15", "48", "90", "37", "64", "1024", "512", "8", "250", "73"]; while (out.join(" ").length < 70) out.push(Math.random() < 0.6 ? aleat(nums) : aleat(pal)); return out.join(" "); }
    if (L.tipo === "pontos") { var PT = ["Sim!", "Como?", "Hora:", "Agora!", "Onde?", "Nota: dez", "Vamos!", "Pronto?", "Dica:", "Certo!"]; while (out.join(" ").length < 70) out.push(Math.random() < 0.6 ? aleat(PT) : aleat(pal)); return out.join(" "); }
    return embaralha(FRASES).slice(0, 2).join(" ");
  }

  /* ---------- estilos ---------- */
  var css = el("style");
  css.textContent = [
    ".dg{display:grid;gap:12px}",
    ".dg-mapa{display:flex;flex-wrap:wrap;gap:6px}",
    ".dg-li{min-width:42px;min-height:40px;padding:0 10px;border-radius:10px;border:1.5px solid var(--line);background:var(--panel);color:var(--ink);font:700 14px system-ui,sans-serif;cursor:pointer}",
    ".dg-li.feita{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}",
    ".dg-li.atual{background:var(--accent);border-color:var(--accent);color:var(--panel)}",
    ".dg-li[disabled]{opacity:.45;cursor:not-allowed}",
    ".dg-cab{display:flex;flex-wrap:wrap;gap:10px;align-items:baseline;justify-content:space-between}",
    ".dg-cab h4{margin:0;font-size:19px}",
    ".dg-dica{border-left:4px solid var(--accent);background:var(--accent-soft);padding:8px 12px;border-radius:0 10px 10px 0}",
    ".dg-alvo{position:relative;font:500 clamp(20px,2.6vw,28px)/1.6 'JetBrains Mono',ui-monospace,monospace;background:var(--panel);border:2px solid var(--line);border-radius:14px;padding:14px 16px;cursor:text;word-break:break-word;min-height:3.4em}",
    ".dg-alvo.foco{border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}",
    ".dg-txt{color:var(--ink)}.dg-alvo .ok{color:#16A34A;opacity:.6}.dg-alvo .err{color:#fff;background:#DC2626;border-radius:4px}",
    ".dg-alvo .cur{background:var(--accent-soft);color:var(--ink);border-bottom:3px solid var(--accent);animation:dgpisca 1s steps(2) infinite}",
    "@keyframes dgpisca{50%{border-bottom-color:transparent}}@media (prefers-reduced-motion:reduce){.dg-alvo .cur{animation:none}}",
    ".dg-alvo .sp{display:inline-block;min-width:.55em}",
    ".dg-in{position:absolute;opacity:0;left:0;top:0;width:1px;height:1px;border:0;padding:0}",
    ".dg-pausa[hidden]{display:none!important}",
    ".dg-pausa{pointer-events:none;position:absolute;inset:0;display:grid;place-items:center;background:rgba(255,255,255,.85);border-radius:12px;font:600 17px system-ui,sans-serif;color:var(--accent)}",
    ".dg-num{display:flex;flex-wrap:wrap;gap:14px;font-size:15px;color:var(--ink-2)}.dg-num b{font-size:20px;color:var(--ink)}",
    ".dg-kb{display:grid;gap:5px;padding:10px;border-radius:14px;background:#1F2937;user-select:none;overflow-x:auto}",
    ".dg-row{display:flex;gap:5px;min-width:520px}",
    ".dg-k{flex:1 1 0;min-width:0;height:42px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 14px 'JetBrains Mono',monospace;color:#111827;position:relative;line-height:1}",
    ".dg-k small{font-size:10px;opacity:.75;margin-bottom:2px}",
    ".dg-k.bump::after{content:'';position:absolute;bottom:6px;width:12px;height:2px;border-radius:2px;background:#111827}",
    ".dg-k.mod{background:#9CA3AF!important;font-size:11px}",
    ".dg-k.alvo{outline:4px solid #fff;outline-offset:1px;transform:translateY(-2px);box-shadow:0 0 0 7px #16A34A}",
    ".dg-k.bate{filter:brightness(.8)}.dg-k.erro{box-shadow:0 0 0 6px #DC2626}",
    ".dg-maos{display:flex;align-items:center;gap:14px;flex-wrap:wrap}",
    ".dg-maos svg{width:min(260px,100%);height:auto}",
    ".dg-fim{border-radius:14px;padding:14px 16px;background:var(--accent-soft)}",
    ".dg-est{font-size:28px;letter-spacing:4px}",
    ".dg-acoes{display:flex;flex-wrap:wrap;gap:8px}"
  ].join("\n");
  document.head.appendChild(css);

  /* desenho das mãos: 10 dedos, o dedo da vez aceso */
  function maos(ativo) {
    var d = [[30, 70, 0], [55, 48, 1], [82, 40, 2], [108, 50, 3], [140, 96, 4], [206, 96, 4], [238, 50, 5], [264, 40, 6], [291, 48, 7], [316, 70, 8]];
    var s = '<svg viewBox="0 0 346 150" role="img" aria-label="Mãos sobre o teclado. Dedo da vez: ' + (ativo == null ? "nenhum" : NOME_DEDO[ativo]) + '">';
    d.forEach(function (f) {
      var on = f[2] === ativo;
      s += '<rect x="' + (f[0] - 11) + '" y="' + f[1] + '" width="22" height="' + (f[2] === 4 ? 30 : 62) + '" rx="11" fill="' + COR_DEDO[f[2]] + '" stroke="' + (on ? "#16A34A" : "#64748B") + '" stroke-width="' + (on ? 5 : 1.5) + '"' + (on ? "" : ' opacity=".55"') + "/>";
    });
    s += '<text x="85" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">mão esquerda</text><text x="261" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">mão direita</text></svg>';
    return s;
  }

  function nomeCh(c) { return c === " " ? "espaço" : c; }
  /* como digitar um caractere: teclas + dedo, em texto */
  function comoDigitar(c) {
    return teclasDe(c).map(function (t) {
      var k = t[0], d = DEDO[k], nome = k === "espaco" ? "barra de espaço" : "tecla " + k.toUpperCase();
      var s = nome + (d != null ? " com o <b>" + NOME_DEDO[d] + "</b>" : "");
      if (t[1] === "shift") s = "segure o <b>Shift " + (shiftPara(k) === "shiftD" ? "direito (mínimo direito)" : "esquerdo (mínimo esquerdo)") + "</b> e aperte a " + s;
      return s;
    }).join(", depois ");
  }
  function porqueTecla(c, dig) {
    var t = teclasDe(c), k = t[t.length - 1][0], d = DEDO[k];
    if (ACENTO[c]) return "Letra acentuada no ABNT2 se faz em dois toques: primeiro o acento (ele não aparece sozinho), depois a vogal. Se o acento sumiu ou saiu duplicado, você apertou a vogal antes ou o acento duas vezes.";
    if (c === " ") return "O espaço é sempre com o polegar. Errar aqui costuma ser pressa: termine a palavra antes de bater o espaço.";
    if (t[0][1] === "shift") return "Maiúscula e símbolo de cima pedem Shift do lado <b>oposto</b> ao da tecla: assim uma mão segura o Shift e a outra aperta a tecla.";
    if (dig && dig.length === 1 && DEDO[dig.toLowerCase()] === d) return "Você usou o dedo certo, mas apertou a tecla vizinha dele. Depois de cada tecla, volte o dedo para a linha base (A S D F · J K L Ç): o relevo do F e do J ajuda a achar a posição sem olhar.";
    if (dig && dig.length === 1 && DEDO[dig.toLowerCase()] != null && DEDO[dig.toLowerCase()] !== d) return "A tecla que saiu é de outro dedo (" + NOME_DEDO[DEDO[dig.toLowerCase()]] + "). Cada tecla tem o seu dedo: confira a cor no teclado.";
    return "Confira a cor da tecla no teclado virtual: ela mostra o dedo que deve apertar.";
  }
  function geraTreino(cs, li) {
    var letras = cs.filter(function (c) { return c !== " "; }), out = [];
    if (!letras.length) letras = ["f", "j"];
    letras.forEach(function (c) { out.push(c + c + c); });
    var ok = letrasAte(li);
    var pal = PAL.filter(function (w) { for (var q = 0; q < w.length; q++) if (ok.indexOf(w[q]) < 0) return false; return letras.some(function (c) { return w.indexOf(c.toLowerCase()) >= 0; }); });
    pal = embaralha(pal).slice(0, 8);
    letras.forEach(function (c) { if (/[A-ZÁ-Ú]/.test(c) || !/[a-zç]/.test(c)) pal.push(c + c); });
    out = out.concat(pal);
    for (var k = 0; k < 4; k++) out.push(embaralha(letras).join(""));
    return out.slice(0, letras.length).concat(embaralha(out.slice(letras.length))).join(" ");
  }
  FSI.sim("digitacao", function (host, cfg, api) {
    var S = api.S; S.dig = S.dig || { feitas: {}, est: {}, melhorPPM: 0 };
    var D = S.dig, atual = 0, texto = "", pos = 0, erros = 0, inicio = 0, teste = false, timer = null, tempoTeste = 60, errAqui = false, acertos = 0, pendente = [], miss = {}, treinoT = null;
    function revTeclas(top) {
      if (!FSI.revisao) return "";
      return FSI.revisao(top.map(function (c) {
        var m = miss[c], digs = Object.keys(m.dig).sort(function (a, b) { return m.dig[b] - m.dig[a]; });
        var saiu = digs.slice(0, 3).map(function (d) { return "“" + esc(nomeCh(d)) + "”"; }).join(", ");
        return { t: "Tecla <b>“" + esc(nomeCh(c)) + "”</b> · errou " + m.n + (m.n > 1 ? " vezes" : " vez"), voce: "saiu " + saiu, certo: comoDigitar(c), pq: porqueTecla(c, digs[0]) };
      }), { titulo: "As teclas que você mais errou", vazio: "Nenhuma tecla errada. Excelente!" });
    }
    for (var i0 = 0; i0 < LICOES.length; i0++) { if (!D.feitas[i0]) { atual = i0; break; } atual = i0; }
    var box = el("div", { class: "dg" }); host.appendChild(box);
    box.innerHTML = '<div class="dg-mapa" role="group" aria-label="Lições"></div><div class="dg-cab"><h4></h4><div class="dg-acoes"><button type="button" class="btn sec" data-a="refaz">Novo texto</button><button type="button" class="btn" data-a="teste">⏱ Teste de 1 minuto</button></div></div><div class="dg-dica"></div>' +
      '<div class="dg-alvo" tabindex="0" role="textbox" aria-label="Área de digitação. Clique aqui e digite o texto mostrado."><div class="dg-txt"></div><textarea class="dg-in" aria-hidden="true" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><div class="dg-pausa">Clique aqui e comece a digitar</div></div>' +
      '<div class="dg-num" aria-live="polite"></div><div class="dg-kb" aria-hidden="true"></div><div class="dg-maos"></div><div class="dg-res"></div>' +
      '<p class="instr" style="margin:0">Use um teclado físico. No celular dá para treinar o texto, mas a posição dos dedos só se aprende no teclado de verdade.</p>';
    var mapa = box.querySelector(".dg-mapa"), alvo = box.querySelector(".dg-alvo"), txt = box.querySelector(".dg-txt"), inp = box.querySelector(".dg-in"), pausa = box.querySelector(".dg-pausa");
    var num = box.querySelector(".dg-num"), kb = box.querySelector(".dg-kb"), maoEl = box.querySelector(".dg-maos"), res = box.querySelector(".dg-res");
    /* teclado */
    var TK = {};
    LINHAS.forEach(function (l) {
      var r = el("div", { class: "dg-row" });
      l.forEach(function (k) {
        var id = k[3] || k[0], mod = !!k[2] && !k[3] || /shift|espaco/.test(id);
        var e = el("div", { class: "dg-k" + (mod ? " mod" : "") + (id === "f" || id === "j" ? " bump" : "") }, (k[1] ? "<small>" + esc(k[1]) + "</small>" : "") + esc(k[0] === "espaço" ? "espaço" : k[0].length === 1 ? k[0].toUpperCase() : k[0]));
        e.style.flexGrow = k[2] || 1;
        if (DEDO[id] != null) { e.style.background = COR_DEDO[DEDO[id]]; e.classList.remove("mod"); }
        if (id === "shiftE" || id === "shiftD") { e.style.background = COR_DEDO[DEDO[id]]; e.style.fontSize = "11px"; }
        r.appendChild(e); TK[id] = e;
      });
      kb.appendChild(r);
    });
    function marcaTeclas() {
      Object.keys(TK).forEach(function (k) { TK[k].classList.remove("alvo"); });
      if (pos >= texto.length) { maoEl.innerHTML = maos(null); return; }
      var seq = pendente.length ? pendente : teclasDe(texto[pos]);
      var t = seq[0], dedo = null;
      if (t) { if (TK[t[0]]) { TK[t[0]].classList.add("alvo"); dedo = DEDO[t[0]]; } if (t[1] === "shift") { var sh = shiftPara(t[0]); TK[sh].classList.add("alvo"); } }
      var tex = "";
      if (t) { var nomeT = t[0] === "espaco" ? "espaço" : t[0].toUpperCase(); tex = "Próxima tecla: <b>" + esc(nomeT) + "</b>" + (t[1] === "shift" ? " com <b>Shift " + (shiftPara(t[0]) === "shiftD" ? "direito" : "esquerdo") + "</b>" : "") + (dedo != null ? " · dedo: <b>" + NOME_DEDO[dedo] + "</b>" : "") + (seq.length > 1 ? " · depois: <b>" + esc(seq[1][0].toUpperCase()) + "</b>" : ""); }
      maoEl.innerHTML = maos(dedo) + '<p style="margin:0;font-size:16px">' + tex + "</p>";
    }
    function desenhaTexto() {
      var h = "";
      for (var i = 0; i < texto.length; i++) {
        var c = texto[i] === " " ? '<span class="sp"> </span>' : esc(texto[i]);
        if (i < pos) h += '<span class="ok">' + c + "</span>";
        else if (i === pos) h += '<span class="cur' + (errAqui ? " err" : "") + '">' + (texto[i] === " " ? "␣" : esc(texto[i])) + "</span>";
        else h += c;
      }
      txt.innerHTML = h;
    }
    function ppm() { if (!inicio) return 0; var min = (Date.now() - inicio) / 60000; return min > 0 ? Math.round((acertos / 5) / min) : 0; }
    function precisao() { var t = acertos + erros; return t ? Math.round(100 * acertos / t) : 100; }
    function numeros() {
      num.innerHTML = "<span>Velocidade: <b>" + ppm() + "</b> PPM</span><span>Precisão: <b>" + precisao() + "%</b></span><span>Erros: <b>" + erros + "</b></span>" + (teste ? "<span>Tempo: <b>" + Math.max(0, tempoTeste) + " s</b></span>" : "<span>Progresso: <b>" + Math.round(100 * pos / Math.max(1, texto.length)) + "%</b></span>") + (D.melhorPPM ? "<span>Seu recorde: <b>" + D.melhorPPM + "</b> PPM</span>" : "");
    }
    function mapaLicoes() {
      mapa.innerHTML = "";
      LICOES.forEach(function (L, i) {
        var liberada = i === 0 || D.feitas[i - 1] || D.feitas[i] || cfg.livre || /[?&]professor\b/.test(location.search);
        var b = el("button", { type: "button", class: "dg-li" + (D.feitas[i] ? " feita" : "") + (i === atual && !teste ? " atual" : ""), title: L.t, "aria-label": "Lição " + (i + 1) + ": " + L.t + (D.feitas[i] ? " (concluída, " + (D.est[i] || 0) + " estrelas)" : liberada ? "" : " (bloqueada)") }, (D.feitas[i] ? "★".repeat(D.est[i] || 1) : i + 1));
        if (!liberada) b.disabled = true;
        b.onclick = function () { atual = i; teste = false; treinoT = null; novo(); };
        mapa.appendChild(b);
      });
    }
    function novo() {
      clearInterval(timer); timer = null;
      texto = teste ? embaralha(FRASES).slice(0, 4).join(" ") : treinoT ? geraTreino(treinoT, atual) : gera(atual);
      pos = 0; erros = 0; miss = {}; acertos = 0; inicio = 0; errAqui = false; pendente = []; tempoTeste = 60; res.innerHTML = "";
      box.querySelector("h4").textContent = teste ? "Teste de velocidade: 1 minuto" : treinoT ? "Treino das teclas que você errou" : "Lição " + (atual + 1) + " de " + LICOES.length + ": " + LICOES[atual].t;
      box.querySelector(".dg-dica").innerHTML = treinoT ? "Treino extra só com as teclas que mais deram erro: " + treinoT.map(function (c) { return "<b>" + esc(nomeCh(c)) + "</b>"; }).join(", ") + ". Vá devagar e use o dedo certo." : teste ? "Digite o máximo que conseguir em 60 segundos, com atenção à precisão. O tempo começa na primeira tecla." : LICOES[atual].dica + " Para concluir: <b>90% de precisão</b> ou mais.";
      mapaLicoes(); desenhaTexto(); numeros(); marcaTeclas();
      pausa.hidden = document.activeElement === inp;
    }
    function fim() {
      clearInterval(timer); timer = null;
      var p = ppm(), pr = precisao(), est = pr >= 97 ? 3 : pr >= 93 ? 2 : pr >= 90 ? 1 : 0, h;
      if (p > (D.melhorPPM || 0) && (teste || pos >= texto.length)) D.melhorPPM = p;
      if (treinoT) {
        h = '<div class="dg-fim" role="status"><p style="margin:0"><b>Treino concluído:</b> ' + p + " PPM · " + pr + "% de precisão. " + (pr >= 95 ? "Essas teclas já estão bem melhores. Volte à lição!" : "Repita o treino até passar de 95%.") + "</p></div>";
      } else if (teste) {
        h = '<div class="dg-fim" role="status"><p style="margin:0 0 6px"><b>Resultado do teste:</b> ' + p + " palavras por minuto, com " + pr + "% de precisão.</p><p style=\"margin:0\">" + (p >= 40 ? "Excelente! Ritmo de digitador profissional." : p >= 30 ? "Muito bom! Acima da média de quem está começando." : p >= 20 ? "Bom ritmo. Siga treinando as lições para passar de 30 PPM." : "Comece pelas lições: a velocidade vem com a precisão.") + "</p></div>";
        api.ev("dig:teste"); if (pr >= 90) { if (p >= 20) api.ev("dig:ppm20"); if (p >= 30) api.ev("dig:ppm30"); if (p >= 40) api.ev("dig:ppm40"); }
      } else if (est) {
        D.feitas[atual] = 1; D.est[atual] = Math.max(D.est[atual] || 0, est);
        var n = Object.keys(D.feitas).length;
        api.ev("dig:licao:" + (atual + 1)); api.ev("dig:feitas:" + n); if (n >= LICOES.length) api.ev("dig:todas");
        if (atual === 2) api.ev("dig:base");
        h = '<div class="dg-fim" role="status"><div class="dg-est" aria-label="' + est + ' estrelas">' + "★".repeat(est) + "☆".repeat(3 - est) + '</div><p style="margin:4px 0"><b>Lição concluída!</b> ' + p + " PPM · " + pr + "% de precisão.</p>" + (est < 3 ? "<p style=\"margin:0\">Refaça para buscar 3 estrelas (97% de precisão).</p>" : "") + "</div>";
      } else {
        h = '<div class="dg-fim" role="status" style="background:#FDECEC"><p style="margin:0"><b>Quase!</b> Precisão de ' + pr + "%. Para concluir é preciso 90% ou mais. Vá mais devagar: olhe a tela, não o teclado.</p></div>";
      }
      api.salvar();
      var top = Object.keys(miss).sort(function (a, b) { return miss[b].n - miss[a].n; }).slice(0, 6);
      res.innerHTML = h + revTeclas(top) + '<div class="dg-acoes" style="margin-top:8px"></div>';
      var ac = res.querySelector(".dg-acoes");
      if (top.length) { var bt = el("button", { type: "button", class: "btn" + (est || teste || treinoT ? " sec" : "") }, "Treinar só essas teclas"); bt.onclick = function () { treinoT = top; teste = false; novo(); alvo.focus(); }; ac.appendChild(bt); }
      var b1 = el("button", { type: "button", class: "btn sec" }, treinoT ? "Voltar à lição" : "Repetir"); b1.onclick = function () { treinoT = null; novo(); alvo.focus(); }; ac.appendChild(b1);
      if (!teste && est && atual < LICOES.length - 1) { var b2 = el("button", { type: "button", class: "btn" }, "Próxima lição →"); b2.onclick = function () { atual++; treinoT = null; novo(); alvo.focus(); }; ac.appendChild(b2); b2.focus(); }
      mapaLicoes(); numeros(); marcaTeclas();
    }
    function tecla(ch) {
      if (pos >= texto.length) return;
      pausa.hidden = true; alvo.classList.add("foco");
      if (!inicio) { inicio = Date.now(); if (teste) timer = setInterval(function () { tempoTeste--; numeros(); if (tempoTeste <= 0) fim(); }, 1000); }
      var alvoCh = texto[pos];
      var t = (ch === alvoCh) || (ch === "\u00a0" && alvoCh === " ");
      if (t) { acertos++; pos++; errAqui = false; pendente = []; flash(ch, false); }
      else { erros++; errAqui = true; flash(ch, true); var m = miss[alvoCh] || (miss[alvoCh] = { n: 0, dig: {} }); m.n++; m.dig[ch] = (m.dig[ch] || 0) + 1; }
      desenhaTexto(); numeros(); marcaTeclas();
      if (pos >= texto.length) { if (teste) { texto += " " + embaralha(FRASES).slice(0, 3).join(" "); desenhaTexto(); marcaTeclas(); } else fim(); }
    }
    function flash(ch, erro) {
      var seq = teclasDe(ch), id = seq[seq.length - 1] && seq[seq.length - 1][0], e = TK[id];
      if (!e) return; e.classList.add(erro ? "erro" : "bate"); setTimeout(function () { e.classList.remove("erro", "bate"); }, 180);
    }
    /* captura do teclado: o textarea recebe acentos compostos (´ + e = é) */
    inp.addEventListener("input", function (e) {
      var v = inp.value; inp.value = "";
      if (e.isComposing) return;
      for (var i = 0; i < v.length; i++) { if (v[i] === "\n") continue; tecla(v[i]); }
    });
    inp.addEventListener("compositionend", function (e) { inp.value = ""; if (e.data) for (var i = 0; i < e.data.length; i++) tecla(e.data[i]); });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Dead") { var seq = teclasDe(texto[pos] || ""); if (seq.length > 1) { pendente = seq.slice(1); marcaTeclas(); } }
      if (e.key === "Tab") return;
      if (e.key === "Backspace") e.preventDefault();
    });
    function foca() { inp.focus({ preventScroll: true }); }
    alvo.addEventListener("click", foca);
    alvo.addEventListener("focus", function () { setTimeout(foca, 0); });
    inp.addEventListener("focus", function () { alvo.classList.add("foco"); pausa.hidden = true; });
    inp.addEventListener("blur", function () { alvo.classList.remove("foco"); if (pos < texto.length && !(teste && inicio)) pausa.hidden = false; });
    box.querySelector("[data-a=refaz]").onclick = function () { teste = false; treinoT = null; novo(); foca(); };
    box.querySelector("[data-a=teste]").onclick = function () { teste = true; treinoT = null; novo(); foca(); };
    novo();
  });
})();
