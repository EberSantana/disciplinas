/**
 * Portal das disciplinas — Prof. Eber Santana
 * Login por turma, nome e PIN, e registro do progresso de cada aluno.
 * Cole este código em Extensões > Apps Script da planilha e implante como "App da Web".
 *
 * Aba "Turmas" (você preenche, importando o Turmas.csv): um aluno por linha.
 *   turma | curso | turno | matricula | nome | pin | ultimo acesso | tentativas | bloqueado ate
 *   A coluna "pin" começa vazia: o aluno cria o PIN no primeiro acesso.
 *   Esqueceu o PIN: o aluno toca em "Esqueci o PIN" no login, o pedido vai para a coluna "pediu novo pin"
 *   e aparece no painel do professor, que zera o PIN com um clique (ou apague a célula do PIN dele).
 * Aba "Progresso" (criada sozinha): uma linha por aluno e por material.
 * Aba "Jornadas" (criada sozinha): páginas visitadas, dias de estudo, XP total (Conquistas) e melhor resultado
 *   em cada sala dos jogos da Trilha Rali, de cada aluno.
 * Painel do professor: ficha do aluno, incluir aluno, editar nome/turma e zerar o PIN (com a senha PROFESSOR_CHAVE).
 * Aba "Visibilidade" (criada sozinha): o que cada turma vê, definido no painel do professor (Liberar conteúdo).
 *   escopo ("*" = todas as turmas, ou o nome da turma) | regras (JSON) | atualizado
 *
 * Aba "Arquivadas" (criada sozinha): turmas encerradas pelo painel (Arquivar turma); somem do login, mas os dados ficam.
 *
 * Nada de nome completo, matrícula ou PIN sai da planilha para o site público:
 * a lista de nomes mostra só o primeiro nome e a inicial do sobrenome.
 */
const ABA_TURMAS = "Turmas";
const ABA_PROG = "Progresso";
const CAB_TURMAS = ["turma", "curso", "turno", "matricula", "nome", "pin", "ultimo acesso", "tentativas", "bloqueado ate", "aparelho", "pediu novo pin"];
const CAB_PROG = ["material", "nome", "matricula", "curso", "turno", "turma", "feitas", "total", "pontos", "atualizado", "detalhe"];
const MAX_TENTATIVAS = 5, BLOQUEIO_MIN = 15;
// Painel do professor: defina a senha em Configurações do projeto > Propriedades do script > PROFESSOR_CHAVE.
// Sem essa propriedade o painel fica desligado.
const DIAS_ALERTA = 7;

function aba_(nome, cab) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nome);
  if (!sh) {
    // Aceita a lista importada com outro nome de aba: procura uma aba cujo cabeçalho começa igual.
    sh = ss.getSheets().find(s => s.getLastRow() > 0 && String(s.getRange(1, 1).getValue()).trim().toLowerCase() === cab[0]
      && String(s.getRange(1, 2).getValue()).trim().toLowerCase() === cab[1]) || null;
    if (sh) { sh.setName(nome); return sh; }
  }
  if (!sh) {
    sh = ss.insertSheet(nome);
    sh.appendRow(cab);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, cab.length).setFontWeight("bold");
  }
  return sh;
}
const turmas_ = () => aba_(ABA_TURMAS, CAB_TURMAS);
const prog_ = () => aba_(ABA_PROG, CAB_PROG);
const ABA_JORN = "Jornadas";
const CAB_JORN = ["matricula", "nome", "turma", "visitas", "dias", "atualizado", "xp", "jogos"];
const jorn_ = () => aba_(ABA_JORN, CAB_JORN);
const ABA_VIS = "Visibilidade";
const CAB_VIS = ["escopo", "regras", "atualizado"];
const vis_ = () => aba_(ABA_VIS, CAB_VIS);
// Turmas arquivadas: saem do login e das listas publicas, mas nada e apagado (aba "Arquivadas": turma | arquivada em).
const ABA_ARQ = "Arquivadas", CAB_ARQ = ["turma", "arquivada em"];
const arq_ = () => aba_(ABA_ARQ, CAB_ARQ);
function arquivadas_() {
  const m = {};
  arq_().getDataRange().getValues().slice(1).forEach(r => { const k = chave_(r[0]); if (k) m[k] = String(r[0]).trim(); });
  return m;
}

