// Zero-Blender PBR Set for "Gimli Glider" (الجيملي جلايدر) — 4-Zone World:
// Cockpit [0,0], Montreal Tarmac [60,0], Gimli Raceway [120,0], High-Altitude Flight & KG/LB Ending [180,0]
import { createLightRig } from '/cartoon/world/look/lights.js';
import { createKit } from '/cartoon/world/look/rigkit.js';
import { createPost } from '/cartoon/world/look/post.js';
import { createRigShade } from '/cartoon/world/look/rigshade.js';

const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
const clamp01 = x => Math.max(0, Math.min(1, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

function canvasTex(THREE, size, draw, repeat = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.anisotropy = 8;
  t.colorSpace = THREE.NoColorSpace;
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

const metalRivetsC = (g, S) => {
  const R = rng(202);
  g.fillStyle = '#c8cfd6';
  g.fillRect(0, 0, S, S);
  const step = S / 4;
  for (let y = 0; y < S; y += step) {
    g.fillStyle = 'rgba(25,32,40,0.38)';
    g.fillRect(0, y, S, 2.5);
    for (let x = 16; x < S; x += 24) {
      g.fillStyle = 'rgba(255,255,255,0.5)';
      g.beginPath(); g.arc(x, y + 10, 2.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(20,25,30,0.55)';
      g.beginPath(); g.arc(x + 1, y + 11, 2.0, 0, Math.PI * 2); g.fill();
    }
  }
  for (let x = 0; x < S; x += step) {
    g.fillStyle = 'rgba(25,32,40,0.32)';
    g.fillRect(x, 0, 2.5, S);
  }
  splatter(g, S, 260, 0.06, 3, 24, 33, ['#2c3440', '#eef3f8']);
  for (let i = 0; i < 40; i++) {
    g.globalAlpha = 0.05;
    g.fillStyle = '#404852';
    g.fillRect(0, R() * S, S, 1.5);
  }
  g.globalAlpha = 1;
};

const asphaltC = (g, S) => {
  const R = rng(404);
  g.fillStyle = '#3b3e44';
  g.fillRect(0, 0, S, S);
  splatter(g, S, 900, 0.14, 1.5, 8, 77, ['#1e2024', '#585c64', '#2b2e33']);
  g.strokeStyle = 'rgba(12,13,16,0.55)';
  g.lineWidth = 2;
  for (let c = 0; c < 6; c++) {
    g.beginPath();
    let x = R() * S, y = R() * S;
    g.moveTo(x, y);
    for (let k = 0; k < 8; k++) {
      x += (R() - 0.5) * 70;
      y += (R() - 0.5) * 70;
      g.lineTo(x, y);
    }
    g.stroke();
  }
};

const concreteC = (g, S) => {
  const R = rng(505);
  g.fillStyle = '#9aa0a6';
  g.fillRect(0, 0, S, S);
  const step = S / 2;
  g.fillStyle = 'rgba(30,34,38,0.55)';
  g.fillRect(0, 0, S, 3);
  g.fillRect(0, step, S, 3);
  g.fillRect(0, 0, 3, S);
  g.fillRect(step, 0, 3, S);
  splatter(g, S, 420, 0.09, 3, 28, 88, ['#545960', '#c4c8cc', '#3a3832']);
  for (let i = 0; i < 12; i++) {
    g.globalAlpha = 0.08;
    g.fillStyle = '#24221e';
    g.beginPath(); g.arc(R() * S, R() * S, 8 + R() * 18, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1;
};

const panelC = (g, S) => {
  g.fillStyle = '#242a32';
  g.fillRect(0, 0, S, S);
  const R = rng(606);
  for (let y = 16; y < S; y += 64) {
    for (let x = 16; x < S; x += 64) {
      g.fillStyle = '#14181e';
      g.fillRect(x, y, 48, 48);
      g.strokeStyle = '#485260';
      g.lineWidth = 2;
      g.strokeRect(x, y, 48, 48);
      if (R() > 0.35) {
        g.fillStyle = '#38b878';
        g.beginPath(); g.arc(x + 24, y + 24, 14, 0, Math.PI * 2); g.fill();
      } else {
        g.fillStyle = '#e08a28';
        g.fillRect(x + 10, y + 18, 28, 12);
      }
    }
  }
};

// High-contrast KG != LB Fueling Slip & 50% Tank Gauge Texture
const kgLbSlipC = (g, S) => {
  g.fillStyle = '#f5f0e4';
  g.fillRect(0, 0, S, S);
  g.strokeStyle = '#1c222b';
  g.lineWidth = 14;
  g.strokeRect(14, 14, S - 28, S - 28);

  // Header bar
  g.fillStyle = '#c82424';
  g.fillRect(28, 28, S - 56, 74);
  g.fillStyle = '#ffffff';
  g.font = 'bold 42px sans-serif';
  g.textAlign = 'center';
  g.fillText('FUEL SLIP #767', S / 2, 78);

  // Big KG != LB comparison
  g.fillStyle = '#141820';
  g.font = 'bold 74px sans-serif';
  g.fillText('KG  ≠  LB', S / 2, 186);

  // Numbers row
  g.fillStyle = '#2255aa';
  g.font = 'bold 36px sans-serif';
  g.fillText('22,300 KG (NEEDED)', S / 2, 248);
  g.fillStyle = '#c82424';
  g.fillText('22,300 LB (LOADED!)', S / 2, 298);

  // Half-full Fuel Gauge Bar (50%)
  g.fillStyle = '#22262c';
  g.fillRect(54, 344, S - 108, 66);
  g.fillStyle = '#e83828';
  g.fillRect(62, 352, (S - 124) * 0.45, 50);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(S / 2, 336);
  g.lineTo(S / 2, 418);
  g.stroke();

  g.fillStyle = '#141820';
  g.font = 'bold 38px sans-serif';
  g.fillText('FUEL: 45% (HALF!)', S / 2, 468);
};

const SUN_DIR = norm([0.55, 0.34, -0.76]);

const PLACES = {
  cockpit: {
    sky: [0.16, 0.26, 0.46],
    ground: [0.06, 0.08, 0.12],
    fog: { color: '#162032', density: 0.0035 },
    ao: { floor: 0, h: 1.2, amt: 0.48 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.3, 0.22, -0.92]), color: [0.55, 0.72, 1.0], power: 1.15, wrap: 0.28 },
      { id: 'dash', kind: 'point', pos: [0, 1.15, -1.1], color: [0.30, 0.92, 0.62], power: 2.0, range: 6.0, fall: 1.4, wrap: 0.4 },
      { id: 'alarm', kind: 'point', pos: [0, 1.65, -0.9], color: [1.0, 0.12, 0.06], power: 0.0, range: 7.5, fall: 1.3, wrap: 0.5 },
      { id: 'warmSide', kind: 'sun', dir: norm([-0.85, 0.25, -0.45]), color: [1.0, 0.68, 0.30], power: 0.0, wrap: 0.25 },
      { id: 'fill', kind: 'sun', dir: norm([-0.4, 0.5, 0.7]), color: [0.40, 0.58, 0.92], power: 0.48, wrap: 0.5 },
    ],
  },
  tarmac: {
    sky: [0.42, 0.58, 0.82],
    ground: [0.22, 0.20, 0.18],
    fog: { color: '#b8cbe0', density: 0.0030 },
    ao: { floor: 0, h: 1.4, amt: 0.42 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.62, 0.52, 0.58]), color: [1.0, 0.94, 0.84], power: 1.65, wrap: 0.24 },
      { id: 'fill', kind: 'sun', dir: norm([-0.6, 0.45, -0.65]), color: [0.52, 0.70, 0.98], power: 0.62, wrap: 0.45 },
    ],
  },
  gimli: {
    sky: [0.38, 0.44, 0.58],
    ground: [0.20, 0.16, 0.13],
    fog: { color: '#d6a47a', density: 0.0036 },
    ao: { floor: 0, h: 1.5, amt: 0.45 },
    lights: [
      { id: 'sun', kind: 'sun', dir: SUN_DIR, color: [1.0, 0.78, 0.48], power: 1.55, wrap: 0.22 },
      { id: 'fill', kind: 'sun', dir: norm([-0.6, 0.45, 0.65]), color: [0.48, 0.66, 0.96], power: 0.55, wrap: 0.45 },
      { id: 'sparks', kind: 'point', pos: [120, 0.4, -4.0], color: [1.0, 0.62, 0.16], power: 0.0, range: 16, fall: 1.1, wrap: 0.5 },
    ],
  },
  flight: {
    sky: [0.30, 0.48, 0.78],
    ground: [0.16, 0.24, 0.42],
    fog: { color: '#7ea2d0', density: 0.0022 },
    ao: { floor: 0, h: 1.5, amt: 0.2 },
    lights: [
      { id: 'sun', kind: 'sun', dir: norm([0.55, 0.50, 0.66]), color: [1.0, 0.90, 0.75], power: 1.65, wrap: 0.25 },
      { id: 'fill', kind: 'sun', dir: norm([-0.6, 0.4, -0.65]), color: [0.52, 0.72, 0.98], power: 0.65, wrap: 0.45 },
    ],
  },
};

