// Gimli Glider (Air Canada Flight 143, 1983) — True Boeing 767 & Cockpit Zero-Blender PBR Set
import { createLightRig } from '/cartoon/world/look/lights.js';
import { createKit } from '/cartoon/world/look/rigkit.js';
import { createPost } from '/cartoon/world/look/post.js';
import { createRigShade } from '/cartoon/world/look/rigshade.js';

const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };

function canvasTex(THREE, w, h, draw, color = false) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return t;
}

const rng = s => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

function splatter(g, S, n, a, r0, r1, seed, cols = ['#000', '#fff']) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    g.globalAlpha = a * R();
    g.fillStyle = cols[Math.floor(R() * cols.length)];
    const r = r0 + R() * (r1 - r0);
    g.beginPath();
    g.ellipse(R() * S, R() * S, r, r * (0.35 + R()), R() * 3.14, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

// Bright weathered wet runway concrete/asphalt with joints & tire skid streaks
const asphaltWetC = (g, S) => {
  const R = rng(77);
  g.fillStyle = '#a2a9b4';
  g.fillRect(0, 0, S, S);
  splatter(g, S, 1300, 0.14, 2, 20, 19, ['#484e58', '#d4dae2', '#2b3038']);
  g.strokeStyle = 'rgba(26, 30, 38, 0.68)';
  g.lineWidth = 3;
  for (let y = 0; y < S; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(S, y); g.stroke(); }
  for (let x = 0; x < S; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, S); g.stroke(); }
  for (let i = 0; i < 14; i++) {
    g.globalAlpha = 0.14 + R() * 0.10;
    g.fillStyle = '#20242a';
    g.fillRect(R() * S, 0, 5 + R() * 12, S);
  }
  g.globalAlpha = 1;
};

// Brushed riveted aircraft aluminum with panel shade variation
const aircraftAlumC = (g, S) => {
  const R = rng(303);
  g.fillStyle = '#dce2ea';
  g.fillRect(0, 0, S, S);
  const ph = 64, pw = 128;
  for (let y = 0; y < S; y += ph) {
    for (let x = 0; x < S; x += pw) {
      const v = Math.round(216 + (R() - 0.5) * 24);
      g.fillStyle = `rgb(${v}, ${v + 4}, ${v + 8})`;
      g.fillRect(x, y, pw, ph);
      for (let k = 0; k < 10; k++) {
        g.globalAlpha = 0.06;
        g.fillStyle = R() > 0.5 ? '#ffffff' : '#687484';
        g.fillRect(x, y + R() * ph, pw, 1.5);
      }
      g.globalAlpha = 1;
    }
  }
  g.strokeStyle = 'rgba(42, 50, 62, 0.52)';
  g.lineWidth = 2;
  for (let y = 0; y < S; y += ph) { g.beginPath(); g.moveTo(0, y); g.lineTo(S, y); g.stroke(); }
  for (let x = 0; x < S; x += pw) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, S); g.stroke(); }
  g.fillStyle = 'rgba(32, 40, 50, 0.65)';
  for (let y = 8; y < S; y += ph) {
    for (let x = 10; x < S; x += 20) {
      g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill();
    }
  }
};

// Smooth cockpit trim (no tile grid!)
const cockpitTrimC = (g, S) => {
  g.fillStyle = '#788290';
  g.fillRect(0, 0, S, S);
  splatter(g, S, 650, 0.08, 3, 22, 88, ['#3a4250', '#aeb8c6']);
};

// Soft fluffy cloud deck texture for 12km altitude floor
const cloudDeckC = (g, S) => {
  const R = rng(512);
  g.fillStyle = '#9aaec8';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 220; i++) {
    const cx = R() * S, cy = R() * S, rad = 22 + R() * 58;
    const grd = g.createRadialGradient(cx, cy, 2, cx, cy, rad);
    grd.addColorStop(0, 'rgba(246, 249, 255, 0.68)');
    grd.addColorStop(0.55, 'rgba(210, 224, 242, 0.35)');
    grd.addColorStop(1, 'rgba(154, 174, 200, 0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill();
  }
};

