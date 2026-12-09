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
    this.ticks = []; this.onPick = null;
    const rc = new THREE.Raycaster(), pt = new THREE.Vector2(); let px0 = 0, py0 = 0;
    r.domElement.addEventListener("pointerdown", e => { px0 = e.clientX; py0 = e.clientY; });
    r.domElement.addEventListener("pointerup", e => {
      if (!this.onPick || Math.hypot(e.clientX - px0, e.clientY - py0) > 6) return;
      const b = r.domElement.getBoundingClientRect(); pt.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
      rc.setFromCamera(pt, this.cam);
      for (const h of rc.intersectObjects(sc.children, true)) { let o = h.object; while (o && !o.userData.parte) o = o.parent; if (o) { this.onPick(o.userData.parte); break; } }
    });
    const loop = (t) => { this.raf = requestAnimationFrame(loop); c.update(); for (const f of this.ticks) f(t || 0); this.comp.render(); };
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

/* ---------- Oficina: aparelhos ---------- */
function desenhaTela(c, w, h, estado, tipo) {
  const R = (x, y, ww, hh, r, cor) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, ww, hh, r); c.fill(); };
  const T = (txt, x, y, px, cor = "#fff", al = "center", wt = 700) => { c.fillStyle = cor; c.font = F(px, wt); c.textAlign = al; c.textBaseline = "middle"; c.fillText(txt, x, y); };
  const fundo = () => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#1e3a8a"); g.addColorStop(.55, "#0f766e"); g.addColorStop(1, "#14532d"); c.fillStyle = g; c.fillRect(0, 0, w, h); };
  const icones = () => {
    const pc = w > h; const cols = pc ? 8 : 4, s = Math.min(w, h) * (pc ? .09 : .15), gx = (w - cols * s) / (cols + 1);
    const cores = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7", "#ec4899", "#14b8a6", "#eab308"];
    for (let i = 0; i < (pc ? 16 : 16); i++) { const cx = gx + (i % cols) * (s + gx), cy = (pc ? h * .2 : h * .2) + Math.floor(i / cols) * (s * 1.45); R(cx, cy, s, s, s * .24, cores[i % 8]); }
    if (!pc) T("12:30", w / 2, h * .1, h * .06);
  };
  c.clearRect(0, 0, w, h);
  if (estado === "preta" || estado === "desligado") { c.fillStyle = "#050607"; c.fillRect(0, 0, w, h); return; }
  if (estado === "semsinal") { c.fillStyle = "#020304"; c.fillRect(0, 0, w, h); R(w * .3, h * .38, w * .4, h * .24, 10, "#1f2937"); T("Sem sinal", w / 2, h * .46, h * .08); T("Entrada: HDMI 1", w / 2, h * .54, h * .05, "#9ca3af", "center", 600); return; }
  if (estado === "telaazul") { c.fillStyle = "#1767c4"; c.fillRect(0, 0, w, h); T(":(", w * .1, h * .25, h * .2, "#fff", "left"); T("O computador encontrou um problema e precisa reiniciar.", w * .1, h * .48, h * .055, "#fff", "left", 600); T("Código de parada: MEMORY_MANAGEMENT", w * .1, h * .66, h * .045, "#dbeafe", "left", 600); T("Reiniciando… 35%", w * .1, h * .78, h * .045, "#dbeafe", "left", 600); return; }
  fundo(); icones();
  if (estado === "bateria") { c.fillStyle = "rgba(0,0,0,.78)"; c.fillRect(0, 0, w, h); const bw = Math.min(w, h) * .5, bh = bw * .45, x = (w - bw) / 2, y = h * .42; c.strokeStyle = "#fff"; c.lineWidth = bw * .05; c.strokeRect(x, y, bw, bh); R(x + bw, y + bh * .3, bw * .07, bh * .4, 3, "#fff"); R(x + bw * .06, y + bh * .12, bw * .12, bh * .76, 3, "#ef4444"); T("1% · conecte o carregador", w / 2, y + bh * 1.6, Math.min(w, h) * .06); }
  if (estado === "lento") { c.fillStyle = "rgba(0,0,0,.55)"; c.fillRect(0, 0, w, h); R(w * .1, h * .4, w * .8, h * .2, 18, "#111827"); T("Armazenamento quase cheio", w / 2, h * .45, Math.min(w, h) * .055); R(w * .16, h * .52, w * .68, h * .025, 8, "#374151"); R(w * .16, h * .52, w * .66, h * .025, 8, "#ef4444"); T("98% usado", w / 2, h * .57, Math.min(w, h) * .045, "#fca5a5"); }
  if (estado === "agua") { for (let i = 0; i < 40; i++) { c.fillStyle = "rgba(186,230,253,.5)"; c.beginPath(); c.arc((i * 97) % w, (i * 173) % h, 6 + (i % 5) * 5, 0, 7); c.fill(); } for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? "rgba(236,72,153,.6)" : "rgba(34,211,238,.6)"; c.fillRect(0, h * (.15 + i * .11), w, h * .012); } }
  if (estado === "travado") { c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(0, 0, w, h); R(w * .12, h * .4, w * .76, h * .2, 18, "#f9fafb"); T("O app não está respondendo", w / 2, h * .46, Math.min(w, h) * .055, "#111"); T("Aguardar      Fechar", w / 2, h * .54, Math.min(w, h) * .05, "#2563eb"); }
  if (estado === "semwifi") { const cx = w / 2, cy = h * .45, r = Math.min(w, h) * .18; c.fillStyle = "rgba(0,0,0,.6)"; c.fillRect(0, 0, w, h); c.strokeStyle = "#fff"; c.lineWidth = r * .14; c.lineCap = "round"; for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(cx, cy + r * .6, r * i / 3, -Math.PI * .78, -Math.PI * .22); c.stroke(); } c.strokeStyle = "#ef4444"; c.beginPath(); c.moveTo(cx - r * .7, cy - r * .5); c.lineTo(cx + r * .7, cy + r * .6); c.stroke(); T("Sem internet", cx, cy + r * 1.3, Math.min(w, h) * .065); }
  if (estado === "quente") { c.fillStyle = "rgba(124,45,18,.82)"; c.fillRect(0, 0, w, h); T("🌡", w / 2, h * .38, Math.min(w, h) * .22); T("Temperatura alta", w / 2, h * .58, Math.min(w, h) * .07); T("Deixe esfriar antes de usar", w / 2, h * .66, Math.min(w, h) * .045, "#fde68a", "center", 600); }
  if (estado === "resolvido") { c.fillStyle = "rgba(20,83,45,.7)"; c.fillRect(0, 0, w, h); T("✔", w / 2, h * .42, Math.min(w, h) * .25, "#bbf7d0"); T("Resolvido!", w / 2, h * .62, Math.min(w, h) * .08); }
}
function telaMesh(w, h, px, estado = "ok") {
  const W = px, H = Math.round(px * h / w);
  const t = tex(W, H, (c) => desenhaTela(c, W, H, estado));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .55, roughness: .15, metalness: 0}));
  m.userData.tela = {t, W, H};
  return m;
}
function marca(o, id) { o.userData.parte = id; return o; }
function explode(g, o, v) { (g.userData.ex || (g.userData.ex = [])).push({o, base: o.position.clone(), to: o.position.clone().add(v)}); }
function chips(g, x, y, z, n, cor = "#111") { for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.18 + (i % 2) * .1, .02, .18), mPlast(cor, .5, .2)); b.position.set(x + (i % 3) * .28, y, z + Math.floor(i / 3) * .26); g.add(b); } }