function buildPlaneModel(THREE, matBody, matDark, matRed, matGlass, matTire) {
  const g = new THREE.Group();
  const fuse = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 14.0, 20), matBody);
  fuse.rotation.x = Math.PI / 2;
  fuse.position.set(0, 2.2, 0);
  g.add(fuse);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(1.45, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), matBody);
  nose.rotation.x = Math.PI / 2;
  nose.scale.set(1, 1.45, 1);
  nose.position.set(0, 2.15, 6.9);
  g.add(nose);

  const win = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.48, 1.1), matGlass);
  win.position.set(0, 2.75, 7.35);
  win.rotation.x = 0.25;
  g.add(win);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.26, 13.4), matRed);
  stripe.position.set(0, 2.18, 0.1);
  g.add(stripe);

  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.24, 2.5), matBody);
    wing.position.set(s * 4.5, 1.65, -0.3);
    wing.rotation.y = s * -0.28;
    wing.rotation.z = s * 0.06;
    g.add(wing);

    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.58, 2.4, 16), matBody);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(s * 3.4, 1.0, 0.8);
    g.add(pod);
    const intake = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.25, 16), matDark);
    intake.rotation.x = Math.PI / 2;
    intake.position.set(s * 3.4, 1.0, 1.95);
    g.add(intake);
  }

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.4, 2.4), matRed);
  tail.position.set(0, 4.4, -5.8);
  tail.rotation.x = -0.32;
  g.add(tail);

  const hStab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.18, 1.4), matBody);
  hStab.position.set(0, 2.7, -6.2);
  g.add(hStab);

  for (const s of [-1, 1]) {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.35, 8), matDark);
    strut.position.set(s * 1.45, 0.85, -0.4);
    g.add(strut);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.35, 14), matTire);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(s * 1.45, 0.42, -0.4);
    g.add(wheel);
  }

  const noseGear = new THREE.Group();
  noseGear.position.set(0, 1.2, 5.4);
  const nStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.15, 8), matDark);
  nStrut.position.set(0, -0.4, 0);
  noseGear.add(nStrut);
  const nWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.28, 12), matTire);
  nWheel.rotation.z = Math.PI / 2;
  nWheel.position.set(0, -0.82, 0);
  noseGear.add(nWheel);
  g.add(noseGear);

  return { group: g, noseGear };
}

