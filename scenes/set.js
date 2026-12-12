// gimli_short/scenes/set.js — True 360-Degree 3D Ricks Clips Architectural Worlds + Nano Banana PBR Textures
// Zero Blender, zero flat 2D backdrop posters: full 3D foreground/midground/background depth + rigkit.js shaders.
import { createKit } from '/cartoon/world/look/rigkit.js';
import { createLightRig } from '/cartoon/world/look/lights.js';

const norm = v => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

function canvasTex(THREE, w, h, draw, srgb = false) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

const blueprintC = (g, w, h) => {
  g.fillStyle = '#1b4978'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(180,220,255,0.22)'; g.lineWidth = 1;
  for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#e8f4ff'; g.lineWidth = 4;
  g.strokeRect(16, 16, w - 32, h - 32);
  g.beginPath();
  g.moveTo(80, h * 0.55); g.lineTo(w - 100, h * 0.55);
  g.lineTo(w - 75, h * 0.48); g.lineTo(w - 130, h * 0.44); g.lineTo(110, h * 0.44); g.closePath();
  g.stroke();
  g.beginPath(); g.moveTo(100, h * 0.44); g.lineTo(70, h * 0.22); g.lineTo(125, h * 0.22); g.lineTo(160, h * 0.44); g.stroke();
  g.fillStyle = '#e8f4ff'; g.font = 'bold 24px monospace';
  g.fillText('BOEING 767-200 • FUEL SPEC', 36, 56);
};

const gaugeC = (g, w, h, label) => {
  g.fillStyle = '#11161f'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#64748b'; g.lineWidth = 14;
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.44, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#090d14';
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.40, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#f8fafc'; g.lineWidth = 5;
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
    g.beginPath();
    g.moveTo(w / 2 + Math.cos(a) * w * 0.30, h / 2 + Math.sin(a) * w * 0.30);
    g.lineTo(w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38);
    g.stroke();
  }
  g.fillStyle = '#ef4444'; g.font = 'bold 28px sans-serif'; g.textAlign = 'center';
  g.fillText('ZERO', w / 2, h * 0.32);
  g.fillStyle = '#cbd5e1'; g.font = 'bold 26px sans-serif';
  g.fillText(label, w / 2, h * 0.80);
};

const eicasArtC = (g, w, h) => {
  g.fillStyle = '#1e293b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#0284c7'; g.fillRect(22, 22, w - 44, h * 0.44);
  g.fillStyle = '#92400e'; g.fillRect(22, h * 0.44 + 22, w - 44, h * 0.44);
  g.strokeStyle = '#f8fafc'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(22, h * 0.44 + 22); g.lineTo(w - 22, h * 0.44 + 22); g.stroke();
  g.strokeStyle = '#facc15'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(w * 0.35, h * 0.44 + 22); g.lineTo(w * 0.45, h * 0.44 + 22);
  g.lineTo(w * 0.50, h * 0.44 + 34); g.lineTo(w * 0.55, h * 0.44 + 22); g.lineTo(w * 0.65, h * 0.44 + 22); g.stroke();
  g.strokeStyle = '#475569'; g.lineWidth = 14; g.strokeRect(8, 8, w - 16, h - 16);
};

const clockC = (g, w, h) => {
  g.fillStyle = '#f8fafc'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1e293b'; g.lineWidth = 12; g.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.beginPath();
    g.moveTo(w / 2 + Math.cos(a) * w * 0.34, h / 2 + Math.sin(a) * w * 0.34);
    g.lineTo(w / 2 + Math.cos(a) * w * 0.41, h / 2 + Math.sin(a) * w * 0.41);
    g.stroke();
  }
};

const cal83C = (g, w, h) => {
  g.fillStyle = '#fdf8ef'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#dc2626'; g.fillRect(0, 0, w, 125);
  g.fillStyle = '#ffffff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center';
  g.fillText('JULY 23', w / 2, 82);
  g.fillStyle = '#1e293b'; g.font = 'bold 165px sans-serif';
  g.fillText('1983', w / 2, 345);
  g.strokeStyle = '#64748b'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
};

const fuelSignC = (g, w, h, big, sub, col) => {
  g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = col; g.lineWidth = 16; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#38bdf8'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center';
  g.fillText('BOEING 767 • FUEL COMPUTER', w / 2, 82);
  g.fillStyle = col; g.font = 'bold 148px sans-serif';
  g.fillText(big, w / 2, 245);
  g.fillStyle = '#facc15'; g.fillRect(36, 286, w - 72, 108);
  g.fillStyle = '#0f172a'; g.font = 'bold 48px sans-serif';
  g.fillText(sub, w / 2, 358);
};

const counter69C = (g, w, h) => {
  g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#f59e0b'; g.lineWidth = 16; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#facc15'; g.font = 'bold 142px sans-serif'; g.textAlign = 'center';
  g.fillText('69', w / 2, 168);
  g.fillStyle = '#f8fafc'; g.font = 'bold 44px sans-serif';
  g.fillText('69/69 SURVIVORS', w / 2, 245);
};

const gimliSignC = (g, w, h) => {
  g.fillStyle = '#1e3a8a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#f8fafc'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffffff'; g.font = 'bold 78px sans-serif'; g.textAlign = 'center';
  g.fillText('GIMLI • AIRBASE', w / 2, 118);
  g.fillStyle = '#fde047'; g.font = 'bold 42px sans-serif';
  g.fillText('ABANDONED RUNWAY 32L', w / 2, 194);
};

const checkC = (g, w, h) => {
  const s = w / 6;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) {
    g.fillStyle = (x + y) % 2 === 0 ? '#111827' : '#f8fafc';
    g.fillRect(x * s, y * s, s + 1, s + 1);
  }
};

