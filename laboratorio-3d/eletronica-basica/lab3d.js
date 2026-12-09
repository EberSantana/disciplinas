import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {RoundedBoxGeometry} from "three/addons/geometries/RoundedBoxGeometry.js";
import {EffectComposer} from "three/addons/postprocessing/EffectComposer.js";
import {RenderPass} from "three/addons/postprocessing/RenderPass.js";
import {UnrealBloomPass} from "three/addons/postprocessing/UnrealBloomPass.js";
import {OutputPass} from "three/addons/postprocessing/OutputPass.js";

try { await document.fonts.ready; } catch (e) {}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
let ANISO = 8;

/* ---------- materiais e utilitários ---------- */
const mTin = () => new THREE.MeshStandardMaterial({color: 0xd5d8dd, metalness: 1, roughness: .26});
const mMetal = (c = 0xb9bec6, r = .32) => new THREE.MeshStandardMaterial({color: c, metalness: 1, roughness: r});
const mPlast = (c, r = .42, cc = .5) => new THREE.MeshPhysicalMaterial({color: c, roughness: r, clearcoat: cc, clearcoatRoughness: .25});
function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; t.userData.draw = draw; t.userData.g = g;
  return t;
}
const F = (px, w = 700) => `${w} ${px}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
const FM = (px, w = 600) => `${w} ${px}px "JetBrains Mono", "Courier New", monospace`;
function lead(pts, r = .028, mat = mTin()) {
  const c = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  return new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(24, pts.length * 16), r, 12), mat);
}
function decal(w, h, t, transparent = true) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({map: t, transparent, roughness: .5, clearcoat: .3, polygonOffset: true, polygonOffsetFactor: -2}));
}
function rotulo(txt, cor = "#ffd166", h = .3) {
  const m = document.createElement("canvas").getContext("2d"); m.font = F(62);
  const cw = Math.ceil(Math.max(112, m.measureText(txt).width + 64));
  const t = tex(cw, 112, (g, w, hh) => {
    g.fillStyle = "rgba(8,20,13,.85)"; g.beginPath(); g.roundRect(4, 4, w - 8, hh - 8, 26); g.fill();
    g.strokeStyle = cor; g.lineWidth = 4; g.stroke();
    g.fillStyle = cor; g.font = F(62); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, hh / 2 + 3);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map: t, depthWrite: false, depthTest: false}));
  s.scale.set(h * cw / 112, h, 1); s.renderOrder = 10; s.userData.rotulo = true;
  return s;
}
const sombras = o => o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });

/* ---------- componentes ---------- */
function resistor({pe = 1.3, cols = ["#c62828", "#c62828", "#6b3a1e", "#c9a227"]} = {}) {
  const g = new THREE.Group();
  const prof = [[0, -1.12], [.2, -1.1], [.32, -1.02], [.37, -.9], [.365, -.78], [.3, -.68], [.3, .68], [.365, .78], [.37, .9], [.32, 1.02], [.2, 1.1], [0, 1.12]];
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 96), mPlast("#d9c29b", .5, .55));
  body.rotation.z = Math.PI / 2; g.add(body);
  g.userData.bands = [.55, .3, .05, -.5].map((y, i) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(.306, .306, .13, 96, 1, true), mPlast(cols[i], .35, .7));
    b.rotation.z = Math.PI / 2; b.position.x = -y; g.add(b); return b;
  });
  for (const s of [-1, 1]) g.add(lead([V(s * 1.08, 0, 0), V(s * 1.45, 0, 0), V(s * 1.62, -.1, 0), V(s * 1.68, -.3, 0), V(s * 1.68, -.3 - pe, 0)]));
  return g;
}
function pintaBandas(g, cols) {
  (g.userData.bands || []).forEach((b, i) => {
    const met = /c9a227|b8bcc2/i.test(cols[i]);
    b.material.color.set(cols[i]); b.material.metalness = met ? .95 : 0; b.material.roughness = met ? .28 : .35;
  });
}

function led({pe = 1.6, cor = "#ff2a2a", luz = true} = {}) {
  const g = new THREE.Group();
  const vidro = new THREE.MeshPhysicalMaterial({color: cor, roughness: .06, transmission: .55, thickness: .7, ior: 1.5, emissive: cor, emissiveIntensity: 0, clearcoat: 1});
  const sh = new THREE.Shape(); const a0 = Math.acos(.26 / .34);
  sh.absarc(0, 0, .34, a0, Math.PI * 2 - a0, false); sh.closePath();
  const fl = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {depth: .1, bevelEnabled: true, bevelSize: .01, bevelThickness: .01, curveSegments: 64}), vidro);
  fl.rotation.x = -Math.PI / 2; g.add(fl);
  const corpo = new THREE.Mesh(new THREE.CylinderGeometry(.29, .29, .58, 64), vidro); corpo.position.y = .39; g.add(corpo);
  const domo = new THREE.Mesh(new THREE.SphereGeometry(.29, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2), vidro); domo.position.y = .68; g.add(domo);
  const cop = new THREE.Mesh(new THREE.BoxGeometry(.16, .14, .1), mMetal(0x9aa0a8)); cop.position.set(.06, .36, 0); g.add(cop);
  const post = new THREE.Mesh(new THREE.BoxGeometry(.07, .22, .06), mMetal(0x9aa0a8)); post.position.set(-.1, .32, 0); g.add(post);
  g.add(lead([V(-.1, .2, 0), V(-.1, -pe - .4, 0)], .026));
  g.add(lead([V(.1, .2, 0), V(.1, -pe, 0)], .026));
  if (luz) { const l = new THREE.PointLight(cor, 0, 4, 1.6); l.position.y = .55; g.add(l); g.userData.luz = l; }
  g.userData.vidro = vidro;
  return g;
}
function acendeLed(g, {cor, brilho, queimou}) {
  const v = g.userData.vidro; if (!v) return;
  v.color.set(queimou ? "#3b2a22" : cor); v.emissive.set(cor);
  v.emissiveIntensity = queimou ? 0 : brilho * 2.4; v.transmission = queimou ? .05 : .55; v.roughness = queimou ? .7 : .06;
  if (g.userData.luz) { g.userData.luz.color.set(cor); g.userData.luz.intensity = queimou ? 0 : brilho * 4; }
}

function eletrolitico({pe = 1.3} = {}) {
  const g = new THREE.Group();
  const manga = tex(1024, 512, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#1a3a86"); gr.addColorStop(.5, "#2449a3"); gr.addColorStop(1, "#1a3a86");
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "#c7cfda"; c.fillRect(w * .67, 0, w * .16, h);
    c.fillStyle = "#1d3f8f"; for (let y = 50; y < h - 30; y += 90) c.fillRect(w * .735, y, w * .03, 46);
    c.save(); c.translate(w * .3, h / 2); c.rotate(-Math.PI / 2); c.fillStyle = "#e9eef6"; c.font = F(64); c.textAlign = "center";
    c.fillText("470µF  25V", 0, -10); c.font = F(44, 600); c.fillText("105 °C", 0, 46); c.restore();
  });
  const topo = tex(512, 512, (c, w, h) => {
    const gr = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, "#d9dde2"); gr.addColorStop(1, "#9aa1aa");
    c.fillStyle = gr; c.fillRect(0, 0, w, h); c.strokeStyle = "#5c636c"; c.lineWidth = 14; c.lineCap = "round";
    c.beginPath(); c.moveTo(w / 2, h * .14); c.lineTo(w / 2, h * .86); c.moveTo(w / 2, h / 2); c.lineTo(w * .2, h * .3); c.moveTo(w / 2, h / 2); c.lineTo(w * .8, h * .3); c.stroke();
  });
  const cil = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, 1.7, 96), [
    new THREE.MeshPhysicalMaterial({map: manga, roughness: .35, clearcoat: .9, clearcoatRoughness: .15}),
    new THREE.MeshStandardMaterial({map: topo, metalness: .9, roughness: .35}),
    mPlast("#111", .8, 0)]);
  cil.position.y = .85; g.add(cil);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(.48, .035, 16, 96), mPlast("#1f418f", .35, .8)); aro.rotation.x = Math.PI / 2; aro.position.y = 1.69; g.add(aro);
  g.add(lead([V(-.18, .05, 0), V(-.18, -pe + .3, 0)]));
  g.add(lead([V(.18, .05, 0), V(.18, -pe, 0)]));
  g.userData.rot = .75;
  return g;
}
function ceramico({pe = 1.2, cod = "104"} = {}) {
  const g = new THREE.Group();
  const d = new THREE.Mesh(new THREE.SphereGeometry(.55, 64, 40), mPlast("#c2622c", .55, .35)); d.scale.set(1, .9, .3); d.position.y = .75; g.add(d);
  const t = tex(256, 128, (c, w, h) => { c.fillStyle = "#3a1a08"; c.font = F(96); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(cod, w / 2, h / 2 + 4); });
  const dc = decal(.5, .25, t); dc.position.set(0, .78, .168); g.add(dc);
  for (const s of [-1, 1]) g.add(lead([V(s * .2, .4, 0), V(s * .22, .15, 0), V(s * .3, 0, 0), V(s * .3, -pe, 0)], .024));
  return g;
}
function diodo({pe = 1.3} = {}) {
  const g = new THREE.Group();
  const t = tex(512, 256, (c, w, h) => { c.fillStyle = "#121212"; c.fillRect(0, 0, w, h); c.save(); c.translate(w * .25, h / 2); c.rotate(Math.PI / 2); c.fillStyle = "#cfcfcf"; c.font = F(48, 600); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1N4007", 0, 0); c.restore(); });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.21, .21, 1.0, 64), [new THREE.MeshPhysicalMaterial({map: t, roughness: .3, clearcoat: .8}), mPlast("#111"), mPlast("#111")]);
  b.rotation.z = Math.PI / 2; g.add(b);
  const f = new THREE.Mesh(new THREE.CylinderGeometry(.214, .214, .14, 64, 1, true), mPlast("#cfd3d8", .4, .6)); f.rotation.z = Math.PI / 2; f.position.x = .36; g.add(f);
  for (const s of [-1, 1]) g.add(lead([V(s * .5, 0, 0), V(s * .85, 0, 0), V(s * 1.0, -.1, 0), V(s * 1.05, -.28, 0), V(s * 1.05, -.28 - pe, 0)]));
  return g;
}
function transistor({pe = 1.5, nome = "BC547"} = {}) {
  const g = new THREE.Group();
  const r = .36, y0 = -.14, a = Math.asin(y0 / r), w = Math.sqrt(r * r - y0 * y0);
  const sh = new THREE.Shape(); sh.moveTo(-w, y0); sh.lineTo(w, y0); sh.absarc(0, 0, r, a, Math.PI - a, false);
  const b = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {depth: .9, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, curveSegments: 64}), mPlast("#141414", .45, .4));
  b.rotation.x = -Math.PI / 2; g.add(b);
  const t = tex(256, 256, (c, w2, h) => { c.fillStyle = "#d9d9d9"; c.textAlign = "center"; c.font = F(64); c.fillText(nome, w2 / 2, 100); c.font = F(46, 600); c.fillText("C  B  E", w2 / 2, 170); });
  const dc = decal(.55, .55, t); dc.position.set(0, .48, .161); g.add(dc);
  [-.2, 0, .2].forEach(x => g.add(lead([V(x * .6, .05, .02), V(x * .6, -.2, .02), V(x, -.45, .02), V(x, -pe, .02)], .022)));
  g.userData.rot = .25;
  return g;
}
function regulador({pe = 1.2} = {}) {
  const g = new THREE.Group();
  const corpo = new THREE.Mesh(new RoundedBoxGeometry(.95, .85, .42, 3, .03), mPlast("#151515", .5, .3)); corpo.position.y = .425; g.add(corpo);
  const sh = new THREE.Shape(); sh.moveTo(-.475, 0); sh.lineTo(.475, 0); sh.lineTo(.475, .62); sh.lineTo(-.475, .62); sh.closePath();
  const fu = new THREE.Path(); fu.absarc(0, .32, .17, 0, Math.PI * 2, true); sh.holes.push(fu);
  const aba = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, {depth: .12, bevelEnabled: false, curveSegments: 48}), mMetal(0xc4c8ce, .3)); aba.position.set(0, .62, -.21); g.add(aba);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(.95, .62, .12), mMetal(0xc4c8ce, .3)); pl.position.set(0, .31, -.15); g.add(pl);
  const t = tex(512, 256, (c, w, h) => { c.fillStyle = "#e5e5e5"; c.textAlign = "center"; c.font = F(84); c.fillText("L7805CV", w / 2, 110); c.font = F(56, 600); c.fillText("+5 V  1,5 A", w / 2, 190); });
  const dc = decal(.8, .4, t); dc.position.set(0, .45, .215); g.add(dc);
  [-.26, 0, .26].forEach(x => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(.15, .26, .05), mTin()); s.position.set(x, -.13, 0); g.add(s);
    const p = new THREE.Mesh(new THREE.BoxGeometry(.07, pe, .04), mTin()); p.position.set(x, -.26 - pe / 2, 0); g.add(p);
  });
  return g;
}
function potenciometro({pe = .9} = {}) {
  const g = new THREE.Group();
  const lata = new THREE.Mesh(new THREE.CylinderGeometry(.8, .8, .42, 96), mMetal(0xc9ccd2, .38)); lata.rotation.x = Math.PI / 2; lata.position.y = 1.2; g.add(lata);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .12, 96), mPlast("#0f2f63", .5, .3)); base.rotation.x = Math.PI / 2; base.position.set(0, 1.2, -.26); g.add(base);
  const bu = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .35, 48), mMetal(0xd8c48a, .3)); bu.rotation.x = Math.PI / 2; bu.position.set(0, 1.2, .38); g.add(bu);
  const ei = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .6, 24), mMetal(0xc9ccd2, .45)); ei.rotation.x = Math.PI / 2; ei.position.set(0, 1.2, .85); g.add(ei);
  const kn = new THREE.Mesh(new THREE.CylinderGeometry(.46, .5, .5, 64), mPlast("#1b1b1b", .5, .4)); kn.rotation.x = Math.PI / 2; kn.position.set(0, 1.2, 1.1); g.add(kn);
  const ind = new THREE.Mesh(new THREE.BoxGeometry(.06, .32, .02), mPlast("#ffffff", .3)); ind.position.set(0, 1.38, 1.36); g.add(ind);
  [-.32, 0, .32].forEach(x => { const p = new THREE.Mesh(new THREE.BoxGeometry(.12, .4 + pe, .03), mTin()); p.position.set(x, .62 - (pe) / 2, -.1); g.add(p); });
  g.userData.rot = .5;
  return g;
}
function indutor({pe = 1} = {}) {
  const g = new THREE.Group(), R = .7, r = .3;
  const nucleo = new THREE.Mesh(new THREE.TorusGeometry(R, r, 48, 128), mPlast("#e9e2c8", .6, .2)); nucleo.position.y = 1.05; g.add(nucleo);
  const pts = [], N = 26, ro = r + .03;
  for (let i = 0; i <= 1400; i++) { const f = -1.2 + i / 1400 * (Math.PI * 2 - .6), p = N * f; pts.push(V((R + ro * Math.cos(p)) * Math.cos(f), 1.05 + (R + ro * Math.cos(p)) * Math.sin(f), ro * Math.sin(p))); }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 2800, .03, 8), mMetal(0xc87533, .28)));
  const cu = mMetal(0xc87533, .28);
  g.add(lead([pts[0], V(.25, .2, 0), V(.25, -pe, 0)], .03, cu));
  g.add(lead([pts[pts.length - 1], V(-.25, .2, 0), V(-.25, -pe, 0)], .03, cu));
  return g;
}
function bateria() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new RoundedBoxGeometry(1.05, 1.8, .66, 4, .07), mPlast("#151515", .4, .5)); b.position.y = .9; g.add(b);
  const t = tex(512, 880, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#c8742f"); gr.addColorStop(.45, "#e8a35c"); gr.addColorStop(.46, "#141414"); gr.addColorStop(1, "#0d0d0d");
    c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = "#141414"; c.textAlign = "center"; c.font = F(220); c.fillText("9V", w / 2, 300);
    c.fillStyle = "#f0f0f0"; c.font = F(64); c.fillText("ALCALINA", w / 2, 560); c.font = FM(40); c.fillText("6LR61", w / 2, 640);
    c.strokeStyle = "#e8a35c"; c.lineWidth = 6; c.strokeRect(40, 700, w - 80, 110); c.fillStyle = "#e8a35c"; c.font = F(46, 600); c.fillText("+   9 volts   −", w / 2, 773);
  });
  for (const z of [1, -1]) { const d = decal(.98, 1.68, t, false); d.position.set(0, .9, z * .332); if (z < 0) d.rotation.y = Math.PI; g.add(d); }
  const tp = new THREE.Mesh(new THREE.BoxGeometry(.96, .03, .58), mMetal(0xaab0b8, .35)); tp.position.y = 1.81; g.add(tp);
  const pos = new THREE.Mesh(new THREE.CylinderGeometry(.11, .12, .18, 48), mMetal(0xd9dce1, .22)); pos.position.set(-.25, 1.9, 0); g.add(pos);
  const neg = new THREE.Mesh(new THREE.CylinderGeometry(.19, .19, .18, 6, 1, true), mMetal(0xd9dce1, .22)); neg.position.set(.25, 1.9, 0); neg.material.side = THREE.DoubleSide; g.add(neg);
  const ni = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .16, 32), mPlast("#2a2a2a")); ni.position.set(.25, 1.88, 0); g.add(ni);
  g.userData.term = {pos: V(-.25, 2.0, 0), neg: V(.25, 2.0, 0)};
  return g;
}
function protoboard() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new RoundedBoxGeometry(6.4, .35, 3.4, 3, .05), mPlast("#f1efe6", .62, .15)); b.position.y = .175; g.add(b);
  const furos = [], cols = 30, xs = i => -2.9 + i * .2;
  const zMain = [-1.06, -.88, -.7, -.52, -.34, .34, .52, .7, .88, 1.06];
  for (let i = 0; i < cols; i++) zMain.forEach(z => furos.push([xs(i), z]));
  for (let i = 0; i < cols; i++) if (i % 6 !== 5) [-1.5, -1.33, 1.33, 1.5].forEach(z => furos.push([xs(i), z]));
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(.075, .02, .075), new THREE.MeshStandardMaterial({color: 0x1f1f1f, roughness: .9}), furos.length);
  const m4 = new THREE.Matrix4(); furos.forEach((f, i) => { m4.makeTranslation(f[0], .345, f[1]); im.setMatrixAt(i, m4); }); g.add(im);
  const canal = new THREE.Mesh(new THREE.BoxGeometry(6.1, .02, .16), new THREE.MeshStandardMaterial({color: 0xcfcbbd, roughness: .8})); canal.position.y = .343; g.add(canal);
  [[-1.62, "#d32f2f"], [-1.2, "#1e5bd8"], [1.2, "#d32f2f"], [1.62, "#1e5bd8"]].forEach(([z, c]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(6.0, .006, .035), new THREE.MeshStandardMaterial({color: c})); l.position.set(0, .352, z); g.add(l); });
  const r = resistor({pe: .3}); r.scale.setScalar(.34); r.position.set(-.9, .35 + .45 * .34, -.7); g.add(r);
  const l = led({pe: .3, luz: false}); l.scale.setScalar(.42); l.position.set(1.1, .35 + .2, .52); acendeLed(l, {cor: "#ff2a2a", brilho: .8, queimou: false}); g.add(l);
  const fio = (pts, c) => g.add(lead(pts, .04, mPlast(c, .4, .3)));
  fio([V(-2.3, .35, -1.5), V(-2.3, .7, -1.5), V(-1.5, .7, -.7), V(-1.5, .35, -.7)], "#e53935");
  fio([V(-.3, .35, -.7), V(-.2, .75, -.4), V(1.0, .75, .3), V(1.0, .35, .52)], "#fbc02d");
  fio([V(1.3, .35, .7), V(1.5, .6, 1.1), V(1.7, .6, 1.33), V(1.7, .35, 1.33)], "#1e88e5");
  return g;
}
function multimetro() {
  const g = new THREE.Group();
  const corpo = new THREE.Mesh(new RoundedBoxGeometry(2.4, 4, .62, 5, .2), mPlast("#f2b705", .6, .15)); corpo.position.y = 2; g.add(corpo);
  const pan = new THREE.Mesh(new RoundedBoxGeometry(2.05, 3.6, .1, 3, .05), mPlast("#1c1f22", .5, .4)); pan.position.set(0, 2, .3); g.add(pan);
  const ang = {off: 90, dcv: 40, acv: -10, ohm: -60, cont: -120, a10: 150};
  const lbl = {off: "OFF", dcv: "V⎓", acv: "V~", ohm: "Ω", cont: "🔊", a10: "A"};
  const K = {x: 0, y: -.32}, W = 820, H = 1440, px = (x, y) => [(x + 1.025) / 2.05 * W, (1.8 - y) / 3.6 * H];
  const face = tex(W, H, (c) => {
    c.fillStyle = "#1c1f22"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#f2f2f2"; c.font = F(54); c.textAlign = "center"; c.fillText("MULTÍMETRO DIGITAL", W / 2, 90);
    c.fillStyle = "#0b0d0e"; c.beginPath(); c.roundRect(60, 130, W - 120, 380, 26); c.fill();
    const [kx, ky] = px(K.x, K.y);
    c.strokeStyle = "#4a5057"; c.lineWidth = 6; c.beginPath(); c.arc(kx, ky, 270, 0, Math.PI * 2); c.stroke();
    for (const k in ang) { const a = ang[k] * Math.PI / 180; c.fillStyle = k === "a10" ? "#ff6b6b" : "#ffffff"; c.font = F(66); c.textBaseline = "middle"; c.fillText(lbl[k], kx + Math.cos(a) * 335, ky - Math.sin(a) * 335); c.strokeStyle = "#ffd166"; c.lineWidth = 8; c.beginPath(); c.moveTo(kx + Math.cos(a) * 250, ky - Math.sin(a) * 250); c.lineTo(kx + Math.cos(a) * 285, ky - Math.sin(a) * 285); c.stroke(); }
    const jy = px(0, -1.42)[1] + 92; c.font = F(46); c.fillStyle = "#ff6b6b"; c.fillText("10A", px(-.62, 0)[0], jy); c.fillStyle = "#fff"; c.fillText("COM", px(0, 0)[0], jy); c.fillStyle = "#ff6b6b"; c.fillText("VΩmA", px(.62, 0)[0], jy);
    c.font = F(30, 600); c.fillStyle = "#aab"; c.fillText("CAT II 600V", W / 2, H - 40);
  });
  const fd = decal(2.05, 3.6, face, false); fd.position.set(0, 2, .356); g.add(fd);
  const lcd = tex(512, 220, (c, w, h) => desenhaLCD(c, w, h, "9.42", "V⎓"));
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(1.66, .713), new THREE.MeshStandardMaterial({map: lcd, roughness: .3, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6})); tela.position.set(0, 2 + 1.8 - (320 / 1440) * 3.6, .368); g.add(tela);
  const kn = new THREE.Group(); kn.position.set(K.x, 2 + K.y, .36);
  const kb = new THREE.Mesh(new THREE.CylinderGeometry(.5, .52, .22, 72), mPlast("#2b2f33", .5, .4)); kb.rotation.x = Math.PI / 2; kb.position.z = .11; kn.add(kb);
  const ponte = new THREE.Mesh(new RoundedBoxGeometry(.24, .98, .16, 2, .06), mPlast("#3a3f45", .45, .5)); ponte.position.z = .26; kn.add(ponte);
  const pt = new THREE.Mesh(new THREE.BoxGeometry(.06, .34, .02), mPlast("#ffffff", .3)); pt.position.set(0, .3, .35); kn.add(pt);
  g.add(kn);
  const jacks = {a10: V(-.62, 2 - 1.42, .36), com: V(0, 2 - 1.42, .36), v: V(.62, 2 - 1.42, .36)};
  for (const [k, p] of Object.entries(jacks)) { const j = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .06, 48), mPlast(k === "com" ? "#111" : "#b71c1c", .4)); j.rotation.x = Math.PI / 2; j.position.copy(p); g.add(j); const f = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .07, 24), mMetal(0x777777)); f.rotation.x = Math.PI / 2; f.position.copy(p); g.add(f); }
  const bat = bateria(); bat.position.set(3.0, 0, .6); bat.rotation.y = -.35; g.add(bat);
  bat.updateMatrixWorld(true);
  const tp = bat.localToWorld(bat.userData.term.pos.clone()), tn = bat.localToWorld(bat.userData.term.neg.clone());
  const ponta = (term, cor) => {
    const h = new THREE.Group(); h.position.copy(term).add(V(0, .12, 0));
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.04, .25, 24), mMetal(0xdddddd, .2)); tip.rotation.x = Math.PI; tip.position.y = .12; h.add(tip);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(.075, .065, .95, 32), mPlast(cor, .4, .6)); cab.position.y = .72; h.add(cab);
    const gu = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, .05, 32), mPlast(cor, .4, .6)); gu.position.y = .3; h.add(gu);
    g.add(h); return term.clone().add(V(0, 1.32, 0));
  };
  const topoP = ponta(tp, "#c62828"), topoN = ponta(tn, "#1a1a1a");
  const cabo = (de, ate, cor) => lead([de, de.clone().add(V(0, -.2, .45)), V(de.x + .3, .06, 1.5), V((de.x + ate.x) / 2, .06, 1.9), V(ate.x - .2, .4, ate.z + .6), ate.clone().add(V(0, .4, .15)), ate], .045, mPlast(cor, .45, .4));
  g.add(cabo(jacks.com.clone(), topoN, "#1a1a1a"));
  g.userData.mm = {kn, ang, lcd, jacks, topoP, cabo, verm: null};
  setMM(g, "dcv", "9.42");
  return g;
}
function desenhaLCD(c, w, h, txt, uni) {
  const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#b8c6ad"); gr.addColorStop(1, "#9fb093"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.fillStyle = "rgba(20,30,20,.08)"; c.font = FM(150, 700); c.textAlign = "right"; c.textBaseline = "middle"; c.fillText("88.88", w - 110, h / 2 + 6);
  c.fillStyle = txt === "CURTO" ? "#5a0e0e" : "#121812"; c.fillText(txt, w - 110, h / 2 + 6);
  c.font = F(50); c.textAlign = "left"; c.fillText(uni, w - 100, h / 2 + 30);
}
function setMM(g, modo, txt) {
  const d = g.userData.mm; if (!d) return;
  d.kn.rotation.z = (d.ang[modo] - 90) * Math.PI / 180;
  const uni = {off: "", dcv: "V⎓", acv: "V~", ohm: "kΩ", cont: "Ω", a10: "A"}[modo];
  desenhaLCD(d.lcd.userData.g, 512, 220, modo === "off" ? "" : txt, uni); d.lcd.needsUpdate = true;
  if (d.verm) { g.remove(d.verm); d.verm.geometry.dispose(); }
  d.verm = d.cabo((modo === "a10" ? d.jacks.a10 : d.jacks.v).clone(), d.topoP, "#c62828"); sombras(d.verm); g.add(d.verm);
}
function transformador() {
  const g = new THREE.Group();
  const lam = tex(512, 512, (c, w, h) => { c.fillStyle = "#7d838b"; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { c.fillStyle = y % 16 ? "#8f969f" : "#6c727a"; c.fillRect(0, y, w, 4); } });
  const mlam = new THREE.MeshStandardMaterial({map: lam, metalness: .75, roughness: .42});
  const nuc = (w, h, d, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mlam); m.position.set(x, y, 0); g.add(m); };
  nuc(2.2, .4, 1.3, 0, .35); nuc(2.2, .4, 1.3, 0, 1.85); nuc(.38, 1.1, 1.3, -.91, 1.1); nuc(.38, 1.1, 1.3, .91, 1.1);
  const fita = tex(512, 256, (c, w, h) => { c.fillStyle = "#f2c94c"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a2c05"; c.textAlign = "center"; c.font = F(54); c.fillText("127/220 V ~", w / 2, 100); c.fillText("9 V  1 A", w / 2, 180); });
  const bob = new THREE.Mesh(new RoundedBoxGeometry(1.36, 1.5, 1.85, 4, .12), new THREE.MeshPhysicalMaterial({map: fita, roughness: .55, clearcoat: .2})); bob.position.y = 1.1; g.add(bob);
  for (const s of [-1, 1]) { const pe = new THREE.Mesh(new THREE.BoxGeometry(.6, .06, 1.5), mMetal(0xa7adb5, .4)); pe.position.set(s * 1.3, .03, 0); g.add(pe); const ab = new THREE.Mesh(new THREE.BoxGeometry(.06, .6, 1.5), mMetal(0xa7adb5, .4)); ab.position.set(s * 1.03, .33, 0); g.add(ab); }
  const fio = (x, cor, s) => g.add(lead([V(x, 1.7, .9), V(x, 1.9, 1.25), V(x + s * .6, 1.6, 1.6), V(x + s * 1.3, .3, 1.7), V(x + s * 1.6, .05, 1.8)], .04, mPlast(cor, .45, .4)));
  fio(-.35, "#1a1a1a", -1); fio(-.2, "#1a1a1a", -1); fio(.2, "#d32f2f", 1); fio(.35, "#d32f2f", 1);
  const r1 = rotulo("Primário (rede)", "#ffffff", .26); r1.position.set(-1.6, 2.4, 1.4); g.add(r1);
  const r2 = rotulo("Secundário 9 V", "#ffd166", .26); r2.position.set(1.6, 2.4, 1.4); g.add(r2);
  return g;
}
function ferro() {
  const g = new THREE.Group(), h = new THREE.Group();
  const cabo = new THREE.Mesh(new THREE.LatheGeometry([[0, -1.7], [.22, -1.7], [.3, -1.5], [.3, -.6], [.27, -.3], [.2, 0], [0, 0]].map(p => new THREE.Vector2(p[0], p[1])), 64), mPlast("#1d3e8a", .55, .3));
  cabo.rotation.z = -Math.PI / 2; h.add(cabo);
  for (let i = 0; i < 5; i++) { const a = new THREE.Mesh(new THREE.TorusGeometry(.305, .025, 12, 64), mPlast("#0d1f45", .7)); a.rotation.y = Math.PI / 2; a.position.x = -1.4 + i * .18; h.add(a); }
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 1.6, 48), mMetal(0xc7ccd3, .22)); tubo.rotation.z = -Math.PI / 2; tubo.position.x = .8; h.add(tubo);
  const pt = new THREE.Mesh(new THREE.ConeGeometry(.1, .55, 48), new THREE.MeshStandardMaterial({color: 0x9a9fa6, metalness: 1, roughness: .25, emissive: 0xff5a1f, emissiveIntensity: .35})); pt.rotation.z = -Math.PI / 2; pt.position.x = 1.87; h.add(pt);
  h.add(lead([V(-1.7, 0, 0), V(-2.1, -.05, .1), V(-2.5, -.6, .4), V(-2.6, -1.5, 1.2)], .07, mPlast("#222", .6)));
  const mola = []; for (let i = 0; i <= 600; i++) { const t = i / 600, a = t * Math.PI * 2 * 9; mola.push(V(.05 + t * 2.3, Math.cos(a) * (.42 - t * .1), Math.sin(a) * (.42 - t * .1))); }
  h.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mola), 1800, .03, 8), mMetal(0xd6d9de, .3)));
  h.rotation.z = -.5; h.position.set(0, 1.9, 0); g.add(h);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, .25, 64), mPlast("#2a2a2a", .5, .3)); base.position.set(1.25, .125, 0); g.add(base);
  const esp = new THREE.Mesh(new RoundedBoxGeometry(.9, .14, .7, 2, .05), mPlast("#f5d547", .95, 0)); esp.position.set(.7, .32, .3); g.add(esp);
  return g;
}
function placa({brilho = 1} = {}) {
  const g = new THREE.Group(), W = 1408, H = 1024, BX = 4.4, BZ = 3.2;
  const P = (x, z) => [(x + BX / 2) / BX * W, (z + BZ / 2) / BZ * H];
  const s = .38;
  const itens = [
    {k: "U1", f: regulador, x: -1.45, z: -.7, ry: 0, pads: [[-.26, 0], [0, 0], [.26, 0]]},
    {k: "C1", f: eletrolitico, x: -.35, z: -.75, ry: .75, pads: [[-.18, 0], [.18, 0]]},
    {k: "R1", f: resistor, x: .95, z: -.95, ry: 0, pads: [[-1.68, 0], [1.68, 0]]},
    {k: "D1", f: diodo, x: .95, z: -.25, ry: 0, pads: [[-1.05, 0], [1.05, 0]]},
    {k: "Q1", f: transistor, x: .15, z: .55, ry: 0, pads: [[-.2, 0], [0, 0], [.2, 0]]},
    {k: "C2", f: ceramico, x: -1.35, z: .6, ry: 0, pads: [[-.3, 0], [.3, 0]]},
    {k: "LED1", f: led, x: 1.55, z: .75, ry: 0, pads: [[-.1, 0], [.1, 0]]},
    {k: "R2", f: resistor, x: -.4, z: 1.1, ry: 0, pads: [[-1.68, 0], [1.68, 0]]}
  ];
  const pad = it => it.pads.map(([a, b]) => [it.x + a * s * Math.cos(it.ry), it.z - a * s * Math.sin(it.ry) + b]);
  const t = tex(W, H, c => {
    c.fillStyle = "#0e5c33"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#c99a45"; c.lineCap = "round"; c.lineJoin = "round"; c.lineWidth = 16;
    const all = itens.map(pad), linha = (pts) => { c.beginPath(); pts.forEach((p, i) => { const [x, y] = P(...p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); };
    linha([all[0][2], [all[0][2][0], -1.25], [all[1][1][0], -1.25], all[1][1]]);
    linha([all[1][1], [all[2][0][0], -.75], all[2][0]]);
    linha([all[2][1], [all[2][1][0], -.25], all[3][1]]);
    linha([all[3][0], [.15, -.25], [.15, .15], all[4][1]]);
    linha([all[4][0], [-.05, 1.1], all[7][1]]);
    linha([all[4][2], [.35, .75], all[6][1]]);
    linha([all[6][0], [1.45, 1.35], [-2.0, 1.35], [-2.0, all[5][0][1]], all[5][0]]);
    c.lineWidth = 26; linha([all[0][1], [-1.45, -.3], [-2.0, -.3], [-2.0, 1.35]]); linha([all[1][0], [-.53, -.3], [-1.45, -.3]]); linha([all[5][1], [-1.05, -.3]]);
    c.lineWidth = 16; linha([all[0][0], [-1.71, -1.35], [-1.9, -1.35]]);
    all.flat().forEach(p => { const [x, y] = P(...p); c.fillStyle = "#e4c06b"; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); c.fillStyle = "#3b2a10"; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill(); });
    c.fillStyle = "#f4f4f0"; c.strokeStyle = "#f4f4f0"; c.lineWidth = 4; c.font = F(40); c.textAlign = "center";
    itens.forEach(it => { const [x, y] = P(it.x, it.z); c.fillText(it.k, x + (it.k.startsWith("R") ? 0 : 0), y + (it.k.startsWith("R") || it.k === "D1" ? -48 : 92)); });
    [[-2.0, -1.4], [2.0, -1.4], [-2.0, 1.4], [2.0, 1.4]].forEach(p => { const [x, y] = P(...p); c.fillStyle = "#e4c06b"; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.fillStyle = "#081c10"; c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); });
    c.font = F(46); c.textAlign = "left"; c.fillText("ELETRÔNICA BÁSICA 3D · IFS", P(-1.2, 1.5)[0], P(0, 1.52)[1]); c.textAlign = "center"; c.fillText("+5V", P(-1.9, -1.46)[0] + 40, P(0, -1.46)[1]);
  });
  const bd = new THREE.Mesh(new RoundedBoxGeometry(BX, .1, BZ, 2, .03), mPlast("#0e5c33", .35, .8)); bd.position.y = .05; g.add(bd);
  const tp = decal(BX - .02, BZ - .02, t, false); tp.material.clearcoat = .9; tp.material.roughness = .35; tp.rotation.x = -Math.PI / 2; tp.position.y = .1015; g.add(tp);
  itens.forEach(it => {
    const o = it.f({pe: .35}); o.scale.setScalar(s); o.rotation.y = it.ry; o.position.set(it.x, 0, it.z);
    o.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(o); o.position.y = .1 - bb.min.y - .02;
    if (it.k === "LED1") { acendeLed(o, {cor: "#ff2a2a", brilho, queimou: false}); g.userData.led = o; }
    g.add(o);
  });
  const bor = new THREE.Mesh(new RoundedBoxGeometry(.55, .5, .7, 2, .04), mPlast("#1f8a4c", .5, .3)); bor.position.set(-1.95, .35, -.9); g.add(bor);
  [-1.05, -.75].forEach(z => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, .05, 24), mMetal(0xcfd3d8)); p.position.set(-1.95, .62, z + .15); g.add(p); });
  return g;
}

const BUILD = {resistor, potenciometro, capacitor: eletrolitico, ceramico, indutor, diodo, led: o => led({...o, pe: 1.4}), transistor, regulador, transformador, bateria, protoboard, multimetro, ferro, placa};
const ROT = {
  led: [["+ anodo (perna longa)", -.75, -1.9], ["− catodo", .6, -1.4]], capacitor: [["− negativo", -.75, -1.05], ["+ positivo", .7, -1.4]],
  diodo: [["A anodo", -1.25, -1.75], ["K catodo (faixa)", 1.35, -1.75]], transistor: [["C", -.24, -1.75], ["B", 0, -2.05], ["E", .24, -1.75]],
  regulador: [["Entrada", -.55, -1.65], ["GND", 0, -1.95], ["Saída", .55, -1.65]], bateria: [["+", -.25, 2.35], ["−", .25, 2.35]]
};

/* ---------- palco ---------- */
class Palco {
  constructor(el, {auto = false} = {}) {
    this.el = el;
    const r = this.r = new THREE.WebGLRenderer({antialias: true, alpha: true, powerPreference: "high-performance"});
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    ANISO = r.capabilities.getMaxAnisotropy();
    el.appendChild(r.domElement);
    const sc = this.sc = new THREE.Scene();
    const cs = getComputedStyle(el), cv = (n, d) => (cs.getPropertyValue(n) || "").trim() || d;
    this.cores = {a: cv("--stage-a", "#22492f"), b: cv("--stage-b", "#06110a"), mesa: cv("--mesa", "#0f2418")};
    sc.background = tex(512, 512, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h * .4, 10, w / 2, h * .5, w * .75); gr.addColorStop(0, this.cores.a); gr.addColorStop(1, this.cores.b); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
    this.cam = new THREE.PerspectiveCamera(32, 1, .05, 300);
    const c = this.ctl = new OrbitControls(this.cam, r.domElement);
    c.enableDamping = true; c.dampingFactor = .07; c.autoRotate = auto; c.autoRotateSpeed = .9; c.maxPolarAngle = Math.PI * .49; c.enablePan = false;
    c.addEventListener("start", () => { c.autoRotate = false; });
    const key = this.key = new THREE.DirectionalLight(0xfff3e6, 2.0); key.position.set(4, 8, 5); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = 5; sc.add(key, key.target);
    const rim = new THREE.DirectionalLight(0xb8e0ff, 1.1); rim.position.set(-6, 4, -5); sc.add(rim);
    sc.add(new THREE.HemisphereLight(0xe8fff2, 0x0b1a12, .45));
    const ch = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({opacity: .38})); ch.rotation.x = -Math.PI / 2; ch.receiveShadow = true; sc.add(ch);
    this.comp = new EffectComposer(r); this.comp.addPass(new RenderPass(sc, this.cam));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .45, 1.6); this.comp.addPass(this.bloom); this.comp.addPass(new OutputPass());
    this.ro = new ResizeObserver(() => this.tam()); this.ro.observe(el); this.tam();
    const loop = () => { this.raf = requestAnimationFrame(loop); c.update(); this.comp.render(); };
    loop();
  }
  tam() { const w = this.el.clientWidth || 300, h = this.el.clientHeight || 300; this.r.setSize(w, h); this.comp.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  pos(obj, {alto = .42, dist = 1.12} = {}) {
    obj.updateMatrixWorld(true);
    let bb = new THREE.Box3().setFromObject(obj, true); const ct = bb.getCenter(V());
    obj.position.x -= ct.x; obj.position.z -= ct.z; obj.position.y -= bb.min.y; obj.updateMatrixWorld(true);
    bb = new THREE.Box3().setFromObject(obj, true); const sf = bb.getBoundingSphere(new THREE.Sphere());
    const d = sf.radius / Math.sin(THREE.MathUtils.degToRad(this.cam.fov / 2)) * dist / Math.min(1, this.cam.aspect);
    const alvo = V(0, sf.center.y, 0); const dir = V(.42, alto, 1).normalize();
    this.cam.position.copy(alvo).addScaledVector(dir, d); this.ctl.target.copy(alvo);
    this.ctl.minDistance = sf.radius * 1.1; this.ctl.maxDistance = d * 2.5; this.cam.near = d / 100; this.cam.far = d * 20; this.cam.updateProjectionMatrix();
    const S = this.key.shadow.camera, R = sf.radius * 1.6; S.left = S.bottom = -R; S.right = S.top = R; S.near = .1; S.far = R * 8; S.updateProjectionMatrix();
    this.key.position.copy(alvo).add(V(R * .7, R * 1.6, R * .9)); this.key.target.position.copy(alvo);
    return sf.radius;
  }
  limpa(o) { o.traverse(m => { if (m.geometry) m.geometry.dispose(); const ms = Array.isArray(m.material) ? m.material : m.material ? [m.material] : []; ms.forEach(x => { for (const k in x) if (x[k] && x[k].isTexture) x[k].dispose(); x.dispose(); }); }); }
  fim() { cancelAnimationFrame(this.raf); this.ro.disconnect(); this.ctl.dispose(); this.limpa(this.sc); this.comp.dispose?.(); this.r.dispose(); this.r.domElement.remove(); }
}

let palco = null, atual = null, mesa = null, chave = null;
function monta(el, auto) { if (palco) palco.fim(); palco = new Palco(el, {auto}); atual = mesa = null; return palco; }

window.LAB = {
  hero(el) {
    if (!el || !el.isConnected) return;
    const p = monta(el, true); const o = placa(); sombras(o); p.sc.add(o); atual = o;
    p.pos(o, {alto: .95, dist: 1.0}); p.bloom.strength = .7;
  },
  lab(el) { if (!el || !el.isConnected) return; monta(el, true); const ld = el.querySelector(".load"); if (ld) ld.remove(); },
  show(k) {
    if (!palco || k === chave && atual) return; chave = k;
    if (atual) { palco.sc.remove(atual); palco.limpa(atual); } if (mesa) { palco.sc.remove(mesa); palco.limpa(mesa); }
    const o = BUILD[k]({}); if (o.userData.rot) o.rotation.y = o.userData.rot;
    (ROT[k] || []).forEach(([t, x, y]) => { const s = rotulo(t, t.startsWith("−") || t.startsWith("K") || t === "C" ? "#9ad7ff" : "#ffd166", .22); s.position.set(x, y, .15); o.add(s); });
    sombras(o); o.traverse(m => { if (m.userData.rotulo) m.castShadow = false; });
    palco.sc.add(o); atual = o;
    const R = palco.pos(o, {alto: k === "placa" || k === "protoboard" ? .95 : .42});
    mesa = new THREE.Group();
    const d = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.35, R * 1.4, R * .04, 128), new THREE.MeshStandardMaterial({color: palco.cores.mesa, roughness: .85, metalness: .1})); d.position.y = -R * .022; d.receiveShadow = true; mesa.add(d);
    const a = new THREE.Mesh(new THREE.TorusGeometry(R * 1.375, R * .012, 12, 160), mMetal(0xd98b4a, .35)); a.rotation.x = Math.PI / 2; mesa.add(a);
    palco.sc.add(mesa);
    palco.bloom.strength = k === "led" ? .75 : .4;
    palco.ctl.autoRotate = k !== "multimetro";
  },
  setResistor(cols) { if (atual && chave === "resistor") pintaBandas(atual, cols); },
  setLed(o) { if (atual && chave === "led") acendeLed(atual, o); },
  setMeter(modo, txt) { if (atual && chave === "multimetro") setMM(atual, modo, txt); },
  parar() { if (palco) { palco.fim(); palco = null; atual = mesa = null; chave = null; } }
};
window.dispatchEvent(new Event("lab-ready"));