// Detailed Boeing 767 Instrument Panel (circular dials + EICAS + switches)
const cockpitDashC = (g, w, h) => {
  g.fillStyle = '#181e28';
  g.fillRect(0, 0, w, h);
  // Subtle panel bevels
  g.strokeStyle = '#323c4e';
  g.lineWidth = 4;
  g.strokeRect(8, 8, w - 16, h - 16);

  const drawDial = (cx, cy, r, label, needleAng, warn = false) => {
    g.fillStyle = '#090e16';
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
    g.strokeStyle = warn ? '#ff3a3a' : '#6e7e94';
    g.lineWidth = 4;
    g.stroke();
    for (let a = 0; a < 12; a++) {
      const ang = (a / 12) * Math.PI * 2;
      g.strokeStyle = '#d8e4f2';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(cx + Math.cos(ang) * (r * 0.72), cy + Math.sin(ang) * (r * 0.72));
      g.lineTo(cx + Math.cos(ang) * (r * 0.90), cy + Math.sin(ang) * (r * 0.90));
      g.stroke();
    }
    g.strokeStyle = warn ? '#ff4444' : '#ffaa33';
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(needleAng) * (r * 0.76), cy + Math.sin(needleAng) * (r * 0.76));
    g.stroke();
    g.fillStyle = '#9eb4cc';
    g.font = 'bold 14px monospace';
    g.textAlign = 'center';
    g.fillText(label, cx, cy + r * 0.45);
  };

  // Pilot & Copilot flight instruments
  drawDial(110, 120, 56, 'AIRSPD', -2.4);
  drawDial(240, 120, 56, 'ALT 12K', -0.9);
  drawDial(784, 120, 56, 'ALT 12K', -0.9);
  drawDial(914, 120, 56, 'V/S', 0.4, true);

  // Center EICAS screens
  const drawEICAS = (x, y, sw, sh, title, line1, line2) => {
    g.fillStyle = '#061420';
    g.fillRect(x, y, sw, sh);
    g.strokeStyle = '#26d4e8';
    g.lineWidth = 3;
    g.strokeRect(x, y, sw, sh);
    g.fillStyle = '#26e89a';
    g.font = 'bold 20px monospace';
    g.textAlign = 'left';
    g.fillText(title, x + 14, y + 32);
    g.fillStyle = '#ff3838';
    g.fillText(line1, x + 14, y + 66);
    g.fillStyle = '#ffbb33';
    g.fillText(line2, x + 14, y + 98);
  };
  drawEICAS(340, 42, 162, 130, 'EICAS L', 'L FUEL LOW', 'ENG 1: 0%');
  drawEICAS(522, 42, 162, 130, 'EICAS R', 'KG != LB', 'ENG 2: 0%');

  // Switch rows at bottom
  for (let i = 0; i < 20; i++) {
    g.fillStyle = (i % 5 === 0) ? '#ff3a3a' : (i % 3 === 0 ? '#28e088' : '#7a889a');
    g.fillRect(60 + i * 46, 210, 20, 26);
  }
};

const fuelSlipC = (g, w, h) => {
  g.fillStyle = '#eef1f6';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#18202c';
  g.lineWidth = 10;
  g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#b82222';
  g.fillRect(15, 15, w - 30, 86);
  g.fillStyle = '#ffffff';
  g.font = 'bold 46px sans-serif';
  g.textAlign = 'center';
  g.fillText('FUEL SLIP #767 — MONTREAL', w / 2, 74);
  g.fillStyle = '#141922';
  g.font = 'bold 68px sans-serif';
  g.fillText('KG  ≠  LB', w / 2, 180);
  g.fillStyle = '#1b559c';
  g.font = 'bold 44px sans-serif';
  g.fillText('22,300 KG  (NEEDED)', w / 2, 255);
  g.fillStyle = '#c82828';
  g.fillText('22,300 LB  (LOADED!)', w / 2, 318);
  g.fillStyle = '#cfd6e0';
  g.fillRect(70, 360, w - 140, 60);
  g.fillStyle = '#d82828';
  g.fillRect(70, 360, (w - 140) * 0.45, 60);
  g.strokeStyle = '#1d2430';
  g.lineWidth = 6;
  g.strokeRect(70, 360, w - 140, 60);
  g.fillStyle = '#141922';
  g.font = 'bold 38px sans-serif';
  g.fillText('FUEL: 45% (HALF TANK!)', w / 2, 470);
};

const banner2008C = (g, w, h) => {
  g.fillStyle = '#101826';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#f2b749';
  g.lineWidth = 10;
  g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#ffffff';
  g.font = 'bold 62px sans-serif';
  g.textAlign = 'center';
  g.fillText('69 SURVIVORS • 0 FATALITIES', w / 2, 130);
  g.fillStyle = '#f2b749';
  g.font = 'bold 72px sans-serif';
  g.fillText('FLEW UNTIL 2008', w / 2, 240);
};

