// Gimli Glider (Air Canada Flight 143, 1983) — 18-shot Ricks-paced Arabic Short (1-word captions)
const F = (t, eyes, brow, mouth, react = false, x = {}) => ({ t, eyes, brow, mouth, react, ...x });

const POST = {
  quality: 'preview',
  maxBlur: 10,
  blend: 0.10,
  zones: {
    sky:      [0, 0],
    montreal: [400, 0],
    cockpit:  [0, 400],
    gimli:    [-400, 0],
  },
  places: {
    sky: {
      air: { density: 0.0014, start: [20, 120], far: 300, heightK: 0.6, heightFall: 0.05, floor: -30, color: [0.35, 0.45, 0.65], lights: 0.10, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.28, thr: 0.84 },
      grade: { gamma: 0.98, contrast: 1.12, saturation: 0.98, gr: 0.99, gb: 1.03, vignette: Math.PI / 5.4 },
    },
    montreal: {
      air: { density: 0.0014, start: [16, 100], far: 220, heightK: 0.8, heightFall: 0.10, floor: 0, color: [0.38, 0.44, 0.54], lights: 0.10, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.24, thr: 0.86 },
      grade: { gamma: 0.96, contrast: 1.12, saturation: 0.98, gr: 0.98, gb: 1.02, vignette: Math.PI / 5.4 },
    },
    cockpit: {
      air: { density: 0.0014, start: [4, 30], far: 80, heightK: 0.6, heightFall: 0.1, floor: 0, color: [0.12, 0.16, 0.26], lights: 0.18, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.36, thr: 0.80 },
      grade: { gamma: 0.96, contrast: 1.14, saturation: 1.00, gr: 1.01, gb: 1.02, vignette: Math.PI / 4.8 },
    },
    gimli: {
      air: { density: 0.0014, start: [16, 100], far: 240, heightK: 0.8, heightFall: 0.10, floor: 0, color: [0.46, 0.38, 0.30], lights: 0.12, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.36, thr: 0.80 },
      grade: { gamma: 0.96, contrast: 1.14, saturation: 1.02, gr: 1.02, gb: 0.98, vignette: Math.PI / 5.2 },
    },
  },
  shade: {
    zones: {
      sky:      [0, 0],
      montreal: [400, 0],
      cockpit:  [0, 400],
      gimli:    [-400, 0],
    },
    places: {
      sky:      { exposure: 1.12, sat: 0.98, keyTint: [1.04, 0.96, 0.88], hard: 0.38, front: 0.18, rim: 1.30, rimFill: 0.48, low: 0.68, chest: 0.22, floor: [0.68, 0.72, 0.82], keyMin: [0.90, 0.92, 0.98], aerial: { color: [0.55, 0.64, 0.84], density: 0.004, max: 0.14 }, metal: { spec: 1.80, env: 0.82, sky: [0.85, 0.90, 1.0], ground: [0.28, 0.34, 0.44] } },
      montreal: { exposure: 1.14, sat: 0.98, keyTint: [1.02, 0.98, 0.94], hard: 0.36, front: 0.20, rim: 1.25, rimFill: 0.46, low: 0.68, chest: 0.22, floor: [0.70, 0.74, 0.80], keyMin: [0.90, 0.92, 0.96], aerial: { color: [0.58, 0.66, 0.78], density: 0.004, max: 0.12 }, metal: { spec: 1.70, env: 0.72, sky: [0.88, 0.92, 1.0], ground: [0.26, 0.28, 0.32] } },
      cockpit:  { exposure: 1.08, sat: 0.98, keyTint: [0.94, 0.96, 1.06], hard: 0.42, front: 0.18, rim: 1.35, rimFill: 0.48, low: 0.72, chest: 0.24, floor: [0.48, 0.54, 0.66], keyMin: [0.84, 0.88, 0.96], aerial: { color: [0.24, 0.30, 0.46], density: 0.004, max: 0.10 }, metal: { spec: 1.65, env: 0.68, sky: [0.50, 0.68, 1.0], ground: [0.20, 0.16, 0.18] } },
      gimli:    { exposure: 1.14, sat: 1.02, keyTint: [1.06, 0.95, 0.84], hard: 0.40, front: 0.18, rim: 1.32, rimFill: 0.46, low: 0.70, chest: 0.22, floor: [0.76, 0.68, 0.60], keyMin: [0.92, 0.88, 0.80], aerial: { color: [0.78, 0.58, 0.46], density: 0.004, max: 0.14 }, metal: { spec: 1.70, env: 0.72, sky: [1.0, 0.80, 0.54], ground: [0.26, 0.20, 0.18] } },
    },
  },
};

