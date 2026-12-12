// Gimli Glider (Air Canada Flight 143, 1983) — 31-shot Final Map (Bean Cast + 1-word captions)
const F = (t, eyes, brow, mouth, react = false, x = {}) => ({ t, eyes, brow, mouth, react, ...x });

const POST = {
  quality: 'preview',
  maxBlur: 10,
  blend: 0.10,
  zones: {
    sky:      [0, 0],
    scale:    [-400, -400],
    montreal: [400, 0],
    cockpit:  [0, 400],
    glider:   [0, -400],
    gimli:    [-400, 0],
  },
  places: {
    sky: {
      air: { density: 0.0014, start: [20, 120], far: 300, heightK: 0.6, heightFall: 0.05, floor: -30, color: [0.35, 0.45, 0.65], lights: 0.10, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.12, thr: 0.92 },
      grade: { gamma: 0.98, contrast: 1.12, saturation: 0.98, gr: 0.99, gb: 1.03, vignette: Math.PI / 5.4 },
    },
    scale: {
      air: { density: 0.0020, start: [8, 50], far: 120, heightK: 0.6, heightFall: 0.1, floor: 0, color: [0.10, 0.14, 0.22], lights: 0.12, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.12, thr: 0.92 },
      grade: { gamma: 0.96, contrast: 1.15, saturation: 1.02, gr: 1.00, gb: 1.04, vignette: Math.PI / 4.8 },
    },
    montreal: {
      air: { density: 0.0014, start: [16, 100], far: 220, heightK: 0.8, heightFall: 0.10, floor: 0, color: [0.38, 0.44, 0.54], lights: 0.10, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.12, thr: 0.92 },
      grade: { gamma: 0.96, contrast: 1.12, saturation: 0.98, gr: 0.98, gb: 1.02, vignette: Math.PI / 5.4 },
    },
    cockpit: {
      air: { density: 0.0014, start: [4, 30], far: 80, heightK: 0.6, heightFall: 0.1, floor: 0, color: [0.12, 0.16, 0.26], lights: 0.18, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.12, thr: 0.92 },
      grade: { gamma: 0.96, contrast: 1.14, saturation: 1.00, gr: 1.01, gb: 1.02, vignette: Math.PI / 4.8 },
    },
    glider: {
      air: { density: 0.0012, start: [20, 120], far: 280, heightK: 0.6, heightFall: 0.06, floor: -10, color: [0.48, 0.68, 0.90], lights: 0.10, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.12, thr: 0.92 },
      grade: { gamma: 0.98, contrast: 1.08, saturation: 1.06, gr: 1.02, gb: 0.98, vignette: Math.PI / 5.6 },
    },
    gimli: {
      air: { density: 0.0014, start: [16, 100], far: 240, heightK: 0.8, heightFall: 0.10, floor: 0, color: [0.46, 0.38, 0.30], lights: 0.12, g: 0.5 },
      dof: { aperture: 512, nearK: 0.0, dead: 20.0 },
      bloom: { k: 0.12, thr: 0.92 },
      grade: { gamma: 0.96, contrast: 1.14, saturation: 1.02, gr: 1.02, gb: 0.98, vignette: Math.PI / 5.2 },
    },
  },
  shade: {
    zones: {
      sky:      [0, 0],
      scale:    [-400, -400],
      montreal: [400, 0],
      cockpit:  [0, 400],
      glider:   [0, -400],
      gimli:    [-400, 0],
    },
    places: {
      sky:      { exposure: 1.10, sat: 0.98, keyTint: [1.02, 0.96, 0.84], hard: 0.44, front: 0.14, rim: 1.20, rimFill: 0.42, low: 0.68, chest: 0.22, floor: [0.46, 0.56, 0.72], keyMin: [0.84, 0.88, 0.94], aerial: { color: [0.61, 0.77, 0.93], density: 0.0014, max: 0.14 }, metal: { spec: 1.80, env: 0.82, sky: [0.85, 0.90, 1.0], ground: [0.28, 0.34, 0.44] } },
      scale:    { exposure: 1.10, sat: 1.02, keyTint: [1.05, 0.86, 0.62], hard: 0.46, front: 0.14, rim: 1.25, rimFill: 0.40, low: 0.65, chest: 0.22, floor: [0.36, 0.38, 0.48], keyMin: [0.80, 0.78, 0.76], aerial: { color: [0.17, 0.16, 0.22], density: 0.0022, max: 0.12 }, metal: { spec: 1.75, env: 0.78, sky: [0.85, 0.90, 1.0], ground: [0.22, 0.26, 0.34] } },
      montreal: { exposure: 1.12, sat: 0.98, keyTint: [1.02, 0.97, 0.88], hard: 0.44, front: 0.14, rim: 1.22, rimFill: 0.42, low: 0.68, chest: 0.22, floor: [0.52, 0.58, 0.66], keyMin: [0.84, 0.88, 0.92], aerial: { color: [0.66, 0.72, 0.80], density: 0.0012, max: 0.12 }, metal: { spec: 1.70, env: 0.72, sky: [0.88, 0.92, 1.0], ground: [0.26, 0.28, 0.32] } },
      cockpit:  { exposure: 1.06, sat: 0.98, keyTint: [1.00, 0.94, 0.84], hard: 0.44, front: 0.14, rim: 1.30, rimFill: 0.44, low: 0.72, chest: 0.24, floor: [0.38, 0.44, 0.56], keyMin: [0.80, 0.84, 0.92], aerial: { color: [0.17, 0.22, 0.31], density: 0.0030, max: 0.10 }, metal: { spec: 1.65, env: 0.68, sky: [0.50, 0.68, 1.0], ground: [0.20, 0.16, 0.18] } },
      glider:   { exposure: 1.14, sat: 1.06, keyTint: [1.04, 0.95, 0.80], hard: 0.42, front: 0.16, rim: 1.24, rimFill: 0.42, low: 0.66, chest: 0.22, floor: [0.56, 0.68, 0.58], keyMin: [0.86, 0.90, 0.94], aerial: { color: [0.66, 0.83, 0.96], density: 0.0012, max: 0.10 }, metal: { spec: 1.60, env: 0.70, sky: [0.88, 0.94, 1.0], ground: [0.30, 0.42, 0.28] } },
      gimli:    { exposure: 1.12, sat: 1.02, keyTint: [1.06, 0.86, 0.64], hard: 0.46, front: 0.14, rim: 1.28, rimFill: 0.44, low: 0.70, chest: 0.22, floor: [0.60, 0.52, 0.46], keyMin: [0.88, 0.80, 0.72], aerial: { color: [0.77, 0.55, 0.49], density: 0.0014, max: 0.14 }, metal: { spec: 1.70, env: 0.72, sky: [1.0, 0.80, 0.54], ground: [0.26, 0.20, 0.18] } },
    },
  },
};