export const LIGHTS = {
  scale: {
    sky: [0.48, 0.42, 0.46], ground: [0.24, 0.18, 0.14],
    fog: { color: '#2b2420', density: 0.006 },
    ao: { floor: 0, h: 1.0, amt: 0.34 },
    lights: [
      { id: 'key', kind: 'sun', dir: norm([0.52, 0.78, 0.40]), color: [1.0, 0.88, 0.68], power: 2.15, wrap: 0.18 },
      { id: 'fill', kind: 'sun', dir: norm([-0.6, 0.45, 0.6]), color: [0.58, 0.72, 0.96], power: 0.52, wrap: 0.26 },
      { id: 'lamp', kind: 'point', pos: [-402.1, 2.2, -399.8], color: [1.0, 0.70, 0.32], power: 2.8, fall: 0.14, range: 10, wrap: 0.28 },
    ],
  },
  montreal: {
    sky: [0.56, 0.74, 0.96], ground: [0.28, 0.30, 0.34],
    fog: { color: '#b0cce8', density: 0.0012 },
    ao: { floor: 0, h: 1.4, amt: 0.32 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.62, 0.72, 0.42]), color: [1.0, 0.92, 0.78], power: 2.35, wrap: 0.16 },
      { id: 'fill', kind: 'sun', dir: norm([-0.5, 0.5, 0.7]), color: [0.60, 0.76, 1.0], power: 0.58, wrap: 0.28 },
      { id: 'hangar', kind: 'point', pos: [400, 8.2, -16], color: [1.0, 0.74, 0.32], power: 4.0, fall: 0.035, range: 32, wrap: 0.32 },
    ],
  },
  cockpit: {
    sky: [0.46, 0.62, 0.84], ground: [0.18, 0.22, 0.28],
    fog: { color: '#2b384e', density: 0.0035 },
    ao: { floor: 0.2, h: 0.9, amt: 0.34 },
    lights: [
      { id: 'key', kind: 'sun', dir: norm([0.48, 0.70, 0.62]), color: [1.0, 0.92, 0.80], power: 1.95, wrap: 0.18 },
      { id: 'rim', kind: 'sun', dir: norm([-0.45, 0.45, -0.8]), color: [0.60, 0.78, 1.0], power: 0.68, wrap: 0.26 },
      { id: 'alarm', kind: 'point', pos: [0, 1.7, 399.85], color: [1.0, 0.14, 0.08], power: 0.0, fall: 0.18, range: 8, wrap: 0.25 },
    ],
  },
  glider: {
    sky: [0.60, 0.80, 0.98], ground: [0.30, 0.42, 0.22],
    fog: { color: '#a8d4f4', density: 0.0012 },
    ao: { floor: 0, h: 1.0, amt: 0.28 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.55, 0.74, 0.42]), color: [1.0, 0.92, 0.76], power: 2.25, wrap: 0.18 },
      { id: 'fill', kind: 'sun', dir: norm([-0.5, 0.5, 0.6]), color: [0.64, 0.80, 1.0], power: 0.60, wrap: 0.26 },
    ],
  },
  gimli: {
    sky: [0.76, 0.60, 0.64], ground: [0.30, 0.28, 0.28],
    fog: { color: '#c89886', density: 0.0010 },
    ao: { floor: 0, h: 1.1, amt: 0.32 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.55, 0.58, 0.62]), color: [1.0, 0.84, 0.62], power: 2.45, wrap: 0.16 },
      { id: 'fill', kind: 'sun', dir: norm([-0.55, 0.6, 0.55]), color: [0.64, 0.74, 0.96], power: 0.65, wrap: 0.28 },
      { id: 'sparks', kind: 'point', pos: [-400, 0.6, 0], color: [1.0, 0.58, 0.16], power: 0.0, fall: 0.06, range: 26, wrap: 0.25 },
    ],
  },
};

function build767(T, M, withGhost = false) {
  const g = new T.Group();
  const prof = [
    [0.01, -11.5], [0.55, -10.8], [1.18, -9.4], [1.46, -7.2],
    [1.52, -4.0], [1.52, 4.0], [1.44, 7.2], [1.05, 10.2], [0.38, 12.6], [0.01, 13.5],
  ].map(([r, z]) => new T.Vector2(r, z));
  const fuseGeo = new T.LatheGeometry(prof, 32);
  fuseGeo.rotateX(Math.PI / 2);
  g.add(new T.Mesh(fuseGeo, M.planeWhite));

  const bellyGeo = new T.CylinderGeometry(1.48, 1.48, 11.2, 24, 1, false, Math.PI * 0.5, Math.PI);
  bellyGeo.rotateX(Math.PI / 2);
  const belly = new T.Mesh(bellyGeo, M.chrome); belly.position.set(0, -0.06, 0); g.add(belly);

  const stripe = new T.Mesh(new T.BoxGeometry(3.08, 0.18, 13.5), M.redStripe);
  stripe.position.set(0, 0.02, 0.2); g.add(stripe);

  for (const sx of [-1, 1]) {
    const win = new T.Mesh(new T.BoxGeometry(0.55, 0.26, 0.46), M.glass);
    win.position.set(sx * 0.44, 0.56, 10.65); win.rotation.y = sx * 0.34; win.rotation.x = -0.22; g.add(win);
  }
  const winGeo = new T.BoxGeometry(0.06, 0.16, 0.18);
  for (const sx of [-1, 1]) {
    for (let z = -6.8; z <= 7.8; z += 0.72) {
      const cw = new T.Mesh(winGeo, M.glass);
      cw.position.set(sx * 1.49, 0.38, z); g.add(cw);
    }
  }
  const wingShape = new T.Shape();
  wingShape.moveTo(0, 0); wingShape.lineTo(10.8, -4.4); wingShape.lineTo(10.8, -5.6); wingShape.lineTo(0, -3.2); wingShape.closePath();
  const wingGeo = new T.ExtrudeGeometry(wingShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
  wingGeo.rotateX(-Math.PI / 2);
  const wR = new T.Mesh(wingGeo, M.planeWhite); wR.position.set(1.2, -0.25, 1.5); wR.rotation.z = 0.06; g.add(wR);
  const wL = new T.Mesh(wingGeo, M.planeWhite); wL.scale.x = -1; wL.position.set(-1.2, -0.25, 1.5); wL.rotation.z = -0.06; g.add(wL);

  const fans = [];
  for (const sx of [-1, 1]) {
    const eng = new T.Group(); eng.position.set(sx * 4.5, -1.1, 1.0);
    const pylon = new T.Mesh(new T.BoxGeometry(0.32, 0.8, 1.8), M.chrome); pylon.position.set(0, 0.55, 0); eng.add(pylon);
    const cowl = new T.Mesh(new T.CylinderGeometry(0.84, 0.78, 2.5, 22, 1, true), M.planeWhite);
    cowl.rotation.x = Math.PI / 2; eng.add(cowl);
    const lip = new T.Mesh(new T.TorusGeometry(0.82, 0.08, 10, 22), M.chrome);
    lip.position.set(0, 0, 1.25); eng.add(lip);
    const fan = new T.Group(); fan.position.set(0, 0, 1.0);
    const hub = new T.Mesh(new T.ConeGeometry(0.22, 0.46, 12), M.darkMetal); hub.rotation.x = Math.PI / 2; fan.add(hub);
    for (let b = 0; b < 8; b++) {
      const bl = new T.Mesh(new T.BoxGeometry(0.11, 0.72, 0.04), M.chrome);
      bl.rotation.z = (b / 8) * Math.PI * 2;
      bl.position.set(Math.cos(bl.rotation.z) * 0.36, Math.sin(bl.rotation.z) * 0.36, 0);
      fan.add(bl);
    }
    eng.add(fan); fans.push(fan); g.add(eng);
  }
  const tailShape = new T.Shape();
  tailShape.moveTo(0, 0); tailShape.lineTo(3.2, 0); tailShape.lineTo(1.1, 4.4); tailShape.lineTo(-0.3, 4.4); tailShape.closePath();
  const tailGeo = new T.ExtrudeGeometry(tailShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
  tailGeo.rotateY(Math.PI / 2);
  const vTail = new T.Mesh(tailGeo, M.redStripe); vTail.position.set(-0.11, 0.9, -7.2); g.add(vTail);

  const hStab = new T.Mesh(new T.BoxGeometry(8.2, 0.14, 1.7), M.planeWhite);
  hStab.position.set(0, 0.45, -9.8); g.add(hStab);

  const noseGear = new T.Group(); noseGear.position.set(0, -1.45, 9.4);
  const strut = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.15, 10), M.chrome);
  strut.position.set(0, -0.45, 0); noseGear.add(strut);
  for (const wx of [-0.20, 0.20]) {
    const wh = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.16, 16), M.tire);
    wh.rotation.z = Math.PI / 2; wh.position.set(wx, -0.98, 0); noseGear.add(wh);
  }
  g.add(noseGear);

  if (withGhost) {
    const ghost = new T.Group();
    const gMat = new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, depthWrite: false });
    const gWing = new T.Mesh(new T.BoxGeometry(20, 0.08, 2.2), gMat); ghost.add(gWing);
    const gFuse = new T.Mesh(new T.CylinderGeometry(0.35, 0.18, 9.0, 12), gMat);
    gFuse.rotation.x = Math.PI / 2; ghost.add(gFuse);
    ghost.position.set(0, 3.6, 0); g.add(ghost);
  }
  return { group: g, fans, noseGear };
}

