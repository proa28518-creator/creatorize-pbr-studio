import { createKit } from '/cartoon/world/look/rigkit.js';
import { createLightRig } from '/cartoon/world/look/lights.js';

const norm = v => {
  const m = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / m, v[1] / m, v[2] / m];
};

const LIGHTS = {
  sky: {
    sky: [0.56, 0.78, 0.98], ground: [0.22, 0.30, 0.44],
    fog: { color: '#9cc4ec', density: 0.0014 },
    ao: { floor: 0, h: 1.0, amt: 0.28 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.55, 0.72, 0.42]), color: [1.0, 0.94, 0.80], power: 2.30, wrap: 0.16 },
      { id: 'fill', kind: 'sun', dir: norm([-0.5, 0.5, -0.5]), color: [0.58, 0.76, 1.0], power: 0.65, wrap: 0.28 },
    ],
  },
  scale: {
    sky: [0.46, 0.50, 0.66], ground: [0.18, 0.16, 0.20],
    fog: { color: '#2b2838', density: 0.0022 },
    ao: { floor: 0, h: 1.1, amt: 0.38 },
    lights: [
      { id: 'win', kind: 'sun', dir: norm([-0.55, 0.62, 0.56]), color: [1.0, 0.80, 0.52], power: 2.35, wrap: 0.14 },
      { id: 'fill', kind: 'sun', dir: norm([0.55, 0.55, 0.45]), color: [0.48, 0.60, 0.92], power: 0.62, wrap: 0.28 },
    ],
  },
  montreal: {
    sky: [0.66, 0.74, 0.86], ground: [0.24, 0.28, 0.34],
    fog: { color: '#a8b8cc', density: 0.0012 },
    ao: { floor: 0, h: 1.1, amt: 0.32 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.50, 0.76, 0.42]), color: [1.0, 0.95, 0.86], power: 2.20, wrap: 0.16 },
      { id: 'fill', kind: 'sun', dir: norm([-0.5, 0.6, 0.5]), color: [0.62, 0.76, 0.96], power: 0.68, wrap: 0.28 },
    ],
  },
  cockpit: {
    sky: [0.46, 0.62, 0.84], ground: [0.18, 0.22, 0.28],
    fog: { color: '#2b384e', density: 0.0030 },
    ao: { floor: 0.2, h: 0.9, amt: 0.34 },
    lights: [
      { id: 'key', kind: 'sun', dir: norm([0.48, 0.70, 0.62]), color: [1.0, 0.92, 0.80], power: 2.00, wrap: 0.16 },
      { id: 'rim', kind: 'sun', dir: norm([-0.45, 0.45, -0.8]), color: [0.58, 0.76, 1.0], power: 0.68, wrap: 0.26 },
      { id: 'alarm', kind: 'point', pos: [0, 1.7, 399.85], color: [1.0, 0.14, 0.08], power: 0.0, fall: 0.18, range: 8, wrap: 0.25 },
    ],
  },
  glider: {
    sky: [0.60, 0.80, 0.98], ground: [0.30, 0.42, 0.22],
    fog: { color: '#a8d4f4', density: 0.0012 },
    ao: { floor: 0, h: 1.0, amt: 0.28 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.55, 0.74, 0.42]), color: [1.0, 0.92, 0.76], power: 2.25, wrap: 0.16 },
      { id: 'fill', kind: 'sun', dir: norm([-0.5, 0.5, 0.6]), color: [0.64, 0.80, 1.0], power: 0.60, wrap: 0.26 },
    ],
  },
  gimli: {
    sky: [0.76, 0.62, 0.72], ground: [0.24, 0.22, 0.26],
    fog: { color: '#c48d7e', density: 0.0014 },
    ao: { floor: 0, h: 1.2, amt: 0.36 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([-0.64, 0.44, 0.62]), color: [1.0, 0.82, 0.56], power: 2.55, wrap: 0.14 },
      { id: 'fill', kind: 'sun', dir: norm([0.60, 0.55, -0.45]), color: [0.56, 0.68, 0.96], power: 0.72, wrap: 0.28 },
      { id: 'sparks', kind: 'point', pos: [-400, 0.6, 0], color: [1.0, 0.58, 0.16], power: 0.0, fall: 0.06, range: 26, wrap: 0.25 },
    ],
  },
};