export default {
  _doc: 'Gimli Glider (Air Canada 143, 1983) — 31-shot Final Map (Bean Cast)',
  fps: 30,
  size: [1080, 1920],
  duration: 60.0,
  endHold: 0.2,
  tail: 0.2,
  endFrame: false,
  lowCams: false,
  world: { set: 'own', setOpts: { post: POST } },
  cast: {
    captain: { spec: 'cast/captain.json', at: [-0.58, 399.9], ry: 8 },
    copilot: { spec: 'cast/copilot.json', at: [397.8, 5.8],  ry: 24 },
    fueler:  { spec: 'cast/fueler.json',  at: [402.4, 3.5],  ry: -25 },
    kid:     { spec: 'cast/kid.json',     at: [-1.10, 404.2], ry: 18 },
    teen:    { spec: 'cast/teen.json',    at: [1.10, 404.2],  ry: -18 },
    racer:   { spec: 'cast/racer.json',   at: [-1.10, 405.8], ry: 12 },
  },
  voice: {
    file: 'voice/clean.wav',
    words: 'voice/words.json',
    lines: [{"who": null, "text": "المحركين"}, {"who": null, "text": "وقفوا"}, {"who": null, "text": "والطيارة"}, {"who": null, "text": "على"}, {"who": null, "text": "ارتفاع"}, {"who": null, "text": "12"}, {"who": null, "text": "كيلو،"}, {"who": null, "text": "69"}, {"who": null, "text": "روح"}, {"who": null, "text": "في"}, {"who": null, "text": "كفة"}, {"who": null, "text": "وسنة"}, {"who": null, "text": "83"}, {"who": null, "text": "في"}, {"who": null, "text": "كفة"}, {"who": null, "text": "تانية."}, {"who": null, "text": "بوينج"}, {"who": null, "text": "جديدة"}, {"who": null, "text": "طالعة"}, {"who": null, "text": "من"}, {"who": null, "text": "مونتريال،"}, {"who": null, "text": "أول"}, {"who": null, "text": "طيارة"}, {"who": null, "text": "تحسب"}, {"who": null, "text": "الوقود"}, {"who": null, "text": "بالكيلو،"}, {"who": null, "text": "والأرض"}, {"who": null, "text": "شحنتها"}, {"who": null, "text": "بالرطل،"}, {"who": null, "text": "نص"}, {"who": null, "text": "الوقود"}, {"who": null, "text": "طار"}, {"who": null, "text": "في"}, {"who": null, "text": "الهوا."}, {"who": null, "text": "وفجأة"}, {"who": null, "text": "إنذار"}, {"who": null, "text": "الجناح"}, {"who": null, "text": "الشمال"}, {"who": null, "text": "ضرب،"}, {"who": null, "text": "الطيارين"}, {"who": null, "text": "افتكروها"}, {"who": null, "text": "طلمبة"}, {"who": null, "text": "بايظة"}, {"who": null, "text": "فقفلوها."}, {"who": null, "text": "دقايق"}, {"who": null, "text": "والإنذار"}, {"who": null, "text": "التاني"}, {"who": null, "text": "ضرب،"}, {"who": null, "text": "المحرك"}, {"who": null, "text": "التاني"}, {"who": null, "text": "سكت،"}, {"who": null, "text": "الشاشات"}, {"who": null, "text": "سحبت"}, {"who": null, "text": "والكتالوج"}, {"who": null, "text": "مفيش"}, {"who": null, "text": "فيه"}, {"who": null, "text": "حل"}, {"who": null, "text": "لمصيبة"}, {"who": null, "text": "زي"}, {"who": null, "text": "دي."}, {"who": null, "text": "الكابتن"}, {"who": null, "text": "كان"}, {"who": null, "text": "طيار"}, {"who": null, "text": "شراعيات"}, {"who": null, "text": "قديم"}, {"who": null, "text": "والمطار"}, {"who": null, "text": "بعيد،"}, {"who": null, "text": "والمساعد"}, {"who": null, "text": "افتكر"}, {"who": null, "text": "قاعدة"}, {"who": null, "text": "جيملي"}, {"who": null, "text": "القديمة،"}, {"who": null, "text": "بس"}, {"who": null, "text": "يا"}, {"who": null, "text": "فرحة"}, {"who": null, "text": "ما"}, {"who": null, "text": "تمت:"}, {"who": null, "text": "القاعدة"}, {"who": null, "text": "بقت"}, {"who": null, "text": "حلبة"}, {"who": null, "text": "سباق،"}, {"who": null, "text": "عيال"}, {"who": null, "text": "وعربيات"}, {"who": null, "text": "في"}, {"who": null, "text": "كل"}, {"who": null, "text": "حتة."}, {"who": null, "text": "الطيارة"}, {"who": null, "text": "عالية،"}, {"who": null, "text": "العجلة"}, {"who": null, "text": "معلقة،"}, {"who": null, "text": "والوضع"}, {"who": null, "text": "كارثي."}, {"who": null, "text": "الكابتن"}, {"who": null, "text": "ميل"}, {"who": null, "text": "الجناح"}, {"who": null, "text": "وعكس"}, {"who": null, "text": "الدفة"}, {"who": null, "text": "زي"}, {"who": null, "text": "ما"}, {"who": null, "text": "اتعلم"}, {"who": null, "text": "في"}, {"who": null, "text": "الشراعي،"}, {"who": null, "text": "الطيارة"}, {"who": null, "text": "نزلت"}, {"who": null, "text": "بسرعة،"}, {"who": null, "text": "لمست"}, {"who": null, "text": "الأرض،"}, {"who": null, "text": "العجلة"}, {"who": null, "text": "انهارت،"}, {"who": null, "text": "الشرار"}, {"who": null, "text": "في"}, {"who": null, "text": "كل"}, {"who": null, "text": "مكان"}, {"who": null, "text": "والمقدمة"}, {"who": null, "text": "بتتحك"}, {"who": null, "text": "في"}, {"who": null, "text": "الأسفلت."}, {"who": null, "text": "سكتت"}, {"who": null, "text": "الطيارة"}, {"who": null, "text": "ومحدش"}, {"who": null, "text": "مات."}, {"who": null, "text": "69"}, {"who": null, "text": "بني"}, {"who": null, "text": "آدم"}, {"who": null, "text": "طلعوا"}, {"who": null, "text": "سلام،"}, {"who": null, "text": "والطيارة"}, {"who": null, "text": "رجعت"}, {"who": null, "text": "طارت"}, {"who": null, "text": "تاني"}, {"who": null, "text": "لحد"}, {"who": null, "text": "2008."}, {"who": null, "text": "غلطة"}, {"who": null, "text": "في"}, {"who": null, "text": "وحدة"}, {"who": null, "text": "قياس"}, {"who": null, "text": "وقفت"}, {"who": null, "text": "محركين"}, {"who": null, "text": "في"}, {"who": null, "text": "السما"}, {"who": null, "text": "وكتبت"}, {"who": null, "text": "قصة"}, {"who": null, "text": "من"}, {"who": null, "text": "أغرب"}, {"who": null, "text": "قصص"}, {"who": null, "text": "الطيران."}],
  },
  acts: {
    captain: {
      place: [
        { t: 24.78, at: [0.0, -399.0], ry: 0 },
        { t: 26.59, at: [-0.58, 399.9], ry: 8 },
      ],
      face: [
        F(0.75, 'wide', 'worried', 'o', false, { fx: ['sweat'], hold: true }),
        F(13.55, 'wide', 'up', 'o', 'recoil'),
        F(15.14, 'smug', 'up', 'smile'),
        F(17.76, 'open', 'worried', 'flat'),
        F(21.31, 'wince', 'worried', 'grid'),
        F(24.78, 'arc', 'up', 'smile', false, { hold: true }),
        F(36.40, 'pinpoint', 'worried', 'grid', false, { fx: ['sweat'], hold: true }),
        F(37.73, 'stare', 'knit', 'tight'),
        F(49.03, 'closed', 'worried', 'flat', false, { fx: ['sweat'], hold: true }),
        F(57.75, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      look: [
        { t: 0.75, at: [0.0, 1.24, 399.5] },
        { t: 13.55, at: [-0.62, 1.56, 399.5] },
        { t: 15.14, at: [0.58, 1.56, 399.9] },
        { t: 21.31, at: [0.0, 0.90, 400.36] },
        { t: 36.40, at: [0.0, 1.4, 398.5] },
        { t: 49.03, at: [0.0, 1.2, 399.0] },
      ],
      clips: [
        { clip: 'brace',     t0: 0.75,  params: { side: 'L', eyes: 'wince' }, hold: 0.7, out: 4 },
        { clip: 'react',     t0: 13.60, params: { kind: 'recoil', deg: 14, hold: 20, back: 8 } },
        { clip: 'lean_over', t0: 15.20, params: { deg: 10 } },
        { clip: 'point',     t0: 15.40, params: { side: 'R', dir: [0.5, -0.35, -0.2] }, hold: 1.1, out: 6 },
        { clip: 'react',     t0: 17.80, params: { kind: 'jolt', deg: 12, hold: 18, back: 8 } },
        { clip: 'shake',     t0: 21.40, params: { side: 'R', count: 3, amp: 10 } },
        { clip: 'wave',      t0: 24.80, params: { side: 'R', hold: 1.3 }, out: 6 },
        { clip: 'brace',     t0: 36.45, params: { side: 'L', eyes: 'wince' }, hold: 1.2, out: 6 },
        { clip: 'lean_over', t0: 37.80, params: { deg: -18 } },
        { clip: 'react',     t0: 49.10, params: { kind: 'slump', deg: 12, hold: 24, back: 8 } },
      ],
    },
    copilot: {
      place: [
        { t: 13.55, at: [0.58, 399.9], ry: -8 },
      ],
      face: [
        F(7.71, 'arc', 'up', 'smile', false, { hold: true }),
        F(11.44, 'wide', 'worried', 'o'),
        F(13.55, 'wide', 'up', 'o', 'recoil'),
        F(15.14, 'smug', 'up', 'smile'),
        F(17.76, 'open', 'worried', 'flat'),
        F(21.31, 'wince', 'worried', 'grid', false, { fx: ['sweat'], hold: true }),
        F(27.43, 'wide', 'up', 'o', false, { hold: true }),
        F(29.85, 'wince', 'worried', 'flat'),
      ],
      look: [
        { t: 7.71, at: [395.5, 1.85, 6.0] },
        { t: 11.44, at: [400.0, 2.8, 12.0] },
        { t: 13.55, at: [-0.62, 1.56, 399.5] },
        { t: 15.14, at: [0.18, 1.00, 399.8] },
        { t: 21.31, at: [0.0, 0.90, 400.36] },
        { t: 27.43, at: [0.0, 1.8, 403.0] },
      ],
      clips: [
        { clip: 'point',     t0: 7.80,  params: { side: 'R', dir: [-0.7, 0.2, 0.1] }, hold: 1.1, out: 6 },
        { clip: 'shock_pop', t0: 11.50, params: { eyes: 'wide' } },
        { clip: 'react',     t0: 13.60, params: { kind: 'recoil', deg: 14, hold: 20, back: 8 } },
        { clip: 'point',     t0: 16.00, params: { side: 'L', dir: [-0.5, -0.45, -0.3] }, hold: 1.2, out: 6 },
        { clip: 'react',     t0: 17.80, params: { kind: 'jolt', deg: 12, hold: 18, back: 8 } },
        { clip: 'lean_over', t0: 21.40, params: { deg: 14 } },
        { clip: 'point',     t0: 27.50, params: { side: 'R', dir: [0.1, 0.4, 0.6] }, hold: 1.0, out: 6 },
        { clip: 'brace',     t0: 29.90, params: { side: 'R', eyes: 'wince' }, hold: 1.0, out: 6 },
      ],
    },
    fueler: {
      place: [
        { t: 5.88,  at: [402.4, 3.5], ry: -25 },
        { t: 52.10, at: [-396.5, 8.5], ry: -25 },
      ],
      walks: [
        { t0: 9.03, t1: 10.6, to: [406.0, 6.8], stride: 0.9 },
      ],
      face: [
        F(5.88, 'arc', 'up', 'smile', false, { hold: true }),
        F(9.03, 'open', 'up', 'smile', false, { hold: true }),
        F(52.10, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      clips: [
        { clip: 'wave',  t0: 6.00,  params: { side: 'R', hold: 1.5 }, out: 6 },
        { clip: 'point', t0: 10.20, params: { side: 'R', dir: [0, 0.7, 0.3] }, hold: 1.1, out: 6 },
        { clip: 'wave',  t0: 52.20, params: { side: 'R', hold: 2.2 }, out: 6 },
      ],
    },
    kid: {
      place: [
        { t: 2.07,  at: [-1.10, 404.2], ry: 18 },
        { t: 31.08, at: [-398.8, 3.2], ry: 0 },
        { t: 49.00, at: [-396.6, 7.2], ry: 25 },
        { t: 52.10, at: [-394.5, 9.2], ry: -15 },
      ],
      face: [
        F(2.07, 'wide', 'worried', 'o'),
        F(31.08, 'arc', 'up', 'smile', false, { hold: true }),
        F(34.35, 'wide', 'up', 'o'),
        F(40.65, 'wince', 'worried', 'grid'),
        F(45.44, 'wide', 'worried', 'o', 'recoil'),
        F(50.20, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      look: [
        { t: 34.35, at: [-400.0, 14.0, -30.0] },
        { t: 40.65, at: [-400.0, 2.0, -4.0] },
      ],
      clips: [
        { clip: 'brace', t0: 2.10,  params: { side: 'L', eyes: 'wince' }, hold: 1.2, out: 6 },
        { clip: 'wave',  t0: 31.20, params: { side: 'R', hold: 2.2 }, out: 6 },
        { clip: 'point', t0: 34.40, params: { side: 'R', dir: [-0.2, 0.7, -0.5] }, hold: 1.6, out: 6 },
        { clip: 'brace', t0: 40.70, params: { side: 'R', eyes: 'wince' }, hold: 1.8, out: 6 },
        { clip: 'react', t0: 45.50, params: { kind: 'recoil', deg: 24, hold: 30, back: 10 } },
        { clip: 'wave',  t0: 50.30, params: { side: 'R', hold: 1.8 }, out: 6 },
        { clip: 'wave',  t0: 52.20, params: { side: 'L', hold: 2.0 }, out: 6 },
      ],
    },
    teen: {
      place: [
        { t: 2.07,  at: [1.10, 404.2], ry: -18 },
        { t: 31.08, at: [-402.8, 4.0], ry: 15 },
        { t: 49.00, at: [-395.0, 8.0], ry: -20 },
        { t: 52.10, at: [-393.5, 9.8], ry: -25 },
      ],
      face: [
        F(2.07, 'wide', 'worried', 'tight'),
        F(31.08, 'arc', 'up', 'smile'),
        F(34.35, 'wide', 'up', 'o'),
        F(40.65, 'wince', 'worried', 'o'),
        F(50.20, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      look: [
        { t: 34.35, at: [-400.0, 14.0, -30.0] },
        { t: 40.65, at: [-400.0, 2.0, -4.0] },
      ],
      clips: [
        { clip: 'brace', t0: 2.10,  params: { side: 'R', eyes: 'wince' }, hold: 1.2, out: 6 },
        { clip: 'shake', t0: 31.40, params: { side: 'R', count: 3, amp: 12 } },
        { clip: 'point', t0: 34.50, params: { side: 'L', dir: [0.2, 0.7, -0.5] }, hold: 1.5, out: 6 },
        { clip: 'react', t0: 40.80, params: { kind: 'recoil', deg: 18, hold: 24, back: 8 } },
        { clip: 'wave',  t0: 50.40, params: { side: 'L', hold: 1.8 }, out: 6 },
        { clip: 'wave',  t0: 52.30, params: { side: 'R', hold: 2.0 }, out: 6 },
      ],
    },
    racer: {
      place: [
        { t: 2.07,  at: [-1.10, 405.8], ry: 12 },
        { t: 31.08, at: [-395.5, 5.2], ry: -20 },
        { t: 49.00, at: [-398.4, 8.6], ry: 15 },
        { t: 52.10, at: [-397.8, 9.5], ry: 10 },
      ],
      face: [
        F(2.07, 'wide', 'worried', 'o'),
        F(31.08, 'arc', 'up', 'smile'),
        F(34.35, 'wide', 'up', 'o'),
        F(42.00, 'wide', 'worried', 'o', 'recoil'),
        F(50.20, 'arc', 'up', 'smile', false, { hold: true }),
      ],
      look: [
        { t: 34.35, at: [-400.0, 14.0, -30.0] },
        { t: 40.65, at: [-400.0, 2.0, -4.0] },
      ],
      clips: [
        { clip: 'shock_pop', t0: 2.20,  params: { eyes: 'wide' } },
        { clip: 'wave',      t0: 31.50, params: { side: 'L', hold: 2.0 }, out: 6 },
        { clip: 'shock_pop', t0: 34.60, params: { eyes: 'wide' } },
        { clip: 'react',     t0: 42.00, params: { kind: 'recoil', deg: 22, hold: 28, back: 10 } },
        { clip: 'wave',      t0: 50.50, params: { side: 'R', hold: 1.8 }, out: 6 },
        { clip: 'wave',      t0: 52.40, params: { side: 'L', hold: 2.0 }, out: 6 },
      ],
    },
  },
  shots: [
    // 1) 0.00–0.75 | المحركين وقفوا | ماكرو على عدادات المحركين (واضحة ومقروءة)
    { t0: 0.00, t1: 0.75, camera: { move: 'push', from: { pos: [0.0, 1.24, 401.45], target: [0.0, 1.24, 399.76], fov: 40 }, to: { pos: [0.0, 1.24, 401.25], target: [0.0, 1.24, 399.76], fov: 36 } } },
    // 2) 0.75–2.07 | والطيارة على ارتفاع 12 | Pull-back من الكابتن -> لبره الشباك فوق السحاب
    { t0: 0.75, t1: 1.45, camera: { move: 'push', from: { pos: [-0.35, 1.66, 404.2], target: [-0.58, 1.48, 399.9], fov: 38 }, to: { pos: [-0.25, 1.70, 404.6], target: [-0.58, 1.48, 399.9], fov: 40 } } },
    { t0: 1.45, t1: 2.07, camera: { move: 'push', from: { pos: [14.0, 4.0, 21.0], target: [0, 0, -1], fov: 34 }, to: { pos: [18.0, 5.2, 26.0], target: [0, 0, -1], fov: 38 } } },
    // 3) 2.07–3.53 | كيلو 69 روح | Fly-through جوه الكابينة على صفوف الركاب وعدّاد 69 منور
    { t0: 2.07, t1: 3.53, camera: { move: 'path', keys: [
      { t: 2.07, pos: [0.0, 2.05, 409.5], target: [0.0, 1.55, 404.2], fov: 42 },
      { t: 3.53, pos: [0.35, 1.68, 408.0], target: [0.0, 1.52, 404.2], fov: 40 },
    ] } },
    // 4) 3.53–5.88 | في كفة وسنة 83 في كفة تانية | Orbit 3D حوالين ميزان
    { t0: 3.53, t1: 5.88, camera: { move: 'orbit', center: [-400, 2.1, -400], az0: -22, az1: 28, el: 14, dist: 12.2, fov: 40 } },
    // 5) 5.88–7.71 | بوينج جديدة طالعة من مونتريال | Low-angle واسع، الطيارة بتخرج من الهنقر + عامل الأرض
    { t0: 5.88, t1: 7.71, camera: { move: 'push', from: { pos: [404.8, 1.35, 12.5], target: [400.5, 2.1, -2.0], fov: 38 }, to: { pos: [403.6, 1.55, 10.0], target: [400.5, 2.1, -1.0], fov: 36 } } },
    // 6) 7.71–9.03 | أول طيارة تحسب الوقود بالكيلو | Push-in ماكرو على شاشة الوقود وحروف KG + المساعد بيشاور بفخر
    { t0: 7.71, t1: 9.03, camera: { move: 'push', from: { pos: [397.3, 1.95, 14.2], target: [396.9, 1.95, 5.6], fov: 40 }, to: { pos: [397.1, 1.95, 13.0], target: [396.9, 1.95, 5.6], fov: 38 } } },
    // 7) 9.03–11.44 | والأرض شحنتها بالرطل | عامل الأرض قدام شاشة LB + Tilt up
    { t0: 9.03, t1: 11.44, camera: { move: 'path', keys: [
      { t: 9.03,  pos: [404.0, 1.75, 12.2], target: [403.2, 1.45, 5.2], fov: 38 },
      { t: 10.30, pos: [405.0, 1.80, 12.0], target: [404.2, 1.50, 5.8], fov: 38 },
      { t: 11.44, pos: [405.8, 2.15, 12.6], target: [405.5, 1.65, 6.6], fov: 38 },
    ] } },
    // 8) 11.44–13.55 | نص الوقود طار في الهوا | خزان وقود 3D بمستوى بينزل للنص وبخار طالع -> المساعد
    { t0: 11.44, t1: 13.55, camera: { move: 'path', keys: [
      { t: 11.44, pos: [392.5, 2.50, 14.8], target: [392.5, 1.85, 5.5], fov: 42 },
      { t: 12.45, pos: [392.5, 2.30, 13.0], target: [392.5, 1.90, 5.5], fov: 40 },
      { t: 13.55, pos: [396.0, 1.85, 11.8], target: [397.8, 1.48, 5.8], fov: 38 },
    ] } },
    // 9) 13.55–15.14 | وفجأة إنذار الجناح الشمال ضرب | Two-shot واسع + اهتزاز جوه القمرة
    { t0: 13.55, t1: 15.14, camera: { move: 'path', keys: [
      { t: 13.55, pos: [0.0, 1.72, 405.2], target: [0.0, 1.46, 399.9], fov: 46, shake: 1.5 },
      { t: 14.25, pos: [0.0, 1.70, 404.8], target: [0.0, 1.46, 399.9], fov: 46, shake: 2.0 },
      { t: 15.14, pos: [0.0, 1.72, 405.0], target: [0.0, 1.46, 399.9], fov: 46, shake: 1.6 },
    ] } },
    // 10) 15.14–17.76 | الطيارين افتكروها طلمبة بايظة فقفلوها | Two-shot كامل الشخصيتين -> مفتاح الطلمبة
    { t0: 15.14, t1: 17.76, camera: { move: 'path', keys: [
      { t: 15.14, pos: [0.0, 1.72, 405.0], target: [0.0, 1.46, 399.9], fov: 46 },
      { t: 16.30, pos: [0.0, 1.70, 404.8], target: [0.0, 1.46, 399.9], fov: 46 },
      { t: 17.76, pos: [0.04, 1.28, 401.10], target: [0.22, 0.98, 399.84], fov: 28 },
    ] } },
    // 11) 17.76–19.55 | دقايق والإنذار التاني ضرب | ماكرو ساعة الوسط -> للمبة حمرا تانية
    { t0: 17.76, t1: 19.55, camera: { move: 'path', keys: [
      { t: 17.76, pos: [0.0, 1.56, 401.20], target: [0.0, 1.54, 399.76], fov: 28 },
      { t: 18.60, pos: [0.06, 1.56, 401.30], target: [0.14, 1.54, 399.76], fov: 28 },
      { t: 19.55, pos: [0.12, 1.58, 401.40], target: [0.28, 1.54, 399.76], fov: 28 },
    ] } },
    // 12) 19.55–21.31 | المحرك التاني سكت | Orbit حوالين المحرك اليمين والمروحة بتهدى
    { t0: 19.55, t1: 21.31, camera: { move: 'orbit', center: [4.4, -0.92, -0.2], az0: -20, az1: 35, el: 6, dist: 5.5, fov: 32 } },
    // 13a) 21.31–22.80 | الشاشات سحبت | Two-shot واسع قدام الطيارين كاملين
    { t0: 21.31, t1: 22.80, camera: { move: 'push', from: { pos: [-0.20, 1.72, 404.9], target: [0.0, 1.46, 399.9], fov: 46 }, to: { pos: [0.20, 1.72, 404.9], target: [0.0, 1.46, 399.9], fov: 46 } } },
    // 13b) 22.80–24.78 | والكتالوج مفيش فيه حل لمصيبة زي دي | لقطة هيرو على الكتالوج المفتوح
    { t0: 22.80, t1: 24.78, camera: { move: 'push', from: { pos: [0.0, 2.08, 401.48], target: [0.0, 0.88, 400.36], fov: 54 }, to: { pos: [0.0, 1.94, 401.34], target: [0.0, 0.88, 400.36], fov: 50 } } },
    // 14) 24.78–26.59 | الكابتن كان طيار شراعات قديم | شاب شراعي فوق تلال خضرا مع Pull-back كبير
    { t0: 24.78, t1: 26.59, camera: { move: 'push', from: { pos: [0.4, 1.7, -395.5], target: [0.0, 1.4, -399.0], fov: 30 }, to: { pos: [6.5, 4.2, -386.0], target: [0.0, 1.2, -400.5], fov: 40 } } },
    // 15) 26.59–27.43 | والمطار بعيد | واسع جداً Crane up شريط مدرج صغير في آخر الأفق
    { t0: 26.59, t1: 27.43, camera: { move: 'push', from: { pos: [-400.0, 8.5, 52.0], target: [-400.0, 2.0, -55.0], fov: 42 }, to: { pos: [-400.0, 16.0, 44.0], target: [-400.0, 2.0, -55.0], fov: 42 } } },
    // 16) 27.43–29.85 | والمساعد افتكر قاعدة جيملي القديمة | كلوز واسع على المساعد كامل -> مدرج جيملي
    { t0: 27.43, t1: 28.55, camera: { move: 'push', from: { pos: [0.42, 1.66, 404.8], target: [0.58, 1.42, 399.9], fov: 42 }, to: { pos: [0.45, 1.62, 404.4], target: [0.58, 1.42, 399.9], fov: 40 } } },
    { t0: 28.55, t1: 29.85, camera: { move: 'push', from: { pos: [-404.0, 9.5, 8.0], target: [-414.8, 3.8, -15.5], fov: 40 }, to: { pos: [-409.0, 4.0, -4.5], target: [-414.8, 3.8, -15.5], fov: 36 } } },
    // 17) 29.85–31.08 | بس يا فرحة ما تمت | Dutch tilt واسع على المساعد كامل
    { t0: 29.85, t1: 31.08, camera: { move: 'push', roll: [6, 15], from: { pos: [0.42, 1.68, 404.8], target: [0.58, 1.42, 399.9], fov: 42 }, to: { pos: [0.45, 1.58, 404.3], target: [0.58, 1.40, 399.9], fov: 40 } } },
    // 18) 31.08–34.35 | القاعدة بقت حلبة سباق عيال وعربيات في كل حتة | Top-down بينزل -> Lateral dolly على المدرج
    { t0: 31.08, t1: 34.35, camera: { move: 'path', keys: [
      { t: 31.08, pos: [-399.0, 14.0, 10.0], target: [-399.0, 0.8, 2.0], fov: 40 },
      { t: 32.50, pos: [-403.0, 2.6, 12.0],  target: [-399.0, 1.1, 3.0], fov: 38 },
      { t: 34.35, pos: [-395.0, 2.2, 11.5],  target: [-398.5, 1.1, 3.0], fov: 38 },
    ] } },
    // 19) 34.35–36.40 | الطيارة عالية العجلة معلقة | Low-angle من الأطفال للطيارة -> العجلة الأمامية
    { t0: 34.35, t1: 35.40, camera: { move: 'push', from: { pos: [-398.8, 1.25, 8.8], target: [-398.8, 1.4, 3.2], fov: 38 }, to: { pos: [-398.8, 0.95, 9.2], target: [-400.0, 14.0, -55.0], fov: 40 } } },
    { t0: 35.40, t1: 36.40, camera: { move: 'push', from: { pos: [3.2, -3.4, 13.5], target: [0.0, -2.2, 9.4], fov: 32 }, to: { pos: [2.2, -2.8, 11.8], target: [0.0, -2.2, 9.4], fov: 28 } } },
    // 20) 36.40–37.73 | والوضع كارثي | كلوز واسع على الكابتن كامل (مبلل عرق)
    { t0: 36.40, t1: 37.73, camera: { move: 'push', from: { pos: [-0.42, 1.66, 404.8], target: [-0.58, 1.42, 399.9], fov: 42 }, to: { pos: [-0.45, 1.62, 404.4], target: [-0.58, 1.42, 399.9], fov: 40 } } },
    // 21) 37.73–40.65 | الكابتن ميل الجناح وعكس الدفة | الكابتن والمقود -> لقطة خارجية Roll
    { t0: 37.73, t1: 38.90, camera: { move: 'push', from: { pos: [-0.38, 1.64, 404.8], target: [-0.58, 1.38, 399.95], fov: 42 }, to: { pos: [-0.42, 1.60, 404.4], target: [-0.58, 1.38, 399.95], fov: 40 } } },
    { t0: 38.90, t1: 40.65, camera: { move: 'push', roll: [0, 16], from: { pos: [14.0, 4.5, 22.0], target: [0, 0.5, 0], fov: 36 }, to: { pos: [11.5, 3.8, 18.0], target: [0, 0.8, 0], fov: 34 } } },
    // 22) 40.65–43.17 | الطيارة نزلت بسرعة لمست الأرض | Tracking منخفض ورا الطيارة وهي بتنزل
    { t0: 40.65, t1: 43.17, camera: { move: 'push', from: { pos: [-395.5, 1.8, 15.0], target: [-400.0, 2.0, -8.0], fov: 36 }, to: { pos: [-394.5, 1.4, 11.0], target: [-400.0, 1.5, -4.0], fov: 36 } } },
    // 23) 43.17–45.44 | العجلة انهارت الشرر في كل مكان | Slow-mo منخفضة قدام المقدمة والشرر بيطير
    { t0: 43.17, t1: 45.44, camera: { move: 'push', from: { pos: [-391.2, 1.35, 1.2], target: [-400.0, 1.05, -7.5], fov: 38 }, to: { pos: [-392.0, 1.20, 2.8], target: [-400.0, 0.95, -5.5], fov: 36 } } },
    // 24) 45.44–47.68 | والمقدمة بتتحك في الأسفلت | Lateral dolly بمحاذاة المقدمة وهي بتتحك والشرر وراها
    { t0: 45.44, t1: 47.68, camera: { move: 'push', from: { pos: [-391.5, 1.35, 6.0], target: [-400.0, 1.05, 1.5], fov: 36 }, to: { pos: [-391.5, 1.35, 14.0], target: [-400.0, 1.05, 9.5], fov: 36 } } },
    // 25) 47.68–49.03 | سكتت الطيارة | Hard cut لصمت: لقطة واسعة ثابتة مع Push-in بسيط جداً
    { t0: 47.68, t1: 49.03, camera: { move: 'push', from: { pos: [-390.0, 2.8, 19.0], target: [-400.0, 1.4, 2.0], fov: 36 }, to: { pos: [-390.4, 2.75, 18.4], target: [-400.0, 1.4, 2.0], fov: 36 } } },
    // 26) 49.03–50.20 | وما حدش مات | Push-in كلوز واسع على الكابتن كامل
    { t0: 49.03, t1: 50.20, camera: { move: 'push', from: { pos: [-0.42, 1.66, 404.8], target: [-0.58, 1.42, 399.9], fov: 42 }, to: { pos: [-0.45, 1.62, 404.4], target: [-0.58, 1.42, 399.9], fov: 40 } } },
    // 27) 50.20–52.10 | 69 بني آدم طلعوا سلام | Crane up مع Pull-back: سلالم الطوارئ وعدّاد 69
    { t0: 50.20, t1: 52.10, camera: { move: 'push', from: { pos: [-389.0, 3.4, 21.0], target: [-400.0, 3.0, 2.0], fov: 44 }, to: { pos: [-387.5, 4.6, 24.0], target: [-400.0, 3.2, 1.5], fov: 46 } } },
    // 28) 52.10–55.01 | والطيارة رجعت طارت تاني لحد 2008 | Tracking على الطيارة وهي بتقلع + عامل الأرض بيلوح
    { t0: 52.10, t1: 55.01, camera: { move: 'push', from: { pos: [-388.5, 2.4, 18.5], target: [-397.5, 2.2, 3.0], fov: 44 }, to: { pos: [-387.5, 4.5, 20.5], target: [-397.5, 5.2, -10.0], fov: 44 } } },
    // 29) 55.01–56.16 | غلطة في وحدة قياس | Push-in ماكرو على ملصق KG/LB على شاشة الوقود
    { t0: 55.01, t1: 56.16, camera: { move: 'push', from: { pos: [396.8, 1.85, 10.2], target: [396.8, 1.85, 4.2], fov: 30 }, to: { pos: [396.8, 1.85, 9.0], target: [396.8, 1.85, 4.2], fov: 26 } } },
    // 30) 56.16–57.75 | وقفت محركين في السما | Pull-back بره: الطيارة ساكنة تحت السحاب
    { t0: 56.16, t1: 57.75, camera: { move: 'push', from: { pos: [10.0, 2.2, 15.0], target: [0, 0.5, 0], fov: 32 }, to: { pos: [17.5, 3.8, 25.0], target: [0, 1.0, 0], fov: 38 } } },
    // 31) 57.75–60.00 | وكتبت قصة من أغرب قصص الطيران | الطيارة بتنساب ثم رجوع لأول لقطة (عدادات المحركين على صفر)
    { t0: 57.75, t1: 58.95, camera: { move: 'push', from: { pos: [14.0, 5.0, 22.0], target: [0, 0.5, 0], fov: 38 }, to: { pos: [16.0, 7.5, 26.0], target: [0, 0.5, 0], fov: 38 } } },
    { t0: 58.95, t1: 60.00, camera: { move: 'push', from: { pos: [0.0, 1.24, 401.45], target: [0.0, 1.24, 399.76], fov: 40 }, to: { pos: [0.0, 1.24, 401.25], target: [0.0, 1.24, 399.76], fov: 36 } } },
  ],
  captions: 'words',
};
