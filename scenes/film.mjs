// Gimli Glider (الجيملي جلايدر) — 59.9s Vertical 9:16 PBR Arabic Animated Short (21 Phrase-Cut Shots)
const F = (t, eyes, brow, mouth, react = false, x = {}) => ({ t, eyes, brow, mouth, react, ...x });
const VIG = Math.PI / 4.8;

const POST = {
  quality: 'preview',
  maxBlur: 16,
  blend: 0.12,
  zones: { cockpit: [0, 0], tarmac: [60, 0], gimli: [120, 0], flight: [180, 0] },
  places: {
    cockpit: {
      air: {
        density: 0.0025, start: [2, 24], far: 90, heightK: 1.2, heightFall: 0.2, floor: 0,
        color: [0.14, 0.20, 0.34], lights: 0.24, g: 0.5, perLight: { sun: 0.8, dash: 0.7, alarm: 1.2, warmSide: 0.9, fill: 0.2 },
      },
      dof: { aperture: 20, nearK: 0.4, dead: 0.5 },
      bloom: { k: 0.28, thr: 0.84 },
      grade: { gamma: 0.98, contrast: 1.08, saturation: 1.08, gr: 1.02, gb: 0.99, vignette: VIG },
    },
    tarmac: {
      air: {
        density: 0.0028, start: [8, 55], far: 180, heightK: 1.1, heightFall: 0.12, floor: 0,
        color: [0.58, 0.68, 0.82], lights: 0.12, g: 0.45, perLight: { sun: 1.0, fill: 0.2 },
      },
      dof: { aperture: 22, nearK: 0.45, dead: 0.45 },
      bloom: { k: 0.20, thr: 0.90 },
      grade: { gamma: 1.0, contrast: 1.05, saturation: 1.05, gr: 1.01, gb: 1.0, vignette: VIG },
    },
    gimli: {
      air: {
        density: 0.0034, start: [8, 60], far: 200, heightK: 1.3, heightFall: 0.12, floor: 0,
        color: [0.46, 0.34, 0.24], lights: 0.18, g: 0.55, perLight: { sun: 1.0, fill: 0.15, sparks: 1.2 },
      },
      dof: { aperture: 22, nearK: 0.45, dead: 0.45 },
      bloom: { k: 0.32, thr: 0.82 },
      grade: { gamma: 0.98, contrast: 1.08, saturation: 1.08, gr: 1.04, gb: 0.96, vignette: VIG },
    },
    flight: {
      air: {
        density: 0.0012, start: [18, 95], far: 260, heightK: 1.0, heightFall: 0.1, floor: 0,
        color: [0.46, 0.62, 0.84], lights: 0.14, g: 0.48, perLight: { sun: 1.0, fill: 0.2 },
      },
      dof: { aperture: 0, nearK: 0, dead: 1.0 },
      bloom: { k: 0.22, thr: 0.88 },
      grade: { gamma: 1.0, contrast: 1.06, saturation: 1.08, gr: 1.02, gb: 1.0, vignette: VIG },
    },
  },
  shade: {
    zones: { cockpit: [0, 0], tarmac: [60, 0], gimli: [120, 0], flight: [180, 0] },
    places: {
      cockpit: {
        exposure: 1.12, sat: 1.02, keyTint: [1.0, 0.88, 0.78], hard: 0.42, front: 0.28,
        rim: 1.1, rimFill: 0.5, low: 0.72, chest: 0.26, floor: [0.48, 0.52, 0.62], keyMin: [0.82, 0.82, 0.88],
        aerial: { color: [0.32, 0.42, 0.58], density: 0.004, max: 0.12 },
        metal: { spec: 1.3, env: 0.4, sky: [0.7, 0.82, 1.0], ground: [0.18, 0.20, 0.24] },
      },
      tarmac: {
        exposure: 1.08, sat: 1.04, keyTint: [1.04, 0.98, 0.90], hard: 0.35, front: 0.24,
        rim: 1.05, rimFill: 0.45, low: 0.74, chest: 0.24, floor: [0.72, 0.72, 0.72], keyMin: [0.92, 0.92, 0.94],
        aerial: { color: [0.68, 0.76, 0.88], density: 0.005, max: 0.14 },
        metal: { spec: 1.35, env: 0.45, sky: [0.9, 0.95, 1.0], ground: [0.35, 0.35, 0.35] },
      },
      gimli: {
        exposure: 1.10, sat: 1.04, keyTint: [1.05, 0.92, 0.78], hard: 0.38, front: 0.22,
        rim: 1.2, rimFill: 0.48, low: 0.70, chest: 0.24, floor: [0.66, 0.60, 0.54], keyMin: [0.92, 0.86, 0.78],
        aerial: { color: [0.78, 0.62, 0.46], density: 0.006, max: 0.16 },
        metal: { spec: 1.4, env: 0.48, sky: [1.0, 0.82, 0.56], ground: [0.24, 0.20, 0.18] },
      },
      flight: {
        exposure: 1.08, sat: 1.04, keyTint: [1.02, 0.96, 0.88], hard: 0.35, front: 0.22,
        rim: 1.1, rimFill: 0.45, low: 0.72, chest: 0.24, floor: [0.68, 0.74, 0.84], keyMin: [0.9, 0.9, 0.94],
        aerial: { color: [0.58, 0.72, 0.9], density: 0.004, max: 0.12 },
        metal: { spec: 1.35, env: 0.45, sky: [0.85, 0.92, 1.0], ground: [0.28, 0.32, 0.4] },
      },
    },
  },
};