export default {
  _doc: 'Gimli Glider (Air Canada 143, 1983) — 18-shot Ricks-paced Arabic Short',
  fps: 30,
  size: [1080, 1920],
  duration: 60.0,
  endHold: 0.2,
  tail: 0.2,
  world: { set: 'own', setOpts: { post: POST } },
  cast: {
    fueler:  { spec: 'cast/fueler.json',  at: [400.85, 1.4],  ry: -28 },
    captain: { spec: 'cast/captain.json', at: [-0.58, 399.9], ry: 8 },
    copilot: { spec: 'cast/copilot.json', at: [0.58, 399.9],  ry: -8 },
    racer:   { spec: 'cast/racer.json',   at: [-393.2, 3.0],  ry: -65 },
    kid:     { spec: 'cast/kid.json',     at: [-394.1, 4.5],  ry: -55 },
    teen:    { spec: 'cast/teen.json',    at: [-406.5, 2.0],  ry: 65 },
  },
  voice: {
    file: 'voice/clean.wav',
    words: 'voice/words.json',
    lines: [{"who": null, "text": "المحركين"}, {"who": null, "text": "وقفوا"}, {"who": null, "text": "والطيارة"}, {"who": null, "text": "على"}, {"who": null, "text": "ارتفاع"}, {"who": null, "text": "12"}, {"who": null, "text": "كيلو،"}, {"who": null, "text": "69"}, {"who": null, "text": "روح"}, {"who": null, "text": "في"}, {"who": null, "text": "كفة"}, {"who": null, "text": "وسنة"}, {"who": null, "text": "83"}, {"who": null, "text": "في"}, {"who": null, "text": "كفة"}, {"who": null, "text": "تانية."}, {"who": null, "text": "بوينج"}, {"who": null, "text": "جديدة"}, {"who": null, "text": "طالعة"}, {"who": null, "text": "من"}, {"who": null, "text": "مونتريال،"}, {"who": null, "text": "أول"}, {"who": null, "text": "طيارة"}, {"who": null, "text": "تحسب"}, {"who": null, "text": "الوقود"}, {"who": null, "text": "بالكيلو،"}, {"who": null, "text": "والأرض"}, {"who": null, "text": "شحنتها"}, {"who": null, "text": "بالرطل،"}, {"who": null, "text": "نص"}, {"who": null, "text": "الوقود"}, {"who": null, "text": "طار"}, {"who": null, "text": "في"}, {"who": null, "text": "الهوا."}, {"who": null, "text": "وفجأة"}, {"who": null, "text": "إنذار"}, {"who": null, "text": "الجناح"}, {"who": null, "text": "الشمال"}, {"who": null, "text": "ضرب،"}, {"who": null, "text": "الطيارين"}, {"who": null, "text": "افتكروها"}, {"who": null, "text": "طلمبة"}, {"who": null, "text": "بايظة"}, {"who": null, "text": "فقفلوها."}, {"who": null, "text": "دقايق"}, {"who": null, "text": "والإنذار"}, {"who": null, "text": "التاني"}, {"who": null, "text": "ضرب،"}, {"who": null, "text": "المحرك"}, {"who": null, "text": "التاني"}, {"who": null, "text": "سكت،"}, {"who": null, "text": "الشاشات"}, {"who": null, "text": "سحبت"}, {"who": null, "text": "والكتالوج"}, {"who": null, "text": "مفيش"}, {"who": null, "text": "فيه"}, {"who": null, "text": "حل"}, {"who": null, "text": "لمصيبة"}, {"who": null, "text": "زي"}, {"who": null, "text": "دي."}, {"who": null, "text": "الكابتن"}, {"who": null, "text": "كان"}, {"who": null, "text": "طيار"}, {"who": null, "text": "شراعيات"}, {"who": null, "text": "قديم"}, {"who": null, "text": "والمطار"}, {"who": null, "text": "بعيد،"}, {"who": null, "text": "والمساعد"}, {"who": null, "text": "افتكر"}, {"who": null, "text": "قاعدة"}, {"who": null, "text": "جيملي"}, {"who": null, "text": "القديمة،"}, {"who": null, "text": "بس"}, {"who": null, "text": "يا"}, {"who": null, "text": "فرحة"}, {"who": null, "text": "ما"}, {"who": null, "text": "تمت:"}, {"who": null, "text": "القاعدة"}, {"who": null, "text": "بقت"}, {"who": null, "text": "حلبة"}, {"who": null, "text": "سباق،"}, {"who": null, "text": "عيال"}, {"who": null, "text": "وعربيات"}, {"who": null, "text": "في"}, {"who": null, "text": "كل"}, {"who": null, "text": "حتة."}, {"who": null, "text": "الطيارة"}, {"who": null, "text": "عالية،"}, {"who": null, "text": "العجلة"}, {"who": null, "text": "معلقة،"}, {"who": null, "text": "والوضع"}, {"who": null, "text": "كارثي."}, {"who": null, "text": "الكابتن"}, {"who": null, "text": "ميل"}, {"who": null, "text": "الجناح"}, {"who": null, "text": "وعكس"}, {"who": null, "text": "الدفة"}, {"who": null, "text": "زي"}, {"who": null, "text": "ما"}, {"who": null, "text": "اتعلم"}, {"who": null, "text": "في"}, {"who": null, "text": "الشراعي،"}, {"who": null, "text": "الطيارة"}, {"who": null, "text": "نزلت"}, {"who": null, "text": "بسرعة،"}, {"who": null, "text": "لمست"}, {"who": null, "text": "الأرض،"}, {"who": null, "text": "العجلة"}, {"who": null, "text": "انهارت،"}, {"who": null, "text": "الشرار"}, {"who": null, "text": "في"}, {"who": null, "text": "كل"}, {"who": null, "text": "مكان"}, {"who": null, "text": "والمقدمة"}, {"who": null, "text": "بتتحك"}, {"who": null, "text": "في"}, {"who": null, "text": "الأسفلت."}, {"who": null, "text": "سكتت"}, {"who": null, "text": "الطيارة"}, {"who": null, "text": "ومحدش"}, {"who": null, "text": "مات."}, {"who": null, "text": "69"}, {"who": null, "text": "بني"}, {"who": null, "text": "آدم"}, {"who": null, "text": "طلعوا"}, {"who": null, "text": "سلام،"}, {"who": null, "text": "والطيارة"}, {"who": null, "text": "رجعت"}, {"who": null, "text": "طارت"}, {"who": null, "text": "تاني"}, {"who": null, "text": "لحد"}, {"who": null, "text": "2008."}, {"who": null, "text": "غلطة"}, {"who": null, "text": "في"}, {"who": null, "text": "وحدة"}, {"who": null, "text": "قياس"}, {"who": null, "text": "وقفت"}, {"who": null, "text": "محركين"}, {"who": null, "text": "في"}, {"who": null, "text": "السما"}, {"who": null, "text": "وكتبت"}, {"who": null, "text": "قصة"}, {"who": null, "text": "من"}, {"who": null, "text": "أغرب"}, {"who": null, "text": "قصص"}, {"who": null, "text": "الطيران."}],
  },
  props: [
    { id: 'manual', kind: 'book', owner: 'copilot', in: 'hand:R', open: 1 },
    { id: 'slip_note', kind: 'letter', owner: 'fueler', in: 'hand:L' },
  ],
  acts: {
    fueler: {
      face: [
        F(5.8, 'open', 'knit', 'flat'),
        F(8.6, 'wide', 'up', 'o'),
      ],
      look: [
        { t: 5.8, at: [399.1, 2.6, 1.2] },
        { t: 9.2, at: [400.3, 2.3, 6.0] },
      ],
      clips: [
        { clip: 'point', t0: 8.7, params: { side: 'R', dir: [-0.8, 0.25, -0.1] }, hold: 2.0, out: 8 },
      ],
    },
    captain: {
      place: [
        { t: 46.85, at: [-400.85, 2.5], ry: 12 },
      ],
      face: [
        F(13.2, 'wide', 'up', 'o'),
        F(15.6, 'smug', 'knit', 'tight'),
        F(17.9, 'wide', 'worried', 'grid'),
        F(21.2, 'pinpoint', 'worried', 'o'),
        F(24.5, 'stare', 'knit', 'tight'),
        F(46.9, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      look: [
        { t: 13.2, at: [-0.75, 1.0, 401.0] },
        { t: 15.6, at: [0.0, 1.5, 403.0] },
        { t: 17.9, at: [0.75, 1.0, 401.0] },
        { t: 24.5, at: [0.0, 1.6, 406.0] },
        { t: 46.9, at: [-399.8, 2.0, 11.0] },
      ],
      clips: [
        { clip: 'point', t0: 15.7, params: { side: 'L', dir: [-0.3, -0.25, 0.85] }, hold: 1.4, out: 6 },
      ],
    },
    copilot: {
      place: [
        { t: 46.85, at: [-399.15, 2.5], ry: -12 },
      ],
      face: [
        F(13.2, 'wide', 'up', 'o'),
        F(17.9, 'wide', 'worried', 'o'),
        F(21.2, 'wince', 'worried', 'grid'),
        F(27.0, 'open', 'up', 'smile'),
        F(46.9, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      look: [
        { t: 13.2, at: [-0.75, 1.0, 401.0] },
        { t: 21.2, at: [0.5, 1.25, 400.5] },
        { t: 27.0, at: [-0.58, 1.6, 399.9] },
        { t: 46.9, at: [-399.8, 2.0, 11.0] },
      ],
      clips: [
        { clip: 'point', t0: 27.2, params: { side: 'L', dir: [-0.85, 0.15, 0.2] }, hold: 1.8, out: 8 },
      ],
    },
    kid: {
      face: [
        F(29.5, 'wide', 'up', 'o'),
        F(42.0, 'wide', 'up', 'o', 'recoil'),
      ],
      look: [
        { t: 29.5, at: [-400.0, 14.0, -55.0] },
        { t: 41.0, at: [-400.0, 2.0, -4.0] },
      ],
      clips: [
        { clip: 'point', t0: 30.0, params: { side: 'R', dir: [-0.4, 0.45, -0.8] }, hold: 2.5, out: 8 },
        { clip: 'react', t0: 42.2, params: { kind: 'recoil', deg: 18, hold: 40, back: 12 } },
      ],
    },
    racer: {
      face: [
        F(29.5, 'open', 'up', 'flat'),
        F(42.0, 'wide', 'worried', 'o', 'recoil'),
      ],
      look: [
        { t: 29.5, at: [-400.0, 14.0, -55.0] },
        { t: 41.0, at: [-400.0, 2.0, -4.0] },
      ],
      clips: [
        { clip: 'react', t0: 42.3, params: { kind: 'recoil', deg: 16, hold: 40, back: 12 } },
      ],
    },
    teen: {
      face: [ F(29.5, 'wide', 'up', 'o') ],
      look: [
        { t: 29.5, at: [-400.0, 14.0, -55.0] },
        { t: 41.0, at: [-400.0, 2.0, -4.0] },
      ],
    },
  },
  shots: [
    { t0: 0.0,  t1: 2.6,  camera: { move: 'push', from: { pos: [18.5, 4.8, 26.0], target: [0, 0, -1], fov: 36 }, to: { pos: [16.5, 4.2, 23.0], target: [0, 0, -1], fov: 36 } } },
    { t0: 2.6,  t1: 5.8,  camera: { move: 'push', roll: 3, from: { pos: [-15.5, -2.5, 22.0], target: [0, 0, 0], fov: 34 }, to: { pos: [-13.5, -2.0, 19.5], target: [0, 0, 0], fov: 34 } } },
    { t0: 5.8,  t1: 8.5,  camera: { move: 'push', from: { pos: [401.9, 2.1, 11.0], target: [399.4, 1.85, 0.0], fov: 34 }, to: { pos: [401.5, 2.05, 9.6], target: [399.4, 1.85, 0.0], fov: 34 } } },
    { t0: 8.5,  t1: 11.2, camera: { move: 'push', from: { pos: [400.15, 2.55, 13.4], target: [399.45, 2.35, 1.4], fov: 36 }, to: { pos: [400.00, 2.55, 12.2], target: [399.45, 2.35, 1.4], fov: 36 } } },
    { t0: 11.2, t1: 13.2, camera: { move: 'push', from: { pos: [11.5, -2.2, 19.0], target: [0, 0.8, 0], fov: 34 }, to: { pos: [9.8, -1.2, 16.5], target: [0, 0.9, 0], fov: 34 } } },
    { t0: 13.2, t1: 15.5, camera: { move: 'push', from: { pos: [0.0, 1.75, 407.8], target: [0, 1.46, 400.0], fov: 32 }, to: { pos: [0.0, 1.72, 407.0], target: [0, 1.46, 400.0], fov: 32 } } },
    { t0: 15.5, t1: 17.8, camera: { move: 'push', from: { pos: [-0.25, 1.70, 405.2], target: [-0.58, 1.56, 399.9], fov: 26 }, to: { pos: [-0.35, 1.68, 404.5], target: [-0.58, 1.56, 399.9], fov: 26 } } },
    { t0: 17.8, t1: 21.0, camera: { move: 'push', roll: -4, from: { pos: [0.35, 1.75, 407.6], target: [0, 1.46, 400.0], fov: 32 }, to: { pos: [0.20, 1.72, 406.8], target: [0, 1.46, 400.0], fov: 32 } } },
    { t0: 21.0, t1: 24.4, camera: { move: 'push', from: { pos: [0.45, 1.64, 405.5], target: [0.30, 1.38, 400.2], fov: 28 }, to: { pos: [0.55, 1.60, 404.6], target: [0.30, 1.38, 400.2], fov: 28 } } },
    { t0: 24.4, t1: 27.0, camera: { move: 'push', from: { pos: [-0.25, 1.68, 404.8], target: [-0.58, 1.56, 399.9], fov: 25 }, to: { pos: [-0.35, 1.66, 404.1], target: [-0.58, 1.56, 399.9], fov: 25 } } },
    { t0: 27.0, t1: 29.5, camera: { move: 'push', from: { pos: [0.25, 1.68, 404.8], target: [0.58, 1.56, 399.9], fov: 25 }, to: { pos: [0.35, 1.66, 404.1], target: [0.58, 1.56, 399.9], fov: 25 } } },
    { t0: 29.5, t1: 34.0, camera: { move: 'push', from: { pos: [-397.2, 1.85, 16.5], target: [-396.8, 1.85, 1.0], fov: 34 }, to: { pos: [-397.6, 1.80, 14.8], target: [-396.8, 1.85, 1.0], fov: 34 } } },
    { t0: 34.0, t1: 37.5, camera: { move: 'push', roll: 2, from: { pos: [6.5, -2.6, 14.0], target: [0, 0.5, 2.2], fov: 32 }, to: { pos: [5.5, -2.2, 12.2], target: [0, 0.5, 2.2], fov: 32 } } },
    { t0: 37.5, t1: 40.5, camera: { move: 'push', from: { pos: [14.5, 2.2, 17.5], target: [0, 0.2, 0], fov: 34 }, to: { pos: [12.5, 1.4, 15.0], target: [0, 0.2, 0], fov: 34 } } },
    { t0: 40.5, t1: 46.8, camera: { move: 'push', from: { pos: [-396.2, 2.9, 27.5], target: [-396.8, 1.55, 1.0], fov: 40 }, to: { pos: [-396.6, 2.7, 25.0], target: [-396.8, 1.55, 1.0], fov: 40 } } },
    { t0: 46.8, t1: 50.6, camera: { move: 'push', from: { pos: [-399.6, 2.05, 11.8], target: [-400.0, 1.90, 2.0], fov: 30 }, to: { pos: [-399.8, 1.98, 10.2], target: [-400.0, 1.90, 2.0], fov: 30 } } },
    { t0: 50.6, t1: 54.5, camera: { move: 'push', from: { pos: [-12.5, 1.6, 19.0], target: [0, 0.4, 0], fov: 32 }, to: { pos: [-10.5, 1.8, 16.5], target: [0, 0.4, 0], fov: 32 } } },
    { t0: 54.5, t1: 60.0, camera: { move: 'push', from: { pos: [3.5, 2.5, 15.0], target: [0.9, 2.1, 1.5], fov: 32 }, to: { pos: [2.6, 2.7, 12.8], target: [0.9, 2.1, 1.5], fov: 32 } } },
  ],
  captions: 'words',
};