function canvasTex(T, w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  if (srgb) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

function softShadowTex(T) {
  return canvasTex(T, 256, 256, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, w * 0.08, w / 2, h / 2, w * 0.48);
    r.addColorStop(0, 'rgba(18, 22, 36, 0.58)');
    r.addColorStop(0.55, 'rgba(18, 22, 36, 0.30)');
    r.addColorStop(1, 'rgba(18, 22, 36, 0.0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  }, false);
}

function skidTex(T) {
  return canvasTex(T, 256, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(20, 20, 22, 0.0)');
    grad.addColorStop(0.2, 'rgba(20, 20, 22, 0.52)');
    grad.addColorStop(0.85, 'rgba(16, 16, 18, 0.70)');
    grad.addColorStop(1, 'rgba(16, 16, 18, 0.0)');
    g.fillStyle = grad;
    g.fillRect(58, 0, 28, h);
    g.fillRect(170, 0, 28, h);
    g.fillStyle = 'rgba(38, 24, 18, 0.42)';
    g.fillRect(118, 120, 20, h - 180);
  }, false);
}

const blueprintC = (g, w, h) => {
  g.fillStyle = '#1d4ed8'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 2;
  for (let x = 24; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 24; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffffff'; g.font = 'bold 26px sans-serif';
  g.fillText('BOEING 767-200 • FUEL SPEC', 34, 54);
  g.beginPath();
  g.moveTo(75, 195); g.lineTo(410, 195); g.lineTo(450, 165); g.lineTo(340, 145);
  g.lineTo(130, 145); g.lineTo(100, 75); g.lineTo(65, 75); g.closePath();
  g.stroke();
};

const gaugeC = (g, w, h, label) => {
  g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.43, 0, Math.PI * 2);
  g.fillStyle = '#111827'; g.fill();
  g.lineWidth = 14; g.strokeStyle = '#64748b'; g.stroke();
  for (let i = 0; i <= 10; i++) {
    const a = (-0.75 + (i / 10) * 1.5) * Math.PI - Math.PI / 2;
    g.strokeStyle = '#e2e8f0'; g.lineWidth = 6;
    g.beginPath();
    g.moveTo(w / 2 + Math.cos(a) * w * 0.30, h / 2 + Math.sin(a) * w * 0.30);
    g.lineTo(w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38);
    g.stroke();
  }
  g.fillStyle = '#ef4444'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center';
  g.fillText('ZERO', w / 2, h * 0.30);
  g.fillStyle = '#f8fafc'; g.font = 'bold 30px sans-serif';
  g.fillText(label, w / 2, h * 0.78);
};

const eicasArtC = (g, w, h) => {
  g.fillStyle = '#071426'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#0ea5e9'; g.fillRect(24, 24, w - 48, h * 0.45);
  g.fillStyle = '#b45309'; g.fillRect(24, 24 + h * 0.45, w - 48, h * 0.38);
  g.strokeStyle = '#f8fafc'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(40, h * 0.48); g.lineTo(w - 40, h * 0.48); g.stroke();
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
  g.fillStyle = '#172e6e'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#e2e8f0'; g.lineWidth = 14; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffffff'; g.font = 'bold 76px sans-serif'; g.textAlign = 'center';
  g.fillText('GIMLI • AIRBASE', w / 2, 118);
  g.fillStyle = '#fde047'; g.font = 'bold 40px sans-serif';
  g.fillText('ABANDONED RUNWAY 32L', w / 2, 192);
};

const manualPageC = (g, w, h, title, sub) => {
  g.fillStyle = '#f8f2e4'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#cbd5e1'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#dc2626'; g.fillRect(28, 30, w - 56, 46);
  g.fillStyle = '#ffffff'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center';
  g.fillText(title, w / 2, 62);
  g.fillStyle = '#64748b'; g.font = 'bold 28px sans-serif';
  g.fillText(sub, w / 2, h * 0.52);
  g.strokeStyle = '#cbd5e1'; g.lineWidth = 3;
  for (let y = 120; y < h - 40; y += 44) {
    g.beginPath(); g.moveTo(40, y); g.lineTo(w - 40, y); g.stroke();
  }
};

const tankScaleC = (g, w, h) => {
  g.fillStyle = '#0f172a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f8fafc'; g.font = 'bold 34px sans-serif'; g.textAlign = 'right';
  g.fillText('100%', w - 16, 46);
  g.fillStyle = '#facc15';
  g.fillText('50%', w - 16, h * 0.52);
  g.fillStyle = '#ef4444';
  g.fillText('LOW', w - 16, h - 24);
  g.strokeStyle = '#94a3b8'; g.lineWidth = 6;
  for (let i = 1; i < 8; i++) {
    const y = (i / 8) * h;
    g.beginPath(); g.moveTo(0, y); g.lineTo(42, y); g.stroke();
  }
};

const checkC = (g, w, h) => {
  const s = w / 6;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) {
    g.fillStyle = (x + y) % 2 === 0 ? '#111827' : '#f8fafc';
    g.fillRect(x * s, y * s, s + 1, s + 1);
  }
};