export default {
  _doc: 'Gimli Glider (1983) — 21-Shot Phrase-Cut Vertical 9:16 PBR Arabic Short',
  fps: 30,
  size: [1080, 1920],
  duration: 59.9,
  endHold: 0.3,
  tail: 0.2,
  endFrame: false,
  lowCams: false,
  world: { set: 'own', setOpts: { post: POST } },
  cast: {
    captain: { spec: 'inspector', at: [-0.66, 0.25], ry: 180 },
    copilot: { spec: 'passenger', at: [0.66, 0.25], ry: 180 },
    fueler:  { spec: 'engineer', at: [60.3, 1.4], ry: 12 },
    kid:     { spec: 'townsperson', at: [119.2, 2.5], ry: 25 },
    racer:   { spec: 'boss', at: [121.3, 1.8], ry: -20 },
  },
  voice: {
    file: 'voice/vo_trimmed.wav',
    words: 'voice/words.json',
    lines: [
      { who: null, text: 'المحركين وقفوا والطيارة على ارتفاع 12 كيلو، 69 روح في كفة وسنة 83 في كفة تانية.' },
      { who: null, text: 'بوينج جديدة طالعة من مونتريال، أول طيارة تحسب الوقود بالكيلو، والأرض شحنتها بالرطل، نص الوقود طار في الهوا.' },
      { who: null, text: 'وفجأة إنذار الجناح الشمال ضرب، الطيارين افتكروها طلمبة بايظة فقفلوها.' },
      { who: null, text: 'دقايق والإنذار التاني ضرب، المحرك التاني سكت، الشاشات سحبت والكتالوج مفيش فيه حل لمصيبة زي دي.' },
      { who: null, text: 'الكابتن كان طيار شراعيات قديم والمطار بعيد، والمساعد افتكر قاعدة جيملي القديمة،' },
      { who: null, text: 'بس يا فرحة ما تمت: القاعدة بقت حلبة سباق، عيال وعربيات في كل حتة.' },
      { who: null, text: 'الطيارة عالية، العجلة معلقة، والوضع كارثي.' },
      { who: null, text: 'الكابتن ميل الجناح وعكس الدفة زي ما اتعلم في الشراعي، الطيارة نزلت بسرعة، لمست الأرض، العجلة انهارت، الشرار في كل مكان والمقدمة بتتحك في الأسفلت.' },
      { who: null, text: 'سكتت الطيارة ومحدش مات. 69 بني آدم طلعوا سلام، والطيارة رجعت طارت تاني لحد 2008. غلطة في وحدة قياس وقفت محركين في السما وكتبت قصة من أغرب قصص الطيران.' },
    ],
  },
  props: [
    { id: 'manual', kind: 'book', owner: 'copilot', in: 'hand:R', rot: [0, 0, 0] },
    { id: 'fuel_sign', kind: 'letter', owner: 'fueler', in: 'hand:L', rot: [0, 0, 0] },
  ],
  acts: {
    captain: {
      place: [
        { t: 49.9, at: [119.1, 4.2], ry: 12 },
      ],
      clips: [
        { clip: 'sit', t0: 0.0, params: { seat: 0.56 }, hold: 49.7 },
        { clip: 'shock_pop', t0: 0.3, params: { eyes: 'wide' } },
        { clip: 'react', t0: 0.4, params: { kind: 'recoil', deg: 12, hold: 35, back: 10 } },
        { clip: 'point', t0: 15.6, params: { side: 'R', dir: [0.3, 0.25, -0.8] }, hold: 2.0, out: 8 },
        { clip: 'hand_to_temple', t0: 21.2, params: { side: 'L', hold: 55 } },
        { clip: 'lean_over', t0: 34.4, params: { deg: 18, eyes: 'stare' }, hold: 5.5 },
        { clip: 'akimbo', t0: 50.1, params: { side: 'R', frames: 6 }, hold: 40 },
      ],
      face: [
        F(0, 'wide', 'worried', 'o', 'recoil'),
        F(13.5, 'wide', 'up', 'o', 'jolt'),
        F(15.6, 'stare', 'knit', 'tight'),
        F(21.1, 'pinpoint', 'worried', 'grid'),
        F(24.7, 'stare', 'knit', 'flat'),
        F(34.3, 'stare', 'knit', 'tight'),
        F(49.9, 'arc', 'up', 'smile'),
      ],
      look: [
        { t: 0.0, at: [0.0, 1.4, -1.5] },
        { t: 15.5, at: [-0.7, 1.1, -0.9] },
        { t: 21.2, at: [0.78, 1.4, 0.25] },
        { t: 24.7, at: [-0.8, 1.5, -2.5] },
        { t: 49.9, at: [120.0, 1.7, 9.0] },
      ],
    },
    copilot: {
      place: [
        { t: 49.9, at: [120.9, 4.2], ry: -12 },
      ],
      clips: [
        { clip: 'sit', t0: 0.0, params: { seat: 0.56 }, hold: 49.7 },
        { clip: 'react', t0: 0.5, params: { kind: 'jolt', deg: 10, hold: 30, back: 10 } },
        { clip: 'shock_pop', t0: 18.2, params: { eyes: 'wide' } },
        { clip: 'raise_prop', t0: 21.3, params: { side: 'R', to: 'chest', prop: 'manual', frames: 8 }, hold: 2.8, out: 10 },
        { clip: 'point', t0: 27.4, params: { side: 'L', dir: [-0.4, 0.1, -0.8] }, hold: 2.0, out: 8 },
        { clip: 'brace', t0: 34.5, params: { side: 'L', eyes: 'wince' }, hold: 5.2 },
        { clip: 'akimbo', t0: 50.1, params: { side: 'L', frames: 6 }, hold: 40 },
      ],
      face: [
        F(0, 'wide', 'worried', 'grid'),
        F(13.5, 'wide', 'up', 'o', 'recoil'),
        F(18.2, 'wide', 'up', 'o', 'recoil'),
        F(21.1, 'pinpoint', 'worried', 'o'),
        F(27.4, 'open', 'up', 'flat'),
        F(34.3, 'wince', 'worried', 'grid'),
        F(49.9, 'arc', 'up', 'smile'),
      ],
      look: [
        { t: 0.0, at: [-0.5, 1.3, -1.2] },
        { t: 21.3, at: [0.5, 1.1, -0.4] },
        { t: 27.4, at: [-0.78, 1.5, 0.25] },
        { t: 49.9, at: [120.0, 1.7, 9.0] },
      ],
    },
    fueler: {
      clips: [
        { clip: 'raise_prop', t0: 8.0, params: { side: 'L', to: 'chest', prop: 'fuel_sign', frames: 8 }, hold: 2.5 },
        { clip: 'shrug', t0: 9.8, params: { hold: 24 } },
        { clip: 'point', t0: 11.4, params: { side: 'R', dir: [-0.7, 0.3, -0.6] }, hold: 1.8, out: 8 },
      ],
      face: [
        F(6.0, 'open', 'on', 'flat'),
        F(8.2, 'wide', 'up', 'o'),
        F(11.4, 'pinpoint', 'worried', 'grid'),
      ],
      look: [
        { t: 6.0, at: [60.6, 1.4, 4.5] },
        { t: 9.0, at: [58.8, 1.55, 1.1] },
        { t: 11.4, at: [56.0, 2.2, -7.5] },
      ],
    },
    kid: {
      walk: [
        { t0: 32.4, path: [[117.4, 3.8]], speed: 3.2, gait: 'run', face: 15 },
        { t0: 49.9, path: [[118.0, 3.4]], speed: 2.2, gait: 'walk', face: 10 },
      ],
      clips: [
        { clip: 'shock_jump', t0: 30.2, params: { height: 0.22, arms: true, eyes: 'wide' } },
        { clip: 'point', t0: 31.0, params: { side: 'R', dir: [0.1, 0.65, -0.75] }, hold: 1.3, out: 6 },
      ],
      face: [
        F(29.7, 'wide', 'up', 'o'),
        F(32.4, 'wide', 'worried', 'grid'),
        F(49.9, 'arc', 'up', 'smile'),
      ],
      look: [
        { t: 29.7, at: [120.0, 10.0, -30.0] },
        { t: 49.9, at: [120.0, 1.6, 9.0] },
      ],
    },
    racer: {
      clips: [
        { clip: 'shock_pop', t0: 30.5, params: { eyes: 'wide' } },
        { clip: 'react', t0: 30.6, params: { kind: 'recoil', deg: 15, hold: 50, back: 10 } },
        { clip: 'brace', t0: 32.8, params: { side: 'L', eyes: 'wince' }, hold: 25 },
      ],
      face: [
        F(29.7, 'wide', 'up', 'o'),
        F(49.9, 'arc', 'up', 'smile'),
      ],
      look: [
        { t: 29.7, at: [120.0, 10.0, -30.0] },
        { t: 49.9, at: [120.0, 1.6, 9.0] },
      ],
    },
  },
  shots: [
    // 1. Cockpit Look A: Front Wide Two-Shot (No Center Pillar, Both Pilots 100% In Frame)
    { t0: 0.0, t1: 2.5, camera: { move: 'push', from: { pos: [0.0, 2.02, -5.15], target: [0.0, 1.52, 0.25], fov: 54 }, to: { pos: [0.0, 1.98, -4.75], target: [0.0, 1.52, 0.25], fov: 52 } } },
    // 2. High-Altitude Silent 767 ("69 روح في كفة وسنة 83 في كفة تانية")
    { t0: 2.5, t1: 6.0, camera: { move: 'push', from: { pos: [188.0, 13.0, 2.0], target: [180.0, 12.2, -5.0], fov: 36 }, to: { pos: [186.0, 12.6, 0.5], target: [180.0, 12.4, -3.0], fov: 34 } } },
    // 3. Montreal Airport Wide ("بوينج جديدة طالعة من مونتريال")
    { t0: 6.0, t1: 7.9, camera: { move: 'push', from: { pos: [63.5, 2.5, 9.5], target: [58.5, 1.6, -4.5], fov: 42 }, to: { pos: [62.5, 2.3, 8.2], target: [59.0, 1.6, -3.5], fov: 40 } } },
    // 4. KG != LB Fuel Slip & 45% Gauge ("أول طيارة تحسب الوقود بالكيلو والأرض شحنتها بالرطل")
    { t0: 7.9, t1: 11.4, camera: { move: 'push', from: { pos: [59.8, 1.85, 7.2], target: [59.7, 1.55, 1.1], fov: 44 }, to: { pos: [59.8, 1.82, 6.5], target: [59.7, 1.55, 1.1], fov: 42 } } },
    // 5. Fuel Tank Half-Empty Cut ("نص الوقود طار في الهوا")
    { t0: 11.4, t1: 13.4, camera: { move: 'push', from: { pos: [59.4, 1.65, 3.6], target: [58.8, 1.55, 1.1], fov: 30 }, to: { pos: [59.1, 1.62, 3.0], target: [58.8, 1.55, 1.1], fov: 28 } } },
    // 6. Cockpit Look B (OTS Red Alarm): Left Wing Warning ("وفجأة إنذار الجناح الشمال ضرب")
    { t0: 13.4, t1: 15.5, camera: { move: 'push', from: { pos: [1.55, 1.88, 1.05], target: [-0.45, 1.45, -0.55], fov: 38 }, to: { pos: [1.45, 1.86, 0.85], target: [-0.50, 1.45, -0.55], fov: 36 } } },
    // 7. Cockpit Look B (Close): Closing Pump Switch ("الطيارين افتكروها طلمبة بايظة فقفلوها")
    { t0: 15.5, t1: 18.0, camera: { move: 'push', from: { pos: [-0.25, 1.68, -2.75], target: [-0.72, 1.42, 0.15], fov: 34 }, to: { pos: [-0.28, 1.64, -2.45], target: [-0.72, 1.42, 0.15], fov: 32 } } },
    // 8. Cockpit Look B (Reverse OTS): Second Engine Dies ("دقايق والإنذار التاني ضرب، المحرك التاني سكت")
    { t0: 18.0, t1: 21.0, camera: { move: 'push', from: { pos: [-1.55, 1.88, 1.05], target: [0.45, 1.45, -0.55], fov: 38 }, to: { pos: [-1.45, 1.86, 0.85], target: [0.50, 1.45, -0.55], fov: 36 } } },
    // 9. Cockpit Look B (Pitch Dark Power Out): Screens Dead & Manual ("الشاشات سحبت والكتالوج...")
    { t0: 21.0, t1: 24.6, camera: { move: 'push', from: { pos: [0.35, 1.92, -3.55], target: [0.15, 1.48, 0.25], fov: 38 }, to: { pos: [0.45, 1.88, -3.20], target: [0.25, 1.48, 0.25], fov: 36 } } },
    // 10. Cockpit Look C (Warm Amber Side Light): Glider Captain ("الكابتن كان طيار شراعيات قديم والمطار بعيد")
    { t0: 24.6, t1: 27.3, camera: { move: 'push', from: { pos: [-1.15, 1.72, -2.65], target: [-0.78, 1.52, 0.25], fov: 30 }, to: { pos: [-1.05, 1.70, -2.40], target: [-0.78, 1.52, 0.25], fov: 28 } } },
    // 11. Cockpit Look C: Copilot Remembers Gimli ("والمساعد افتكر قاعدة جيملي القديمة")
    { t0: 27.3, t1: 29.7, camera: { move: 'push', from: { pos: [1.15, 1.72, -2.65], target: [0.78, 1.52, 0.25], fov: 32 }, to: { pos: [1.05, 1.70, -2.40], target: [0.78, 1.52, 0.25], fov: 30 } } },
    // 12. Gimli Drag Strip Wide ("بس يا فرحة ما تمت: القاعدة بقت حلبة سباق")
    { t0: 29.7, t1: 32.3, camera: { move: 'push', from: { pos: [120.2, 2.1, 11.5], target: [120.0, 2.3, -4.0], fov: 44 }, to: { pos: [120.0, 2.0, 10.2], target: [120.0, 2.5, -5.5], fov: 42 } } },
    // 13. Kids & Race Cars Shock ("عيال وعربيات في كل حتة")
    { t0: 32.3, t1: 34.2, camera: { move: 'push', from: { pos: [119.5, 1.65, 6.8], target: [119.2, 1.55, 2.0], fov: 36 }, to: { pos: [119.2, 1.60, 5.8], target: [118.6, 1.55, 2.6], fov: 34 } } },
    // 14. Cockpit Look D (Dutch Angle + Golden Sunset): High & Gear Stuck ("الطيارة عالية، العجلة معلقة، والوضع كارثي")
    { t0: 34.2, t1: 37.4, camera: { move: 'push', from: { pos: [0.15, 1.35, -3.25], target: [-0.35, 1.62, 0.25], fov: 36, roll: -12, shake: 0.3 }, to: { pos: [0.05, 1.38, -2.95], target: [-0.45, 1.62, 0.25], fov: 34, roll: -14, shake: 0.35 } } },
    // 15. Cockpit Look D (Steeper Dutch Angle): Sideslip Bank ("الكابتن ميل الجناح وعكس الدفة زي ما اتعلم في الشراعي")
    { t0: 37.4, t1: 40.5, camera: { move: 'push', from: { pos: [0.65, 1.32, -3.10], target: [-0.75, 1.58, 0.25], fov: 40, roll: -16, shake: 0.35 }, to: { pos: [0.55, 1.35, -2.80], target: [-0.78, 1.58, 0.25], fov: 38, roll: -18, shake: 0.4 } } },
    // 16. Gimli Steep Sideslip Descent ("الطيارة نزلت بسرعة")
    { t0: 40.5, t1: 42.0, camera: { move: 'push', from: { pos: [129.0, 2.6, 4.0], target: [120.0, 3.5, -14.0], fov: 42 }, to: { pos: [128.0, 2.2, 3.0], target: [120.0, 1.8, -11.0], fov: 40 } } },
    // 17. Touchdown & Nose Gear Collapse ("لمست الأرض، العجلة انهارت")
    { t0: 42.0, t1: 43.9, camera: { move: 'push', from: { pos: [126.5, 1.2, 4.5], target: [120.0, 0.9, -6.5], fov: 38 }, to: { pos: [125.8, 1.0, 3.8], target: [120.0, 0.8, -4.5], fov: 36 } } },
    // 18. Nose Scrape & Sparks Flying ("الشرار في كل مكان والمقدمة بتتحك في الأسفلت")
    { t0: 43.9, t1: 47.2, camera: { move: 'push', from: { pos: [126.8, 1.4, 6.8], target: [120.0, 0.8, -1.5], fov: 40 }, to: { pos: [125.4, 1.2, 5.6], target: [120.0, 0.7, 0.8], fov: 38 } } },
    // 19. Plane Stopped Safely ("سكتت الطيارة ومحدش مات")
    { t0: 47.2, t1: 49.9, camera: { move: 'push', from: { pos: [124.0, 1.8, 8.5], target: [120.0, 1.2, -3.5], fov: 42 }, to: { pos: [123.5, 1.8, 7.8], target: [120.0, 1.2, -3.5], fov: 40 } } },
    // 20a. All 69 Safe ("69 بني آدم طلعوا سلام")
    { t0: 49.9, t1: 52.2, camera: { move: 'push', from: { pos: [120.0, 1.92, 9.8], target: [120.0, 1.62, 1.5], fov: 36 }, to: { pos: [120.0, 1.88, 9.0], target: [120.0, 1.62, 1.5], fov: 34 } } },
    // 20b. Flying Again Until 2008 ("والطيارة رجعت طارت تاني لحد 2008")
    { t0: 52.2, t1: 54.6, camera: { move: 'push', from: { pos: [188.5, 11.2, 2.0], target: [182.0, 11.8, -12.0], fov: 36 }, to: { pos: [187.0, 11.8, 0.5], target: [181.5, 12.2, -11.0], fov: 34 } } },
    // 21. Iconic Ending: KG != LB Fuel Slip + Flying 767 ("غلطة في وحدة قياس وقفت محركين في السما...")
    { t0: 54.6, t1: 60.4, camera: { move: 'push', from: { pos: [180.0, 12.2, 7.2], target: [180.0, 12.1, 2.2], fov: 44 }, to: { pos: [180.0, 12.2, 6.6], target: [180.0, 12.1, 2.2], fov: 42 } } },
  ],
  captions: 'words',
};