function portatil(tipo) {
  const tab = tipo === "tablet", W = tab ? 2.5 : 1.55, H = tab ? 3.5 : 3.2, D = tab ? .14 : .17, r = tab ? .14 : .2;
  const g = new THREE.Group(), y0 = H / 2;
  const cor = tab ? "#9aa3ad" : "#2b3440";
  const tras = new THREE.Group(); marca(tras, "traseira");
  const tb = new THREE.Mesh(new RoundedBoxGeometry(W, H, D * .5, 6, Math.min(r, D * .24)), new THREE.MeshPhysicalMaterial({color: cor, metalness: .6, roughness: .35, clearcoat: .6})); tb.position.z = -D * .25; tras.add(tb);
  const cam = new THREE.Group(); marca(cam, "camera");
  const cb = new THREE.Mesh(new RoundedBoxGeometry(tab ? .5 : .62, tab ? .5 : .62, .06, 4, .1), new THREE.MeshPhysicalMaterial({color: cor, metalness: .5, roughness: .25, clearcoat: 1})); cam.add(cb);
  [[-.13, .13], [.13, -.13], tab ? null : [-.13, -.13]].filter(Boolean).forEach(([x, y]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .05, 32), mPlast("#05070a", .1, 1)); l.rotation.x = Math.PI / 2; l.position.set(x * (tab ? .8 : 1), y * (tab ? .8 : 1), -.03); cam.add(l); const a = new THREE.Mesh(new THREE.TorusGeometry(.1, .015, 8, 32), mMetal(0x9aa0a8)); a.position.copy(l.position); a.position.z -= .02; cam.add(a); });
  cam.position.set(-W / 2 + (tab ? .4 : .45), H / 2 - (tab ? .4 : .45), -D * .5 - .02); tras.add(cam);
  tras.position.y = y0; g.add(tras); explode(g, tras, V(0, 0, -1.1));
  const meio = new THREE.Group(); meio.position.y = y0; g.add(meio);
  const bat = new THREE.Mesh(new RoundedBoxGeometry(W * .72, H * .5, D * .26, 2, .02), mPlast("#1f2937", .5, .3));
  const bl = tex(512, 512, (c, w, h) => { c.fillStyle = "#1f2937"; c.fillRect(0, 0, w, h); c.fillStyle = "#e5e7eb"; c.textAlign = "center"; c.font = F(60); c.fillText("Li-ion", w / 2, 180); c.font = F(46, 600); c.fillText("3,85 V  " + (tab ? "8000" : "4500") + " mAh", w / 2, 260); c.fillStyle = "#f59e0b"; c.font = F(36, 600); c.fillText("⚠ não perfure · não aqueça", w / 2, 360); });
  const bd = decal(W * .68, H * .46, bl, false); bd.position.z = D * .131; bat.add(bd);
  bat.position.set(0, -H * .1, 0); marca(bat, "bateria"); meio.add(bat); explode(g, bat, V(0, -.2, .55));
  const pl = new THREE.Group(); marca(pl, "placa");
  const pb = new THREE.Mesh(new THREE.BoxGeometry(W * .8, H * .24, .02), mPlast("#14532d", .45, .5)); pl.add(pb);
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.2 + (i % 2) * .12, .16 + (i % 3) * .05, .04), i === 0 ? mMetal(0xb8bec7, .3) : mPlast("#0b0f14", .5, .3)); c.position.set(-W * .3 + i * W * .15, (i % 2 - .5) * .12, .03); pl.add(c); }
  pl.position.set(0, H * .3, 0); meio.add(pl); explode(g, pl, V(0, .25, .35));
  const porta = new THREE.Mesh(new RoundedBoxGeometry(.3, .08, .09, 2, .035), mPlast("#0a0a0a", .4)); porta.position.set(0, -H / 2 + .01, 0); marca(porta, "porta"); meio.add(porta);
  const pin = new THREE.Mesh(new THREE.BoxGeometry(.2, .03, .02), mMetal(0xd4b26a, .3)); pin.position.set(0, -H / 2 + .02, 0); marca(pin, "porta"); meio.add(pin);
  const af = new THREE.Group(); marca(af, "altofalante");
  for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .05, 12), mPlast("#050505", .6)); f.position.set((tab ? -W / 2 + .02 : .3 + i * .07), tab ? -H * .3 + i * .1 : -H / 2 + .015, 0); if (tab) f.rotation.z = Math.PI / 2; af.add(f); }
  meio.add(af);
  const bt = new THREE.Group(); marca(bt, "botoes");
  [[.2, .38], [-.35, .26], [-.68, .26]].forEach(([y, l]) => { const b = new THREE.Mesh(new RoundedBoxGeometry(.05, l, .07, 2, .02), mMetal(0x7b8591, .35)); b.position.set(W / 2 + .02, H * .1 + y, 0); bt.add(b); });
  meio.add(bt); explode(g, bt, V(.45, 0, 0));
  if (!tab) { const chip = new THREE.Mesh(new RoundedBoxGeometry(.04, .42, .06, 2, .02), mMetal(0x9aa3ad, .3)); chip.position.set(-W / 2 - .01, H * .15, 0); marca(chip, "chip"); meio.add(chip); explode(g, chip, V(-.5, 0, 0)); }
  const fr = new THREE.Group(); marca(fr, "tela");
  const vid = new THREE.Mesh(new RoundedBoxGeometry(W, H, D * .3, 6, Math.min(r, D * .14)), new THREE.MeshPhysicalMaterial({color: "#05070a", roughness: .05, clearcoat: 1, metalness: .2})); fr.add(vid);
  const bz = tab ? .12 : .07; const tl = telaMesh(W - bz * 2, H - bz * 2 - (tab ? 0 : .05), tab ? 768 : 512); tl.position.z = D * .151; fr.add(tl);
  if (!tab) { const n = new THREE.Mesh(new RoundedBoxGeometry(.4, .09, .01, 2, .04), mPlast("#000")); n.position.set(0, H / 2 - .16, D * .156); fr.add(n); }
  fr.position.set(0, y0, D * .3); g.add(fr); explode(g, fr, V(0, 0, 1.0));
  g.userData.tela = tl; g.userData.rot = -.35;
  return g;
}
function notebook() {
  const g = new THREE.Group(), al = new THREE.MeshPhysicalMaterial({color: "#c9ced6", metalness: .75, roughness: .32, clearcoat: .3});
  const bandeja = new THREE.Mesh(new RoundedBoxGeometry(3.4, .07, 2.3, 4, .03), al); bandeja.position.y = .035; g.add(bandeja);
  const bat = new THREE.Mesh(new RoundedBoxGeometry(2.2, .05, .62, 2, .02), mPlast("#1f2937", .5, .3)); bat.position.set(0, .095, .62); marca(bat, "bateria"); g.add(bat);
  const pl = new THREE.Mesh(new THREE.BoxGeometry(2.0, .02, .95), mPlast("#14532d", .45, .5)); pl.position.set(-.35, .08, -.45); marca(pl, "placa"); g.add(pl);
  chips(g, -1.1, .1, -.75, 5); g.children.slice(-5).forEach(o => marca(o, "placa"));
  const mem = new THREE.Group(); marca(mem, "memoria");
  [0, 1].forEach(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(.75, .02, .3), mPlast("#166534", .4, .5)); m.position.set(0, i * .03, 0); mem.add(m); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(.13, .015, .14), mPlast("#0b0f14")); c.position.set(-.27 + k * .18, i * .03 + .017, 0); mem.add(c); } const ct = new THREE.Mesh(new THREE.BoxGeometry(.75, .021, .04), mMetal(0xd4b26a, .3)); ct.position.set(0, i * .03, .15); mem.add(ct); });
  mem.position.set(.1, .1, -.3); g.add(mem);
  const ssd = new THREE.Group(); marca(ssd, "ssd"); const sb = new THREE.Mesh(new THREE.BoxGeometry(.6, .015, .2), mPlast("#0f172a", .4, .5)); ssd.add(sb); const sl = new THREE.Mesh(new THREE.BoxGeometry(.4, .01, .15), mPlast("#e5e7eb", .5)); sl.position.y = .012; ssd.add(sl); ssd.position.set(.15, .1, .1); g.add(ssd);
  const co = new THREE.Group(); marca(co, "cooler");
  const ca = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, .06, 48), mPlast("#111827", .5)); co.add(ca);
  for (let i = 0; i < 11; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(.26, .02, .06), mPlast("#374151", .4)); p.rotation.y = i * Math.PI * 2 / 11; p.position.set(Math.cos(i * Math.PI * 2 / 11) * .14, .035, -Math.sin(i * Math.PI * 2 / 11) * .14); co.add(p); }
  const hp = lead([V(-.9, .03, .05), V(-.4, .03, 0), V(0, .03, 0)], .035, mMetal(0xc87533, .3)); co.add(hp);
  for (let i = 0; i < 9; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.03, .05, .3), mMetal(0x9aa0a8, .3)); f.position.set(.36 + i * .045, .03, 0); co.add(f); }
  co.position.set(1.05, .1, -.6); g.add(co); co.userData.ventoinha = co.children.slice(1, 12);
  const dk = new THREE.Group(); g.add(dk); dk.position.y = .07; explode(g, dk, V(0, 1.6, 0));
  const deck = new THREE.Mesh(new RoundedBoxGeometry(3.4, .07, 2.3, 4, .03), al); deck.position.y = .035; dk.add(deck);
  const kb = new THREE.Group(); marca(kb, "teclado"); dk.add(kb);
  const kbase = new THREE.Mesh(new THREE.BoxGeometry(2.95, .01, 1.0), mPlast("#1f2937", .6)); kbase.position.set(0, .071, -.35); kb.add(kbase);
  const keys = [], kw = .17;
  for (let rI = 0; rI < 5; rI++) for (let k = 0; k < 15; k++) keys.push([-1.4 + k * .2, -.77 + rI * .2, kw]);
  keys.push([0, .23, 1.0]);
  const km = new THREE.InstancedMesh(new RoundedBoxGeometry(1, .03, .17, 2, .01), mPlast("#111827", .55, .2), keys.length);
  const m4 = new THREE.Matrix4(); keys.forEach(([x, z, w], i) => { m4.compose(V(x, .09, z), new THREE.Quaternion(), V(w, 1, 1)); km.setMatrixAt(i, m4); }); kb.add(km);
  const tp = new THREE.Mesh(new RoundedBoxGeometry(1.0, .01, .6, 2, .03), new THREE.MeshPhysicalMaterial({color: "#b8bec7", metalness: .6, roughness: .25, clearcoat: .8})); tp.position.set(0, .072, .7); marca(tp, "touchpad"); dk.add(tp);
  const pr = new THREE.Group(); marca(pr, "portas"); [-.5, -.25, 0, .3].forEach((z, i) => { const p = new THREE.Mesh(new THREE.BoxGeometry(.02, .05, i === 3 ? .12 : .16), mPlast("#0a0a0a")); p.position.set(-1.705, .035, z); pr.add(p); }); dk.add(pr);
  const lid = new THREE.Group(); lid.position.set(0, .07, -1.13); lid.rotation.x = -.28; dk.add(lid); marca(lid, "tela");
  const lc = new THREE.Mesh(new RoundedBoxGeometry(3.4, 2.15, .07, 4, .03), al); lc.position.set(0, 1.08, -.035); lid.add(lc);
  const bz = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 2.05), mPlast("#05070a", .1, 1)); bz.position.set(0, 1.08, .001); lid.add(bz);
  const tl = telaMesh(3.1, 1.9, 1024); tl.position.set(0, 1.08, .004); lid.add(tl);
  const car = new THREE.Group(); marca(car, "carregador");
  const cbx = new THREE.Mesh(new RoundedBoxGeometry(.8, .22, .4, 3, .05), mPlast("#111", .5, .3)); cbx.position.set(-2.9, .11, .4); car.add(cbx);
  const led_ = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), new THREE.MeshStandardMaterial({color: "#22c55e", emissive: "#22c55e", emissiveIntensity: 3})); led_.position.set(-2.5, .15, .4); car.add(led_);
  car.add(lead([V(-2.5, .1, .4), V(-2.2, .03, .5), V(-1.9, .03, .2), V(-1.75, .11, -.25)], .03, mPlast("#111", .5)));
  g.add(car);
  g.userData.tela = tl; g.userData.rot = .45; g.userData.cooler = co;
  return g;
}
function computador() {
  const g = new THREE.Group(), preto = mPlast("#161a20", .55, .3);
  const caixa = (w, h, d, x, y, z, m = preto) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); g.add(b); return b; };
  caixa(2.0, .05, .9, 0, .025, 0); caixa(2.0, .05, .9, 0, 2.0, 0); caixa(.05, 2.0, .9, -1.0, 1.0, 0); caixa(.05, 2.0, .9, 1.0, 1.0, 0); caixa(2.0, 2.0, .04, 0, 1.0, -.45);
  const bt = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .04, 32), new THREE.MeshStandardMaterial({color: "#ddd", emissive: "#38bdf8", emissiveIntensity: 1.5, metalness: .5})); bt.rotation.z = Math.PI / 2; bt.position.set(1.03, 1.8, .2); marca(bt, "botao"); g.add(bt);
  const vid = new THREE.Mesh(new THREE.BoxGeometry(1.96, 1.96, .02), new THREE.MeshPhysicalMaterial({color: "#9fb4c7", transparent: true, opacity: .18, roughness: .05, metalness: 0})); vid.position.set(0, 1.0, .45); g.add(vid); explode(g, vid, V(0, 0, 1.3));
  const mbt = tex(512, 512, (c, w, h) => { c.fillStyle = "#101820"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f3e4c"; c.lineWidth = 3; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo(Math.random() * w, Math.random() * h); c.lineTo(Math.random() * w, Math.random() * h); c.stroke(); } c.fillStyle = "#1f2937"; c.fillRect(30, 300, 450, 40); c.fillRect(30, 380, 450, 30); });
  const mb = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.55, .03), new THREE.MeshStandardMaterial({map: mbt, roughness: .6})); mb.position.set(.05, 1.15, -.41); marca(mb, "placamae"); g.add(mb);
  const cpu = new THREE.Group(); marca(cpu, "cpu");
  const ab = new THREE.Mesh(new THREE.BoxGeometry(.6, .6, .5), mMetal(0xa3aab3, .35)); cpu.add(ab);
  for (let i = 0; i < 12; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.6, .015, .5), mMetal(0xd1d5db, .3)); f.position.y = -.28 + i * .05; cpu.add(f); }
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .06, 48), mPlast("#0b0f14", .5)); fan.rotation.x = Math.PI / 2; fan.position.z = .28; cpu.add(fan);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .07, 24), new THREE.MeshStandardMaterial({color: "#38bdf8", emissive: "#38bdf8", emissiveIntensity: 1.2})); hub.rotation.x = Math.PI / 2; hub.position.z = .29; cpu.add(hub);
  cpu.position.set(-.15, 1.45, -.13); g.add(cpu); explode(g, cpu, V(0, 0, 1.0));
  const ram = new THREE.Group(); marca(ram, "memoria");
  [0, 1].forEach(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(.04, .7, .2), mPlast("#7f1d1d", .4, .5)); m.position.set(i * .09, 0, 0); ram.add(m); const l = new THREE.Mesh(new THREE.BoxGeometry(.045, .7, .02), new THREE.MeshStandardMaterial({color: "#f43f5e", emissive: "#f43f5e", emissiveIntensity: 1.3})); l.position.set(i * .09, 0, .1); ram.add(l); });
  ram.position.set(.35, 1.45, -.29); g.add(ram); explode(g, ram, V(0, 0, .8));
  const gpu = new THREE.Group(); marca(gpu, "gpu");
  const gb = new THREE.Mesh(new RoundedBoxGeometry(1.35, .14, .42, 2, .03), mPlast("#1f2937", .4, .5)); gpu.add(gb);
  [-.32, .32].forEach(x => { const f = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .03, 48), mPlast("#0b0f14", .5)); f.position.set(x, -.08, 0); gpu.add(f); });
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.35, .02, .42), mPlast("#14532d", .5)); pcb.position.y = .08; gpu.add(pcb);
  gpu.position.set(-.2, .95, -.15); g.add(gpu); explode(g, gpu, V(0, 0, 1.3));
  const psu = new THREE.Group(); marca(psu, "fonte");
  const pb = new THREE.Mesh(new THREE.BoxGeometry(.8, .45, .8), mPlast("#0b0f14", .5, .3)); psu.add(pb);
  const pl = tex(256, 128, (c, w, h) => { c.fillStyle = "#facc15"; c.fillRect(0, 0, w, h); c.fillStyle = "#111"; c.font = F(36); c.textAlign = "center"; c.fillText("⚠ ALTA TENSÃO", w / 2, 55); c.font = F(26, 600); c.fillText("não abra", w / 2, 95); });
  const pd = decal(.5, .25, pl, false); pd.position.set(0, 0, .401); psu.add(pd);
  psu.position.set(-.55, .28, 0); g.add(psu);
  const sw = new THREE.Mesh(new THREE.BoxGeometry(.03, .1, .06), mPlast("#e11d48")); sw.position.set(-1.03, .3, .25); marca(sw, "fonte"); g.add(sw);
  const ssd = new THREE.Mesh(new RoundedBoxGeometry(.45, .05, .32, 2, .02), mPlast("#334155", .4, .5)); ssd.position.set(.55, .1, .1); marca(ssd, "ssd"); g.add(ssd); explode(g, ssd, V(0, 0, .8));
  const cab = new THREE.Group(); marca(cab, "cabos");
  cab.add(lead([V(-1.03, .3, -.1), V(-1.4, .3, -.1), V(-1.6, .05, .2), V(-1.9, .05, .5)], .045, mPlast("#111", .6)));
  cab.add(lead([V(-1.03, .95, -.15), V(-1.3, .9, -.3), V(-1.5, .05, -.2), V(-1.2, .05, .9), V(1.0, .05, 1.2), V(2.6, .4, .2)], .03, mPlast("#1d4ed8", .5)));
  cab.add(lead([V(-1.03, 1.5, .1), V(-1.35, 1.3, .2), V(-1.6, .05, .6), V(-2.0, .05, 1.0)], .025, mPlast("#eab308", .5)));
  g.add(cab);
  const mon = new THREE.Group(); marca(mon, "monitor"); mon.position.set(2.65, 0, .1); g.add(mon);
  const pe = new THREE.Mesh(new RoundedBoxGeometry(.9, .05, .5, 2, .02), mPlast("#1f2937", .4, .4)); pe.position.y = .025; mon.add(pe);
  const ha = new THREE.Mesh(new RoundedBoxGeometry(.14, .9, .08, 2, .03), mPlast("#1f2937", .4, .4)); ha.position.set(0, .5, -.1); mon.add(ha);
  const sc = new THREE.Mesh(new RoundedBoxGeometry(2.4, 1.45, .08, 3, .03), mPlast("#0b0f14", .3, .6)); sc.position.set(0, 1.3, 0); mon.add(sc);
  const tl = telaMesh(2.3, 1.32, 1024); tl.position.set(0, 1.32, .041); mon.add(tl);
  g.userData.tela = tl; g.userData.rot = .25;
  return g;
}
const DEVS = {celular: () => portatil("celular"), tablet: () => portatil("tablet"), notebook, computador};
function brilha(g, parte) {
  g.traverse(o => {
    if (!o.isMesh || o.userData.tela) return;
    let p = o; while (p && !p.userData.parte) p = p.parent;
    const alvo = p && p.userData.parte === parte;
    const ms = Array.isArray(o.material) ? o.material : [o.material];
    ms.forEach(m => { if (!m.emissive) return; if (m.userData.e0 === undefined) { m.userData.e0 = m.emissive.getHex(); m.userData.i0 = m.emissiveIntensity; } if (alvo) { m.emissive.set("#3be37a"); m.userData.pulsa = true; } else { m.emissive.setHex(m.userData.e0); m.emissiveIntensity = m.userData.i0; m.userData.pulsa = false; } });
  });
}
/* ---------- Bancada de placas ---------- */
function compPlaca(c, id, caso) {
  const g = new THREE.Group(), {w, d, h} = c, vis = (caso && caso.vis && caso.vis[id]) || "";
  const box = (W, H, D, m, y = H / 2, r = 0) => { const b = new THREE.Mesh(r ? new RoundedBoxGeometry(W, H, D, 2, r) : new THREE.BoxGeometry(W, H, D), m); b.position.y = y; g.add(b); return b; };
  const txt = (s, W, D, y, cor = "#e5e7eb") => { const t = tex(256, 128, (cx, ww, hh) => { cx.fillStyle = cor; cx.font = F(64); cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(s, ww / 2, hh / 2); }); const p = decal(W, D, t); p.rotation.x = -Math.PI / 2; p.position.y = y + .002; g.add(p); };
  const pernas = (n, W, D) => { for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(.03, .02, .06), mTin()); p.position.set(-W / 2 + W * (i + .5) / n, .01, s * (D / 2 + .02)); g.add(p); } };
  switch (c.t) {
    case "con": box(w, h, d, mMetal(new THREE.Color(c.cor || "#b8bec7"), .3), h / 2, .02); box(w * .8, h * .5, .02, mPlast("#111"), h * .5).position.z = d / 2 + .005; break;
    case "fus": box(w, h, d, mPlast("#ece4cf", .5, .3)); for (const s of [-1, 1]) box(w * .2, h * 1.02, d * 1.02, mTin()).position.x = s * w * .4; break;
    case "cer": box(w, h, d, mPlast("#b98a55", .55, .2)); for (const s of [-1, 1]) box(w * .22, h * 1.03, d * 1.03, mTin()).position.x = s * w * .39; break;
    case "mos": box(w, h, d, mPlast("#111", .45, .3)); pernas(4, w * .8, d); break;
    case "ic": box(w, h, d, mPlast("#121417", .45, .35)); pernas(Math.max(4, Math.round(w / .06)), w * .85, d); txt(id, w * .9, d * .45, h); { const p = new THREE.Mesh(new THREE.CircleGeometry(w * .06, 16), mPlast("#9ca3af")); p.rotation.x = -Math.PI / 2; p.position.set(-w * .35, h + .003, -d * .35); g.add(p); } break;
    case "ind": box(w, h, d, mPlast("#2f3237", .6, .2), h / 2, .02); txt(vis.includes("Rachadura") ? "R47 ⚡" : "R47", w * .8, d * .5, h, "#cbd5e1"); if (vis.includes("Rachadura")) { const r = new THREE.Mesh(new THREE.BoxGeometry(w * .9, .01, .012), mPlast("#000")); r.position.set(0, h + .004, d * .1); r.rotation.y = .5; g.add(r); } break;
    case "dio": box(w, h, d, mPlast("#16181b", .45, .3)); box(w * .14, h * 1.02, d * 1.02, mPlast("#d1d5db")).position.x = w * .32; break;
    case "shield": box(w, h, d, mMetal(0xc3c8cf, .35), h / 2, .01); break;
    case "jack": box(w, h, d, mPlast("#111", .5, .3), h / 2, .03); { const b = new THREE.Mesh(new THREE.CylinderGeometry(h * .32, h * .32, .03, 32), mMetal(0x777777)); b.rotation.z = Math.PI / 2; b.position.set(-w / 2 - .01, h / 2, 0); g.add(b); } break;
    case "atx": { const t = tex(256, 512, (cx, ww, hh) => { cx.fillStyle = "#f2f0e8"; cx.fillRect(0, 0, ww, hh); cx.fillStyle = "#2a2a2a"; const cols = w > d ? 4 : 2, rows = w > d ? 2 : 12; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) cx.fillRect(10 + i * (ww - 20) / cols + 8, 10 + j * (hh - 20) / rows + 6, (ww - 20) / cols - 16, (hh - 20) / rows - 12); }); box(w, h, d, mPlast("#f2f0e8", .6, .1)); const p = decal(w * .96, d * .96, t, false); p.rotation.x = -Math.PI / 2; p.position.y = h + .002; g.add(p); } break;
    case "capsolid": { const cy = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, h, 48), mMetal(0xb9bec6, .3)); cy.position.y = h / 2; g.add(cy); const s = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 + .003, w / 2 + .003, h * .35, 48, 1, true), mPlast("#6d28d9", .4, .5)); s.position.y = h * .55; g.add(s); if (caso && caso.estufa === id) { const dm = new THREE.Mesh(new THREE.SphereGeometry(w / 2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mMetal(0xb9bec6, .3)); dm.scale.y = .45; dm.position.y = h; g.add(dm); } } break;
    case "cap": { const e = eletrolitico({pe: .05}); const k = h / 1.7; e.scale.setScalar(k); e.position.y = .05 * k; g.add(e); if (caso && caso.estufa === id) { const dm = new THREE.Mesh(new THREE.SphereGeometry(.5 * k, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mMetal(0xaab0b8, .3)); dm.scale.y = .5; dm.position.y = h + .05 * k; g.add(dm); } } break;
    case "socket": { const t = tex(512, 512, (cx, ww, hh) => { cx.fillStyle = "#2b2f36"; cx.fillRect(0, 0, ww, hh); cx.fillStyle = "#c9a95a"; for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) if (!(i > 14 && i < 26 && j > 14 && j < 26)) cx.fillRect(16 + i * 12, 16 + j * 12, 5, 5); }); box(w, h, d, mPlast("#2b2f36", .5)); const p = decal(w * .9, d * .9, t, false); p.rotation.x = -Math.PI / 2; p.position.y = h + .002; g.add(p); const al = new THREE.Mesh(new THREE.BoxGeometry(.04, .04, d * .9), mMetal(0xcccccc)); al.position.set(w / 2 + .05, h * .6, 0); g.add(al); } break;
    case "coin": { const hd = new THREE.Mesh(new THREE.CylinderGeometry(w / 2 + .04, w / 2 + .04, h * .8, 48), mPlast("#111", .5)); hd.position.y = h * .4; g.add(hd); const co = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, h * .6, 64), mMetal(0xd8dce1, .2)); co.position.y = h * .9; g.add(co); txt("CR2032", w * .8, w * .3, h * 1.2, "#374151"); } break;
    case "to220": { const r = regulador({pe: .05}); r.scale.setScalar(.45); g.add(r); const hs = new THREE.Group(); for (let i = 0; i < 7; i++) { const f = new THREE.Mesh(new THREE.BoxGeometry(.5, .6, .02), mMetal(0xb8bec7, .35)); f.position.set(0, .35, -.18 - i * .05); hs.add(f); } g.add(hs); } break;
    case "res": { const r = resistor({pe: .05, cols: vis.includes("escurecido") ? ["#3a2a1a", "#2a1a10", "#3a2a1a", "#3a2a1a"] : ["#6b3a1e", "#1b1b1b", "#ef6c00", "#c9a227"]}); r.scale.setScalar(.25); r.position.y = .1; g.add(r); if (vis.includes("escurecido")) r.children[0].material.color.set("#4a3424"); } break;
    case "trafo": box(w, h * .7, d * .5, mPlast("#f2c94c", .6), h * .5, .03); box(w * .9, h, d * .3, mPlast("#2d2f33", .5, .2), h / 2, .02).position.z = -d * .3; box(w * .9, h, d * .3, mPlast("#2d2f33", .5, .2), h / 2, .02).position.z = d * .3; break;
    case "opto": box(w, h, d, mPlast("#f5f5f4", .5)); pernas(2, w * .7, d); txt("PC817", w * .9, d * .5, h, "#111"); break;
    case "ponte": box(w, h, d, mPlast("#111", .5, .3), h / 2, .02); txt("~ + ~ −", w * .95, d * .5, h); break;
    case "fusvidro": { const esc = vis.includes("escurecido"); const vd = new THREE.Mesh(new THREE.CylinderGeometry(h / 2, h / 2, w * .7, 32), new THREE.MeshPhysicalMaterial({color: esc ? "#2a1a10" : "#dfe9f1", transparent: true, opacity: esc ? .9 : .35, roughness: .05})); vd.rotation.z = Math.PI / 2; vd.position.y = h / 2 + .03; g.add(vd); for (const s of [-1, 1]) { const tp = new THREE.Mesh(new THREE.CylinderGeometry(h / 2 + .01, h / 2 + .01, w * .16, 32), mMetal(0xd5d8dd, .25)); tp.rotation.z = Math.PI / 2; tp.position.set(s * w * .42, h / 2 + .03, 0); g.add(tp); } if (!esc) { const fio = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, w * .7, 8), mMetal(0x999999)); fio.rotation.z = Math.PI / 2; fio.position.y = h / 2 + .03; g.add(fio); } } break;
  }
  return g;
}
function placaReparo(k, caso) {
  const P = EB.PLACAS[k], g = new THREE.Group(), W = P.W, D = P.D, PX = 1400, PY = Math.round(PX * D / W), T = .08;
  const pp = (x, z) => [(x + W / 2) / W * PX, (z + D / 2) / D * PY];
  const t = tex(PX, PY, c => {
    c.fillStyle = P.cor; c.fillRect(0, 0, PX, PY);
    if (P.perigo) { c.save(); c.beginPath(); c.rect(0, 0, pp(-.05, 0)[0], PY); c.clip(); c.fillStyle = "rgba(220,38,38,.18)"; c.fillRect(0, 0, PX, PY); c.strokeStyle = "rgba(248,113,113,.35)"; c.lineWidth = 10; for (let i = -PY; i < PX; i += 40) { c.beginPath(); c.moveTo(i, PY); c.lineTo(i + PY, 0); c.stroke(); } c.restore(); c.setLineDash([18, 12]); c.strokeStyle = "#fecaca"; c.lineWidth = 6; c.beginPath(); c.moveTo(pp(-.05, 0)[0], 0); c.lineTo(pp(-.05, 0)[0], PY); c.stroke(); c.setLineDash([]); c.fillStyle = "#fee2e2"; c.font = F(46); c.textAlign = "left"; c.fillText("⚠ PRIMÁRIO · ALTA TENSÃO", 24, PY - 26); c.fillText("SECUNDÁRIO", pp(.05, 0)[0] + 10, PY - 26); }
    c.strokeStyle = "#c99a45"; c.lineCap = c.lineJoin = "round"; c.lineWidth = 14;
    P.linhas.forEach(l => { c.beginPath(); l.forEach((q, i) => { const [x, y] = pp(...q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); });
    c.fillStyle = "#f4f4f0"; c.font = F(34); c.textAlign = "center";
    Object.entries(P.comps).forEach(([id, cc]) => { const [x, y] = pp(cc.x, cc.z + cc.d / 2 + .1); c.fillText(id, x, y); });
  });
  const bd = new THREE.Mesh(new RoundedBoxGeometry(W, T, D, 2, .03), mPlast(P.cor, .4, .7)); bd.position.y = T / 2; g.add(bd);
  const tp = decal(W - .02, D - .02, t, false); tp.material.clearcoat = .8; tp.material.roughness = .35; tp.rotation.x = -Math.PI / 2; tp.position.y = T + .0015; g.add(tp);
  Object.entries(P.comps).forEach(([id, cc]) => { const o = compPlaca(cc, id, caso); o.position.set(cc.x, T, cc.z); marca(o, "c:" + id); g.add(o); });
  const ouro = new THREE.MeshStandardMaterial({color: 0xe0b85c, metalness: 1, roughness: .25});
  Object.entries(P.pts).forEach(([id, p]) => { const pd = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .012, 32), ouro); pd.position.set(p.x, T + .006, p.z); marca(pd, "p:" + id); g.add(pd); const s = rotulo(id, p.prim ? "#fca5a5" : "#ffd166", .14); s.position.set(p.x, T + .22, p.z); g.add(s); });
  const gd = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .012, 32), mMetal(0x9aa0a8, .3)); gd.position.set(P.gnd[0], T + .006, P.gnd[1]); g.add(gd);
  const sg = rotulo("GND", "#e5e7eb", .14); sg.position.set(P.gnd[0], T + .22, P.gnd[1]); g.add(sg);
  const ponta = (cor) => { const h = new THREE.Group(); const tip = new THREE.Mesh(new THREE.ConeGeometry(.025, .16, 16), mMetal(0xdddddd, .2)); tip.rotation.x = Math.PI; tip.position.y = .08; h.add(tip); const cb = new THREE.Mesh(new THREE.CylinderGeometry(.045, .04, .6, 24), mPlast(cor, .4, .6)); cb.position.y = .46; h.add(cb); h.rotation.z = .25; return h; };
  const pn = ponta("#1a1a1a"); pn.position.set(P.gnd[0], T, P.gnd[1]); g.add(pn);
  const pv = ponta("#c62828"); pv.visible = false; g.add(pv); g.userData.pv = pv; g.userData.T = T; g.userData.P = P;
  return g;
}