// Cohesive 1-piece Boeing 767-200 (wrapped cheatline, wingbox fairing, solid turbofans, grounded main gear)
function build767(T, M, withGhost = false) {
  const g = new T.Group();
  const prof = [
    [0.01, -11.5], [0.52, -10.8], [1.16, -9.4], [1.46, -7.2],
    [1.52, -4.0], [1.52, 4.0], [1.44, 7.2], [1.05, 10.2], [0.40, 12.5], [0.01, 13.4],
  ].map(([r, z]) => new T.Vector2(r, z));
  const fuseGeo = new T.LatheGeometry(prof, 48);
  fuseGeo.rotateX(Math.PI / 2);
  g.add(new T.Mesh(fuseGeo, M.planeWhite));

  const bellyGeo = new T.CylinderGeometry(1.49, 1.49, 10.8, 32, 1, false, Math.PI * 0.5, Math.PI);
  bellyGeo.rotateX(Math.PI / 2);
  const belly = new T.Mesh(bellyGeo, M.chrome); belly.position.set(0, -0.04, 0); g.add(belly);

  // Smooth wrapped Air Canada cheatline band (never sticks out!)
  const bandGeo = new T.CylinderGeometry(1.535, 1.535, 11.4, 48, 1, true);
  bandGeo.rotateX(Math.PI / 2);
  const band = new T.Mesh(bandGeo, M.redStripe);
  band.scale.set(1.0, 0.14, 1.0);
  band.position.set(0, 0.08, -0.4);
  g.add(band);

  // Under-wingbox fairing so wings integrate smoothly into fuselage
  const wingBox = new T.Mesh(new T.BoxGeometry(2.6, 0.42, 4.6), M.planeWhite);
  wingBox.position.set(0, -0.42, 0.2);
  g.add(wingBox);

  // Cockpit windshield & cabin windows
  for (const sx of [-1, 1]) {
    const win = new T.Mesh(new T.BoxGeometry(0.58, 0.28, 0.42), M.glass);
    win.position.set(sx * 0.36, 0.58, 10.45); win.rotation.y = sx * 0.32; win.rotation.x = -0.22; g.add(win);
  }
  const winGeo = new T.BoxGeometry(0.06, 0.16, 0.18);
  for (const sx of [-1, 1]) {
    for (let z = -6.6; z <= 7.2; z += 0.72) {
      const cw = new T.Mesh(winGeo, M.glass);
      cw.position.set(sx * 1.50, 0.32, z); g.add(cw);
    }
  }

  // Swept wings seated inside wingbox
  const wingShape = new T.Shape();
  wingShape.moveTo(0, 0); wingShape.lineTo(10.8, -4.4); wingShape.lineTo(10.8, -5.6); wingShape.lineTo(0, -3.2); wingShape.closePath();
  const wingGeo = new T.ExtrudeGeometry(wingShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 });
  wingGeo.rotateX(-Math.PI / 2);
  const wR = new T.Mesh(wingGeo, M.planeWhite); wR.position.set(1.1, -0.35, 1.5); wR.rotation.z = 0.06; g.add(wR);
  const wL = new T.Mesh(wingGeo, M.planeWhite); wL.scale.x = -1; wL.position.set(-1.1, -0.35, 1.5); wL.rotation.z = -0.06; g.add(wL);

  // Solid Turbofan Engines (dark interior duct behind 12 blades -> zero see-through holes)
  const fans = [];
  for (const sx of [-1, 1]) {
    const eng = new T.Group(); eng.position.set(sx * 4.5, -1.08, 1.0);
    const pylon = new T.Mesh(new T.BoxGeometry(0.32, 0.85, 1.9), M.chrome); pylon.position.set(0, 0.56, 0); eng.add(pylon);
    const cowl = new T.Mesh(new T.CylinderGeometry(0.84, 0.78, 2.5, 28, 1, true), M.planeWhite);
    cowl.rotation.x = Math.PI / 2; eng.add(cowl);
    const innerDuct = new T.Mesh(new T.CylinderGeometry(0.76, 0.72, 2.35, 24), M.darkMetal);
    innerDuct.rotation.x = Math.PI / 2; eng.add(innerDuct);
    const lip = new T.Mesh(new T.TorusGeometry(0.82, 0.08, 12, 28), M.chrome);
    lip.position.set(0, 0, 1.25); eng.add(lip);
    const fan = new T.Group(); fan.position.set(0, 0, 1.18);
    const hub = new T.Mesh(new T.ConeGeometry(0.24, 0.48, 16), M.darkMetal); hub.rotation.x = Math.PI / 2; fan.add(hub);
    for (let b = 0; b < 12; b++) {
      const bl = new T.Mesh(new T.BoxGeometry(0.11, 0.70, 0.03), M.chrome);
      bl.rotation.z = (b / 12) * Math.PI * 2;
      bl.position.set(Math.cos(bl.rotation.z) * 0.36, Math.sin(bl.rotation.z) * 0.36, 0);
      fan.add(bl);
    }
    eng.add(fan); fans.push(fan); g.add(eng);
  }

  // Tail integrated flush into dorsal spine
  const tailShape = new T.Shape();
  tailShape.moveTo(0, 0); tailShape.lineTo(3.4, 0); tailShape.lineTo(1.2, 4.4); tailShape.lineTo(-0.3, 4.4); tailShape.closePath();
  const tailGeo = new T.ExtrudeGeometry(tailShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 2 });
  tailGeo.rotateY(Math.PI / 2);
  const vTail = new T.Mesh(tailGeo, M.redStripe); vTail.position.set(-0.11, 0.72, -7.4); g.add(vTail);
  const hStab = new T.Mesh(new T.BoxGeometry(8.2, 0.14, 1.7), M.planeWhite);
  hStab.position.set(0, 0.45, -9.8); g.add(hStab);

  // Main wing landing gear (bottom at y = -1.86 relative to plane origin)
  for (const sx of [-1, 1]) {
    const mg = new T.Group(); mg.position.set(sx * 3.1, -0.5, -0.6);
    const st = new T.Mesh(new T.CylinderGeometry(0.10, 0.10, 1.1, 10), M.chrome);
    st.position.set(0, -0.45, 0); mg.add(st);
    for (const wx of [-0.22, 0.22]) {
      const wh = new T.Mesh(new T.CylinderGeometry(0.36, 0.36, 0.20, 18), M.tire);
      wh.rotation.z = Math.PI / 2; wh.position.set(wx, -1.0, 0); mg.add(wh);
    }
    g.add(mg);
  }

  // Nose landing gear (bottom at y = -1.86 relative to plane origin)
  const noseGear = new T.Group(); noseGear.position.set(0, -0.82, 9.4);
  const strut = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.0, 10), M.chrome);
  strut.position.set(0, -0.35, 0); noseGear.add(strut);
  for (const wx of [-0.20, 0.20]) {
    const wh = new T.Mesh(new T.CylinderGeometry(0.28, 0.28, 0.16, 16), M.tire);
    wh.rotation.z = Math.PI / 2; wh.position.set(wx, -0.76, 0); noseGear.add(wh);
  }
  g.add(noseGear);

  if (withGhost) {
    const ghost = new T.Group();
    const gMat = new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.26, depthWrite: false });
    const gWing = new T.Mesh(new T.BoxGeometry(20, 0.08, 2.2), gMat); ghost.add(gWing);
    const gFuse = new T.Mesh(new T.CylinderGeometry(0.35, 0.18, 9.0, 12), gMat);
    gFuse.rotation.x = Math.PI / 2; ghost.add(gFuse);
    ghost.position.set(0, 3.6, 0); g.add(ghost);
  }
  return { group: g, fans, noseGear };
}

// True 3D Multi-Tier Pine Tree (uses same directional sun/fill/fog as the rest of the world)
function build3DTree(T, M, scale = 1.0) {
  const g = new T.Group();
  const trunk = new T.Mesh(new T.CylinderGeometry(0.24 * scale, 0.38 * scale, 2.2 * scale, 10), M.wood);
  trunk.position.y = 1.1 * scale; g.add(trunk);
  const tiers = [
    { r: 2.1, h: 2.8, y: 2.6, mat: M.foliageA },
    { r: 1.65, h: 2.4, y: 4.0, mat: M.foliageB },
    { r: 1.15, h: 2.0, y: 5.2, mat: M.foliageA },
  ];
  for (const t of tiers) {
    const c = new T.Mesh(new T.ConeGeometry(t.r * scale, t.h * scale, 12), t.mat);
    c.position.y = t.y * scale; g.add(c);
  }
  return g;
}