function buildRaceCar(THREE, matPaint, matDark, matGlass, matTire) {
  const c = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.62, 4.2), matPaint);
  body.position.set(0, 0.56, 0);
  c.add(body);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.52, 1.85), matGlass);
  cabin.position.set(0, 1.08, -0.2);
  c.add(cabin);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 0.9), matDark);
  hood.position.set(0, 0.92, 1.15);
  c.add(hood);
  for (const sx of [-0.95, 0.95]) {
    for (const sz of [-1.3, 1.3]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.28, 14), matTire);
      w.rotation.z = Math.PI / 2;
      w.position.set(sx, 0.34, sz);
      c.add(w);
    }
  }
  return c;
}

export function buildSet(THREE, scene, opts = {}) {
  const group = new THREE.Group();
  group.name = 'set.gimli_glider';
  scene.add(group);

  const SH = {
    uShadowMap: { value: null },
    uShadowMatrix: { value: new THREE.Matrix4() },
    uShadowOn: { value: 0 },
    uShadowTexel: { value: 1 / 2048 },
    uShadowSoft: { value: 1.4 },
    uShadowBias: { value: 0.0006 },
    uSunDir: { value: new THREE.Vector3(...SUN_DIR) },
  };

  const rig = createLightRig(THREE, PLACES, {});
  const kit = createKit(THREE, rig, { shadow: SH, group });

  const metalTex = canvasTex(THREE, 512, metalRivetsC);
  const asphaltTex = canvasTex(THREE, 512, asphaltC);
  const concreteTex = canvasTex(THREE, 512, concreteC);
  const panelTex = canvasTex(THREE, 512, panelC);
  const kgLbTex = canvasTex(THREE, 512, kgLbSlipC, false);

  // Sky dome covering all 4 zones
  const sky = kit.sky(90, 0, 320, {
    top: '#1b355c', hor: '#e69f6c', low: '#5b4744',
    sun: SUN_DIR, sunColor: [1.0, 0.78, 0.46], cover: 0.48, cloudLit: '#ffe0ba', cloudDark: '#4f4e63', scale: 2.2,
  });

  // =========================================================================
  // ZONE 1: BOEING 767 COCKPIT [0, 0] — Clean Unobstructed Windshield (No Center Pillar!)
  // =========================================================================
  const ckMatDark = kit.surface('cockpit', '#232830', { map: panelTex, uv: 0, tile: [1, 1], bump: 0.05, gloss: 24, spec: 0.4 });
  const ckMatShell = kit.surface('cockpit', '#3c4552', { map: metalTex, uv: 2, tile: [2.2, 2.2], bump: 0.04, gloss: 32, spec: 0.45 });
  const ckMatSeat = kit.surface('cockpit', '#342c28', { bump: 0.03, gloss: 18, spec: 0.25 });
  const ckMatFloor = kit.surface('cockpit', '#22262c', { map: metalTex, uv: 1, tile: [2, 2], bump: 0.03, gloss: 16, spec: 0.25 });
  const crtMat = kit.surface('cockpit', '#22d888', { emit: 0.85, gloss: 82, spec: 0.9 });
  const alarmMat = kit.surface('cockpit', '#ff2a18', { emit: 0.95, gloss: 75, spec: 0.8 });

  const ckGroup = new THREE.Group();
  group.add(ckGroup);

  const ckFloor = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.3, 6.2), ckMatFloor);
  ckFloor.position.set(0, -0.15, 0.4);
  ckGroup.add(ckFloor);

  for (const sx of [-0.66, 0.66]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 0.68), ckMatSeat);
    base.position.set(sx, 0.28, 0.25);
    ckGroup.add(base);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.05, 0.16), ckMatSeat);
    back.position.set(sx, 0.95, 0.55);
    back.rotation.x = 0.08;
    ckGroup.add(back);
  }

  // Lowered dash/glareshield so both pilots' upper bodies & faces are cleanly visible
  const dash = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.90, 0.72), ckMatDark);
  dash.position.set(0, 0.78, -0.92);
  ckGroup.add(dash);

  const glare = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.11, 0.88), ckMatShell);
  glare.position.set(0, 1.25, -0.88);
  ckGroup.add(glare);

  const ped = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.78, 1.15), ckMatDark);
  ped.position.set(0, 0.40, -0.32);
  ckGroup.add(ped);
  for (const lx of [-0.08, 0.08]) {
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8), ckMatShell);
    lever.position.set(lx, 0.92, -0.35);
    lever.rotation.x = -0.35;
    ckGroup.add(lever);
  }

  const crtScreens = [];
  for (const sx of [-1.05, -0.62, 0.62, 1.05]) {
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.04), crtMat);
    scr.position.set(sx, 1.02, -0.55);
    ckGroup.add(scr);
    crtScreens.push(scr);
  }

  const alarmBar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.11, 0.05), alarmMat);
  alarmBar.position.set(0, 1.26, -0.45);
  ckGroup.add(alarmBar);

  const yokes = [];
  for (const sx of [-0.66, 0.66]) {
    const col = new THREE.Group();
    col.position.set(sx, 0.52, -0.42);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.62, 8), ckMatShell);
    stem.position.set(0, 0.26, 0);
    col.add(stem);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.06), ckMatDark);
    bar.position.set(0, 0.56, 0.04);
    col.add(bar);
    ckGroup.add(col);
    yokes.push(col);
  }

  const overhead = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 1.3), ckMatShell);
  overhead.position.set(0, 2.95, -0.45);
  overhead.rotation.x = 0.22;
  ckGroup.add(overhead);

  // Only outer side posts (NO center pillar at x=0!)
  for (const sx of [-1.85, 1.85]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.45, 0.16), ckMatShell);
    post.position.set(sx, 2.22, -1.05);
    post.rotation.x = 0.30;
    ckGroup.add(post);
  }
  for (const sx of [-2.5, 2.5]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.9, 5.2), ckMatShell);
    wall.position.set(sx, 1.45, 0.4);
    ckGroup.add(wall);
  }

  // =========================================================================
  // ZONE 2: MONTREAL TARMAC [60, 0] + READABLE KG != LB FUEL SLIP BOARD
  // =========================================================================
  const tmConcrete = kit.surface('tarmac', '#9aa2aa', { map: concreteTex, uv: 1, tile: [4.5, 4.5], bump: 0.06, gloss: 22, spec: 0.35, grime: 0.4 });
  const tmYellow = kit.surface('tarmac', '#e8b624', { bump: 0.02, gloss: 30, spec: 0.4 });
  const tmPlaneMetal = kit.surface('tarmac', '#dce2e8', { map: metalTex, uv: 0, tile: [2.5, 2.5], bump: 0.05, gloss: 68, spec: 0.85 });
  const tmRed = kit.surface('tarmac', '#c82424', { bump: 0.02, gloss: 55, spec: 0.7 });
  const tmDark = kit.surface('tarmac', '#22262c', { bump: 0.03, gloss: 28, spec: 0.4 });
  const tmGlass = kit.surface('tarmac', '#1a2838', { gloss: 85, spec: 0.95 });
  const tmTire = kit.surface('tarmac', '#181a1e', { bump: 0.04, gloss: 12, spec: 0.2 });
  const tmTruckPaint = kit.surface('tarmac', '#e6901c', { bump: 0.03, gloss: 48, spec: 0.65 });
  const tmSlipMat = kit.surface('tarmac', '#ffffff', { map: kgLbTex, uv: 0, tile: [1, 1], bump: 0.01, gloss: 18, spec: 0.2, emit: 0.15 });

  const tmFloor = new THREE.Mesh(new THREE.BoxGeometry(38, 0.6, 38), tmConcrete);
  tmFloor.position.set(60, -0.3, 0);
  group.add(tmFloor);

  const tmStripe = new THREE.Mesh(new THREE.BoxGeometry(30, 0.02, 0.28), tmYellow);
  tmStripe.position.set(60, 0.01, 2.6);
  group.add(tmStripe);

  const parkedPlane = buildPlaneModel(THREE, tmPlaneMetal, tmDark, tmRed, tmGlass, tmTire);
  parkedPlane.group.position.set(54.2, 0, -11.8);
  parkedPlane.group.rotation.y = 0.42;
  group.add(parkedPlane.group);

  const truck = new THREE.Group();
  truck.position.set(63.4, 0, -2.5);
  truck.rotation.y = -0.35;
  const tTank = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 3.8, 16), tmPlaneMetal);
  tTank.rotation.x = Math.PI / 2;
  tTank.position.set(0, 1.45, -0.4);
  truck.add(tTank);
  const tCab = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.55, 1.45), tmTruckPaint);
  tCab.position.set(0, 1.15, 2.25);
  truck.add(tCab);
  for (const sx of [-0.9, 0.9]) {
    for (const sz of [-1.4, 0.4, 2.2]) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 12), tmTire);
      w.rotation.z = Math.PI / 2;
      w.position.set(sx, 0.38, sz);
      truck.add(w);
    }
  }
  group.add(truck);

  const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.4, 8), tmDark);
  hose.position.set(61.0, 0.85, -4.5);
  hose.rotation.z = 1.25;
  hose.rotation.y = 0.5;
  group.add(hose);

  // Oversized Fueling Slip Board on Tarmac showing KG != LB & 45% Gauge
  const tarmacBoard = new THREE.Group();
  tarmacBoard.position.set(59.15, 1.65, 1.1);
  tarmacBoard.rotation.y = 0.25;
  const tbPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.8, 8), tmDark);
  tbPost.position.set(0, -0.75, -0.04);
  tarmacBoard.add(tbPost);
  const tbPanel = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.05, 0.06), tmSlipMat);
  tarmacBoard.add(tbPanel);
  group.add(tarmacBoard);

  // =========================================================================
  // ZONE 3: GIMLI ABANDONED RUNWAY / DRAG STRIP [120, 0]
  // =========================================================================
  const gmAsphalt = kit.surface('gimli', '#3a3d42', { map: asphaltTex, uv: 1, tile: [5.0, 5.0], bump: 0.08, gloss: 26, spec: 0.45, grime: 0.5 });
  const gmWhite = kit.surface('gimli', '#e8ecf0', { bump: 0.02, gloss: 22, spec: 0.3 });
  const gmOrange = kit.surface('gimli', '#f05a1a', { bump: 0.02, gloss: 40, spec: 0.5 });
  const gmMetal = kit.surface('gimli', '#dce2e8', { map: metalTex, uv: 0, tile: [2.5, 2.5], bump: 0.05, gloss: 72, spec: 0.9 });
  const gmRed = kit.surface('gimli', '#c82424', { bump: 0.02, gloss: 55, spec: 0.7 });
  const gmDark = kit.surface('gimli', '#20242a', { bump: 0.03, gloss: 28, spec: 0.4 });
  const gmGlass = kit.surface('gimli', '#182434', { gloss: 85, spec: 0.95 });
  const gmTire = kit.surface('gimli', '#16181c', { bump: 0.04, gloss: 14, spec: 0.22 });
  const gmCarBlue = kit.surface('gimli', '#1e78d6', { bump: 0.02, gloss: 72, spec: 0.85 });
  const gmCarYellow = kit.surface('gimli', '#f2b818', { bump: 0.02, gloss: 72, spec: 0.85 });
  const gmSparkMat = kit.surface('gimli', '#ffaa22', { emit: 1.0, gloss: 90, spec: 1.0 });

  const gmFloor = new THREE.Mesh(new THREE.BoxGeometry(56, 0.6, 84), gmAsphalt);
  gmFloor.position.set(120, -0.3, -8);
  group.add(gmFloor);

  for (let z = -34; z <= 14; z += 4.2) {
    const dashLine = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 2.1), gmWhite);
    dashLine.position.set(120, 0.01, z);
    group.add(dashLine);
  }

  const startLine = new THREE.Mesh(new THREE.BoxGeometry(12, 0.025, 0.45), gmWhite);
  startLine.position.set(120, 0.015, 0.2);
  group.add(startLine);

  for (let i = 0; i < 6; i++) {
    for (const sx of [114.2, 125.8]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.75, 2.2), i % 2 === 0 ? gmOrange : gmWhite);
      bar.position.set(sx, 0.375, -14 + i * 4.5);
      group.add(bar);
    }
  }

  const car1 = buildRaceCar(THREE, gmCarBlue, gmDark, gmGlass, gmTire);
  car1.position.set(115.0, 0, -4.5);
  car1.rotation.y = 0.08;
  group.add(car1);

  const car2 = buildRaceCar(THREE, gmCarYellow, gmDark, gmGlass, gmTire);
  car2.position.set(125.2, 0, -4.5);
  car2.rotation.y = -0.12;
  group.add(car2);

  const glider = buildPlaneModel(THREE, gmMetal, gmDark, gmRed, gmGlass, gmTire);
  group.add(glider.group);

  const sparks = [];
  const sparkRng = rng(909);
  for (let i = 0; i < 32; i++) {
    const sm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.36), gmSparkMat);
    sm.visible = false;
    group.add(sm);
    sparks.push({
      mesh: sm,
      vx: (sparkRng() - 0.5) * 5.2,
      vy: 0.9 + sparkRng() * 3.6,
      vz: -2.0 - sparkRng() * 5.5,
      phase: sparkRng(),
    });
  }

  // =========================================================================
  // ZONE 4: HIGH-ALTITUDE FLIGHT & ICONIC KG != LB ENDING [180, 0]
  // =========================================================================
  const flMetal = kit.surface('flight', '#e2e8ee', { map: metalTex, uv: 0, tile: [2.5, 2.5], bump: 0.05, gloss: 75, spec: 0.9 });
  const flRed = kit.surface('flight', '#cc2424', { bump: 0.02, gloss: 55, spec: 0.7 });
  const flDark = kit.surface('flight', '#20242a', { bump: 0.03, gloss: 28, spec: 0.4 });
  const flGlass = kit.surface('flight', '#182434', { gloss: 85, spec: 0.95 });
  const flTire = kit.surface('flight', '#16181c', { bump: 0.04, gloss: 14, spec: 0.22 });
  const flSlipMat = kit.surface('flight', '#ffffff', { map: kgLbTex, uv: 0, tile: [1, 1], bump: 0.01, gloss: 20, spec: 0.25, emit: 0.22 });

  const skyPlane = buildPlaneModel(THREE, flMetal, flDark, flRed, flGlass, flTire);
  skyPlane.noseGear.visible = false;
  group.add(skyPlane.group);

  const endingSlip = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.45, 0.08), flSlipMat);
  endingSlip.position.set(180.0, 11.4, 2.2);
  endingSlip.rotation.y = 0.0;
  group.add(endingSlip);

  // =========================================================================
  // PURE-IN-t ANIMATION UPDATE
  // =========================================================================
  function update(t) {
    rig.update(t);
    kit.update(t);
    sky.u.uT.value = t * 1.1;

    // 1. Cockpit 4 Distinct Lighting Looks:
    // Look A (0..13.4): Cool twilight blue + green CRT
    // Look B (13.4..21.0): Red pulsing alarm; (21.0..24.6): Power OFF pitch dark
    // Look C (24.6..29.7): Warm amber side key light
    // Look D (34.2..40.5): Steep golden sunset + yoke shake
    const alarmActive = (t >= 13.4 && t < 21.0);
    const pulse = alarmActive ? (0.5 + 0.5 * Math.sin(t * 16.0)) : 0.0;
    const alarmLight = rig.light ? rig.light('cockpit', 'alarm') : null;
    if (alarmLight) alarmLight.power = pulse * 4.4;
    alarmBar.visible = alarmActive && pulse > 0.35;

    const powerOn = (t < 21.0) || (t >= 24.6);
    for (const scr of crtScreens) scr.visible = powerOn && t < 21.0;

    const dashLight = rig.light ? rig.light('cockpit', 'dash') : null;
    if (dashLight) dashLight.power = (t < 21.0) ? 2.0 : 0.0;

    const warmSide = rig.light ? rig.light('cockpit', 'warmSide') : null;
    if (warmSide) {
      warmSide.power = (t >= 24.6 && t < 29.7) ? 2.4 : (t >= 34.2 && t < 40.5 ? 2.8 : 0.0);
    }

    const shakeAmt = (t >= 13.4 && t < 40.5) ? Math.sin(t * 22) * 0.04 : 0;
    for (const yk of yokes) {
      yk.rotation.z = shakeAmt + (t >= 37.4 && t < 40.5 ? -0.38 : 0);
    }

    // 2. Gimli Glider Approach, Sideslip, Touchdown & Nose Scrape
    const g = glider.group;
    if (t < 29.5) {
      g.visible = false;
    } else {
      g.visible = true;
      if (t < 37.4) {
        const u = clamp01((t - 29.5) / (37.4 - 29.5));
        g.position.set(120, 14.5 - u * 5.5, -48 + u * 16);
        g.rotation.set(0.08, 0, 0);
        glider.noseGear.visible = true;
      } else if (t < 42.0) {
        const u = clamp01((t - 37.4) / (42.0 - 37.4));
        const slip = Math.sin(u * Math.PI);
        g.position.set(120 + slip * 1.2, 9.0 * (1 - u), -32 + u * 19);
        g.rotation.set(0.06 * (1 - u), 0.34 * slip, -0.40 * slip);
        glider.noseGear.visible = true;
      } else if (t < 43.2) {
        const u = clamp01((t - 42.0) / (43.2 - 42.0));
        g.position.set(120, 0, -13 + u * 3.5);
        g.rotation.set(-0.08 * (1 - u), 0, 0);
        glider.noseGear.visible = true;
      } else if (t < 47.2) {
        const u = smooth(43.2, 47.2, t);
        g.position.set(120, -0.35, -9.5 + u * 4.5);
        g.rotation.set(0.14, 0, Math.sin(t * 28) * 0.015);
        glider.noseGear.visible = false;
      } else {
        g.position.set(120, -0.35, -5.0);
        g.rotation.set(0.14, 0, 0);
        glider.noseGear.visible = false;
      }
    }

    // 3. Sparks under scraping nose (t = 43.2 .. 47.2)
    const sparksOn = (t >= 43.2 && t < 47.2);
    const spLight = rig.light ? rig.light('gimli', 'sparks') : null;
    if (spLight) {
      spLight.power = sparksOn ? (3.4 + 1.4 * Math.sin(t * 36)) : 0.0;
      spLight.pos = [120, 0.5, g.position.z + 6.5];
    }
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      if (!sparksOn) {
        s.mesh.visible = false;
      } else {
        s.mesh.visible = true;
        const life = ((t - 43.2) * 2.5 + s.phase) % 1.0;
        const ox = s.vx * life;
        const oy = Math.max(0.04, s.vy * life - 4.2 * life * life);
        const oz = g.position.z + 6.5 + s.vz * life;
        s.mesh.position.set(120 + ox, oy, oz);
        s.mesh.rotation.set(life * 4, s.vx * 0.3, 0);
        const sc = 1.0 - life * 0.55;
        s.mesh.scale.set(sc, sc, sc);
      }
    }

    // 4. High-Altitude Flight Plane & Iconic Ending Slip (Zone 4 [180, 0])
    if (t < 10) {
      // Shot 2: Gliding silently at 12km
      const u = clamp01((t - 2.5) / 3.4);
      skyPlane.group.position.set(180, 10.5, -8 + u * 6);
      skyPlane.group.rotation.set(0.02, -0.45, 0.05);
      endingSlip.visible = false;
    } else {
      // Shot 20b & 21: Flying proudly again + KG != LB slip in foreground
      const u = clamp01((t - 52.2) / 7.7);
      skyPlane.group.position.set(180.6 - u * 0.8, 13.2 + u * 0.8, -12 + u * 2);
      skyPlane.group.rotation.set(-0.08, -0.55, -0.06);
      endingSlip.visible = (t >= 54.5);
    }
  }
  update(0);

  const look = opts.post ? createPost(THREE, rig, opts.post) : undefined;
  if (look && opts.post.shade) {
    look.shading = createRigShade(THREE, rig, opts.post.shade);
  }

  return {
    name: 'gimli_glider',
    group,
    lightDir: SUN_DIR,
    skyColor: '#d6a47a',
    marks: {
      cockpit_l: [-0.78, 0.25],
      cockpit_r: [0.78, 0.25],
      tarmac_fueler: [60.6, 1.4],
      gimli_kid: [119.2, 2.5],
      gimli_racer: [121.3, 1.8],
      finale_l: [119.1, 4.2],
      finale_r: [120.9, 4.2],
    },
    points: {},
    bounds: { x: [-16, 210], z: [-60, 24] },
    casters: [],
    uniforms: SH,
    update,
    rig,
    look,
  };
}

export default { buildSet };