// Regras de visibilidade: { "pasta": "o" | "v" | "aaaa-mm-dd", "pasta#n": ... } por escopo ("*" ou turma).
function lerVis_() {
  const m = {};
  vis_().getDataRange().getValues().slice(1).forEach(r => {
    const k = String(r[0] || "").trim(); if (!k) return;
    try { m[k] = JSON.parse(r[1] || "{}") || {}; } catch (e) { m[k] = {}; }
  });
  return m;
}
function limpaRegras_(o) {
  const out = {};
  Object.keys(o || {}).slice(0, 600).forEach(k => {
    const v = String(o[k]);
    if (/^[a-z0-9-]{1,60}(#\d{1,2})?$/.test(k) && (v === "o" || v === "v" || /^\d{4}-\d{2}-\d{2}$/.test(v))) out[k] = v;
  });
  return out;
}
function salvarVis_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const escopo = txt_(d.turma || "*", 60) || "*";
  const regras = limpaRegras_(d.regras);
  const sh = vis_(), v = sh.getDataRange().getValues();
  const linha = [escopo, JSON.stringify(regras), new Date()];
  let i = 1;
  for (; i < v.length; i++) if (String(v[i][0]).trim() === escopo) break;
  if (i < v.length) sh.getRange(i + 1, 1, 1, 3).setValues([linha]); else sh.appendRow(linha);
  CacheService.getScriptCache().remove("vis");
  return { ok: true, regras: lerVis_() };
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
const txt_ = (v, n) => String(v == null ? "" : v).trim().replace(/\s+/g, " ").slice(0, n);
const chave_ = s => txt_(s, 80).toLowerCase();

// Identificador público do aluno: não revela a matrícula.
function idDe_(matricula) {
  const b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, "portal-eber:" + String(matricula).trim());
  return b.slice(0, 6).map(x => ((x + 256) % 256).toString(16).padStart(2, "0")).join("");
}

// "Pedro Henrique Lima" -> "Pedro L."; se houver outro "Pedro L." na turma, usa mais partes do nome.
function nomesCurtos_(nomes) {
  const part = n => String(n).trim().split(/\s+/).filter(w => !/^(de|da|do|das|dos|e)$/i.test(w));
  const forma = (p, k) => k === 0 ? p[0] + (p.length > 1 ? " " + p[p.length - 1].charAt(0).toUpperCase() + "." : "")
    : p.slice(0, Math.min(k + 1, p.length - 1)).join(" ") + (p.length > 1 ? " " + p[p.length - 1].charAt(0).toUpperCase() + "." : "");
  const ps = nomes.map(part), nivel = nomes.map(() => 0);
  for (let volta = 0; volta < 4; volta++) {
    const out = ps.map((p, i) => forma(p, nivel[i]));
    let mudou = false;
    out.forEach((o, i) => { if (out.filter(x => x === o).length > 1 && nivel[i] < ps[i].length - 1) { nivel[i]++; mudou = true; } });
    if (!mudou) return out;
  }
  return ps.map((p, i) => forma(p, nivel[i]));
}

function lerTurmas_() {
  const v = turmas_().getDataRange().getValues();
  return v.slice(1).map((r, i) => ({ linha: i + 2, turma: txt_(r[0], 60), curso: txt_(r[1], 80), turno: txt_(r[2], 20),
    matricula: String(r[3]).trim(), nome: txt_(r[4], 100), pin: String(r[5] || ""), tentativas: Number(r[7]) || 0,
    bloqueio: r[8] ? new Date(r[8]) : null, acesso: r[6] ? new Date(r[6]) : null, aparelho: txt_(r[9], 40), pedido: r[10] ? new Date(r[10]) : null })).filter(a => a.turma && a.nome && a.matricula);
}

function doGet(e) {
  const p = e.parameter || {};
  const acao = String(p.acao || "");
  if (acao === "turmas") {
    const m = {}, ar = arquivadas_();
    lerTurmas_().forEach(a => { if (ar[chave_(a.turma)]) return; if (!m[a.turma]) m[a.turma] = { turma: a.turma, curso: a.curso, turno: a.turno, alunos: 0 }; m[a.turma].alunos++; });
    return json_({ ok: true, turmas: Object.keys(m).sort().map(k => m[k]) });
  }
  if (acao === "visibilidade") {
    // Público: só diz o que está oculto ou com data de liberação (nenhum dado de aluno).
    const cache = CacheService.getScriptCache();
    let m = null; try { m = JSON.parse(cache.get("vis") || "null"); } catch (err) {}
    if (!m) { m = lerVis_(); cache.put("vis", JSON.stringify(m), 120); }
    const t = String(p.turma || "");
    return json_({ ok: true, todas: m["*"] || {}, turma: t ? (m[t] || {}) : {} });
  }
  if (acao === "alunos") {
    const t = chave_(p.turma);
    if (arquivadas_()[t]) return json_({ ok: true, alunos: [] });
    const lista = lerTurmas_().filter(a => chave_(a.turma) === t).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    const curtos = nomesCurtos_(lista.map(a => a.nome));
    return json_({ ok: true, alunos: lista.map((a, i) => ({ id: idDe_(a.matricula), nome: curtos[i], temPin: !!a.pin })) });
  }
  if (acao === "ranking") {
    // Top 10 da turma em Conquistas (XP de estudos + PyNetSec + jogos): só o nome curto e os pontos.
    const t = chave_(p.turma);
    if (!t) return json_({ ok: true, lista: [] });
    const cache = CacheService.getScriptCache(), ck = "rk2:" + t;
    let lista = null; try { lista = JSON.parse(cache.get(ck) || "null"); } catch (err) {}
    if (!lista) {
      const pts = {};
      prog_().getDataRange().getValues().slice(1).forEach(r => { const m = String(r[2]).trim(); pts[m] = (pts[m] || 0) + (Number(r[8]) || 0); });
      const jv = jorn_().getDataRange().getValues().slice(1).filter(r => chave_(r[2]) === t);
      const alunos = lerTurmas_().filter(a => chave_(a.turma) === t);
      const curtos = nomesCurtos_(alunos.map(a => a.nome)), ap = {};
      alunos.forEach((a, i) => { ap[a.matricula] = curtos[i]; });
      // XP = pontos das disciplinas e do PyNetSec (aba Progresso) + XP dos jogos (aba Jornadas): mesma conta da página Conquistas,
      // calculada aqui para o ranking ficar em dia mesmo que o aluno não abra Conquistas.
      lista = jv.map(r => {
        const m = String(r[0]).trim();
        return { apelido: ap[m] || "", xp: (pts[m] || 0) + xpJogos_(lerJogos_(r[7])) };
      }).filter(x => x.apelido && x.xp > 0).sort((x, y) => y.xp - x.xp).slice(0, 10);
      cache.put(ck, JSON.stringify(lista), 60);
    }
    return json_({ ok: true, lista: lista });
  }
  // Ranking de um material numa turma
  const material = String(p.disciplina || "");
  const turma = chave_(p.turma);
  const linhas = prog_().getDataRange().getValues().slice(1).filter(r => r[0] === material && (!turma || chave_(r[5]) === turma));
  const curtos = nomesCurtos_(linhas.map(r => r[1]));
  const lista = linhas.map((r, i) => ({ turma: r[5], apelido: curtos[i], pontos: r[8], feitas: r[6], total: r[7] }))
    .sort((a, b) => b.pontos - a.pontos).slice(0, 200);
  return json_({ ok: true, lista: lista });
}

// Confere turma + id + PIN. No primeiro acesso (sem PIN na planilha), grava o PIN novo.
function autenticar_(d, sh) {
  const t = chave_(d.turma), id = String(d.id || "");
  if (arquivadas_()[t]) return { erro: "Esta turma foi encerrada. Fale com o professor." };
  const a = lerTurmas_().find(x => chave_(x.turma) === t && idDe_(x.matricula) === id);
  if (!a) return { erro: "Aluno não encontrado nesta turma. Fale com o professor." };
  const agora = new Date();
  if (a.bloqueio && a.bloqueio > agora) {
    const min = Math.ceil((a.bloqueio - agora) / 60000);
    return { erro: "Muitas tentativas erradas. Tente de novo em " + min + " minuto(s)." };
  }
  const pin = txt_(d.pin, 4);
  if (!/^\d{4}$/.test(pin)) return { erro: "O PIN precisa ter 4 números." };
  if (!a.pin) {
    if (!d.criarPin) return { erro: "Você ainda não tem PIN. Volte e crie o seu." };
    sh.getRange(a.linha, 6, 1, 4).setValues([["p" + pin, agora, 0, ""]]);
    sh.getRange(a.linha, 10, 1, 2).setValues([[aparelho_(d), ""]]);
    return { aluno: a, novo: true };
  }
  if (a.pin !== "p" + pin) {
    const n = a.tentativas + 1;
    sh.getRange(a.linha, 8, 1, 2).setValues([[n >= MAX_TENTATIVAS ? 0 : n, n >= MAX_TENTATIVAS ? new Date(agora.getTime() + BLOQUEIO_MIN * 60000) : ""]]);
    return { erro: n >= MAX_TENTATIVAS ? "PIN errado. Por segurança, espere " + BLOQUEIO_MIN + " minutos para tentar de novo." : "PIN errado. Confira e tente de novo." };
  }
  sh.getRange(a.linha, 7, 1, 3).setValues([[agora, 0, ""]]);
  sh.getRange(a.linha, 10, 1, 2).setValues([[aparelho_(d), ""]]);
  return { aluno: a };
}

// Jornadas: junta as páginas visitadas e os dias de estudo de todos os aparelhos do aluno
// e devolve o progresso dele em cada material (para a página jornadas.html).
const lista_ = (v, re, max) => (Array.isArray(v) ? v : []).map(x => String(x)).filter(x => re.test(x)).slice(0, max);
function jornada_(a, d, perfil) {
  const sh = jorn_();
  const v = sh.getDataRange().getValues();
  let linha = 0, vis = [], dias = [];
  for (let i = 1; i < v.length; i++) {
    if (String(v[i][0]).trim() === a.matricula) {
      linha = i + 1;
      vis = String(v[i][3] || "").split(" ").filter(Boolean);
      dias = String(v[i][4] || "").split(" ").filter(Boolean);
      break;
    }
  }
  const uv = Array.from(new Set(vis.concat(lista_(d.visitas, /^[a-z0-9]{1,8}$/, 500)))).slice(0, 500);
  const ud = Array.from(new Set(dias.concat(lista_(d.dias, /^\d{4}-\d{2}-\d{2}$/, 400)))).sort().slice(-366);
  // XP total da página Conquistas, calculado no aparelho do aluno (se não vier, mantém o que já estava).
  const xpAnt = linha ? Number(v[linha - 1][6]) || 0 : 0;
  const xp = d.xp != null && isFinite(Number(d.xp)) ? Math.max(0, Math.min(200000, Math.floor(Number(d.xp)))) : xpAnt;
  // Jogos da Trilha Rali: melhor resultado de cada sala, somando o que veio de todos os aparelhos.
  const jogos = juntaJogos_(linha ? lerJogos_(v[linha - 1][7]) : {}, d.jogos);
  const row = [a.matricula, a.nome, a.turma, uv.join(" "), ud.join(" "), new Date(), xp, JSON.stringify(jogos)];
  if (linha) sh.getRange(linha, 1, 1, 8).setValues([row]); else sh.appendRow(row);
  const materiais = prog_().getDataRange().getValues().slice(1).filter(r => String(r[2]).trim() === a.matricula)
    .map(r => ({ m: String(r[0]), f: Number(r[6]) || 0, t: Number(r[7]) || 0, p: Number(r[8]) || 0, em: r[9] ? new Date(r[9]).getTime() : 0 }));
  return { ok: true, perfil: perfil, jornada: { visitas: uv, dias: ud, materiais: materiais, jogos: jogos, xp: xp } };
}


// Jogos: { token: { tipo, sala, xp, acertos, em } }, no máximo 80 salas por aluno.
const xpJogos_ = j => Object.keys(j || {}).reduce((t, k) => t + (Number(j[k].xp) || 0), 0);
function lerJogos_(v) { try { const o = JSON.parse(v || "{}"); return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
function juntaJogos_(base, novos) {
  const out = {};
  Object.keys(base || {}).forEach(k => { out[k] = base[k]; });
  if (novos && typeof novos === "object" && !Array.isArray(novos)) {
    Object.keys(novos).slice(0, 80).forEach(k => {
      if (!/^[A-Za-z0-9_-]{2,40}$/.test(k)) return;
      const n = novos[k] || {}, x = Math.max(0, Math.min(100000, Math.floor(Number(n.xp) || 0)));
      const tipo = /^(ctf|cruz|desv|rali|quem|rpg)$/.test(String(n.tipo)) ? String(n.tipo) : "jogo";
      const item = { tipo: tipo, sala: txt_(n.sala, 60), xp: x, acertos: Math.max(0, Math.min(1000, Math.floor(Number(n.acertos) || 0))), em: Number(n.em) || Date.now() };
      if (!out[k] || item.xp >= (Number(out[k].xp) || 0)) out[k] = item;
    });
  }
  const ks = Object.keys(out).sort((x, y) => (Number(out[y].em) || 0) - (Number(out[x].em) || 0)).slice(0, 80), r = {};
  ks.forEach(k => { r[k] = out[k]; });
  return r;
}

// Aparelho em linhas gerais ("Android · Chrome"). Só o tipo de aparelho e o navegador, nada que identifique a pessoa.
const aparelho_ = d => txt_(d.aparelho, 40);

// Painel do professor: resumo por aluno. Exige a senha guardada em PROFESSOR_CHAVE.
function chaveErro_(d) {
  const chave = PropertiesService.getScriptProperties().getProperty("PROFESSOR_CHAVE");
  if (!chave) return "O painel ainda não foi ativado. Defina PROFESSOR_CHAVE no Apps Script.";
  const cache = CacheService.getScriptCache();
  const falhas = Number(cache.get("painel-falhas") || 0);
  if (falhas >= 5) return "Muitas tentativas. Espere 15 minutos.";
  if (String(d.chave || "") !== chave) { cache.put("painel-falhas", String(falhas + 1), 900); return "Senha incorreta."; }
  cache.remove("painel-falhas");
  return "";
}
function painel_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const alunos = lerTurmas_();
  const prog = prog_().getDataRange().getValues().slice(1);
  const agora = new Date();
  const porMat = {};
  prog.forEach(r => { (porMat[String(r[2]).trim()] = porMat[String(r[2]).trim()] || []).push({ material: r[0], feitas: Number(r[6]) || 0, total: Number(r[7]) || 0, pontos: Number(r[8]) || 0, em: r[9] ? new Date(r[9]).getTime() : 0 }); });
  const jor = {};
  jorn_().getDataRange().getValues().slice(1).forEach(r => {
    jor[String(r[0]).trim()] = { xp: Number(r[6]) || 0, dias: String(r[4] || "").split(" ").filter(Boolean), jogos: lerJogos_(r[7]) };
  });
  const lista = alunos.map(a => {
    const ms = porMat[a.matricula] || [], j = jor[a.matricula] || { xp: 0, dias: [], jogos: {} };
    const ultimoEnvio = ms.reduce((m, x) => Math.max(m, x.em), 0);
    const acesso = Math.max(a.acesso ? a.acesso.getTime() : 0, ultimoEnvio);
    return { turma: a.turma, curso: a.curso, turno: a.turno, nome: a.nome, matricula: a.matricula, aparelho: a.aparelho,
      acesso: acesso || null, dias: acesso ? Math.floor((agora.getTime() - acesso) / 86400000) : null,
      feitas: ms.reduce((s, x) => s + x.feitas, 0), total: ms.reduce((s, x) => s + x.total, 0), pontos: ms.reduce((s, x) => s + x.pontos, 0),
      materiais: ms.map(x => ({ material: x.material, feitas: x.feitas, total: x.total, pontos: x.pontos, em: x.em })), semPin: !a.pin,
      bloqueado: !!(a.bloqueio && a.bloqueio > agora), pediuPin: a.pedido && a.pin ? a.pedido.getTime() : null, xp: ms.reduce((t, x) => t + x.pontos, 0) + xpJogos_(j.jogos), diasEstudo: j.dias.length, ultimoDia: j.dias[j.dias.length - 1] || "",
      jogos: Object.keys(j.jogos).map(k => Object.assign({ token: k }, j.jogos[k])) };
  });
  return { ok: true, agora: agora.getTime(), diasAlerta: DIAS_ALERTA, alunos: lista, visibilidade: lerVis_(), arquivadas: Object.keys(arquivadas_()).map(k => arquivadas_()[k]) };
}


// Gestão de alunos pelo painel do professor (todas exigem a senha do painel).
function linhaDaMatricula_(sh, m) {
  const v = sh.getDataRange().getValues();
  for (let i = 1; i < v.length; i++) if (String(v[i][3]).trim() === m) return i + 1;
  return 0;
}
function gerenciar_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const sh = turmas_(), m = txt_(d.matricula, 30);
  if (!/^[A-Za-z0-9.-]{3,30}$/.test(m)) return { ok: false, erro: "Matrícula inválida." };
  const linha = linhaDaMatricula_(sh, m);
  if (d.acao === "alunoNovo") {
    if (linha) return { ok: false, erro: "Já existe um aluno com essa matrícula." };
    const nome = txt_(d.nome, 100), turma = txt_(d.turma, 60);
    if (nome.split(" ").length < 2) return { ok: false, erro: "Escreva nome e sobrenome." };
    if (!turma) return { ok: false, erro: "Escolha a turma." };
    sh.appendRow([turma, txt_(d.curso, 80), txt_(d.turno, 20), "'" + m, nome, "", "", 0, "", "", ""]);
    return { ok: true };
  }
  if (!linha) return { ok: false, erro: "Aluno não encontrado na planilha." };
  if (d.acao === "alunoPin") {
    // Zera o PIN e o bloqueio: no próximo acesso o aluno cria um PIN novo.
    sh.getRange(linha, 6, 1, 4).setValues([["", sh.getRange(linha, 7).getValue(), 0, ""]]);
    sh.getRange(linha, 11).setValue("");
    return { ok: true };
  }
  if (d.acao === "alunoEditar") {
    const nome = txt_(d.nome, 100), turma = txt_(d.turma, 60);
    if (nome.split(" ").length < 2) return { ok: false, erro: "Escreva nome e sobrenome." };
    if (!turma) return { ok: false, erro: "Escolha a turma." };
    sh.getRange(linha, 1, 1, 3).setValues([[turma, txt_(d.curso, 80), txt_(d.turno, 20)]]);
    sh.getRange(linha, 5).setValue(nome);
    return { ok: true };
  }
  return { ok: false, erro: "Ação desconhecida." };
}

// Importar vários alunos de uma vez (colados do Excel/CSV) e excluir uma turma inteira. Exigem a senha do painel.
function importarAlunos_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const sh = turmas_(), lista = Array.isArray(d.alunos) ? d.alunos.slice(0, 500) : [];
  if (!lista.length) return { ok: false, erro: "Nenhum aluno para importar." };
  const v = sh.getDataRange().getValues(), ja = {};
  for (let i = 1; i < v.length; i++) ja[String(v[i][3]).trim()] = 1;
  const linhas = [], pulados = [];
  lista.forEach(function (a) {
    const m = txt_(a.matricula, 30), nome = txt_(a.nome, 100), turma = txt_(a.turma, 60);
    if (!/^[A-Za-z0-9.-]{3,30}$/.test(m) || nome.split(" ").length < 2 || !turma) { pulados.push((nome || m || "?") + " (dados incompletos)"); return; }
    if (ja[m]) { pulados.push(nome + " (matrícula já cadastrada)"); return; }
    ja[m] = 1;
    linhas.push([turma, txt_(a.curso, 80), txt_(a.turno, 20), "'" + m, nome, "", "", 0, "", "", ""]);
  });
  if (linhas.length) sh.getRange(sh.getLastRow() + 1, 1, linhas.length, 11).setValues(linhas);
  return { ok: true, novos: linhas.length, pulados: pulados.slice(0, 20), totalPulados: pulados.length };
}
function renomearTurma_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const de = txt_(d.turma, 60), para = txt_(d.novo, 60);
  if (!de || !para) return { ok: false, erro: "Informe o nome atual e o novo." };
  if (de === para) return { ok: false, erro: "O nome novo é igual ao atual." };
  const trocar = (sh, col) => {
    const n = sh.getLastRow(); if (n < 2) return 0;
    const r = sh.getRange(2, col, n - 1, 1), v = r.getValues(); let c = 0;
    for (let i = 0; i < v.length; i++) if (String(v[i][0]).trim() === de) { v[i][0] = para; c++; }
    if (c) r.setValues(v);
    return c;
  };
  const alunos = trocar(turmas_(), 1);
  if (!alunos) return { ok: false, erro: "Turma não encontrada." };
  trocar(aba_(ABA_PROG, CAB_PROG), 6);
  trocar(jorn_(), 3);
  // Leva junto as regras de liberação que estavam salvas para o nome antigo (se o novo ainda não tiver regras).
  const sv = vis_(), vv = sv.getDataRange().getValues();
  let iDe = 0, iPara = 0;
  for (let i = 1; i < vv.length; i++) { const k = String(vv[i][0]).trim(); if (k === de) iDe = i + 1; if (k === para) iPara = i + 1; }
  if (iDe && !iPara) sv.getRange(iDe, 1).setValue(para);
  trocar(arq_(), 1);
  CacheService.getScriptCache().remove("vis");
  return { ok: true, alunos: alunos };
}
function excluirTurma_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const turma = txt_(d.turma, 60); if (!turma) return { ok: false, erro: "Escolha a turma." };
  const sh = turmas_(), v = sh.getDataRange().getValues();
  let n = 0;
  for (let i = v.length - 1; i >= 1; i--) if (String(v[i][0]).trim() === turma) { sh.deleteRow(i + 1); n++; }
  return { ok: true, removidos: n };
}