// Detailed 3D Multi-Part Stylized Race Car (curved hood, wheel arches, windshield, spoiler, chrome rims)
function buildRaceCar(T, M, bodyMat) {
  const g = new T.Group();
  const profile = new T.Shape();
  profile.moveTo(-1.90, 0.24);
  profile.lineTo(1.90, 0.24);
  profile.lineTo(1.90, 0.56);
  profile.quadraticCurveTo(1.55, 0.80, 0.82, 0.86);
  profile.lineTo(0.34, 1.32);
  profile.lineTo(-0.74, 1.32);
  profile.lineTo(-1.26, 0.88);
  profile.lineTo(-1.86, 0.84);
  profile.closePath();

  const chassisGeo = new T.ExtrudeGeometry(profile, {
    depth: 1.54, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.10, bevelSegments: 4,
  });
  chassisGeo.translate(0, 0, -0.77);
  chassisGeo.rotateY(Math.PI / 2);
  g.add(new T.Mesh(chassisGeo, bodyMat));

  const glass = new T.Mesh(new T.BoxGeometry(1.40, 0.44, 1.36), M.glass);
  glass.position.set(0, 1.06, -0.14); g.add(glass);
  const stripe = new T.Mesh(new T.BoxGeometry(0.36, 0.04, 3.68), M.stripeWhite);
  stripe.position.set(0, 0.88, 0.02); g.add(stripe);
  const bumper = new T.Mesh(new T.BoxGeometry(1.76, 0.14, 0.24), M.chrome);
  bumper.position.set(0, 0.34, 1.92); g.add(bumper);

  const wing = new T.Mesh(new T.BoxGeometry(1.80, 0.09, 0.36), bodyMat);
  wing.position.set(0, 1.18, -1.70); g.add(wing);
  for (const sx of [-0.55, 0.55]) {
    const st = new T.Mesh(new T.BoxGeometry(0.08, 0.36, 0.14), M.darkMetal);
    st.position.set(sx, 1.00, -1.70); g.add(st);
  }
  for (const sx of [-0.54, 0.54]) {
    const hl = new T.Mesh(new T.SphereGeometry(0.13, 10, 8), M.headlight);
    hl.position.set(sx, 0.54, 1.90); g.add(hl);
    const tl = new T.Mesh(new T.BoxGeometry(0.28, 0.10, 0.06), M.redLedOn);
    tl.position.set(sx, 0.66, -1.90); g.add(tl);
  }
  for (const [wx, wz] of [[-0.90, 1.15], [0.90, 1.15], [-0.90, -1.15], [0.90, -1.15]]) {
    const w = new T.Mesh(new T.CylinderGeometry(0.38, 0.38, 0.26, 18), M.tire);
    w.rotation.z = Math.PI / 2; w.position.set(wx, 0.38, wz); g.add(w);
    const rim = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 0.28, 12), M.chrome);
    rim.rotation.z = Math.PI / 2; rim.position.set(wx, 0.38, wz); g.add(rim);
  }
  return g;
}