const SUN_SKY = norm([0.62, 0.34, -0.70]);
const PLACES = {
  sky: {
    sky: [0.22, 0.34, 0.54],
    ground: [0.16, 0.20, 0.32],
    fog: { color: '#7a92b8', density: 0.0016 },
    ao: { floor: -30, h: 2, amt: 0.2 },
    lights: [
      { id: 'sun', kind: 'sun', dir: SUN_SKY, color: [1.0, 0.84, 0.62], power: 1.95, wrap: 0.22 },
      { id: 'fill', kind: 'sun', dir: norm([-0.6, 0.45, 0.65]), color: [0.48, 0.66, 0.96], power: 0.68, wrap: 0.45 },
    ],
  },
  montreal: {
    sky: [0.30, 0.40, 0.56],
    ground: [0.18, 0.20, 0.24],
    fog: { color: '#7c8ea6', density: 0.0020 },
    ao: { floor: 0, h: 1.2, amt: 0.32 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([-0.45, 0.62, 0.64]), color: [1.0, 0.94, 0.84], power: 1.90, wrap: 0.25 },
      { id: 'rampLamp', kind: 'point', pos: [396.8, 5.2, 2.5], color: [1.0, 0.82, 0.50], power: 4.8, fall: 0.04, range: 30, wrap: 0.30 },
      { id: 'fill', kind: 'sun', dir: norm([0.6, 0.42, 0.5]), color: [0.54, 0.68, 0.90], power: 0.68, wrap: 0.48 },
    ],
  },
  cockpit: {
    sky: [0.10, 0.14, 0.26],
    ground: [0.06, 0.07, 0.12],
    fog: { color: '#182238', density: 0.0014 },
    ao: { floor: 0, h: 1.2, amt: 0.36 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.35, 0.48, 0.80]), color: [0.68, 0.78, 0.98], power: 0.95, wrap: 0.32 },
      { id: 'alarm', kind: 'point', pos: [-0.65, 1.85, 401.2], color: [1.0, 0.10, 0.10], power: 0.0, fall: 0.10, range: 12, wrap: 0.32 },
      { id: 'dash', kind: 'point', pos: [0.0, 1.45, 401.0], color: [0.24, 0.88, 0.98], power: 2.2, fall: 0.16, range: 8, wrap: 0.38 },
    ],
  },
  gimli: {
    sky: [0.34, 0.36, 0.48],
    ground: [0.16, 0.15, 0.14],
    fog: { color: '#b48f70', density: 0.0020 },
    ao: { floor: 0, h: 1.2, amt: 0.34 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.68, 0.36, -0.64]), color: [1.0, 0.78, 0.52], power: 1.95, wrap: 0.22 },
      { id: 'fill', kind: 'sun', dir: norm([-0.55, 0.48, 0.66]), color: [0.50, 0.64, 0.88], power: 0.66, wrap: 0.46 },
      { id: 'sparks', kind: 'point', pos: [-400, 0.5, 0], color: [1.0, 0.48, 0.12], power: 0.0, fall: 0.04, range: 24, wrap: 0.25 },
    ],
  },
};