function arquivarTurma_(d) {
  const erro = chaveErro_(d); if (erro) return { ok: false, erro: erro };
  const turma = txt_(d.turma, 60); if (!turma) return { ok: false, erro: "Escolha a turma." };
  if (!lerTurmas_().some(a => chave_(a.turma) === chave_(turma))) return { ok: false, erro: "Turma nao encontrada." };
  const sh = arq_(), v = sh.getDataRange().getValues();
  let linha = 0;
  for (let i = 1; i < v.length; i++) if (chave_(v[i][0]) === chave_(turma)) { linha = i + 1; break; }
  if (d.arquivar === false) { if (linha) sh.deleteRow(linha); }
  else if (!linha) sh.appendRow([turma, new Date()]);
  CacheService.getScriptCache().removeAll(["vis", "rk2:" + chave_(turma)]);
  return { ok: true, arquivada: d.arquivar !== false };
}

// "Esqueci o PIN": público, só marca o pedido para o professor ver no painel (nenhum dado volta para o site).
function pedirPin_(d) {
  const t = chave_(d.turma), id = String(d.id || "");
  if (arquivadas_()[t]) return { ok: false, erro: "Esta turma foi encerrada." };
  const a = lerTurmas_().find(x => chave_(x.turma) === t && idDe_(x.matricula) === id);
  if (!a) return { ok: false, erro: "Aluno não encontrado nesta turma." };
  if (!a.pin) return { ok: true, semPin: true };
  const cache = CacheService.getScriptCache(), ck = "pp:" + id;
  if (!cache.get(ck)) { turmas_().getRange(a.linha, 11).setValue(new Date()); cache.put(ck, "1", 600); }
  return { ok: true };
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.acao === "painel") return json_(painel_(d));
    if (d.acao === "visibilidade") return json_(salvarVis_(d));
    if (d.acao === "alunoNovo" || d.acao === "alunoPin" || d.acao === "alunoEditar") return json_(gerenciar_(d));
    if (d.acao === "alunosImportar") return json_(importarAlunos_(d));
    if (d.acao === "turmaRenomear") return json_(renomearTurma_(d));
    if (d.acao === "turmaExcluir") return json_(excluirTurma_(d));
    if (d.acao === "turmaArquivar") return json_(arquivarTurma_(d));
    if (d.acao === "pedirPin") return json_(pedirPin_(d));
    const sh = turmas_();
    const r = autenticar_(d, sh);
    if (r.erro) return json_({ ok: false, erro: r.erro });
    const a = r.aluno;
    const curto = nomesCurtos_([a.nome])[0];
    const perfil = { id: idDe_(a.matricula), nome: a.nome, apelido: curto, curso: a.curso, turno: a.turno, turma: a.turma };

    if (d.acao === "jornada") return json_(jornada_(a, d, perfil));
    const material = txt_(d.disciplina, 40);
    if (d.acao === "entrar" || !material || material === "portal") return json_({ ok: true, perfil: perfil, novo: !!r.novo });

    const feitas = Math.max(0, Number(d.feitas) || 0), total = Math.max(0, Number(d.total) || 0);
    const pontos = Math.max(0, Math.min(100000, Number(d.pontos) || 0));
    const detalhe = JSON.stringify(d.detalhe || {}).slice(0, 2000);
    const sp = prog_();
    const lp = sp.getDataRange().getValues();
    const linha = [a.nome, a.matricula, a.curso, a.turno, a.turma, feitas, total, pontos, new Date(), detalhe];
    for (let i = 1; i < lp.length; i++) {
      if (lp[i][0] === material && String(lp[i][2]).trim() === a.matricula) {
        sp.getRange(i + 1, 2, 1, 10).setValues([linha]);
        return json_({ ok: true, perfil: perfil });
      }
    }
    sp.appendRow([material].concat(linha));
    return json_({ ok: true, perfil: perfil });
  } catch (err) {
    return json_({ ok: false, erro: "Erro no servidor do portal." });
  } finally {
    lock.releaseLock();
  }
}