let palco = null, atual = null, mesa = null, chave = null, aberto = false, quentes = [];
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
  oficina(el, onPick) { if (!el || !el.isConnected) return; monta(el, false); const ld = el.querySelector(".load"); if (ld) ld.remove(); palco.onPick = onPick; },
  aparelho(k, estado = "ok") {
    if (!palco) return; chave = "dev:" + k; aberto = false;
    if (atual) { palco.sc.remove(atual); palco.limpa(atual); } if (mesa) { palco.sc.remove(mesa); palco.limpa(mesa); }
    const o = DEVS[k](); o.rotation.y = o.userData.rot || 0; sombras(o); palco.sc.add(o); atual = o;
    const R = palco.pos(o, {alto: k === "notebook" ? .8 : .35, dist: 1.0});
    (o.userData.ex || []).forEach(e => e.base = e.o.position.clone());
    mesa = new THREE.Group();
    const d = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.35, R * 1.4, R * .04, 128), new THREE.MeshStandardMaterial({color: palco.cores.mesa, roughness: .85, metalness: .1})); d.position.y = -R * .022; d.receiveShadow = true; mesa.add(d);
    palco.sc.add(mesa); palco.bloom.strength = .35;
    this.tela(estado);
    palco.ticks.length = 0;
    palco.ticks.push(t => {
      const a = atual; if (!a) return;
      (a.userData.ex || []).forEach(e => e.o.position.lerp(aberto ? e.to : e.base, .08));
      a.traverse(m => { if (m.isMesh) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { if (x.userData && x.userData.pulsa) x.emissiveIntensity = .35 + .3 * Math.sin(t / 220); }); });
      if (a.userData.cooler) a.userData.cooler.rotation.y += .0; 
    });
  },
  tela(estado) { const tl = atual && atual.userData.tela; if (!tl) return; const d = tl.userData.tela; desenhaTela(d.t.userData.g, d.W, d.H, estado); d.t.needsUpdate = true; tl.material.emissiveIntensity = estado === "preta" || estado === "desligado" ? 0 : .55; },
  bancada(el, onPick) { if (!el || !el.isConnected) return; monta(el, false); const ld = el.querySelector(".load"); if (ld) ld.remove(); palco.onPick = onPick; },
  placa(k, caso) {
    if (!palco) return; chave = "placa:" + k; quentes = [];
    if (atual) { palco.sc.remove(atual); palco.limpa(atual); } if (mesa) { palco.sc.remove(mesa); palco.limpa(mesa); mesa = null; }
    const o = placaReparo(k, caso); sombras(o); o.traverse(m => { if (m.userData.rotulo) m.castShadow = false; }); palco.sc.add(o); atual = o;
    palco.pos(o, {alto: 1.25, dist: .95}); palco.bloom.strength = .4;
    palco.ticks.length = 0;
    palco.ticks.push(t => { if (!atual) return; atual.traverse(m => { if (m.isMesh) (Array.isArray(m.material) ? m.material : [m.material]).forEach(x => { if (x.userData && x.userData.pulsa) x.emissiveIntensity = .35 + .3 * Math.sin(t / 220); if (x.userData && x.userData.calor) x.emissiveIntensity = 1.2 + .5 * Math.sin(t / 300); }); }); });
  },
  ponteira(id) { const a = atual; if (!a || !a.userData.P) return; const p = a.userData.P.pts[id], pv = a.userData.pv; if (!p) { pv.visible = false; return; } pv.visible = true; pv.position.set(p.x, a.userData.T, p.z); },
  termica(lista) {
    const a = atual; if (!a) return; quentes = lista || [];
    a.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !p.userData.parte) p = p.parent; const id = p && p.userData.parte; const hot = id && quentes.includes(id.slice(2));
      (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (!m.emissive) return; if (m.userData.e0 === undefined) { m.userData.e0 = m.emissive.getHex(); m.userData.i0 = m.emissiveIntensity; } if (hot) { m.emissive.set("#ff5a1f"); m.userData.calor = true; } else if (m.userData.calor) { m.emissive.setHex(m.userData.e0); m.emissiveIntensity = m.userData.i0; m.userData.calor = false; } }); });
    (a.userData.calorTags || []).forEach(x => { a.remove(x); x.material.map.dispose(); x.material.dispose(); }); a.userData.calorTags = [];
    a.children.forEach(o => { const id = o.userData.parte; if (id && quentes.includes(id.slice(2))) { const s = rotulo("🔥 68 °C", "#ff8a4c", .16); s.position.set(o.position.x, .55, o.position.z); a.add(s); a.userData.calorTags.push(s); } });
    palco.bloom.strength = quentes.length ? .8 : .4;
  },
  abrir(v) { aberto = !!v; if (palco) palco.ctl.autoRotate = false; },
  destacar(parte) { if (atual) brilha(atual, parte); },
  girar(v) { if (palco) palco.ctl.autoRotate = !!v; },
  parar() { if (palco) { palco.fim(); palco = null; atual = mesa = null; chave = null; } }
};
window.dispatchEvent(new Event("lab-ready"));