// True Aerodynamic Boeing 767 with Lathe Fuselage, Swept Wings, Swept Tail, Pylon Turbofans & Curved Cockpit Windows
function makeBoeing767(THREE, M) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, p = g, r = null) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (r) m.rotation.set(...r);
    p.add(m);
    return m;
  };

  // 1. Sleek Lathe Fuselage (nose at +Z = +7.8, tail tip at -Z = -8.6)
  const prof = [
    [0.00,  7.85],
    [0.36,  7.45],
    [0.72,  6.85],
    [0.98,  6.15],
    [1.14,  5.20],
    [1.16,  3.80],
    [1.16, -3.60],
    [1.00, -5.60],
    [0.64, -7.20],
    [0.24, -8.40],
    [0.00, -8.70],
  ].map(([r, z]) => new THREE.Vector2(r, z));
  const fuseGeo = new THREE.LatheGeometry(prof, 32);
  fuseGeo.rotateX(Math.PI / 2); // Lathe Y -> Z axis (+Z is nose)
  add(fuseGeo, M.planeWhite, 0, 0, 0);

  // Air Canada red cheatline along both sides
  add(new THREE.CylinderGeometry(1.175, 1.175, 10.6, 28, 1, true, 1.38, 0.20), M.redStripe, 0, 0, 0.4, g, [Math.PI / 2, 0, 0]);
  add(new THREE.CylinderGeometry(1.175, 1.175, 10.6, 28, 1, true, -1.58, 0.20), M.redStripe, 0, 0, 0.4, g, [Math.PI / 2, 0, 0]);

  // Glowing cabin windows along fuselage
  for (let wz = -4.0; wz <= 4.4; wz += 0.68) {
    add(new THREE.BoxGeometry(2.34, 0.14, 0.24), M.windowGlow, 0, 0.30, wz);
  }

  // 2. Curved Boeing 767 Cockpit Windshield (4 angled glass panes wrapping the upper nose, NO protruding triangles!)
  // 4-pane angled Boeing 767 cockpit windshield sitting flush on upper nose
  for (const [wx, wy, wz, ry, rz] of [
    [-0.24, 0.52, 6.32, -0.24,  0.08],
    [ 0.24, 0.52, 6.32,  0.24, -0.08],
    [-0.64, 0.46, 6.08, -0.68,  0.14],
    [ 0.64, 0.46, 6.08,  0.68, -0.14],
  ]) {
    add(new THREE.BoxGeometry(0.42, 0.28, 0.10), M.darkGlass, wx, wy, wz, g, [-0.38, ry, rz]);
  }
  add(new THREE.BoxGeometry(0.06, 0.30, 0.12), M.planeWhite, 0, 0.53, 6.35, g, [-0.38, 0, 0]);

  // 3. Swept-back Wings (31-deg sweep + slight dihedral)
  const makeWing = side => {
    const s = new THREE.Shape();
    s.moveTo(0, 1.65);
    s.lineTo(side * 7.8, -1.95);
    s.lineTo(side * 7.8, -2.75);
    s.lineTo(0, -1.05);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, M.planeWhite);
    m.position.set(0, -0.22, 0.4);
    m.rotation.z = side * 0.065; // 3.7 deg upward dihedral
    g.add(m);

  };
  makeWing(1);
  makeWing(-1);

  // 4. Swept Vertical Tail Fin + Horizontal Stabilizers
  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.lineTo(2.4, 0);
  tailShape.lineTo(0.85, 3.25);
  tailShape.lineTo(-0.35, 3.25);
  tailShape.closePath();
  const tailGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
  tailGeo.rotateY(Math.PI / 2);
  add(tailGeo, M.redStripe, -0.08, 0.65, -5.85);

  const hStab = side => {
    const hs = new THREE.Shape();
    hs.moveTo(0, 0.6);
    hs.lineTo(side * 2.9, -0.8);
    hs.lineTo(side * 2.9, -1.35);
    hs.lineTo(0, -0.45);
    hs.closePath();
    const hGeo = new THREE.ExtrudeGeometry(hs, { depth: 0.12, bevelEnabled: false });
    hGeo.rotateX(-Math.PI / 2);
    add(hGeo, M.planeWhite, 0, 0.22, -7.2);
  };
  hStab(1);
  hStab(-1);

  // 5. Twin Turbofan Engines suspended on Pylons
  for (const sx of [-3.3, 3.3]) {
    add(new THREE.BoxGeometry(0.18, 0.62, 1.35), M.chrome, sx, -0.45, 0.85);
    const nacProf = [
      [0.44, 1.25], [0.58, 1.05], [0.60, 0.2], [0.56, -0.85], [0.40, -1.25],
    ].map(([r, z]) => new THREE.Vector2(r, z));
    const nacGeo = new THREE.LatheGeometry(nacProf, 24);
    nacGeo.rotateX(Math.PI / 2);
    add(nacGeo, M.planeWhite, sx, -0.82, 0.95);
    add(new THREE.TorusGeometry(0.51, 0.06, 10, 24), M.chrome, sx, -0.82, 2.15);
    add(new THREE.CylinderGeometry(0.44, 0.44, 0.14, 18), M.darkMetal, sx, -0.82, 2.02, g, [Math.PI / 2, 0, 0]);
  }

  // 6. Landing Gear
  const rearGear = new THREE.Group();
  for (const sx of [-1.45, 1.45]) {
    add(new THREE.CylinderGeometry(0.09, 0.09, 1.4, 12), M.chrome, sx, -1.35, -0.6, rearGear);
    add(new THREE.CylinderGeometry(0.38, 0.38, 0.32, 18), M.tire, sx, -1.98, -0.6, rearGear, [0, 0, Math.PI / 2]);
    add(new THREE.CylinderGeometry(0.18, 0.18, 0.34, 14), M.chrome, sx, -1.98, -0.6, rearGear, [0, 0, Math.PI / 2]);
  }
  g.add(rearGear);

  const noseGear = new THREE.Group();
  noseGear.position.set(0, -0.95, 5.1);
  add(new THREE.CylinderGeometry(0.08, 0.08, 1.18, 12), M.chrome, 0, -0.55, 0, noseGear);
  add(new THREE.CylinderGeometry(0.30, 0.30, 0.26, 18), M.tire, 0, -1.05, 0, noseGear, [0, 0, Math.PI / 2]);
  add(new THREE.CylinderGeometry(0.14, 0.14, 0.28, 14), M.chrome, 0, -1.05, 0, noseGear, [0, 0, Math.PI / 2]);
  g.add(noseGear);

  return { group: g, rearGear, noseGear };
}