function buildRaceCar(T, M, bodyMat) {
  const g = new T.Group();
  const profile = new T.Shape();
  profile.moveTo(-1.90, 0.24); profile.lineTo(1.90, 0.24); profile.lineTo(1.90, 0.56);
  profile.quadraticCurveTo(1.55, 0.80, 0.82, 0.86); profile.lineTo(0.34, 1.32);
  profile.lineTo(-0.74, 1.32); profile.lineTo(-1.26, 0.88); profile.lineTo(-1.86, 0.84);
  profile.closePath();

  const chassisGeo = new T.ExtrudeGeometry(profile, {
    depth: 1.54, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.10, bevelSegments: 4,
  });
  chassisGeo.translate(0, 0, -0.77); chassisGeo.rotateY(Math.PI / 2);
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
  const loadTex = async (file, { repeat = true, srgb = false } = {}) => {
    const t = await loader.loadAsync(new URL('./textures/' + file, import.meta.url).href);
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  };

  const [woodTex, aspTex, grassTex, hangTex, planeTex] = await Promise.all([
    loadTex('wood_oak.jpg'),
    loadTex('asphalt.jpg'),
    loadTex('grass.jpg'),
    loadTex('hangar_wall.jpg'),
    loadTex('plane_metal.jpg'),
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
  const manLeftTex = canvasTex(THREE, 512, 640, (g, w, h) => manualPageC(g, w, h, 'BOEING 767 QRH', 'DUAL ENGINE OUT'), true);
  const manRightTex = canvasTex(THREE, 512, 640, (g, w, h) => manualPageC(g, w, h, 'PROCEDURE', 'NO SOLUTION FOUND'), true);
  const tankScaleTex = canvasTex(THREE, 256, 512, tankScaleC, true);

  const shTex = softShadowTex(THREE);
  const shMat = new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
  const groundShadow = (x, z, sx, sz, p = group, ry = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), shMat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = ry;
    m.position.set(x, 0.025, z); p.add(m);
  };

  const mkM = place => ({
    planeWhite: kit.surface(place, '#f2f5f9', { map: planeTex, uv: 0, tile: [2, 2], bump: 0.06, gloss: 52, spec: 0.44, grime: 0.06 }),
    chrome:     kit.surface(place, '#b8c4d4', { bump: 0.02, gloss: 92, spec: 0.90, grime: 0.06 }),
    darkMetal:  kit.surface(place, '#232c3b', { gloss: 18, spec: 0.16, grime: 0.14 }),
    redStripe:  kit.surface(place, '#d62828', { gloss: 40, spec: 0.35 }),
    glass:      kit.surface(place, '#1d364f', { gloss: 100, spec: 0.95 }),
    tire:       kit.surface(place, '#1c2026', { bump: 0.08, gloss: 12, spec: 0.10, grime: 0.18 }),
    asphalt:    kit.surface(place, '#ced5df', { map: aspTex, uv: 1, tile: [16, 16], bump: 0.12, gloss: 24, spec: 0.24, grime: 0.20, wet: 0.18 }),
    grass:      kit.surface(place, '#c6dca8', { map: grassTex, uv: 1, tile: [12, 12], bump: 0.08, gloss: 8, spec: 0.06, grime: 0.18 }),
    foliageA:   kit.surface(place, '#3d6b32', { bump: 0.08, gloss: 8, spec: 0.05, grime: 0.20 }),
    foliageB:   kit.surface(place, '#558c40', { bump: 0.08, gloss: 8, spec: 0.05, grime: 0.18 }),
    wood:       kit.surface(place, '#ebd8c4', { map: woodTex, uv: 1, tile: [3.6, 3.6], bump: 0.10, gloss: 26, spec: 0.24, grime: 0.10 }),
    walnut:     kit.surface(place, '#8c6446', { map: woodTex, uv: 3, tile: [4.5, 4.5], bump: 0.08, gloss: 18, spec: 0.16, grime: 0.14 }),
    hangarWall: kit.surface(place, '#d6dee8', { map: hangTex, uv: 3, tile: [8, 6], bump: 0.10, gloss: 26, spec: 0.24, grime: 0.12 }),
    brass:      kit.surface(place, '#e0a938', { gloss: 82, spec: 0.78, grime: 0.10 }),
    whitePaint: kit.surface(place, '#e6ecf2', { gloss: 16, spec: 0.15, grime: 0.12 }),
    stripeWhite:kit.surface(place, '#f1f5f9', { gloss: 24, spec: 0.20 }),
    yellowLine: kit.surface(place, '#eab308', { gloss: 22, spec: 0.20 }),
    orangeCone: kit.surface(place, '#ea580c', { gloss: 36, spec: 0.30 }),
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

  // =========================================================================
  // ZONE 1: 360° 3D AVIATION STUDY (-400, 0, -400)
  // =========================================================================
  const scaZone = new THREE.Group(); scaZone.position.set(-400, 0, -400); group.add(scaZone);
  box(16, 0.3, 14, MSca.wood, 0, -0.15, 0, scaZone);
  box(16, 8.5, 0.3, MSca.walnut, 0, 4.1, -3.9, scaZone);
  box(0.3, 8.5, 14, MSca.walnut, -5.2, 4.1, 0, scaZone);
  box(0.3, 8.5, 14, MSca.walnut, 5.2, 4.1, 0, scaZone);
  box(16, 0.28, 0.45, MSca.darkMetal, 0, 0.14, -3.7, scaZone);
  box(16, 0.25, 0.45, MSca.darkMetal, 0, 5.8, -3.7, scaZone);
  for (const px of [-3.6, 0.0, 3.6]) box(0.36, 6.2, 0.36, MSca.walnut, px, 3.0, -3.72, scaZone);

  box(2.5, 2.9, 0.26, MSca.darkMetal, -1.8, 2.65, -3.72, scaZone);
  add(new THREE.PlaneGeometry(2.15, 2.55), new THREE.MeshBasicMaterial({ color: 0xffb37a }), -1.8, 2.65, -3.57, scaZone);
  box(2.2, 0.08, 0.14, MSca.darkMetal, -1.8, 2.65, -3.52, scaZone);
  box(0.08, 2.6, 0.14, MSca.darkMetal, -1.8, 2.65, -3.52, scaZone);
  box(2.7, 0.14, 0.42, MSca.walnut, -1.8, 1.18, -3.58, scaZone);
  for (let bl = 0; bl < 8; bl++) box(2.12, 0.06, 0.04, MSca.paper, -1.8, 3.72 - bl * 0.18, -3.50, scaZone, 0.35, 0, 0);
  for (let rx = -2.5; rx <= -1.1; rx += 0.22) box(0.12, 0.72, 0.24, MSca.whitePaint, rx, 0.55, -3.65, scaZone);
  add(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 12), MSca.whitePaint, 1.45, 0.11, 1.15, scaZone);
  groundShadow(1.5, 1.1, 0.45, 0.45, scaZone);
  box(1.1, 0.14, 0.8, MSca.redStripe, 2.15, 0.07, 0.45, scaZone, 0, 0.25, 0);
  box(1.05, 0.12, 0.75, MSca.darkMetal, 2.20, 0.19, 0.42, scaZone, 0, -0.1, 0);
  add(new THREE.CylinderGeometry(0.08, 0.08, 1.0, 10), MSca.paper, -2.5, 0.08, 0.9, scaZone, 0, 0.4, Math.PI / 2);
  add(new THREE.ConeGeometry(2.6, 5.2, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd29d, transparent: true, opacity: 0.10, depthWrite: false }), -0.7, 2.3, -1.7, scaZone, -0.25, 0, -0.5);

  box(3.3, 2.2, 0.16, MSca.darkMetal, 1.75, 2.75, -3.72, scaZone);
  add(new THREE.PlaneGeometry(3.0, 1.95), new THREE.MeshBasicMaterial({ map: bpTex }), 1.75, 2.75, -3.62, scaZone);
  add(new THREE.CylinderGeometry(0.12, 0.12, 1.4, 14), MSca.brass, -2.9, 0.7, 0.2, scaZone);
  add(new THREE.CylinderGeometry(0.45, 0.55, 0.12, 18), MSca.brass, -2.9, 0.06, 0.2, scaZone);
  add(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 18), MSca.brass, -2.9, 1.42, 0.2, scaZone);

  add(new THREE.CylinderGeometry(0.65, 0.95, 0.22, 24), MSca.darkMetal, 0, 0.11, 0, scaZone);
  add(new THREE.CylinderGeometry(0.50, 0.65, 0.14, 24), MSca.brass, 0, 0.24, 0, scaZone);
  add(new THREE.CylinderGeometry(0.11, 0.16, 2.55, 16), MSca.brass, 0, 1.48, 0, scaZone);
  add(new THREE.SphereGeometry(0.24, 16, 12), MSca.brass, 0, 2.84, 0, scaZone);
  groundShadow(0, 0, 2.8, 2.0, scaZone);

  const scaleBeam = new THREE.Group(); scaleBeam.position.set(0, 2.72, 0); scaZone.add(scaleBeam);
  box(4.6, 0.14, 0.14, MSca.brass, 0, 0, 0, scaleBeam);
  const panL = new THREE.Group(); panL.position.set(-2.0, -0.95, 0); scaleBeam.add(panL);
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 8), MSca.brass, 0, 0.48, 0, panL);
  add(new THREE.CylinderGeometry(0.95, 0.78, 0.12, 22), MSca.brass, 0, 0, 0, panL);
  const miniPlane = build767(THREE, MSca, false); miniPlane.group.scale.setScalar(0.08);
  miniPlane.group.position.set(0, 0.24, 0); miniPlane.group.rotation.y = 0.55; panL.add(miniPlane.group);
  const panR = new THREE.Group(); panR.position.set(2.0, -0.95, 0); scaleBeam.add(panR);
  add(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 8), MSca.brass, 0, 0.48, 0, panR);
  add(new THREE.CylinderGeometry(0.95, 0.78, 0.12, 22), MSca.brass, 0, 0, 0, panR);
  box(1.12, 1.12, 0.14, MSca.paper, 0, 0.62, 0, panR);
  add(new THREE.PlaneGeometry(1.04, 1.04), new THREE.MeshBasicMaterial({ map: calTex }), 0, 0.62, 0.08, panR);

  // =========================================================================
  // ZONE 2: 360° 3D MONTREAL HANGAR & CUTAWAY FUEL TANK (400, 0, 0)
  // =========================================================================
  const monZone = new THREE.Group(); monZone.position.set(400, 0, 0); group.add(monZone);
  kit.sky(400, 0, 220, {
    top: '#2e5d9e', hor: '#b2d4f5', low: '#dceaf7',
    cloudLit: '#ffffff', cloudDark: '#b2c8e0',
    sun: [0.50, 0.76, 0.42], sunColor: [1.0, 0.94, 0.82], cover: 0.48, scale: 1.35, sunGlow: 1.25,
  });

  box(160, 0.2, 160, MMon.asphalt, 0, -0.1, 0, monZone);
  box(160, 0.18, 90, MMon.grass, 0, -0.12, -70, monZone);
  for (let x = -22; x <= 22; x += 6) box(0.28, 0.03, 30, MMon.yellowLine, x, 0.02, 2, monZone);
  box(26, 0.03, 0.35, MMon.yellowLine, 0, 0.02, 8.5, monZone);

  box(34, 10.5, 0.45, MMon.hangarWall, 0, 5.25, -24, monZone);
  box(0.5, 10.5, 18, MMon.hangarWall, -17, 5.25, -15, monZone);
  box(0.5, 10.5, 18, MMon.hangarWall, 17, 5.25, -15, monZone);
  box(35, 0.6, 18.5, MMon.darkMetal, 0, 10.6, -15, monZone);
  box(7.5, 9.0, 0.6, MMon.darkMetal, -13.2, 4.5, -19.2, monZone);
  box(7.5, 9.0, 0.6, MMon.darkMetal, 13.2, 4.5, -19.2, monZone);
  for (let tx = -14; tx <= 14; tx += 7) {
    box(0.32, 0.38, 18, MMon.darkMetal, tx, 9.8, -15, monZone);
    box(0.28, 10.2, 0.28, MMon.darkMetal, tx, 5.1, -23.6, monZone);
  }
  for (let lx = -7; lx <= 7; lx += 7) add(new THREE.SphereGeometry(0.46, 12, 10), MMon.amberGlow, lx, 9.6, -19, monZone);
  for (let bx = -14; bx <= 14; bx += 4.5) add(new THREE.CylinderGeometry(0.18, 0.18, 1.1, 10), MMon.yellowLine, bx, 0.55, -14.6, monZone);

  // 3D Trees behind Montreal airport
  for (let tx = -36; tx <= 36; tx += 9) {
    const tr = build3DTree(THREE, MMon, 1.1 + (Math.abs(tx) % 3) * 0.2);
    tr.position.set(tx, 0, -40 - (Math.abs(tx) % 6));
    monZone.add(tr);
  }

  const monPlane = build767(THREE, MMon, false);
  monPlane.group.position.set(0, 1.88, -2);
  monZone.add(monPlane.group);
  groundShadow(0, -2, 10, 22, monZone);

  const kiosk = new THREE.Group(); kiosk.position.set(-3.2, 0, 4.2); monZone.add(kiosk);
  add(new THREE.CylinderGeometry(0.14, 0.18, 1.45, 12), MMon.darkMetal, 0, 0.72, 0, kiosk);
  box(2.55, 1.24, 0.20, MMon.darkMetal, 0, 1.85, 0, kiosk);
  const kgMat = new THREE.MeshBasicMaterial({ map: kgTex });
  const lbMat = new THREE.MeshBasicMaterial({ map: lbTex });
  const fuelScreen = add(new THREE.PlaneGeometry(2.38, 1.08), kgMat, 0, 1.85, 0.11, kiosk);
  groundShadow(-3.2, 4.2, 1.8, 1.2, monZone);

  const truck = new THREE.Group(); truck.position.set(8.2, 0, 0.6); truck.rotation.y = -0.55; monZone.add(truck);
  box(1.9, 1.4, 2.1, MMon.yellowLine, 0, 0.9, 1.5, truck);
  box(1.7, 0.6, 0.12, MMon.glass, 0, 1.25, 2.52, truck);
  add(new THREE.CylinderGeometry(0.95, 0.95, 3.8, 18), MMon.whitePaint, 0, 1.35, -1.1, truck, Math.PI / 2, 0, 0);
  for (const [wx, wz] of [[-0.95, 1.5], [0.95, 1.5], [-0.95, -1.8], [0.95, -1.8]]) {
    add(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 16), MMon.tire, wx, 0.42, wz, truck, 0, 0, Math.PI / 2);
  }
  groundShadow(8.2, 0.6, 3.2, 5.2, monZone, -0.55);

  // Real Cutaway 3D Fuel Tank (Shot 8: visible amber fuel level dropping to 50% + soft rising vapor)
  const tankGroup = new THREE.Group(); tankGroup.position.set(-7.5, 0, 5.5); monZone.add(tankGroup);
  box(2.8, 0.14, 2.8, MMon.darkMetal, 0, 0.07, 0, tankGroup); // Concrete/steel pad
  for (const [lx, lz] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]]) {
    box(0.18, 0.55, 0.18, MMon.darkMetal, lx, 0.35, lz, tankGroup);
  }
  add(new THREE.CylinderGeometry(1.12, 1.12, 0.14, 24), MMon.darkMetal, 0, 0.66, 0, tankGroup); // Bottom cap
  add(new THREE.CylinderGeometry(1.12, 1.12, 0.14, 24), MMon.darkMetal, 0, 2.88, 0, tankGroup); // Top cap
  // Back & side steel shell (arc leaving front open for sight-glass)
  add(new THREE.CylinderGeometry(1.08, 1.08, 2.15, 24, 1, false, Math.PI * 0.32, Math.PI * 1.36), MMon.chrome, 0, 1.77, 0, tankGroup);
  // Inner dark tank backing
  add(new THREE.CylinderGeometry(0.96, 0.96, 2.12, 20), MMon.eicasOff, 0, 1.77, -0.06, tankGroup);
  // Glowing amber fuel column inside
  const fuelLevelMesh = add(new THREE.CylinderGeometry(0.88, 0.88, 2.02, 22), MMon.amberGlow, 0, 1.77, 0.04, tankGroup);
  // Front vertical gauge tick scale
  add(new THREE.PlaneGeometry(0.55, 1.95), new THREE.MeshBasicMaterial({ map: tankScaleTex }), 0.72, 1.77, 0.96, tankGroup);
  // Top vent pipe & valve
  add(new THREE.CylinderGeometry(0.12, 0.14, 0.55, 12), MMon.darkMetal, 0, 3.18, 0, tankGroup);
  add(new THREE.TorusGeometry(0.20, 0.04, 8, 16), MMon.redStripe, 0, 3.25, 0.14, tankGroup);
  groundShadow(-7.5, 5.5, 3.6, 3.6, monZone);

  const vaporGroup = new THREE.Group(); vaporGroup.position.set(0, 3.45, 0); tankGroup.add(vaporGroup);
  const vaporMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.36, depthWrite: false });
  for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.22 + (i % 2) * 0.08, 12, 10), vaporMat, (i % 3 - 1) * 0.28, i * 0.32, 0, vaporGroup);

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
  for (const sx of [-0.62, 0.62]) {
    box(0.76, 0.84, 0.20, MCok.leather, sx, 0.96, -0.82, cokZone);
    box(0.42, 0.26, 0.18, MCok.leather, sx, 1.56, -0.82, cokZone);
    box(0.05, 0.22, 0.05, MCok.chrome, sx - 0.10, 1.38, -0.82, cokZone);
    box(0.05, 0.22, 0.05, MCok.chrome, sx + 0.10, 1.38, -0.82, cokZone);
  }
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

  // Open 3D Flight Manual (QRH) on center pedestal — clear hero book with blank pages!
  const manualGroup = new THREE.Group(); manualGroup.position.set(0.0, 0.86, 0.36); manualGroup.rotation.x = 0.18; cokZone.add(manualGroup);
  box(0.76, 0.04, 0.50, MCok.darkMetal, 0, 0, 0, manualGroup); // Dark cover
  box(0.04, 0.06, 0.48, MCok.darkMetal, 0, 0.02, 0, manualGroup); // Spine
  box(0.34, 0.03, 0.46, MCok.paper, -0.18, 0.03, 0, manualGroup, 0, 0, 0.06); // Left page block
  box(0.34, 0.03, 0.46, MCok.paper, 0.18, 0.03, 0, manualGroup, 0, 0, -0.06); // Right page block
  add(new THREE.PlaneGeometry(0.32, 0.44), new THREE.MeshBasicMaterial({ map: manLeftTex }), -0.18, 0.05, 0, manualGroup, -Math.PI / 2, 0, 0.06);
  add(new THREE.PlaneGeometry(0.32, 0.44), new THREE.MeshBasicMaterial({ map: manRightTex }), 0.18, 0.05, 0, manualGroup, -Math.PI / 2, 0, -0.06);
  const manualPage = add(new THREE.PlaneGeometry(0.30, 0.42), new THREE.MeshBasicMaterial({ map: manRightTex, side: THREE.DoubleSide }), 0.0, 0.06, 0, manualGroup, -Math.PI / 2, 0, 0);

  const yokeL = new THREE.Group(); yokeL.position.set(-0.72, 0.92, 0.08); cokZone.add(yokeL);
  box(0.54, 0.08, 0.08, MCok.darkMetal, 0, 0.14, 0, yokeL);
  box(0.08, 0.22, 0.08, MCok.darkMetal, -0.23, 0.05, 0, yokeL);
  box(0.08, 0.22, 0.08, MCok.darkMetal, 0.23, 0.05, 0, yokeL);
  const yokeR = yokeL.clone(); yokeR.position.set(0.72, 0.92, 0.08); cokZone.add(yokeR);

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
    top: '#39467c', hor: '#ff965e', low: '#7a5d75',
    cloudLit: '#ffd5ab', cloudDark: '#786283',
    sun: [-0.64, 0.44, 0.62], sunColor: [1.0, 0.74, 0.38], cover: 0.48, scale: 1.25, sunGlow: 1.7,
  });

  box(42, 0.2, 240, MGim.asphalt, 0, -0.1, -40, gimZone);
  box(160, 0.18, 240, MGim.grass, -101, -0.12, -40, gimZone);
  box(160, 0.18, 240, MGim.grass, 101, -0.12, -40, gimZone);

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

  for (let hx = -110; hx <= 110; hx += 28) {
    add(new THREE.SphereGeometry(22, 16, 10), MGim.foliageA, hx, -10, -125 - (Math.abs(hx) % 15), gimZone);
  }
  for (let tier = 0; tier < 3; tier++) {
    box(1.4, 0.45, 18, MGim.wood, -23.5 - tier * 1.4, 0.6 + tier * 0.7, -8, gimZone);
  }
  for (let cz = -16; cz <= 12; cz += 7) {
    add(new THREE.CylinderGeometry(0.06, 0.28, 0.72, 14), MGim.orangeCone, -16.5, 0.36, cz, gimZone);
    add(new THREE.CylinderGeometry(0.06, 0.28, 0.72, 14), MGim.orangeCone, 16.5, 0.36, cz, gimZone);
    groundShadow(-16.5, cz, 0.9, 0.9, gimZone);
    groundShadow(16.5, cz, 0.9, 0.9, gimZone);
  }

  // True 3D Trees (same sun/shadow/fog as the world)
  for (let tx = -30; tx <= 30; tx += 7.5) {
    const tr = build3DTree(THREE, MGim, 1.2 + (Math.abs(tx) % 3) * 0.25);
    tr.position.set(tx, 0, -68 - (Math.abs(tx) % 8));
    gimZone.add(tr);
  }
  for (let tz = -55; tz <= 20; tz += 11) {
    const trL = build3DTree(THREE, MGim, 1.15 + (Math.abs(tz) % 3) * 0.2);
    trL.position.set(-24 - (Math.abs(tz) % 4), 0, tz);
    gimZone.add(trL);
    const trR = build3DTree(THREE, MGim, 1.1 + (Math.abs(tz + 3) % 3) * 0.2);
    trR.position.set(24 + (Math.abs(tz) % 4), 0, tz);
    gimZone.add(trR);
  }

  // Control Tower + Catwalk + Hangar
  box(4.8, 12.5, 4.8, MGim.hangarWall, -28, 6.2, -55, gimZone);
  box(7.6, 0.45, 7.6, MGim.darkMetal, -28, 12.1, -55, gimZone);
  box(7.8, 0.10, 0.10, MGim.darkMetal, -28, 12.9, -51.2, gimZone);
  for (let rx = -31.2; rx <= -24.8; rx += 1.2) box(0.08, 0.8, 0.08, MGim.darkMetal, rx, 12.5, -51.2, gimZone);
  box(6.2, 2.4, 6.2, MGim.darkMetal, -28, 13.4, -55, gimZone);
  for (const wx of [-2.0, 0, 2.0]) box(1.3, 1.6, 6.35, MGim.amberGlow, -28 + wx, 13.4, -55, gimZone);
  box(7.4, 0.6, 7.4, MGim.darkMetal, -28, 14.9, -55, gimZone);
  add(new THREE.CylinderGeometry(0.12, 0.16, 3.2, 8), MGim.chrome, -28, 16.6, -55, gimZone);

  // Trackside Hangar right
  const gimHg = new THREE.Group(); gimHg.position.set(22, 0, -34); gimHg.rotation.y = -0.38; gimZone.add(gimHg);
  box(12, 7.5, 10, MGim.hangarWall, 0, 3.75, 0, gimHg);
  box(12.8, 0.55, 10.8, MGim.darkMetal, 0, 7.7, 0, gimHg);

  // GIMLI • AIRBASE Gantry Sign
  const gimSignGroup = new THREE.Group();
  gimSignGroup.position.set(-14.8, 0, -15.5);
  gimSignGroup.rotation.y = 0.42;
  gimZone.add(gimSignGroup);
  box(0.26, 4.4, 0.26, MGim.darkMetal, -3.5, 2.2, 0, gimSignGroup);
  box(0.26, 4.4, 0.26, MGim.darkMetal, 3.5, 2.2, 0, gimSignGroup);
  box(7.8, 2.15, 0.24, MGim.darkMetal, 0, 4.2, 0, gimSignGroup);
  add(new THREE.PlaneGeometry(7.5, 1.95), new THREE.MeshBasicMaterial({ map: gimSignTex }), 0, 4.2, 0.14, gimSignGroup);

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

  const gimShadow = new THREE.Mesh(new THREE.PlaneGeometry(12, 24), shMat);
  gimShadow.rotation.x = -Math.PI / 2; gimShadow.position.set(0, 0.025, -2.0); gimZone.add(gimShadow);

  const gimSkid = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 26), new THREE.MeshBasicMaterial({ map: skidTex(THREE), transparent: true, depthWrite: false }));
  gimSkid.rotation.x = -Math.PI / 2; gimSkid.position.set(0, 0.02, -8.0); gimZone.add(gimSkid);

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

  // Realistic inflatable yellow emergency slide (ramp + side safety tubes)
  const slideGroup = new THREE.Group(); slideGroup.position.set(1.52, 1.35, 2.8); slideGroup.rotation.y = Math.PI / 2; gimZone.add(slideGroup);
  const sRamp = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.14, 3.4), MGim.yellowLine);
  sRamp.position.set(0, -0.45, 1.35); sRamp.rotation.x = 0.42; slideGroup.add(sRamp);
  for (const sx of [-0.66, 0.66]) {
    const sRail = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.45, 12), MGim.yellowLine);
    sRail.position.set(sx, -0.34, 1.35); sRail.rotation.x = Math.PI / 2 + 0.42; slideGroup.add(sRail);
  }

  const endSign = new THREE.Group(); endSign.position.set(-2.5, 5.6, -7.5); endSign.rotation.y = 0.42; gimZone.add(endSign);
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
        fuelLevelMesh.scale.y = 1.0 - drop * 0.50;
        fuelLevelMesh.position.y = 1.77 - drop * 0.50;
        vaporGroup.position.y = 3.45 + Math.sin(t * 6) * 0.18;
      }
      const nRot = t < 0.75 ? (t / 0.75) * 1.15 : 1.15;
      needleL.rotation.z = nRot; needleR.rotation.z = nRot;
      warnLampL.material = (t >= 13.5 && Math.sin(t * 14) > 0) ? MCok.redLedOn : MCok.redLedOff;
      warnLampR.material = (t >= 17.7 && Math.sin(t * 14 + 1) > 0) ? MCok.redLedOn : MCok.redLedOff;
      pumpSwitch.rotation.x = t >= 16.5 ? -0.45 : 0.45;
      clockHand.rotation.z = -t * 2.5;
      manualPage.rotation.z = (t >= 22.4 && t < 24.7) ? Math.sin(t * 9) * 0.38 : 0;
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
        gimShadow.visible = false;
        gimSkid.visible = false;
      } else if (t >= 43.3 && t < 49.0) {
        const u = Math.min(1, (t - 43.3) / 4.2);
        gimPlane.group.position.set(0, 1.88, -18 + u * 16);
        gimPlane.group.rotation.set(0.045, 0, 0);
        gimPlane.noseGear.scale.setScalar(0.001);
        gimShadow.visible = true;
        gimShadow.position.z = gimPlane.group.position.z;
        gimSkid.visible = true;
        sparksGroup.position.set(0, 0.22, gimPlane.group.position.z + 9.2);
        sparksGroup.visible = t < 47.4;
        sparkM.forEach((sp, i) => { sp.position.z = -((t * 16 + i * 0.9) % 4.5); });
      } else if (t >= 49.0 && t < 52.1) {
        gimPlane.group.position.set(0, 1.88, -2.0);
        gimPlane.group.rotation.set(0.035, 0, 0);
        gimPlane.noseGear.scale.setScalar(0.001);
        gimShadow.visible = true;
        gimShadow.position.z = -2.0;
        gimSkid.visible = true;
        sparksGroup.visible = false;
      } else if (t >= 52.1) {
        const u = Math.min(1, (t - 52.1) / 2.8);
        gimPlane.group.position.set(0, 2.2 + u * 9.5, -2.0 - u * 32.0);
        gimPlane.group.rotation.set(-0.15, 0, 0);
        gimPlane.noseGear.scale.setScalar(1);
        gimPlane.fans.forEach(f => { f.rotation.z += 0.35; });
        gimShadow.visible = false;
        gimSkid.visible = false;
        sparksGroup.visible = false;
      } else {
        gimPlane.group.position.set(0, 14.0, -95.0);
        gimPlane.group.rotation.set(0, 0, 0);
        gimPlane.noseGear.scale.setScalar(1);
        gimShadow.visible = false;
        gimSkid.visible = false;
        sparksGroup.visible = false;
      }
      slideGroup.visible = t >= 49.0 && t < 52.1;
      endSign.visible = t >= 50.2 && t < 52.1;
    },
  };
}