export async function buildSet(THREE, scene, opts = {}) {
  const rig = opts.rig || createLightRig(THREE, LIGHTS);
  const group = new THREE.Group();
  scene.add(group);
  const kit = createKit(THREE, rig, { group });

  const loader = new THREE.TextureLoader();
  const loadTex = async (file, { repeat = true, srgb = false, premul = false } = {}) => {
    const t = await loader.loadAsync(new URL('./textures/' + file, import.meta.url).href);
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (premul) { t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; }
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  };

  const [woodTex, aspTex, grassTex, hangTex, planeTex, leatherTex, treeTex] = await Promise.all([
    loadTex('wood_oak.jpg'),
    loadTex('asphalt.jpg'),
    loadTex('grass.jpg'),
    loadTex('hangar_wall.jpg'),
    loadTex('plane_metal.jpg'),
    loadTex('cockpit_leather.jpg'),
    loadTex('tree.png', { repeat: false, premul: true }),
  ]);

  const bpTex = canvasTex(THREE, 512, 340, blueprintC, true);
  const gaugeLTex = canvasTex(THREE, 512, 512, (g, w, h) => gaugeC(g, w, h, 'ENG 1 N1'), true);
  const gaugeRTex = canvasTex(THREE, 512, 512, (g, w, h) => gaugeC(g, w, h, 'ENG 2 N1'), true);
  const eicasArtTex = canvasTex(THREE, 512, 360, eicasArtC, true);
  const clockTex = canvasTex(THREE, 512, 512, clockC, true);
  const calTex = canvasTex(THREE, 512, 512, cal83C, true);
  const kgTex = canvasTex(THREE, 1024, 440, (g, w, h) => fuelSignC(g, w, h, 'KG', 'KILOGRAMS (METRIC)', '#22c55e'), true);
  const lbTex = canvasTex(THREE, 1024, 440, (g, w, h) => fuelSignC(g, w, h, 'LB', 'POUNDS • HALF TANK!', '#ef4444'), true);
  const c69Tex = canvasTex(THREE, 768, 300, counter69C, true);
  const gimSignTex = canvasTex(THREE, 1024, 260, gimliSignC, true);
  const checkTex = canvasTex(THREE, 512, 340, checkC, true);

  const mkM = place => ({
    planeWhite: kit.surface(place, '#f2f5f9', { map: planeTex, uv: 0, tile: [2, 2], bump: 0.06, gloss: 48, spec: 0.42, grime: 0.06 }),
    chrome:     kit.surface(place, '#b8c4d4', { bump: 0.02, gloss: 92, spec: 0.90, grime: 0.06 }),
    darkMetal:  kit.surface(place, '#283242', { gloss: 18, spec: 0.16, grime: 0.14 }),
    redStripe:  kit.surface(place, '#d62828', { gloss: 38, spec: 0.35 }),
    glass:      kit.surface(place, '#24405c', { gloss: 100, spec: 0.95 }),
    tire:       kit.surface(place, '#1e2228', { bump: 0.08, gloss: 12, spec: 0.10, grime: 0.18 }),
    asphalt:    kit.surface(place, '#d4dbe4', { map: aspTex, uv: 1, tile: [14, 14], bump: 0.10, gloss: 22, spec: 0.24, grime: 0.18, wet: 0.16 }),
    grass:      kit.surface(place, '#cfe2ba', { map: grassTex, uv: 1, tile: [10, 10], bump: 0.08, gloss: 8, spec: 0.06, grime: 0.18 }),
    foliageA:   kit.surface(place, '#3f6e34', { bump: 0.08, gloss: 8, spec: 0.05, grime: 0.20 }),
    foliageB:   kit.surface(place, '#558c40', { bump: 0.08, gloss: 8, spec: 0.05, grime: 0.18 }),
    wood:       kit.surface(place, '#ebd8c4', { map: woodTex, uv: 1, tile: [3.6, 3.6], bump: 0.10, gloss: 26, spec: 0.24, grime: 0.10 }),
    walnut:     kit.surface(place, '#8c6446', { map: woodTex, uv: 3, tile: [4.5, 4.5], bump: 0.08, gloss: 18, spec: 0.16, grime: 0.14 }),
    hangarWall: kit.surface(place, '#dce4ee', { map: hangTex, uv: 3, tile: [8, 6], bump: 0.10, gloss: 26, spec: 0.24, grime: 0.12 }),
    brass:      kit.surface(place, '#e0a938', { gloss: 82, spec: 0.78, grime: 0.10 }),
    whitePaint: kit.surface(place, '#e6ecf2', { gloss: 16, spec: 0.15, grime: 0.12 }),
    stripeWhite:kit.surface(place, '#f1f5f9', { gloss: 24, spec: 0.20 }),
    yellowLine: kit.surface(place, '#eab308', { gloss: 20, spec: 0.18 }),
    redLedOn:   kit.surface(place, '#ef4444', { emit: 1.45, gloss: 20, spec: 0.2 }),
    redLedOff:  kit.surface(place, '#450a0a', { gloss: 14, spec: 0.1 }),
    headlight:  kit.surface(place, '#fef08a', { emit: 1.35 }),
    amberGlow:  kit.surface(place, '#fbbf24', { emit: 1.45 }),
    eicasOff:   kit.surface(place, '#0f172a', { gloss: 22, spec: 0.18 }),
    paper:      kit.surface(place, '#efe6d5', { gloss: 6, spec: 0.04, grime: 0.08 }),
    leather:    kit.surface(place, '#2e3848', { bump: 0.03, gloss: 18, spec: 0.20, grime: 0.10 }),
  });

  const MSca = mkM('scale');
  const MMon = mkM('montreal');
  const MCok = mkM('cockpit');
  const MGli = mkM('glider');
  const MGim = mkM('gimli');

  const add = (geo, mat, x, y, z, p = group, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); p.add(m); return m;
  };
  const box = (w, h, d, mat, x, y, z, p = group, rx = 0, ry = 0, rz = 0) =>
    add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, p, rx, ry, rz);

  const treeDefs = [{ name: 'tree', tex: treeTex, h: 1.0, w: 1.0, kind: 'floor' }];

  // =========================================================================
  // ZONE 1: 360° 3D AVIATION STUDY (-400, 0, -400)
  // =========================================================================
  const scaZone = new THREE.Group(); scaZone.position.set(-400, 0, -400); group.add(scaZone);
  box(16, 0.3, 14, MSca.wood, 0, -0.15, 0, scaZone); // Oak desk
  box(16, 8.5, 0.3, MSca.walnut, 0, 4.1, -3.9, scaZone); // Back walnut wall
  box(0.3, 8.5, 14, MSca.walnut, -5.2, 4.1, 0, scaZone); // Left wall
  box(0.3, 8.5, 14, MSca.walnut, 5.2, 4.1, 0, scaZone); // Right wall
  box(16, 0.28, 0.45, MSca.darkMetal, 0, 0.14, -3.7, scaZone); // Wainscot baseboard
  box(16, 0.25, 0.45, MSca.darkMetal, 0, 5.8, -3.7, scaZone); // Crown molding
  for (const px of [-3.6, 0.0, 3.6]) box(0.36, 6.2, 0.36, MSca.walnut, px, 3.0, -3.72, scaZone); // 3D pilasters

  // 3D Recessed Twilight Window + Mullions + Sunbeam Shaft
  box(2.5, 2.9, 0.26, MSca.darkMetal, -1.8, 2.65, -3.72, scaZone);
  add(new THREE.PlaneGeometry(2.15, 2.55), new THREE.MeshBasicMaterial({ color: 0xffb37a }), -1.8, 2.65, -3.57, scaZone);
  box(2.2, 0.08, 0.14, MSca.darkMetal, -1.8, 2.65, -3.52, scaZone);
  box(0.08, 2.6, 0.14, MSca.darkMetal, -1.8, 2.65, -3.52, scaZone);
  box(2.7, 0.14, 0.42, MSca.walnut, -1.8, 1.18, -3.58, scaZone); // Sill
  for (let bl = 0; bl < 8; bl++) box(2.12, 0.06, 0.04, MSca.paper, -1.8, 3.72 - bl * 0.18, -3.50, scaZone, 0.35, 0, 0); // Venetian blinds
  for (let rx = -2.5; rx <= -1.1; rx += 0.22) box(0.12, 0.72, 0.24, MSca.whitePaint, rx, 0.55, -3.65, scaZone); // Radiator
  add(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 12), MSca.whitePaint, 1.45, 0.11, 1.15, scaZone); // Coffee mug
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(2.9, 7.8, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffd296, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide })
  );
  beam.position.set(-0.7, 2.1, -1.5); beam.rotation.set(0.28, 0, -0.35); scaZone.add(beam);

  // 3D Framed Blueprint + Wall Sconces + 3D Bookshelf
  box(2.5, 1.75, 0.16, MSca.darkMetal, 1.8, 2.75, -3.72, scaZone);
  add(new THREE.PlaneGeometry(2.26, 1.50), new THREE.MeshBasicMaterial({ map: bpTex }), 1.8, 2.75, -3.62, scaZone);
  for (const sx of [-3.6, 3.6]) {
    box(0.18, 0.35, 0.22, MSca.brass, sx, 2.7, -3.45, scaZone);
    add(new THREE.SphereGeometry(0.14, 10, 8), MSca.amberGlow, sx, 2.95, -3.38, scaZone);
  }

  // Brass Desk Lamp + Foreground Aviation Books & Rolled Blueprint
  add(new THREE.CylinderGeometry(0.28, 0.34, 0.12, 18), MSca.brass, -2.25, 0.06, -0.6, scaZone);
  add(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 12), MSca.brass, -2.25, 0.80, -0.6, scaZone);
  add(new THREE.ConeGeometry(0.45, 0.42, 18, 1, true), MSca.brass, -2.05, 1.55, -0.5, scaZone, 0, 0, -0.45);
  add(new THREE.SphereGeometry(0.14, 12, 10), MSca.amberGlow, -2.02, 1.42, -0.48, scaZone);

  box(0.85, 0.14, 1.10, MSca.redStripe, 2.25, 0.07, -0.95, scaZone, 0, 0.22, 0);
  box(0.80, 0.12, 1.05, MSca.darkMetal, 2.20, 0.20, -0.92, scaZone, 0, -0.15, 0);
  add(new THREE.CylinderGeometry(0.09, 0.09, 1.1, 14), MSca.paper, -2.2, 0.09, 1.8, scaZone, 0, 0.4, Math.PI / 2);

  // Brass Balance Scale
  const scaleGroup = new THREE.Group(); scaleGroup.position.set(0, 0.02, 0); scaZone.add(scaleGroup);
  add(new THREE.CylinderGeometry(0.95, 1.18, 0.22, 28), MSca.darkMetal, 0, 0.11, 0, scaleGroup);
  add(new THREE.CylinderGeometry(0.75, 0.85, 0.12, 24), MSca.brass, 0, 0.26, 0, scaleGroup);
  add(new THREE.CylinderGeometry(0.11, 0.18, 2.45, 18), MSca.brass, 0, 1.45, 0, scaleGroup);
  add(new THREE.SphereGeometry(0.18, 16, 14), MSca.brass, 0, 2.75, 0, scaleGroup);
  const scaleBeam = new THREE.Group(); scaleBeam.position.set(0, 2.52, 0); scaleGroup.add(scaleBeam);
  box(3.3, 0.13, 0.16, MSca.brass, 0, 0, 0, scaleBeam);

  const panL = new THREE.Group(); panL.position.set(-1.42, 0, 0); scaleBeam.add(panL);
  add(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 8), MSca.brass, 0, -0.52, 0, panL);
  add(new THREE.CylinderGeometry(0.76, 0.62, 0.09, 24), MSca.brass, 0, -1.06, 0, panL);
  const mini767 = build767(THREE, MSca, false);
  mini767.group.scale.setScalar(0.056); mini767.group.position.set(0, -0.84, 0);
  mini767.group.rotation.y = Math.PI * 0.35; panL.add(mini767.group);

  const panR = new THREE.Group(); panR.position.set(1.42, 0, 0); scaleBeam.add(panR);
  add(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 8), MSca.brass, 0, -0.52, 0, panR);
  add(new THREE.CylinderGeometry(0.76, 0.62, 0.09, 24), MSca.brass, 0, -1.06, 0, panR);
  box(0.86, 0.94, 0.12, MSca.paper, 0, -0.56, 0, panR);
  add(new THREE.PlaneGeometry(0.82, 0.90), new THREE.MeshBasicMaterial({ map: calTex }), 0, -0.56, 0.065, panR);

  // =========================================================================
  // ZONE 2: 360° 3D MONTREAL AIRPORT & HANGAR (400, 0, 0)
  // =========================================================================
  const monZone = new THREE.Group(); monZone.position.set(400, 0, 0); group.add(monZone);
  kit.sky(400, 0, 220, {
    top: '#2e6ec2', hor: '#c4e2ff', low: '#90b4d8',
    cloudLit: '#ffffff', cloudDark: '#bdd2ea',
    sun: [0.55, 0.72, 0.42], sunColor: [1.0, 0.95, 0.80], cover: 0.44, scale: 1.4, sunGlow: 1.15,
  });

  box(140, 0.2, 140, MMon.asphalt, 0, -0.1, 0, monZone);
  box(140, 0.16, 48, MMon.grass, 0, -0.12, -58, monZone);
  for (let z = -30; z <= 30; z += 8) box(0.45, 0.03, 4.2, MMon.yellowLine, 0, 0.02, z, monZone);

  // True 3D Open Hangar Building with Steel Roof Trusses, Sliding Doors & Warm Floodlights
  box(38, 13.5, 0.8, MMon.hangarWall, 0, 6.75, -34, monZone); // Back wall
  box(0.8, 13.5, 18, MMon.hangarWall, -19, 6.75, -25, monZone); // Left wall
  box(0.8, 13.5, 18, MMon.hangarWall, 19, 6.75, -25, monZone); // Right wall
  box(40, 0.9, 20, MMon.darkMetal, 0, 13.6, -25, monZone); // Roof
  // Sliding Hangar Doors (left & right front pillars)
  box(8.5, 10.5, 0.8, MMon.hangarWall, -14.5, 5.25, -16.2, monZone);
  box(8.5, 10.5, 0.8, MMon.hangarWall, 14.5, 5.25, -16.2, monZone);
  box(38, 3.0, 0.9, MMon.hangarWall, 0, 12.0, -16.2, monZone); // Upper fascia
  // 3D Interior Steel Trusses & Overhead Amber Floodlights
  for (let tz = -30; tz <= -18; tz += 4) {
    box(36, 0.35, 0.35, MMon.darkMetal, 0, 10.2, tz, monZone);
    box(0.35, 2.4, 0.35, MMon.darkMetal, -8, 11.4, tz, monZone, 0, 0, 0.3);
    box(0.35, 2.4, 0.35, MMon.darkMetal, 8, 11.4, tz, monZone, 0, 0, -0.3);
  }
  for (let lx = -7; lx <= 7; lx += 7) add(new THREE.SphereGeometry(0.46, 12, 10), MMon.amberGlow, lx, 9.6, -19, monZone);
  for (let bx = -14; bx <= 14; bx += 4.5) add(new THREE.CylinderGeometry(0.18, 0.18, 1.1, 10), MMon.yellowLine, bx, 0.55, -14.6, monZone);

  // Nano Banana 3D-placed trees behind Montreal airport
  const monTreeItems = [];
  for (let tx = -42; tx <= 42; tx += 8) {
    monTreeItems.push({ name: 'tree', p: [400 + tx, 0, -42 - (Math.abs(tx) % 5)], s: 7.5 + (Math.abs(tx) % 3) * 1.4 });
  }
  kit.sprites('montreal', treeDefs, monTreeItems, { tint: [1.0, 1.0, 1.0], desat: 0.05 });

  const monPlane = build767(THREE, MMon, false);
  monPlane.group.position.set(0, 2.4, -2);
  monZone.add(monPlane.group);

  // KG / LB Fuel Computer Kiosk
  const kiosk = new THREE.Group(); kiosk.position.set(-3.2, 0, 4.2); monZone.add(kiosk);
  add(new THREE.CylinderGeometry(0.14, 0.18, 1.45, 12), MMon.darkMetal, 0, 0.72, 0, kiosk);
  box(2.55, 1.24, 0.20, MMon.darkMetal, 0, 1.85, 0, kiosk);
  const kgMat = new THREE.MeshBasicMaterial({ map: kgTex });
  const lbMat = new THREE.MeshBasicMaterial({ map: lbTex });
  const fuelScreen = add(new THREE.PlaneGeometry(2.38, 1.08), kgMat, 0, 1.85, 0.11, kiosk);

  // Fuel Truck + 3D Tank
  const truck = new THREE.Group(); truck.position.set(7.8, 0, 0.8); truck.rotation.y = -0.55; monZone.add(truck);
  box(1.9, 1.4, 2.1, MMon.yellowLine, 0, 0.9, 1.5, truck);
  box(1.7, 0.6, 0.12, MMon.glass, 0, 1.25, 2.52, truck);
  add(new THREE.CylinderGeometry(0.95, 0.95, 3.8, 18), MMon.whitePaint, 0, 1.35, -1.1, truck, Math.PI / 2, 0, 0);
  for (const [wx, wz] of [[-0.95, 1.5], [0.95, 1.5], [-0.95, -1.8], [0.95, -1.8]]) {
    add(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 16), MMon.tire, wx, 0.42, wz, truck, 0, 0, Math.PI / 2);
  }

  const tankGroup = new THREE.Group(); tankGroup.position.set(-7.5, 0, 5.5); monZone.add(tankGroup);
  add(new THREE.CylinderGeometry(1.05, 1.05, 2.4, 20), MMon.chrome, 0, 1.3, 0, tankGroup);
  const fuelLevelMesh = add(new THREE.CylinderGeometry(0.94, 0.94, 2.1, 20), MMon.yellowLine, 0, 1.25, 0, tankGroup);
  const vaporGroup = new THREE.Group(); vaporGroup.position.set(0, 2.6, 0); tankGroup.add(vaporGroup);
  for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.18 + (i % 2) * 0.08, 10, 8), MMon.whitePaint, (i % 3 - 1) * 0.35, i * 0.28, 0, vaporGroup);

  // =========================================================================
  // ZONE 3: 360° 3D BOEING 767 COCKPIT & CABIN (0, 0, 400)
  // =========================================================================
  const cokZone = new THREE.Group(); cokZone.position.set(0, 0, 400); group.add(cokZone);
  kit.sky(0, 400, 110, {
    top: '#1e4e94', hor: '#a8d4ff', low: '#d9ecff',
    cloudLit: '#ffffff', cloudDark: '#b2cbe6',
    sun: [0.4, 0.7, 0.6], sunColor: [1.0, 0.94, 0.80], cover: 0.55, scale: 1.5, sunGlow: 1.0,
  });

  box(3.8, 0.16, 5.2, MCok.leather, 0, 0.0, 0, cokZone);
  box(3.4, 0.50, 0.90, MCok.leather, 0, 1.08, -0.85, cokZone);
  box(3.6, 0.14, 1.00, MCok.darkMetal, 0, 1.36, -0.85, cokZone);
  box(0.24, 3.1, 4.4, MCok.darkMetal, -1.78, 1.55, 0, cokZone);
  box(0.24, 3.1, 4.4, MCok.darkMetal, 1.78, 1.55, 0, cokZone);
  box(3.6, 0.26, 2.2, MCok.darkMetal, 0, 3.12, -0.35, cokZone);

  for (let r = 0; r < 2; r++) for (let c = -4; c <= 4; c++) {
    box(0.025, 0.045, 0.025, MCok.chrome, c * 0.22, 2.98, -0.55 + r * 0.26, cokZone);
  }
  box(0.14, 1.85, 0.14, MCok.leather, 0, 2.30, -1.25, cokZone, -0.22, 0, 0);
  box(0.16, 1.95, 0.16, MCok.leather, -1.55, 2.30, -1.10, cokZone, -0.22, 0, -0.14);
  box(0.16, 1.95, 0.16, MCok.leather, 1.55, 2.30, -1.10, cokZone, -0.22, 0, 0.14);
  // Pilot seats with headrests & shoulder bolsters (placed well BEHIND pilots at z = -0.82)
  for (const sx of [-0.62, 0.62]) {
    box(0.76, 0.84, 0.20, MCok.leather, sx, 0.96, -0.82, cokZone);
    box(0.42, 0.26, 0.18, MCok.leather, sx, 1.56, -0.82, cokZone);
    box(0.05, 0.22, 0.05, MCok.chrome, sx - 0.10, 1.38, -0.82, cokZone);
    box(0.05, 0.22, 0.05, MCok.chrome, sx + 0.10, 1.38, -0.82, cokZone);
  }
  // Center pedestal cupholder + coffee cup
  add(new THREE.CylinderGeometry(0.09, 0.07, 0.18, 12), MCok.whitePaint, -0.20, 0.94, 0.16, cokZone);
  add(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 12), MCok.yellowLine, -0.20, 0.95, 0.16, cokZone);

  add(new THREE.PlaneGeometry(0.40, 0.40), new THREE.MeshBasicMaterial({ map: gaugeLTex }), -0.25, 1.24, -0.24, cokZone);
  add(new THREE.PlaneGeometry(0.40, 0.40), new THREE.MeshBasicMaterial({ map: gaugeRTex }), 0.25, 1.24, -0.24, cokZone);
  const needleL = new THREE.Group(); needleL.position.set(-0.25, 1.24, -0.22); cokZone.add(needleL);
  box(0.025, 0.14, 0.02, MCok.redLedOn, 0, 0.055, 0, needleL);
  const needleR = new THREE.Group(); needleR.position.set(0.25, 1.24, -0.22); cokZone.add(needleR);
  box(0.025, 0.14, 0.02, MCok.redLedOn, 0, 0.055, 0, needleR);

  const warnLampL = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), MCok.redLedOn);
  warnLampL.position.set(-0.28, 1.54, -0.24); cokZone.add(warnLampL);
  const warnLampR = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), MCok.redLedOff);
  warnLampR.position.set(0.28, 1.54, -0.24); cokZone.add(warnLampR);

  const eicasOnMat = new THREE.MeshBasicMaterial({ map: eicasArtTex });
  const eicasScreens = [];
  const eicasXs = [-1.26, -0.78, 0.78, 1.26];
  for (let i = 0; i < 4; i++) {
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.30), eicasOnMat);
    scr.position.set(eicasXs[i], 1.18, -0.36);
    cokZone.add(scr);
    eicasScreens.push(scr);
  }

  box(0.88, 0.64, 1.20, MCok.leather, 0, 0.48, 0.02, cokZone);
  for (const tx of [-0.14, -0.02]) {
    box(0.04, 0.18, 0.06, MCok.chrome, tx, 0.88, -0.04, cokZone, 0.25, 0, 0);
    box(0.09, 0.06, 0.09, MCok.darkMetal, tx, 0.97, 0.00, cokZone);
  }
  const pumpSwitch = new THREE.Group(); pumpSwitch.position.set(0.22, 0.94, -0.16); cokZone.add(pumpSwitch);
  box(0.05, 0.16, 0.05, MCok.redLedOn, 0, 0.08, 0, pumpSwitch);

  const clockGroup = new THREE.Group(); clockGroup.position.set(0.0, 1.54, -0.24); cokZone.add(clockGroup);
  add(new THREE.PlaneGeometry(0.30, 0.30), new THREE.MeshBasicMaterial({ map: clockTex }), 0, 0, 0, clockGroup);
  const clockHand = new THREE.Group(); clockHand.position.set(0, 0, 0.02); clockGroup.add(clockHand);
  box(0.02, 0.11, 0.01, MCok.darkMetal, 0, 0.045, 0, clockHand);

  const manualGroup = new THREE.Group(); manualGroup.position.set(0.0, 0.96, 0.28); cokZone.add(manualGroup);
  box(0.56, 0.08, 0.42, MCok.redStripe, 0, 0, 0, manualGroup);
  const manualPage = box(0.50, 0.02, 0.36, MCok.paper, 0, 0.06, 0, manualGroup);

  const yokeL = new THREE.Group(); yokeL.position.set(-0.72, 0.98, 0.08); cokZone.add(yokeL);
  box(0.54, 0.08, 0.08, MCok.darkMetal, 0, 0.14, 0, yokeL);
  box(0.08, 0.22, 0.08, MCok.darkMetal, -0.23, 0.05, 0, yokeL);
  box(0.08, 0.22, 0.08, MCok.darkMetal, 0.23, 0.05, 0, yokeL);
  const yokeR = yokeL.clone(); yokeR.position.set(0.72, 0.98, 0.08); cokZone.add(yokeR);

  const cabGroup = new THREE.Group(); cabGroup.position.set(0, 0, 6.2); cokZone.add(cabGroup);
  box(3.8, 0.15, 4.0, MCok.leather, 0, 0, 0, cabGroup);
  for (const sx of [-1.05, 1.05]) for (const sz of [-0.9, 0.5]) box(0.72, 0.92, 0.56, MCok.redStripe, sx, 0.55, sz, cabGroup);
  add(new THREE.PlaneGeometry(1.5, 0.60), new THREE.MeshBasicMaterial({ map: c69Tex }), 0, 2.25, -1.5, cabGroup);

  // =========================================================================
  // ZONE 4: GLIDER OVER GREEN HILLS (0, 0, -400)
  // =========================================================================
  const gliZone = new THREE.Group(); gliZone.position.set(0, 0, -400); group.add(gliZone);
  kit.sky(0, -400, 220, {
    top: '#286ac2', hor: '#bfe2ff', low: '#9ad0a4',
    cloudLit: '#ffffff', cloudDark: '#c0d6ee',
    sun: [0.55, 0.74, 0.42], sunColor: [1.0, 0.94, 0.76], cover: 0.45, scale: 1.3, sunGlow: 1.2,
  });
  box(160, 0.2, 160, MGli.grass, 0, -4.5, 0, gliZone);
  for (let hx = -36; hx <= 36; hx += 18) {
    add(new THREE.SphereGeometry(14, 18, 12), MGli.foliageA, hx, -9.5, -24 - Math.abs(hx) * 0.3, gliZone);
  }
  const gliderGroup = new THREE.Group(); gliderGroup.position.set(0, 3.6, 0); gliZone.add(gliderGroup);
  add(new THREE.CylinderGeometry(0.32, 0.16, 6.6, 16), MGli.whitePaint, 0, 0, 0, gliderGroup, Math.PI / 2, 0, 0);
  box(14.5, 0.10, 1.15, MGli.whitePaint, 0, 0.12, 0.4, gliderGroup);
  box(0.12, 1.35, 0.9, MGli.redStripe, 0, 0.65, -2.9, gliderGroup);

  // =========================================================================
  // ZONE 5: 360° 3D GIMLI AIRBASE RACETRACK & EVAC (-400, 0, 0)
  // =========================================================================
  const gimZone = new THREE.Group(); gimZone.position.set(-400, 0, 0); group.add(gimZone);
  kit.sky(-400, 0, 260, {
    top: '#3f4c84', hor: '#ff9d66', low: '#7c6278',
    cloudLit: '#ffd4a8', cloudDark: '#7a6484',
    sun: [0.42, 0.30, -0.86], sunColor: [1.0, 0.74, 0.38], cover: 0.46, scale: 1.25, sunGlow: 1.65,
  });

  box(38, 0.2, 220, MGim.asphalt, 0, -0.1, -40, gimZone);
  box(140, 0.18, 220, MGim.grass, -89, -0.12, -40, gimZone);
  box(140, 0.18, 220, MGim.grass, 89, -0.12, -40, gimZone);

  for (let z = -110; z <= 38; z += 9) box(0.45, 0.03, 4.8, MGim.stripeWhite, 0, 0.02, z, gimZone);
  for (let z = -90; z <= 34; z += 4) {
    const kMat = (Math.floor(z / 4) % 2 === 0) ? MGim.redStripe : MGim.stripeWhite;
    box(1.1, 0.12, 3.9, kMat, -18.5, 0.06, z, gimZone);
    box(1.1, 0.12, 3.9, kMat, 18.5, 0.06, z, gimZone);
  }
  for (let z = -80; z <= 32; z += 8) {
    box(0.24, 1.35, 0.24, MGim.whitePaint, -20.5, 0.65, z, gimZone);
    box(0.24, 1.35, 0.24, MGim.whitePaint, 20.5, 0.65, z, gimZone);
  }
  box(0.14, 0.14, 112, MGim.whitePaint, -20.5, 1.05, -24, gimZone);
  box(0.14, 0.14, 112, MGim.whitePaint, 20.5, 1.05, -24, gimZone);

  // Rolling 3D Distant Pine Hills around Horizon
  for (let hx = -110; hx <= 110; hx += 28) {
    add(new THREE.SphereGeometry(22, 16, 10), MGim.foliageA, hx, -8, -118 - (Math.abs(hx) % 15), gimZone);
  }

  // 3D Wooden Bleachers on Left Side + Traffic Cones
  for (let tier = 0; tier < 3; tier++) {
    box(1.4, 0.45, 18, MGim.wood, -23.5 - tier * 1.4, 0.6 + tier * 0.7, -8, gimZone);
  }
  for (let cz = -16; cz <= 12; cz += 7) {
    add(new THREE.ConeGeometry(0.28, 0.75, 10), MGim.redStripe, -16.5, 0.38, cz, gimZone);
    add(new THREE.ConeGeometry(0.28, 0.75, 10), MGim.redStripe, 16.5, 0.38, cz, gimZone);
  }

  // Nano Banana 3D-placed trees framing both sides
  const gimTreeItems = [];
  for (let tz = -85; tz <= 25; tz += 11) {
    gimTreeItems.push({ name: 'tree', p: [-426 - (Math.abs(tz) % 5), 0, tz], s: 7.4 + (Math.abs(tz) % 3) * 1.3 });
    gimTreeItems.push({ name: 'tree', p: [-374 + (Math.abs(tz) % 5), 0, tz], s: 7.0 + (Math.abs(tz + 3) % 3) * 1.3 });
  }
  kit.sprites('gimli', treeDefs, gimTreeItems, { tint: [1.0, 1.0, 1.0], desat: 0.05 });

  // Spike-Effect-Grade 3D Control Tower with Catwalk Railing, Recessed Windows & Radar Mast
  box(4.8, 12.5, 4.8, MGim.hangarWall, -28, 6.2, -55, gimZone);
  box(7.6, 0.45, 7.6, MGim.darkMetal, -28, 12.1, -55, gimZone); // Catwalk deck
  box(7.8, 0.10, 0.10, MGim.darkMetal, -28, 12.9, -51.2, gimZone); // Railing bar
  box(6.2, 2.4, 6.2, MGim.darkMetal, -28, 13.4, -55, gimZone);
  for (const wx of [-2.0, 0, 2.0]) box(1.3, 1.6, 6.35, MGim.amberGlow, -28 + wx, 13.4, -55, gimZone);
  box(7.4, 0.6, 7.4, MGim.darkMetal, -28, 14.9, -55, gimZone);
  add(new THREE.CylinderGeometry(0.12, 0.16, 3.2, 8), MGim.chrome, -28, 16.6, -55, gimZone);

  // GIMLI • AIRBASE Gantry Sign (trackside left so it never clips the 767)
  const gimSignGroup = new THREE.Group();
  gimSignGroup.position.set(-14.8, 0, -15.5);
  gimSignGroup.rotation.y = 0.42;
  gimZone.add(gimSignGroup);
  box(0.26, 4.4, 0.26, MGim.darkMetal, -3.5, 2.2, 0, gimSignGroup);
  box(0.26, 4.4, 0.26, MGim.darkMetal, 3.5, 2.2, 0, gimSignGroup);
  box(7.8, 2.15, 0.24, MGim.darkMetal, 0, 4.2, 0, gimSignGroup);
  add(new THREE.PlaneGeometry(7.5, 1.95), new THREE.MeshBasicMaterial({ map: gimSignTex }), 0, 4.2, 0.14, gimSignGroup);

  // 4 Real 3D Multi-Part Sculpted Race Cars
  const raceCarColors = ['#ef4444', '#2563eb', '#eab308', '#10b981'];
  const raceCars = [];
  for (let i = 0; i < 4; i++) {
    const cMat = kit.surface('gimli', raceCarColors[i], { gloss: 68, spec: 0.55, grime: 0.08 });
    const car = buildRaceCar(THREE, MGim, cMat);
    car.position.set(-5.2 + i * 3.5, 0, -10 + (i % 2) * 5.2);
    gimZone.add(car); raceCars.push(car);
  }

  const flagGroup = new THREE.Group(); flagGroup.position.set(-13.2, 0.0, 4.5); gimZone.add(flagGroup);
  add(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 10), MGim.chrome, 0, 1.0, 0, flagGroup);
  add(new THREE.PlaneGeometry(1.45, 0.95), new THREE.MeshBasicMaterial({ map: checkTex, side: THREE.DoubleSide }), 0.72, 1.65, 0, flagGroup);

  const gimPlane = build767(THREE, MGim, true);
  gimPlane.group.position.set(0, 14, -95);
  gimZone.add(gimPlane.group);

  const sparksGroup = new THREE.Group(); sparksGroup.position.set(0, 0.22, 12.2); gimZone.add(sparksGroup);
  const sparkM = [];
  for (let i = 0; i < 36; i++) {
    const sp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.075, 1.55 + (i % 3) * 0.5, 6),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xffb703 : 0xfb5607 })
    );
    sp.position.set(((i % 7) - 3) * 0.65, 0.08 + (i % 4) * 0.16, -(i % 5) * 0.95);
    sp.rotation.x = Math.PI * 0.44;
    sp.rotation.z = ((i % 5) - 2) * 0.32;
    sparksGroup.add(sp); sparkM.push(sp);
  }
  const slideGroup = new THREE.Group(); slideGroup.position.set(2.4, 0, 2.2); gimZone.add(slideGroup);
  box(1.5, 0.14, 4.2, MGim.yellowLine, 0, 1.0, 0, slideGroup, 0.52, 0, 0);
  for (let p = 0; p < 5; p++) add(new THREE.SphereGeometry(0.55, 12, 10), MGim.whitePaint, (p - 2) * 0.5, 0.45, -1.5, slideGroup);
  const endSign = new THREE.Group(); endSign.position.set(-2.5, 5.4, -7.5); endSign.rotation.y = 0.42; gimZone.add(endSign);
  box(5.6, 2.35, 0.22, MGim.darkMetal, 0, 0, 0, endSign);
  add(new THREE.PlaneGeometry(5.35, 2.15), new THREE.MeshBasicMaterial({ map: c69Tex }), 0, 0, 0.12, endSign);

  // =========================================================================
  // ZONE 0: SKY FLIGHT (0, 0, 0)
  // =========================================================================
  const skyZone = new THREE.Group(); group.add(skyZone);
  kit.sky(0, 0, 190, {
    top: '#1e5099', hor: '#a8d6ff', low: '#d8ecff',
    cloudLit: '#ffffff', cloudDark: '#b8d0ea',
    sun: [0.55, 0.72, 0.42], sunColor: [1.0, 0.94, 0.80], cover: 0.55, scale: 1.4, sunGlow: 1.1,
  });
  const skyPlane = build767(THREE, MSca, true);
  skyZone.add(skyPlane.group);
  for (let i = 0; i < 16; i++) {
    const cl = add(new THREE.IcosahedronGeometry(3.2 + (i % 3) * 1.4, 1), MSca.whitePaint, ((i * 19) % 70) - 35, -7.5 - (i % 3) * 1.8, ((i * 23) % 70) - 35, skyZone);
    cl.scale.set(1.8, 0.55, 1.3);
  }

  return {
    group,
    name: 'gimli_31shot_bean_pbr',
    update(t) {
      rig.update(t);
      kit.update(t);
      const tilt = t < 5.9 ? Math.sin(t * 2.1) * 0.12 : 0;
      scaleBeam.rotation.z = tilt; panL.rotation.z = -tilt; panR.rotation.z = -tilt;
      monPlane.group.position.z = (t >= 5.8 && t < 13.5) ? -12 + (t - 5.8) * 1.4 : -2;
      skyPlane.group.rotation.z = (t >= 38.5 && t < 41.0) ? Math.sin((t - 38.5) * 1.4) * 0.42 : 0;
      skyPlane.fans.forEach(f => { f.rotation.z += (t < 19.5 || t >= 58.95) ? 0.35 : 0.02; });
      monPlane.fans.forEach(f => { f.rotation.z += 0.35; });
      fuelScreen.material = (t >= 8.95 && t < 13.5) ? lbMat : kgMat;
      if (t >= 11.4 && t < 13.5) {
        const drop = Math.min(1, (t - 11.4) / 1.5);
        fuelLevelMesh.scale.y = 1.0 - drop * 0.55;
        fuelLevelMesh.position.y = 1.25 - drop * 0.55;
        vaporGroup.position.y = 2.6 + Math.sin(t * 6) * 0.2;
      }
      const nRot = t < 0.75 ? (t / 0.75) * 1.15 : 1.15;
      needleL.rotation.z = nRot; needleR.rotation.z = nRot;
      warnLampL.material = (t >= 13.5 && Math.sin(t * 14) > 0) ? MCok.redLedOn : MCok.redLedOff;
      warnLampR.material = (t >= 17.7 && Math.sin(t * 14 + 1) > 0) ? MCok.redLedOn : MCok.redLedOff;
      pumpSwitch.rotation.x = t >= 16.5 ? -0.45 : 0.45;
      clockHand.rotation.z = -t * 2.5;
      manualPage.rotation.z = (t >= 22.4 && t < 24.4) ? Math.sin(t * 10) * 0.35 : 0;
      for (let i = 0; i < 4; i++) {
        const offAt = 21.3 + i * 0.28;
        eicasScreens[i].material = (t >= offAt && t < 47.0) ? MCok.eicasOff : eicasOnMat;
      }
      if (t >= 37.7 && t < 43.2) {
        const bank = Math.sin((t - 37.7) * 1.4) * 0.48;
        yokeL.rotation.z = bank; yokeR.rotation.z = bank;
      } else { yokeL.rotation.z = 0; yokeR.rotation.z = 0; }
      gliderGroup.rotation.z = Math.sin(t * 1.3) * 0.14;
      flagGroup.rotation.z = Math.sin(t * 6.5) * 0.18;
      if (t >= 31.0 && t < 40.3) {
        raceCars.forEach((c, i) => {
          c.position.x = -5.2 + i * 3.5;
          c.position.z = -12 + ((t - 31.0) * (3.5 + i * 0.6)) % 18;
        });
      } else if (t >= 40.3) {
        raceCars.forEach((c, i) => {
          c.position.x = (i < 2 ? -13.5 : 13.5);
          c.position.z = -14 + (i % 2) * 8;
        });
      }
      if (t >= 40.3 && t < 43.3) {
        const u = (t - 40.3) / 3.0;
        gimPlane.group.position.set(0, 12.0 - u * 8.5, -55 + u * 55);
        gimPlane.group.rotation.z = 0.42 * (1 - u);
        gimPlane.group.rotation.y = -0.18 * (1 - u);
        gimPlane.group.rotation.x = -0.06;
        gimPlane.noseGear.scale.setScalar(1);
      } else if (t >= 43.3 && t < 49.0) {
        const u = Math.min(1, (t - 43.3) / 4.2);
        gimPlane.group.position.set(0, 1.55, -18 + u * 16);
        gimPlane.group.rotation.set(0.08, 0, 0);
        gimPlane.noseGear.scale.setScalar(0.001);
        sparksGroup.position.set(0, 0.22, gimPlane.group.position.z + 9.2);
        sparksGroup.visible = t < 47.4;
        sparkM.forEach((sp, i) => { sp.position.z = -((t * 16 + i * 0.9) % 4.5); });
      } else if (t >= 49.0 && t < 52.1) {
        gimPlane.group.position.set(0, 1.55, -2.0);
        gimPlane.group.rotation.set(0.05, 0, 0);
        gimPlane.noseGear.scale.setScalar(0.001);
        sparksGroup.visible = false;
      } else if (t >= 52.1) {
        const u = Math.min(1, (t - 52.1) / 2.8);
        gimPlane.group.position.set(0, 2.2 + u * 9.5, -2.0 - u * 32.0);
        gimPlane.group.rotation.set(-0.15, 0, 0);
        gimPlane.noseGear.scale.setScalar(1);
        gimPlane.fans.forEach(f => { f.rotation.z += 0.35; });
        sparksGroup.visible = false;
      } else {
        gimPlane.group.position.set(0, 14.0, -95.0);
        gimPlane.group.rotation.set(0, 0, 0);
        gimPlane.noseGear.scale.setScalar(1);
        sparksGroup.visible = false;
      }
      slideGroup.visible = t >= 49.0 && t < 52.1;
      endSign.visible = t >= 50.2 && t < 52.1;
    },
  };
}