export function buildSet(THREE, scene, opts = {}) {
  const group = new THREE.Group();
  group.name = 'set.gimli_glider_pbr';
  scene.add(group);

  const lightDir = SUN_SKY;
  const SH = {
    uShadowMap: { value: null },
    uShadowMatrix: { value: new THREE.Matrix4() },
    uShadowOn: { value: 0 },
    uShadowTexel: { value: 1 / 2048 },
    uShadowSoft: { value: 1.4 },
    uShadowBias: { value: 0.0006 },
    uSunDir: { value: new THREE.Vector3(...lightDir) },
  };

  const rig = createLightRig(THREE, PLACES, {});
  const kit = createKit(THREE, rig, { shadow: SH, group });

  const asphaltTex = canvasTex(THREE, 512, 512, asphaltWetC);
  const alumTex = canvasTex(THREE, 512, 512, aircraftAlumC);
  const cokTex = canvasTex(THREE, 512, 512, cockpitTrimC);
  const cloudTex = canvasTex(THREE, 512, 512, cloudDeckC, true);
  const dashTex = canvasTex(THREE, 1024, 256, cockpitDashC, true);
  const slipTex = canvasTex(THREE, 1024, 512, fuelSlipC, true);
  const bannerTex = canvasTex(THREE, 1024, 320, banner2008C, true);

  const mkM = place => ({
    asphalt:     kit.surface(place, '#646d7a', { map: asphaltTex, uv: 1, tile: [10, 10], bump: 0.075, gloss: 58, spec: 0.85, wet: 0.85, grime: 0.35 }),
    grass:       kit.surface(place, '#465738', { gloss: 12, spec: 0.10, grime: 0.35 }),
    lineWhite:   kit.surface(place, '#ecf0f6', { gloss: 28, spec: 0.25, wet: 0.5 }),
    lineYellow:  kit.surface(place, '#f0b83a', { gloss: 34, spec: 0.35, wet: 0.5 }),
    planeWhite:  kit.surface(place, '#f2f5fa', { map: alumTex, uv: 3, tile: [2.2, 2.2], bump: 0.055, gloss: 88, spec: 1.45, wet: 0.35, grime: 0.20 }),
    chrome:      kit.surface(place, '#b8c4d4', { map: alumTex, uv: 3, tile: [1.5, 1.5], bump: 0.03, gloss: 96, spec: 1.75, wet: 0.45 }),
    redStripe:   kit.surface(place, '#c62828', { map: alumTex, uv: 3, tile: [2, 2], bump: 0.02, gloss: 76, spec: 1.05 }),
    darkMetal:   kit.surface(place, '#242934', { map: cokTex, uv: 3, tile: [1.5, 1.5], bump: 0.04, gloss: 78, spec: 1.25 }),
    tire:        kit.surface(place, '#16181c', { gloss: 14, spec: 0.16 }),
    darkGlass:   kit.surface(place, '#10223a', { gloss: 98, spec: 1.65, wet: 0.4 }),
    windowGlow:  kit.surface(place, '#ffd998', { gloss: 90, spec: 1.0, emit: 0.90 }),
    truckYellow: kit.surface(place, '#e8a824', { map: alumTex, uv: 3, tile: [2, 2], bump: 0.04, gloss: 64, spec: 0.90 }),
    coneOrange:  kit.surface(place, '#f25c18', { gloss: 48, spec: 0.55 }),
    carBlue:     kit.surface(place, '#245eb2', { gloss: 88, spec: 1.45 }),
    carRed:      kit.surface(place, '#c92e28', { gloss: 88, spec: 1.45 }),
    cockpitWall: kit.surface(place, '#2c3444', { map: cokTex, uv: 3, tile: [2, 2], bump: 0.04, gloss: 48, spec: 0.65 }),
    seatCloth:   kit.surface(place, '#1a202c', { gloss: 18, spec: 0.18 }),
    dashBoard:   new THREE.MeshBasicMaterial({ map: dashTex }),
    screenOff:   kit.surface(place, '#0b0e14', { gloss: 90, spec: 1.2, emit: 0.0 }),
    alarmOn:     kit.surface(place, '#ff1e1e', { gloss: 95, spec: 1.2, emit: 1.0 }),
    sparkOrange: kit.surface(place, '#ff5e14', { gloss: 98, spec: 1.4, emit: 1.0 }),
    sparkCore:   kit.surface(place, '#ffb028', { gloss: 98, spec: 1.4, emit: 1.0 }),
    cloudDeck:   new THREE.MeshBasicMaterial({ map: cloudTex }),
    slipBoard:   new THREE.MeshBasicMaterial({ map: slipTex }),
    bannerBoard: new THREE.MeshBasicMaterial({ map: bannerTex }),
  });

  const MSky = mkM('sky');
  const MMon = mkM('montreal');
  const MCok = mkM('cockpit');
  const MGim = mkM('gimli');

  const add = (geo, mat, x, y, z, parent = group, rot = null) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rot) m.rotation.set(...rot);
    parent.add(m);
    return m;
  };
  const box = (w, h, d, mat, x, y0, z, parent = group, rot = null) =>
    add(new THREE.BoxGeometry(w, h, d), mat, x, y0 + h / 2, z, parent, rot);

  const sky = kit.sky(0, 0, 1200, {
    top: '#1a2d4e',
    hor: '#b8cbe0',
    low: '#4d6078',
    sun: SUN_SKY,
    sunColor: [1.0, 0.84, 0.60],
    cover: 0.64,
    cloudLit: '#ffffff',
    cloudDark: '#647694',
    scale: 2.8,
  });

  // =========================================================================
  // 1. SKY ZONE [0, 0, 0]: 12km altitude (NO spheres! real cloud deck plane)
  // =========================================================================
  const skyZone = new THREE.Group();
  group.add(skyZone);
  add(new THREE.PlaneGeometry(520, 520), MSky.cloudDeck, 0, -28, 0, skyZone, [-Math.PI / 2, 0, 0]);
  const planeSky = makeBoeing767(THREE, MSky);
  skyZone.add(planeSky.group);

  const skySlip = new THREE.Group();
  skySlip.position.set(2.2, 3.8, 3.0);
  box(3.4, 1.8, 0.08, MSky.chrome, 0, -0.9, -0.05, skySlip);
  add(new THREE.PlaneGeometry(3.2, 1.6), MSky.slipBoard, 0, 0, 0.01, skySlip);
  skyZone.add(skySlip);

  // =========================================================================
  // 2. MONTREAL ZONE [400, 0, 0]: Bright wet concrete + crisp 767 behind sign
  // =========================================================================
  const monZone = new THREE.Group();
  monZone.position.set(400, 0, 0);
  group.add(monZone);
  box(90, 0.4, 90, MMon.asphalt, 0, -0.4, 0, monZone);
  for (let z = -30; z <= 25; z += 7) box(0.28, 0.02, 3.8, MMon.lineYellow, -2.5, 0, z, monZone);
  add(new THREE.CylinderGeometry(0.10, 0.15, 5.6, 12), MMon.chrome, -3.2, 2.8, 2.5, monZone);
  box(0.85, 0.25, 0.35, MMon.windowGlow, -3.2, 5.5, 2.5, monZone);
  const planeMon = makeBoeing767(THREE, MMon);
  planeMon.group.position.set(-4.2, 2.1, -16);
  planeMon.group.rotation.y = 0.52;
  monZone.add(planeMon.group);
  box(2.8, 1.8, 6.2, MMon.truckYellow, -4.6, 0.35, -2.5, monZone);
  box(2.5, 1.6, 2.0, MMon.truckYellow, -4.6, 0.35, 1.6, monZone);
  box(2.1, 0.65, 0.12, MMon.darkGlass, -4.6, 1.15, 2.62, monZone);
  for (const wz of [-4.2, -1.2, 1.6]) {
    add(new THREE.CylinderGeometry(0.42, 0.42, 0.32, 16), MMon.tire, -3.25, 0.42, wz, monZone, [0, 0, Math.PI / 2]);
  }
  box(0.14, 2.8, 0.14, MMon.chrome, -0.9, 0, 1.08, monZone);
  box(2.74, 1.44, 0.08, MMon.chrome, -0.9, 2.43, 1.2, monZone);
  add(new THREE.PlaneGeometry(2.6, 1.3), MMon.slipBoard, -0.9, 3.15, 1.26, monZone);

  // =========================================================================
  // 3. COCKPIT ZONE [0, 0, 400]: Real Boeing 767 Flight Deck (Panoramic Sky + Dials + Yokes)
  // =========================================================================
  const cokZone = new THREE.Group();
  cokZone.position.set(0, 0, 400);
  group.add(cokZone);
  box(6.0, 0.2, 6.0, MCok.cockpitWall, 0, -0.2, 0, cokZone);
  // Open panoramic rear/side windshield frame looking directly out at real sky & clouds!
  box(5.6, 1.25, 0.25, MCok.cockpitWall, 0, 0, -1.5, cokZone); // low sill behind seats
  box(5.6, 0.45, 0.40, MCok.cockpitWall, 0, 2.65, -1.35, cokZone); // overhead panel housing
  // Overhead cockpit switch lights
  for (let ox = -1.2; ox <= 1.2; ox += 0.4) {
    box(0.16, 0.06, 0.18, MCok.windowGlow, ox, 2.62, -1.15, cokZone);
  }
  // Angled windshield mullions (center + side pillars, sky completely visible through!)
  box(0.12, 1.65, 0.16, MCok.cockpitWall, 0, 1.25, -1.45, cokZone);
  box(0.18, 1.65, 0.22, MCok.cockpitWall, -2.1, 1.25, -1.35, cokZone, [0, 0, -0.18]);
  box(0.18, 1.65, 0.22, MCok.cockpitWall,  2.1, 1.25, -1.35, cokZone, [0, 0,  0.18]);
  // Pilot seats with headrests
  for (const sx of [-0.58, 0.58]) {
    box(0.80, 0.42, 0.80, MCok.seatCloth, sx, 0.35, -0.2, cokZone);
    box(0.74, 1.25, 0.18, MCok.seatCloth, sx, 0.76, -0.58, cokZone);
    box(0.42, 0.32, 0.16, MCok.darkMetal, sx, 1.92, -0.58, cokZone);
  }
  // Real Boeing Control Yokes (columns + U-shaped horns)
  for (const sx of [-0.58, 0.58]) {
    add(new THREE.CylinderGeometry(0.045, 0.055, 0.95, 10), MCok.chrome, sx, 0.72, 0.50, cokZone);
    box(0.46, 0.08, 0.07, MCok.darkMetal, sx, 1.15, 0.50, cokZone);
    box(0.07, 0.20, 0.07, MCok.darkMetal, sx - 0.20, 1.19, 0.50, cokZone);
    box(0.07, 0.20, 0.07, MCok.darkMetal, sx + 0.20, 1.19, 0.50, cokZone);
  }
  // Glareshield & Main Instrument Panel (full width 1024x256 dials + EICAS)
  box(4.2, 0.85, 0.78, MCok.cockpitWall, 0, 0, 1.05, cokZone);
  box(4.3, 0.10, 0.92, MCok.darkMetal, 0, 0.85, 1.02, cokZone);
  const dashOn  = add(new THREE.PlaneGeometry(3.2, 0.78), MCok.dashBoard, 0, 0.82, 0.65, cokZone, [-0.32, 0, 0]);
  const dashOff = add(new THREE.PlaneGeometry(3.2, 0.78), MCok.screenOff, 0, 0.815, 0.645, cokZone, [-0.32, 0, 0]);
  // Master Caution / Warning red lamps on glareshield
  const almLeft  = box(0.28, 0.14, 0.12, MCok.alarmOn, -0.75, 0.96, 0.95, cokZone);
  const almRight = box(0.28, 0.14, 0.12, MCok.alarmOn,  0.75, 0.96, 0.95, cokZone);

  // =========================================================================
  // 4. GIMLI RUNWAY ZONE [-400, 0, 0]: Bright runway + crisp 767 + orange sparks
  // =========================================================================
  const gimZone = new THREE.Group();
  gimZone.position.set(-400, 0, 0);
  group.add(gimZone);
  box(160, 0.4, 220, MGim.grass, 0, -0.45, 0, gimZone);
  box(18, 0.4, 200, MGim.asphalt, 0, -0.38, 0, gimZone);
  for (let z = -80; z <= 80; z += 9) box(0.32, 0.02, 4.5, MGim.lineWhite, 0, 0.02, z, gimZone);
  for (const cz of [-10, -2, 6, 14]) {
    add(new THREE.ConeGeometry(0.25, 0.68, 12), MGim.coneOrange, 6.2, 0.34, cz, gimZone);
    add(new THREE.ConeGeometry(0.25, 0.68, 12), MGim.coneOrange, -6.2, 0.34, cz, gimZone);
    add(new THREE.SphereGeometry(0.14, 10, 8), MGim.windowGlow, 8.8, 0.18, cz, gimZone);
    add(new THREE.SphereGeometry(0.14, 10, 8), MGim.windowGlow, -8.8, 0.18, cz, gimZone);
  }
  box(2.0, 0.85, 4.2, MGim.carBlue, 7.6, 0.25, -4, gimZone, [0, -0.15, 0]);
  box(1.5, 0.62, 1.9, MGim.darkGlass, 7.6, 1.05, -4, gimZone, [0, -0.15, 0]);
  box(2.0, 0.85, 4.2, MGim.carRed, -7.8, 0.25, 6, gimZone, [0, 0.18, 0]);
  box(1.5, 0.62, 1.9, MGim.darkGlass, -7.8, 1.05, 6, gimZone, [0, 0.18, 0]);

  const planeGim = makeBoeing767(THREE, MGim);
  gimZone.add(planeGim.group);

  // Sharp fiery-orange spark streaks + glowing scrape line
  const sparkGroup = new THREE.Group();
  const sparks = [];
  for (let i = 0; i < 48; i++) {
    const mat = (i % 3 === 0) ? MGim.sparkCore : MGim.sparkOrange;
    const sp = add(new THREE.BoxGeometry(0.035, 0.035, 0.75 + (i % 3) * 0.35), mat, 0, 0.15, 0, sparkGroup);
    sparks.push({ m: sp, seed: i * 1.37 });
  }
  box(0.22, 0.03, 9.0, MGim.sparkOrange, 0, 0.02, -4.5, sparkGroup);
  gimZone.add(sparkGroup);

  const banner = new THREE.Group();
  banner.position.set(0, 3.6, -2.5);
  box(4.8, 1.6, 0.08, MGim.chrome, 0, -0.8, -0.05, banner);
  add(new THREE.PlaneGeometry(4.6, 1.45), MGim.bannerBoard, 0, 0, 0.01, banner);
  gimZone.add(banner);

  function update(t) {
    rig.update(t);
    kit.update(t);
    sky.u.uT.value = t * 1.1;

    if (t < 11.0) {
      planeSky.group.position.set(0, 0, -1.5 + t * 0.25);
      planeSky.group.rotation.set(0.05, 0, -0.04);
      planeSky.rearGear.visible = false;
      planeSky.noseGear.visible = false;
      skySlip.visible = false;
    } else if (t < 14.0) {
      const u = Math.max(0, (t - 11.0) / 2.5);
      planeSky.group.position.set(0, -1.5 + u * 4.5, -4 + u * 6);
      planeSky.group.rotation.set(-0.24, 0, 0);
      planeSky.rearGear.visible = true;
      planeSky.noseGear.visible = true;
      skySlip.visible = false;
    } else if (t < 37.6) {
      planeSky.group.position.set(0, 1.5, 0);
      planeSky.group.rotation.set(0.08, 0, 0);
      planeSky.rearGear.visible = true;
      planeSky.noseGear.visible = true;
      planeSky.noseGear.rotation.x = -0.75;
      skySlip.visible = false;
    } else if (t < 41.2) {
      const u = (t - 37.6) / 3.4;
      planeSky.group.position.set(0, 2.5 - u * 4.2, -2 + u * 4);
      planeSky.group.rotation.set(0.16, -0.26, 0.42);
      planeSky.rearGear.visible = true;
      planeSky.noseGear.visible = true;
      planeSky.noseGear.rotation.x = -0.75;
      skySlip.visible = false;
    } else {
      planeSky.group.position.set(-0.6, 0.4, 0);
      planeSky.group.rotation.set(-0.04, 0.15, -0.05);
      planeSky.rearGear.visible = false;
      planeSky.noseGear.visible = false;
      skySlip.visible = (t >= 54.4);
    }

    const blackout = (t >= 21.05);
    dashOn.visible = !blackout;
    dashOff.visible = blackout;
    const blink = (Math.sin(t * 14) > 0);
    const almL = (t >= 13.4 && t < 21.1) && blink;
    const almR = (t >= 17.8 && t < 21.1) && blink;
    almLeft.visible = almL;
    almRight.visible = almR;
    if (rig.lights && rig.lights.alarm) rig.lights.alarm.power = (almL || almR) ? 6.2 : 0.0;
    if (rig.lights && rig.lights.dash)  rig.lights.dash.power  = blackout ? 0.0 : 2.2;

    if (t < 34.5) {
      planeGim.group.position.set(0, 14, -55);
      planeGim.group.rotation.set(0.08, 0, 0);
      planeGim.noseGear.rotation.x = -0.7;
      sparkGroup.visible = false;
      banner.visible = false;
    } else if (t < 47.0) {
      const u = Math.max(0, Math.min(1, (t - 40.5) / 6.3));
      const zPos = -24 + u * 28;
      const touch = Math.max(0, Math.min(1, (t - 42.2) / 1.2));
      const yPos = 4.2 * (1 - touch) + 1.42 * touch;
      planeGim.group.position.set(0, yPos, zPos);
      planeGim.group.rotation.set(touch * 0.14, 0, 0);
      planeGim.noseGear.rotation.x = -1.45 * touch;

      const sparking = (t >= 42.4 && t <= 46.9);
      sparkGroup.visible = sparking;
      sparkGroup.position.set(0, 0.06, zPos + 6.4);
      if (sparking) {
        sparks.forEach((s, idx) => {
          const ph = (t * 9 + s.seed) % 1;
          const side = (idx % 2 === 0 ? 1 : -1);
          s.m.position.set(
            side * (0.25 + ph * 2.6) + Math.sin(idx * 3.1 + t * 20) * 0.35,
            ph * (0.85 + (idx % 4) * 0.3),
            -ph * 5.8
          );
          s.m.rotation.set(-0.25 + ph * 0.4, side * 0.35, 0);
        });
      }
      if (rig.lights && rig.lights.sparks) {
        rig.lights.sparks.power = sparking ? 7.5 : 0.0;
        rig.lights.sparks.pos[0] = -400;
        rig.lights.sparks.pos[2] = zPos + 6.4;
      }
      banner.visible = false;
    } else {
      planeGim.group.position.set(0, 1.42, -5.0);
      planeGim.group.rotation.set(0.14, 0, 0);
      planeGim.noseGear.rotation.x = -1.45;
      sparkGroup.visible = false;
      banner.visible = (t >= 47.0 && t <= 54.6);
      if (rig.lights && rig.lights.sparks) rig.lights.sparks.power = 0.0;
    }
  }
  update(0);

  const look = opts.post ? createPost(THREE, rig, opts.post) : undefined;
  if (look && opts.post.shade) {
    look.shading = createRigShade(THREE, rig, opts.post.shade);
  }

  return {
    name: 'gimli_glider_pbr',
    group,
    lightDir,
    skyColor: '#7a92b8',
    marks: { center: [0, 0] },
    points: {},
    bounds: { x: [-460, 460], z: [-60, 460] },
    casters: [],
    uniforms: SH,
    update,
    rig,
    look,
  };
}

export default { buildSet };
