// ZìLè v2.5 (Lv.5 Upgrade) · High-Precision Sagittal + Front-View Articulatory Phonetics Studio
// Features:
// - Organic 8-point Catmull-Rom smooth muscular tongue spline with real sublingual hollow & retroflex hook curl
// - Live 3-zone tongue illumination (ปลายลิ้น Tip / กลางลิ้น Blade / โคนลิ้น Back) + directional movement cue
// - Synchronized Front-View Lip Mirror (shows lip rounding, spreading, labiodental bite, bilabial seal live)
// - Continuous 60fps animated airflow particles (pulmonic stream, vibrating vocal cords, explosive aspiration puffs,
//   fricative turbulence, and glowing nasal passage beads when velum lowers)
// - Interactive timeline scrubber, 0.35x/0.65x/1.0x speed selector, Loop mode, and Ghost-Overlay A/B comparison
(function (global) {
  'use strict';

  const TONE_MAP = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['ü', 1], 'ǘ': ['ü', 2], 'ǚ': ['ü', 3], 'ǜ': ['ü', 4],
    'ń': ['n', 2], 'ň': ['n', 3], 'ǹ': ['n', 4], 'ḿ': ['m', 2]
  };

  const INITIALS = [
    'zh', 'ch', 'sh',
    'b', 'p', 'm', 'f', 'd', 't', 'n', 'l',
    'g', 'k', 'h', 'j', 'q', 'x',
    'r', 'z', 'c', 's', 'y', 'w'
  ];

  // ==================== ANATOMICAL REFERENCE GEOMETRY (Side View 0..290 x 0..256) ====================
  // Upper incisor tip: (81, 134), back face x=88
  // Alveolar ridge bump (ปุ่มเหงือก): (98, 114) .. (108, 108)
  // Hard palate dome (เพดานแข็ง): (108, 108) -> (145, 95) -> (185, 97)
  // Soft palate / velum hinge (เพดานอ่อน): (185, 97) -> sealed (226, 104) OR lowered (205, 132)
  // Posterior pharyngeal wall: x = 236
  // Lower incisor top at rest (jaw=0.14): (82, 146)
  //
  // Each pose defines a 9-point organic MRI-inspired sagittal tongue contour (closed smoothly at floorBase):
  //   pts[0] = subMid      (anterior underside curve above floor)
  //   pts[1] = subTip      (underside right beneath apex — bulges convexly forward on retroflex curl!)
  //   pts[2] = tipFront    (front edge of rounded apex)
  //   pts[3] = tipTop      (top/back edge of rounded apex — ensures fleshy rounded tip, NEVER sharp!)
  //   pts[4] = frontBlade  (anterior blade behind tip — scoops into concave saddle on retroflex!)
  //   pts[5] = midBlade    (middle palatal dome — arches high against hard palate for j/q/x/i/ü!)
  //   pts[6] = postDorsum  (posterior velar dome — arches high against soft palate for g/k/h/u/o/-ng!)
  //   pts[7] = rootUpper   (upper pharyngeal root)
  //   pts[8] = rootLower   (lower pharyngeal root near epiglottis)

  const POSES = {
    rest: {
      jaw: 0.14, lipRound: 0.08, lipSpread: 0.12, lipClose: 0.15, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'none', air: 'none', contact: null, motionArrow: '',
      pts: [[110, 178], [98, 168], [94, 157], [104, 150], [124, 145], [152, 141], [182, 146], [202, 168], [206, 206]]
    },

    // ---- BILABIALS & LABIODENTAL ----
    b: {
      jaw: 0.05, lipRound: 0.08, lipSpread: 0.05, lipClose: 1.0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'lips', air: 'pressure', contact: [63, 134], motionArrow: 'M 48 122 L 58 131 M 48 146 L 58 137',
      pts: [[110, 178], [99, 168], [96, 158], [106, 151], [126, 146], [152, 143], [182, 147], [202, 168], [206, 206]]
    },
    p: {
      jaw: 0.06, lipRound: 0.14, lipSpread: 0.02, lipClose: 1.0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'lips', air: 'pressure', contact: [62, 134], motionArrow: 'M 48 122 L 58 131 M 48 146 L 58 137',
      pts: [[110, 178], [99, 168], [96, 158], [106, 151], [126, 146], [152, 143], [182, 147], [202, 168], [206, 206]]
    },
    p_rel: {
      jaw: 0.30, lipRound: 0.16, lipSpread: 0.08, lipClose: 0.0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'lips', air: 'aspirated', contact: null, motionArrow: 'M 56 135 L 24 135',
      pts: [[110, 182], [99, 172], [96, 162], [106, 155], [126, 151], [152, 148], [182, 151], [202, 170], [206, 206]]
    },
    m: {
      jaw: 0.06, lipRound: 0.06, lipSpread: 0.05, lipClose: 1.0, labioDental: 0, velumOpen: 1.0, voiced: 1,
      zone: 'lips', air: 'nasal', contact: [63, 134], motionArrow: 'M 190 78 Q 140 62 84 74',
      pts: [[110, 178], [99, 168], [96, 158], [106, 151], [126, 146], [152, 143], [182, 147], [202, 168], [206, 206]]
    },
    f: {
      jaw: 0.12, lipRound: 0.04, lipSpread: 0.15, lipClose: 0.08, labioDental: 1.0, velumOpen: 0, voiced: 0,
      zone: 'lips', air: 'fricative', contact: [78, 134], motionArrow: 'M 66 150 Q 74 144 76 136',
      pts: [[112, 178], [101, 168], [98, 158], [108, 151], [128, 146], [153, 143], [183, 147], [202, 168], [206, 206]]
    },

    // ---- ALVEOLARS (ปลายลิ้นกลมมนยกแตะปุ่มเหงือกบน + ช่องว่างใต้ลิ้นชัดเจน) ----
    d: {
      jaw: 0.18, lipRound: 0.04, lipSpread: 0.14, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'pressure', contact: [102, 113], motionArrow: 'M 102 146 Q 97 130 101 118',
      pts: [[112, 166], [103, 138], [97, 118], [107, 113], [126, 125], [152, 136], [182, 145], [202, 168], [206, 206]]
    },
    t: {
      jaw: 0.19, lipRound: 0.05, lipSpread: 0.12, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'pressure', contact: [102, 113], motionArrow: 'M 102 146 Q 97 130 101 118',
      pts: [[112, 166], [103, 138], [97, 118], [107, 113], [126, 125], [152, 136], [182, 145], [202, 168], [206, 206]]
    },
    t_rel: {
      jaw: 0.28, lipRound: 0.06, lipSpread: 0.12, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'aspirated', contact: null, motionArrow: 'M 102 122 L 72 134',
      pts: [[112, 174], [101, 152], [96, 136], [108, 134], [128, 138], [154, 142], [182, 148], [202, 169], [206, 206]]
    },
    n: {
      jaw: 0.20, lipRound: 0.04, lipSpread: 0.12, lipClose: 0, labioDental: 0, velumOpen: 1.0, voiced: 1,
      zone: 'tip', air: 'nasal', contact: [102, 113], motionArrow: 'M 102 146 Q 97 130 101 118',
      pts: [[112, 166], [103, 138], [97, 118], [107, 113], [126, 126], [152, 137], [182, 147], [202, 168], [206, 206]]
    },
    l: {
      jaw: 0.24, lipRound: 0.04, lipSpread: 0.14, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'tip', air: 'vocal', contact: [103, 113], motionArrow: 'M 103 146 Q 98 130 102 118',
      pts: [[114, 168], [104, 140], [98, 119], [109, 114], [128, 132], [154, 145], [182, 151], [202, 170], [206, 206]]
    },

    // ---- VELARS (ปลายลิ้นวางราบสบายด้านหน้า + โคนลิ้นด้านหลังโค้งโดมใหญ่ชนเพดานอ่อน!) ----
    g: {
      jaw: 0.26, lipRound: 0.08, lipSpread: 0.10, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'back', air: 'pressure', contact: [185, 102], motionArrow: 'M 176 138 Q 182 120 185 108',
      pts: [[110, 182], [99, 173], [98, 161], [110, 156], [134, 148], [160, 126], [185, 102], [204, 138], [206, 206]]
    },
    k: {
      jaw: 0.27, lipRound: 0.08, lipSpread: 0.08, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'back', air: 'pressure', contact: [185, 102], motionArrow: 'M 176 138 Q 182 120 185 108',
      pts: [[110, 182], [99, 173], [98, 161], [110, 156], [134, 148], [160, 126], [185, 102], [204, 138], [206, 206]]
    },
    k_rel: {
      jaw: 0.34, lipRound: 0.08, lipSpread: 0.08, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'back', air: 'aspirated', contact: null, motionArrow: 'M 180 116 L 136 126',
      pts: [[110, 184], [99, 175], [98, 163], [110, 159], [134, 152], [160, 136], [185, 118], [204, 148], [206, 206]]
    },
    h: {
      jaw: 0.28, lipRound: 0.08, lipSpread: 0.10, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'back', air: 'fricative', contact: [185, 108], motionArrow: 'M 188 122 Q 170 116 146 122',
      pts: [[110, 182], [99, 173], [98, 161], [110, 156], [134, 150], [160, 132], [185, 112], [204, 144], [206, 206]]
    },

    // ---- ALVEOLO-PALATALS j / q / x (ปลายลิ้นกดลงหลังฟันล่าง! + กลางลิ้นโค้งโดมใหญ่ชิดเพดานแข็ง!) ----
    j: {
      jaw: 0.16, lipRound: 0.0, lipSpread: 0.78, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'blade', air: 'pressure', contact: [134, 101], motionArrow: 'M 134 132 L 134 107',
      pts: [[102, 178], [91, 168], [88, 155], [96, 140], [112, 114], [136, 100], [170, 116], [198, 154], [204, 206]]
    },
    q: {
      jaw: 0.17, lipRound: 0.0, lipSpread: 0.78, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'blade', air: 'pressure', contact: [134, 101], motionArrow: 'M 134 132 L 134 107',
      pts: [[102, 178], [91, 168], [88, 155], [96, 140], [112, 114], [136, 100], [170, 116], [198, 154], [204, 206]]
    },
    q_rel: {
      jaw: 0.22, lipRound: 0.0, lipSpread: 0.80, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'blade', air: 'aspirated', contact: null, motionArrow: 'M 130 110 L 88 128',
      pts: [[102, 178], [91, 169], [88, 156], [97, 143], [114, 121], [136, 110], [170, 122], [198, 158], [204, 206]]
    },
    x: {
      jaw: 0.18, lipRound: 0.0, lipSpread: 0.82, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'blade', air: 'fricative', contact: [134, 106], motionArrow: 'M 142 114 Q 116 116 90 128',
      pts: [[102, 178], [91, 169], [88, 156], [97, 143], [113, 120], [136, 108], [170, 122], [198, 158], [204, 206]]
    },

    // ---- RETROFLEX zh / ch / sh / r (TRUE MRI C-HOOK CURL! โค้งเว้าใต้ลิ้นชัดเจน + ปลายลิ้นงอกลับหลังเป็นตะขอ + ร่องเว้าหลังปลายลิ้น!) ----
    zh: {
      jaw: 0.22, lipRound: 0.44, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'pressure', contact: [138, 102], motionArrow: 'M 108 144 Q 108 106 138 103',
      pts: [[126, 174], [114, 134], [126, 104], [146, 104], [136, 128], [160, 144], [186, 144], [203, 168], [206, 206]]
    },
    ch: {
      jaw: 0.23, lipRound: 0.48, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'pressure', contact: [138, 102], motionArrow: 'M 108 144 Q 108 106 138 103',
      pts: [[126, 174], [114, 134], [126, 104], [146, 104], [136, 128], [160, 144], [186, 144], [203, 168], [206, 206]]
    },
    ch_rel: {
      jaw: 0.27, lipRound: 0.48, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'aspirated', contact: [138, 111], motionArrow: 'M 108 146 Q 110 114 138 111',
      pts: [[126, 175], [116, 138], [128, 112], [146, 113], [139, 133], [162, 145], [186, 145], [203, 169], [206, 206]]
    },
    sh: {
      jaw: 0.24, lipRound: 0.44, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'fricative', contact: [138, 110], motionArrow: 'M 108 146 Q 110 114 138 111',
      pts: [[126, 175], [116, 138], [128, 111], [146, 112], [139, 133], [162, 145], [186, 145], [203, 169], [206, 206]]
    },
    r: {
      jaw: 0.24, lipRound: 0.40, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'tip', air: 'fricative', contact: [140, 114], motionArrow: 'M 110 148 Q 112 118 140 115',
      pts: [[127, 175], [118, 140], [131, 115], [148, 116], [142, 135], [164, 145], [187, 145], [203, 169], [206, 206]]
    },

    // ---- DENTAL SIBILANTS z / c / s (ปลายลิ้นเหยียดตรงไปด้านหน้าหลังฟันบน — แบนตรงต่างจากลิ้นม้วนชัด!) ----
    z: {
      jaw: 0.14, lipRound: 0.02, lipSpread: 0.36, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'pressure', contact: [90, 126], motionArrow: 'M 114 138 L 93 128',
      pts: [[108, 168], [94, 148], [88, 130], [98, 124], [120, 129], [149, 137], [182, 145], [202, 168], [206, 206]]
    },
    c: {
      jaw: 0.15, lipRound: 0.02, lipSpread: 0.36, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'pressure', contact: [90, 126], motionArrow: 'M 114 138 L 93 128',
      pts: [[108, 168], [94, 148], [88, 130], [98, 124], [120, 129], [149, 137], [182, 145], [202, 168], [206, 206]]
    },
    c_rel: {
      jaw: 0.19, lipRound: 0.02, lipSpread: 0.38, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'aspirated', contact: [90, 131], motionArrow: 'M 94 132 L 58 134',
      pts: [[108, 170], [95, 152], [90, 136], [100, 132], [121, 135], [149, 140], [182, 146], [202, 168], [206, 206]]
    },
    s: {
      jaw: 0.15, lipRound: 0.02, lipSpread: 0.42, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 0,
      zone: 'tip', air: 'fricative', contact: [91, 130], motionArrow: 'M 114 136 L 86 133',
      pts: [[108, 170], [95, 150], [89, 134], [99, 130], [120, 134], [149, 140], [182, 146], [202, 168], [206, 206]]
    },

    // ---- GLIDES y / w ----
    y: {
      jaw: 0.16, lipRound: 0.0, lipSpread: 0.85, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'blade', air: 'vocal', contact: null, motionArrow: 'M 136 132 L 136 112',
      pts: [[102, 178], [91, 168], [88, 155], [97, 142], [115, 120], [138, 108], [172, 122], [198, 158], [204, 206]]
    },
    w: {
      jaw: 0.18, lipRound: 0.96, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'back', air: 'vocal', contact: null, motionArrow: 'M 174 138 L 185 116',
      pts: [[116, 180], [108, 170], [112, 158], [124, 150], [144, 138], [166, 122], [186, 110], [204, 144], [206, 206]]
    },

    // ---- VOWELS ----
    a: {
      jaw: 0.92, lipRound: 0.04, lipSpread: 0.24, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'none', air: 'vocal', contact: null, motionArrow: 'M 146 146 L 146 168',
      pts: [[110, 194], [100, 186], [98, 176], [112, 171], [136, 168], [162, 166], [186, 166], [203, 178], [206, 206]]
    },
    o: {
      jaw: 0.50, lipRound: 0.86, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'back', air: 'vocal', contact: null, motionArrow: 'M 170 150 L 184 132',
      pts: [[114, 184], [106, 174], [108, 164], [120, 157], [142, 148], [165, 136], [186, 126], [204, 154], [206, 206]]
    },
    e: {
      jaw: 0.44, lipRound: 0.04, lipSpread: 0.34, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'back', air: 'vocal', contact: null, motionArrow: 'M 164 148 L 182 130',
      pts: [[114, 182], [104, 173], [104, 163], [116, 156], [138, 148], [162, 134], [184, 124], [204, 154], [206, 206]]
    },
    eh: {
      jaw: 0.48, lipRound: 0.0, lipSpread: 0.56, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'blade', air: 'vocal', contact: null, motionArrow: 'M 136 152 L 136 134',
      pts: [[104, 182], [94, 172], [92, 162], [102, 150], [120, 138], [144, 132], [176, 144], [200, 168], [205, 206]]
    },
    i: {
      jaw: 0.16, lipRound: 0.0, lipSpread: 0.92, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'blade', air: 'vocal', contact: null, motionArrow: 'M 136 134 L 136 112',
      pts: [[102, 178], [91, 168], [88, 155], [97, 142], [114, 119], [138, 108], [172, 122], [198, 158], [204, 206]]
    },
    u: {
      jaw: 0.18, lipRound: 0.98, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'back', air: 'vocal', contact: null, motionArrow: 'M 174 138 L 186 114',
      pts: [[116, 180], [108, 170], [112, 158], [124, 150], [144, 138], [166, 122], [186, 109], [204, 142], [206, 206]]
    },
    'ü': {
      jaw: 0.16, lipRound: 0.98, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'blade', air: 'vocal', contact: [54, 134], motionArrow: 'M 136 134 L 136 112',
      pts: [[102, 178], [91, 168], [88, 155], [97, 142], [114, 119], [138, 108], [172, 122], [198, 158], [204, 206]]
    },
    i_retro: {
      jaw: 0.24, lipRound: 0.38, lipSpread: 0.0, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'tip', air: 'vocal', contact: [134, 115], motionArrow: 'M 106 146 Q 108 118 132 116',
      pts: [[110, 162], [115, 134], [132, 116], [145, 121], [143, 135], [162, 143], [187, 144], [203, 168], [206, 206]]
    },
    i_dental: {
      jaw: 0.16, lipRound: 0.02, lipSpread: 0.45, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'tip', air: 'vocal', contact: [92, 133], motionArrow: 'M 114 140 L 94 136',
      pts: [[108, 171], [96, 152], [90, 136], [100, 132], [121, 136], [150, 141], [182, 147], [202, 168], [206, 206]]
    },
    er: {
      jaw: 0.40, lipRound: 0.16, lipSpread: 0.10, lipClose: 0, labioDental: 0, velumOpen: 0, voiced: 1,
      zone: 'tip', air: 'vocal', contact: [135, 116], motionArrow: 'M 104 156 Q 106 120 132 117',
      pts: [[112, 168], [116, 138], [133, 117], [146, 122], [144, 137], [164, 145], [188, 146], [203, 170], [206, 206]]
    },

    // ---- CODAS (-n ปลายลิ้นแตะเหงือกบน vs -ng โคนลิ้นยกแตะเพดานอ่อน) ----
    coda_n: {
      jaw: 0.22, lipRound: 0.04, lipSpread: 0.12, lipClose: 0, labioDental: 0, velumOpen: 1.0, voiced: 1,
      zone: 'tip', air: 'nasal', contact: [102, 113], motionArrow: 'M 102 150 Q 97 132 101 118',
      pts: [[114, 168], [104, 140], [97, 118], [107, 113], [126, 127], [152, 138], [182, 149], [202, 170], [206, 206]]
    },
    coda_ng: {
      jaw: 0.34, lipRound: 0.08, lipSpread: 0.08, lipClose: 0, labioDental: 0, velumOpen: 1.0, voiced: 1,
      zone: 'back', air: 'nasal', contact: [186, 108], motionArrow: 'M 176 146 Q 182 126 186 113',
      pts: [[110, 184], [99, 176], [98, 165], [110, 160], [134, 152], [160, 132], [186, 108], [205, 142], [206, 206]]
    }
  };

  const ASPIRATED_RELEASE = { p: 'p_rel', t: 't_rel', k: 'k_rel', q: 'q_rel', ch: 'ch_rel', c: 'c_rel' };

  const INITIAL_COPY = {
    b: { tag: 'ริมฝีปากประกบ · ไม่พ่นลม', tip: 'เม้มริมฝีปากทั้งสองประกบกันแล้วปล่อยเบาๆ เป็นเสียง "ป" (ดูมุมหน้าตรง: ปากปิดสนิทแล้วเปิดนุ่มๆ)' },
    p: { tag: 'ริมฝีปากประกบ · พ่นลมแรง!', tip: 'เม้มริมฝีปากแน่นเก็บลม แล้วระเบิดลมออกมาแรงๆ คล้าย "พ" (สังเกตลูกศรสีทองพุ่งออกจากปาก)' },
    m: { tag: 'ริมฝีปากปิด · เสียงขึ้นจมูก', tip: 'ปิดริมฝีปากสนิท เพดานอ่อนด้านหลังเปิดลง ให้ลมเสียงก้องขึ้นโพรงจมูก (เม็ดลมสีฟ้าออกทางจมูก)' },
    f: { tag: 'ฟันบนแตะริมฝีปากล่าง', tip: 'ดูมุมหน้าตรงและด้านข้าง: ฟันหน้าบนแตะเบาๆ บนริมฝีปากล่าง แล้วเป่าลมเสียดสีออกมาเป็นเสียง "ฟ"' },
    d: { tag: 'ปลายลิ้นแตะปุ่มเหงือกบน · ไม่พ่นลม', tip: 'ยกเฉพาะ "ปลายลิ้น" แตะปุ่มเหงือกหลังฟันบน (เห็นช่องว่างใต้ลิ้น) แล้วดีดออกเบาๆ คล้าย "ต"' },
    t: { tag: 'ปลายลิ้นแตะปุ่มเหงือกบน · พ่นลมแรง!', tip: 'ปลายลิ้นแตะปุ่มเหงือกเหมือน d แต่ดีดออกพร้อมพ่นลมแรงคล้าย "ท"' },
    n: { tag: 'ปลายลิ้นแตะเหงือกบน · ลมขึ้นจมูก', tip: 'แตะปลายลิ้นค้างที่ปุ่มเหงือกบน ขณะที่เพดานอ่อนเปิดลงให้เสียงก้องออกทางโพรงจมูก คล้าย "น"' },
    l: { tag: 'ปลายลิ้นแตะเหงือก · ลมออกข้างลิ้น', tip: 'ปลายลิ้นแตะปุ่มเหงือกบน เส้นเสียงสั่น และปล่อยลมไหลออกสองข้างลิ้น คล้าย "ล"' },
    g: { tag: 'โคนลิ้นยกแตะเพดานอ่อน · ไม่พ่นลม', tip: 'ปลายลิ้นวางราบอยู่หน้าปาก แต่ยก "โคนลิ้นด้านหลัง" ขึ้นแตะเพดานอ่อน แล้วปล่อยเบาๆ คล้าย "ก"' },
    k: { tag: 'โคนลิ้นยกแตะเพดานอ่อน · พ่นลมแรง!', tip: 'ยกโคนลิ้นแตะเพดานอ่อนเหมือน g แล้วพ่นลมแรงจากลำคอ คล้าย "ค"' },
    h: { tag: 'โคนลิ้นยกใกล้เพดานอ่อน · เสียดสีในคอ', tip: 'ยกโคนลิ้นเข้าใกล้เพดานอ่อนโดยเว้นช่องแคบ เป่าลมเสียดสีนุ่มๆ ในลำคอ คล้าย "ฮ/ค"' },
    j: { tag: '⭐ ปลายลิ้นกดหลังฟันล่าง · กลางลิ้นยกโดม', tip: 'สังเกตให้ดี! "ปลายลิ้น" กดต่ำไว้หลังฟันล่าง ไม่ยกขึ้น แต่ยก "กลางลิ้น" โค้งเป็นโดมแตะเพดานแข็ง + มุมปากยิ้ม' },
    q: { tag: '⭐ กลางลิ้นยกโดม · พ่นลมใสแรง!', tip: 'วางลิ้นเหมือน j (ปลายลิ้นกดหลังฟันล่าง กลางลิ้นโค้งแตะเพดานแข็ง) แล้วระเบิดลมใสๆ ออกมาแรงๆ คล้าย "ช" ใส' },
    x: { tag: '⭐ กลางลิ้นยกใกล้เพดานแข็ง · ลมเสียดสีใส', tip: 'ปลายลิ้นกดหลังฟันล่าง กลางลิ้นโค้งเข้าใกล้เพดานแข็งเว้นช่องลมแคบ มุมปากฉีกยิ้ม เป่าลมใสๆ ระหว่าง "ซ" กับ "ช"' },
    zh: { tag: '🔥 ปลายลิ้นม้วนงอกลับหลัง · ไม่พ่นลม', tip: 'ม้วน "ปลายลิ้น" งอกลับเป็นตะขอแตะกลางเพดานแข็ง (สังเกตช่องเว้าใต้ลิ้นชัดเจน) ปากห่อนิดๆ ไม่พ่นลม' },
    ch: { tag: '🔥 ปลายลิ้นม้วนงอกลับหลัง · พ่นลมแรง!', tip: 'ม้วนปลายลิ้นงอกลับเป็นตะขอเหมือน zh ปากห่อเล็กน้อย แล้วระเบิดลมออกมาแรงๆ เป็นเสียง "ชร" ทุ้ม' },
    sh: { tag: '🔥 ปลายลิ้นม้วนเว้นช่องลม · เสียดสีทุ้ม', tip: 'ม้วนปลายลิ้นงอกลับเข้าใกล้เพดานแข็ง (ไม่แตะสนิท) เว้นช่องให้ลมเสียดสีทุ้มๆ พุ่งลอดออกมา' },
    r: { tag: '🔥 ปลายลิ้นม้วน + เส้นเสียงสั่น', tip: 'ม้วนปลายลิ้นเหมือน sh แต่เปิด "เส้นเสียงในลำคอสั่น" ไปพร้อมกัน (นุ่มๆ ไม่กระดกรัวแบบ ร ไทย)' },
    z: { tag: 'ปลายลิ้นเหยียดตรงหลังฟันบน · ไม่พ่นลม', tip: 'ห้ามม้วนลิ้น! เหยียด "ปลายลิ้นตรง" ไปแตะด้านหลังฟันหน้าบน แล้วปล่อยสั้นๆ เป็น "จซ" ไม่พ่นลม' },
    c: { tag: 'ปลายลิ้นเหยียดตรงหลังฟันบน · พ่นลมแรง!', tip: 'เหยียดปลายลิ้นตรงแตะหลังฟันบนเหมือน z แล้วพ่นลมแรงลอดไรฟันออกมา' },
    s: { tag: 'ปลายลิ้นเหยียดตรงใกล้ฟัน · ลมลอดฟัน', tip: 'เหยียดปลายลิ้นตรงวางใกล้หลังฟันหน้า (ไม่ม้วนลิ้น) เป่าลมเสียดสีคมชัดลอดไรฟันเป็นเสียง "ซ"' },
    y: { tag: 'กึ่งสระ อี/ย · กลางลิ้นยกสูง', tip: 'ฉีกมุมปากยิ้ม กลางลิ้นยกสูงใกล้เพดานแข็งแล้วลื่นเข้าสู่สระหลัก' },
    w: { tag: 'กึ่งสระ อู/ว · ปากจู๋กลม', tip: 'ดูมุมหน้าตรง: ห่อปากกลมจู๋เหมือน "อู" โคนลิ้นยกสูง แล้วเปิดเข้าสู่สระหลัก' },
    '': { tag: 'เริ่มที่สระโดยตรง', tip: 'ไม่มีพยัญชนะต้น เปิดช่องปากเข้ารูปสระทันที' }
  };

  const VOWEL_COPY = {
    a: { tag: 'สระ อา · อ้าปากกว้าง ลิ้นวางราบต่ำ', tip: 'ลดขากรรไกรล่างลงกว้างๆ ดูมุมหน้าตรงเป็นวงรีใหญ่ วางลิ้นราบต่ำตลอดทั้งลิ้น' },
    o: { tag: 'สระ โอ/อัว · ปากห่อกลม โคนลิ้นถอยหลัง', tip: 'ห่อริมฝีปากเป็นวงกลมยื่นไปข้างหน้า ถอยโคนลิ้นไปด้านหลังระดับกลาง' },
    e: { tag: 'สระ เออ · ปากคลายไม่ห่อ โคนลิ้นถอยหลัง', tip: 'ดูมุมหน้าตรง: อย่าห่อปาก! คลายมุมปากออกด้านข้าง แล้วยกโคนลิ้นด้านหลังขึ้นกลางๆ ออกเสียง "เออ"' },
    eh: { tag: 'สระ เอ/เอีย · ปากฉีกกว้างกลาง กลางลิ้นยก', tip: 'ดึงมุมปากออกด้านข้าง กลางลิ้นยกอยู่ด้านหน้าระดับกลาง' },
    i: { tag: 'สระ อี · ปากฉีกยิ้ม กลางลิ้นยกสูง', tip: 'ดูมุมหน้าตรง: ฉีกมุมปากยิ้มกว้าง ปลายลิ้นกดหลังฟันล่าง กลางลิ้นยกสูงใกล้เพดานแข็ง' },
    u: { tag: 'สระ อู · ปากจู๋เล็ก โคนลิ้นยกสูงด้านหลัง', tip: 'ดูมุมหน้าตรง: ห่อปากจู๋รูเล็กที่สุด พร้อมถอยและยก "โคนลิ้นด้านหลัง" ขึ้นสูง' },
    'ü': { tag: '⭐ สระ อวี (ü) · ลิ้น "อี" + ปากจู๋ "อู"!', tip: 'เทียบสองมุมพร้อมกัน! ด้านข้าง = กลางลิ้นยกสูงหน้าเหมือน "อี" · มุมหน้าตรง = ปากห่อจู๋เล็กเหมือน "อู"!' },
    i_retro: { tag: '⭐ สระ -i หลังลิ้นม้วน · ม้วนลิ้นค้างออก "อือ"', tip: 'หลัง zh/ch/sh/r ตัว i ไม่ใช่ "อี"! คงปลายลิ้นม้วนค้างไว้แล้วสั่นเส้นเสียงออกเสียง "อือ" ลึกในปาก' },
    i_dental: { tag: '⭐ สระ -i หลังลิ้นตรง · ลิ้นตรงค้างออก "อือ"', tip: 'หลัง z/c/s ตัว i ไม่ใช่ "อี"! คงปลายลิ้นเหยียดตรงใกล้ฟันแล้วสั่นเส้นเสียงออก "อือ"' },
    er: { tag: 'สระ เออร์ (er) · ม้วนปลายลิ้นขึ้นท้ายคำ', tip: 'ออกเสียง "เออ" แล้วม้วนปลายลิ้นงอขึ้นเข้าหากลางเพดานโดยไม่แตะเพดาน' }
  };

  const CODA_COPY = {
    n: { tag: 'ตัวสะกด -n · ปลายลิ้นแตะเหงือกบน + ลมขึ้นจมูก', tip: 'ปิดท้ายด้วย "ปลายลิ้น" ยกขึ้นแตะปุ่มเหงือกหลังฟันบน + เพดานอ่อนเปิดลงส่งลมสีฟ้าขึ้นโพรงจมูก (-น)' },
    ng: { tag: 'ตัวสะกด -ng · โคนลิ้นยกแตะเพดานอ่อน + ลมขึ้นจมูก', tip: 'ปลายลิ้นวางต่ำ แต่ยก "โคนลิ้นด้านหลัง" ชนเพดานอ่อน + ส่งลมสีฟ้าขึ้นโพรงจมูกก้องลึก (-ง)' },
    r: { tag: 'ม้วนปลายลิ้นท้ายคำ (-r)', tip: 'ม้วนปลายลิ้นงอขึ้นเล็กน้อยในช่วงท้ายพยางค์' }
  };

  const TONE_META = {
    1: { label: 'เสียง 1 (สูงเรียบ ˉ)', short: 'เสียง 1', color: '#E5483A', fn: (t) => [10 + 80 * t, 14] },
    2: { label: 'เสียง 2 (ไต่ขึ้น ˊ)', short: 'เสียง 2', color: '#D98218', fn: (t) => [12 + 76 * t, 44 - 30 * (t * t * 0.55 + t * 0.45)] },
    3: { label: 'เสียง 3 (กดต่ำ-ตวัด ˇ)', short: 'เสียง 3', color: '#1E8A72', fn: (t) => [10 + 80 * t, t < 0.5 ? (30 + 20 * Math.sin(t * Math.PI)) : (50 - 30 * ((t - 0.5) * 2))] },
    4: { label: 'เสียง 4 (ทุ่มลงเร็ว ˋ)', short: 'เสียง 4', color: '#2B72C4', fn: (t) => [14 + 72 * t, 12 + 36 * Math.pow(t, 1.35)] },
    5: { label: 'เสียงเบา (สั้นนุ่ม ·)', short: 'เสียงเบา', color: '#6E7A7C', fn: (t) => [30 + 40 * t, 31] }
  };

  // Difficult Mandarin sounds + instant Ghost-Overlay comparison pairs!
  const DIFFICULT_PRESETS = [
    {
      group: '1. ลิ้นม้วน (zh/ch/sh/r) เทียบ ลิ้นตรง (z/c/s)',
      desc: 'กดปุ่ม 👻 ซ้อนเงาลิ้น เพื่อเห็นปลายลิ้นม้วนงอ vs เหยียดตรงซ้อนทับกันในปากเดียวทันที!',
      compareDefault: { zh: '四', py: 'sì', label: 's (ลิ้นตรง)' },
      items: [
        { zh: '知', py: 'zhī', th: 'จรือ (ม้วน)', cmpZh: '字', cmpPy: 'zì' },
        { zh: '吃', py: 'chī', th: 'ชรือ (ม้วน+ลม)', cmpZh: '次', cmpPy: 'cì' },
        { zh: '师', py: 'shī', th: 'ซรือ (ม้วน)', cmpZh: '四', cmpPy: 'sì' },
        { zh: '日', py: 'rì', th: 'ยรื่อ (ม้วน+สั่น)', cmpZh: '师', cmpPy: 'shī' },
        { zh: '字', py: 'zì', th: 'จื้อ (ตรง)', cmpZh: '知', cmpPy: 'zhī' },
        { zh: '次', py: 'cì', th: 'ชซื่อ (ตรง+ลม)', cmpZh: '吃', cmpPy: 'chī' },
        { zh: '四', py: 'sì', th: 'ซื่อ (ตรง)', cmpZh: '师', cmpPy: 'shī' }
      ]
    },
    {
      group: '2. กลางลิ้นยกโดม (j / q / x)',
      desc: 'ปลายลิ้นกดหลังฟันล่าง กลางลิ้นยกโค้งชิดเพดานแข็ง + ปากยิ้ม (ต่างจากลิ้นม้วน zh/ch/sh ชัดเจน)',
      items: [
        { zh: '家', py: 'jiā', th: 'เจีย (ไม่พ่นลม)', cmpZh: '知', cmpPy: 'zhī' },
        { zh: '七', py: 'qī', th: 'ชี (พ่นลมใส)', cmpZh: '吃', cmpPy: 'chī' },
        { zh: '西', py: 'xī', th: 'ซี (ลมใส)', cmpZh: '师', cmpPy: 'shī' }
      ]
    },
    {
      group: '3. สระ ü (ปากจู๋ + ลิ้นอี) เทียบ u และ i',
      desc: 'สังเกตมุมหน้าตรง (ปากจู๋เหมือน u) + ด้านข้าง (กลางลิ้นยกหน้าเหมือน i) พร้อมกัน!',
      items: [
        { zh: '女', py: 'nǚ', th: 'หนวี่ (ü)', cmpZh: '五', cmpPy: 'wǔ' },
        { zh: '去', py: 'qù', th: 'ชวี่ (q+ü)', cmpZh: '七', cmpPy: 'qī' },
        { zh: '学', py: 'xué', th: 'เสวีย (x+üe)', cmpZh: '西', cmpPy: 'xī' },
        { zh: '鱼', py: 'yú', th: 'อวี๋ (ü)', cmpZh: '五', cmpPy: 'wǔ' },
        { zh: '五', py: 'wǔ', th: 'อู่ (u โคนลิ้นหลัง)', cmpZh: '鱼', cmpPy: 'yú' }
      ]
    },
    {
      group: '4. ตัวสะกดขึ้นจมูก (-n ปลายลิ้น vs -ng โคนลิ้น) & er',
      desc: 'ดูเงาลิ้นซ้อนท้ายคำ: -n ยกปลายลิ้นหน้า · -ng ยกโคนลิ้นหลัง + เม็ดลมสีฟ้าออกจมูก',
      items: [
        { zh: '山', py: 'shān', th: 'ซาน (-n หน้า)', cmpZh: '上', cmpPy: 'shàng' },
        { zh: '上', py: 'shàng', th: 'ซ่าง (-ng หลัง)', cmpZh: '山', cmpPy: 'shān' },
        { zh: '心', py: 'xīn', th: 'ซิน (-n หน้า)', cmpZh: '星', cmpPy: 'xīng' },
        { zh: '星', py: 'xīng', th: 'ซิง (-ng หลัง)', cmpZh: '心', cmpPy: 'xīn' },
        { zh: '二', py: 'èr', th: 'เอ้อร์ (ม้วนลิ้น)', cmpZh: '饿', cmpPy: 'è' }
      ]
    },
    {
      group: '5. พ่นลมแรง vs ไม่พ่นลม (b/p · d/t · g/k · f)',
      desc: 'เทียบการระเบิดลมสีทองหน้าปากและฟันบนแตะริมฝีปากล่าง',
      items: [
        { zh: '爸', py: 'bà', th: 'ป้า (ไม่พ่นลม)', cmpZh: '怕', cmpPy: 'pà' },
        { zh: '怕', py: 'pà', th: 'ผ้า (พ่นลม!)', cmpZh: '爸', cmpPy: 'bà' },
        { zh: '大', py: 'dà', th: 'ต้า (ไม่พ่นลม)', cmpZh: '他', cmpPy: 'tā' },
        { zh: '他', py: 'tā', th: 'ทา (พ่นลม!)', cmpZh: '大', cmpPy: 'dà' },
        { zh: '哥', py: 'gē', th: 'เกอ (ไม่พ่นลม)', cmpZh: '可', cmpPy: 'kě' },
        { zh: '可', py: 'kě', th: 'เข่อ (พ่นลม!)', cmpZh: '哥', cmpPy: 'gē' },
        { zh: '发', py: 'fā', th: 'ฟา (ฟันแตะปาก)', cmpZh: '爸', cmpPy: 'bà' }
      ]
    }
  ];

  // ==================== PINYIN PARSER & COARTICULATED TIMELINE BUILDER ====================
  function parseSyllable(rawSyl, charOpt) {
    const cleanRaw = String(rawSyl || '').trim().replace(/[.,!?，。！？·'’]/g, '');
    let plain = '';
    let tone = 5;
    for (const ch of cleanRaw.toLowerCase()) {
      if (TONE_MAP[ch]) {
        plain += TONE_MAP[ch][0];
        tone = TONE_MAP[ch][1];
      } else if (ch === 'v') {
        plain += 'ü';
      } else if (/[a-zü]/.test(ch)) {
        plain += ch;
      }
    }

    let initial = '';
    for (const cand of INITIALS) {
      if (plain.startsWith(cand)) {
        initial = cand;
        break;
      }
    }
    let rest = plain.slice(initial.length);

    if (initial === 'y') {
      if (rest.startsWith('u')) {
        initial = '';
        rest = 'ü' + rest.slice(1);
      } else if (rest === 'i' || rest.startsWith('in') || rest.startsWith('ing')) {
        initial = '';
      }
    } else if (initial === 'w' && rest === 'u') {
      initial = '';
      rest = 'u';
    }

    if ((initial === 'j' || initial === 'q' || initial === 'x') && rest.startsWith('u')) {
      rest = 'ü' + rest.slice(1);
    }

    let coda = '';
    let vowelPart = rest;
    if (plain === 'er' || plain === 'r') {
      initial = '';
      vowelPart = 'er';
      coda = '';
    } else if (vowelPart.endsWith('ng')) {
      coda = 'ng';
      vowelPart = vowelPart.slice(0, -2);
    } else if (vowelPart.endsWith('n')) {
      coda = 'n';
      vowelPart = vowelPart.slice(0, -1);
    } else if (vowelPart.endsWith('r') && vowelPart.length > 1) {
      coda = 'r';
      vowelPart = vowelPart.slice(0, -1);
    }

    let mainVowel = 'a';
    let glideVowel = null;
    if (vowelPart === 'er') mainVowel = 'er';
    else if (vowelPart === 'i' && ['zh', 'ch', 'sh', 'r'].includes(initial)) mainVowel = 'i_retro';
    else if (vowelPart === 'i' && ['z', 'c', 's'].includes(initial)) mainVowel = 'i_dental';
    else if (vowelPart === 'ü' || vowelPart === 'üe') { mainVowel = 'ü'; if (vowelPart === 'üe') glideVowel = 'eh'; }
    else if (vowelPart === 'üa') { mainVowel = 'ü'; glideVowel = 'a'; }
    else if (vowelPart === 'ai' || vowelPart === 'uai') { mainVowel = 'a'; glideVowel = 'i'; }
    else if (vowelPart === 'ao' || vowelPart === 'iao') { mainVowel = 'a'; glideVowel = 'u'; }
    else if (vowelPart === 'ei' || vowelPart === 'ui' || vowelPart === 'uei') { mainVowel = vowelPart.startsWith('u') ? 'u' : 'eh'; glideVowel = 'i'; }
    else if (vowelPart === 'ou' || vowelPart === 'iu' || vowelPart === 'iou') { mainVowel = vowelPart.startsWith('i') ? 'i' : 'o'; glideVowel = 'u'; }
    else if (vowelPart === 'ie') { mainVowel = 'i'; glideVowel = 'eh'; }
    else if (vowelPart === 'ia') { mainVowel = 'i'; glideVowel = 'a'; }
    else if (vowelPart === 'ua') { mainVowel = 'u'; glideVowel = 'a'; }
    else if (vowelPart === 'uo') { mainVowel = 'u'; glideVowel = 'o'; }
    else if (vowelPart === 'io') { mainVowel = 'i'; glideVowel = 'o'; }
    else if (vowelPart.includes('a')) mainVowel = 'a';
    else if (vowelPart.includes('o')) mainVowel = 'o';
    else if (vowelPart.includes('e')) mainVowel = 'e';
    else if (vowelPart.includes('ü')) mainVowel = 'ü';
    else if (vowelPart.includes('i')) mainVowel = 'i';
    else if (vowelPart.includes('u')) mainVowel = 'u';

    const initCopy = INITIAL_COPY[initial] || INITIAL_COPY[''];
    const vowelCopy = VOWEL_COPY[mainVowel] || VOWEL_COPY.a;
    const endPose = coda === 'n' ? POSES.coda_n : coda === 'ng' ? POSES.coda_ng : coda === 'r' ? POSES.er : (glideVowel ? POSES[glideVowel] : null);
    const endCopy = coda
      ? CODA_COPY[coda]
      : glideVowel
      ? { tag: `เลื่อนรูปปากปิดท้ายสู่ "${glideVowel}"`, tip: `เลื่อนลิ้นและริมฝีปากต่อเนื่องไปยังสระ "${glideVowel}" อย่างกลมกลืน` }
      : null;

    // Build clickable Phases + Coarticulated Keyframe Timeline (t in 0..1)
    const phases = [];
    const keyframes = [{ t: 0.0, pose: POSES.rest, phaseIdx: 0 }];

    if (initial) {
      const initPose = POSES[initial] || POSES.rest;
      const relKey = ASPIRATED_RELEASE[initial];
      phases.push({
        id: 'initial',
        label: `① พยัญชนะ ${initial}`,
        t: relKey ? 0.34 : 0.22,
        pose: relKey ? POSES[relKey] : initPose,
        holdPose: initPose,
        tag: initCopy.tag,
        tip: initCopy.tip
      });
      keyframes.push({ t: 0.14, pose: initPose, phaseIdx: 0 });
      if (relKey) {
        keyframes.push({ t: 0.24, pose: initPose, phaseIdx: 0 });
        keyframes.push({ t: 0.34, pose: POSES[relKey], phaseIdx: 0 });
      } else {
        keyframes.push({ t: 0.30, pose: initPose, phaseIdx: 0 });
      }
    }

    const vowelPhaseIdx = phases.length;
    const vowelPose = POSES[mainVowel] || POSES.a;
    const vowelStart = initial ? 0.46 : 0.18;
    const vowelEnd = endPose ? 0.68 : 0.90;
    phases.push({
      id: 'vowel',
      label: `${vowelPhaseIdx === 0 ? '①' : '②'} สระ ${rest || mainVowel}`,
      t: (vowelStart + vowelEnd) * 0.5,
      pose: vowelPose,
      holdPose: vowelPose,
      tag: vowelCopy.tag,
      tip: vowelCopy.tip
    });
    keyframes.push({ t: vowelStart, pose: vowelPose, phaseIdx: vowelPhaseIdx });
    keyframes.push({ t: vowelEnd, pose: vowelPose, phaseIdx: vowelPhaseIdx });

    if (endPose && endCopy) {
      const codaIdx = phases.length;
      phases.push({
        id: 'coda',
        label: coda ? `③ ท้ายคำ -${coda}` : `③ เลื่อนสระท้าย`,
        t: 0.88,
        pose: endPose,
        holdPose: endPose,
        tag: endCopy.tag,
        tip: endCopy.tip
      });
      keyframes.push({ t: 0.82, pose: endPose, phaseIdx: codaIdx });
      keyframes.push({ t: 0.96, pose: endPose, phaseIdx: codaIdx });
    }
    keyframes.push({ t: 1.0, pose: endPose || vowelPose, phaseIdx: phases.length - 1 });

    // Representative pose for Ghost-Overlay comparison (picks the most distinctive feature!)
    const signaturePose = initial && ['zh', 'ch', 'sh', 'r', 'z', 'c', 's', 'j', 'q', 'x', 'd', 't', 'g', 'k', 'f', 'p', 'b'].includes(initial)
      ? (coda ? endPose : (POSES[initial] || vowelPose))
      : (coda ? endPose : vowelPose);

    return {
      raw: rawSyl || plain,
      char: charOpt || '',
      plain,
      initial,
      final: rest,
      mainVowel,
      coda,
      tone,
      toneMeta: TONE_META[tone] || TONE_META[5],
      phases,
      keyframes,
      signaturePose
    };
  }

  function splitWordSyllables(hanzi, pinyin) {
    const chars = Array.from(String(hanzi || '')).filter((c) => /[\u4e00-\u9fff]/.test(c));
    const rawParts = String(pinyin || '')
      .trim()
      .split(/[\s\-·,，。！？!?]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!rawParts.length) return [parseSyllable('a', chars[0] || '')];
    return rawParts.map((py, idx) => parseSyllable(py, chars[idx] || chars[0] || ''));
  }

  // ==================== CATMULL-ROM SMOOTH MUSCULAR TONGUE SPLINE ====================
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeInOut(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

  function blendPose(p1, p2, rawT) {
    const a = p1 || POSES.rest;
    const b = p2 || POSES.rest;
    const t = easeInOut(Math.max(0, Math.min(1, rawT || 0)));
    const pts = a.pts.map((pt, i) => [lerp(pt[0], b.pts[i][0], t), lerp(pt[1], b.pts[i][1], t)]);
    const contact = (a.contact && b.contact)
      ? [lerp(a.contact[0], b.contact[0], t), lerp(a.contact[1], b.contact[1], t)]
      : (t < 0.45 ? a.contact : b.contact);
    return {
      jaw: lerp(a.jaw, b.jaw, t),
      lipRound: lerp(a.lipRound, b.lipRound, t),
      lipSpread: lerp(a.lipSpread, b.lipSpread, t),
      lipClose: lerp(a.lipClose, b.lipClose, t),
      labioDental: lerp(a.labioDental, b.labioDental, t),
      velumOpen: lerp(a.velumOpen, b.velumOpen, t),
      voiced: lerp(a.voiced, b.voiced, t),
      zone: t < 0.35 ? a.zone : b.zone,
      air: t < 0.35 ? a.air : b.air,
      contact,
      motionArrow: t < 0.4 ? a.motionArrow : b.motionArrow,
      pts
    };
  }

  function sampleTimeline(sylObj, normT) {
    const t = Math.max(0, Math.min(1, normT || 0));
    const kfs = sylObj.keyframes;
    for (let i = 0; i < kfs.length - 1; i++) {
      if (t >= kfs[i].t && t <= kfs[i + 1].t) {
        const span = Math.max(0.0001, kfs[i + 1].t - kfs[i].t);
        const localT = (t - kfs[i].t) / span;
        return {
          pose: blendPose(kfs[i].pose, kfs[i + 1].pose, localT),
          phaseIdx: localT < 0.35 ? kfs[i].phaseIdx : kfs[i + 1].phaseIdx
        };
      }
    }
    const last = kfs[kfs.length - 1];
    return { pose: last.pose, phaseIdx: last.phaseIdx };
  }

  // Convert 9 anatomical control points into a buttery-smooth Catmull-Rom Cubic Bezier path
  function buildTonguePaths(pts, jawDy) {
    const floorX = 124;
    const floorY = Math.min(212, 186 + jawDy * 0.45);
    const curvePts = [[floorX, floorY], ...pts];

    const tension = 0.20;
    let d = `M ${curvePts[0][0].toFixed(1)} ${curvePts[0][1].toFixed(1)}`;
    for (let i = 0; i < curvePts.length - 1; i++) {
      const p0 = curvePts[Math.max(0, i - 1)];
      const p1 = curvePts[i];
      const p2 = curvePts[i + 1];
      const p3 = curvePts[Math.min(curvePts.length - 1, i + 2)];
      const cp1x = p1[0] + (p2[0] - p0[0]) * tension;
      const cp1y = p1[1] + (p2[1] - p0[1]) * tension;
      const cp2x = p2[0] - (p3[0] - p1[0]) * tension;
      const cp2y = p2[1] - (p3[1] - p1[1]) * tension;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    const bodyD = d + ` L 208 242 L 138 242 L ${floorX.toFixed(1)} ${floorY.toFixed(1)} Z`;

    // Glossy dorsal surface highlight along tipTop -> frontBlade -> midBlade -> postDorsum -> rootUpper
    const hiD = `M ${(pts[2][0] + 4).toFixed(1)} ${(pts[2][1] + 4).toFixed(1)} ` +
      `Q ${pts[3][0].toFixed(1)} ${(pts[3][1] + 5).toFixed(1)}, ${pts[4][0].toFixed(1)} ${(pts[4][1] + 5).toFixed(1)} ` +
      `Q ${pts[5][0].toFixed(1)} ${(pts[5][1] + 6).toFixed(1)}, ${pts[6][0].toFixed(1)} ${(pts[6][1] + 6).toFixed(1)}`;

    // Subtle internal muscular fan arc for authentic 3D depth
    const fiberD = `M ${(pts[1][0] + 12).toFixed(1)} ${(pts[1][1] + 10).toFixed(1)} ` +
      `Q ${((pts[4][0] + pts[5][0]) * 0.5).toFixed(1)} ${(pts[5][1] + 24).toFixed(1)}, ${(pts[7][0] - 10).toFixed(1)} ${(pts[7][1] + 16).toFixed(1)}`;

    return { bodyD, hiD, fiberD };
  }

  // ==================== LV.5 DUAL-VIEW SVG TEMPLATE ====================
  function buildDualViewSVG(uid) {
    return `
      <svg class="mouth-svg-v5" id="${uid}-svg" viewBox="0 0 436 258" role="img" aria-label="แผนภาพแอนิเมชันช่องปาก ลิ้น และมุมหน้าตรง">
        <defs>
          <linearGradient id="${uid}-g-skin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFE6D3"/>
            <stop offset="55%" stop-color="#F7C9AA"/>
            <stop offset="100%" stop-color="#E7B18E"/>
          </linearGradient>
          <linearGradient id="${uid}-g-cavity" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#6B2030"/>
            <stop offset="60%" stop-color="#4A1421"/>
            <stop offset="100%" stop-color="#2E0B14"/>
          </linearGradient>
          <linearGradient id="${uid}-g-tongue" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#F98F87"/>
            <stop offset="48%" stop-color="#E45C58"/>
            <stop offset="100%" stop-color="#B9373B"/>
          </linearGradient>
          <radialGradient id="${uid}-g-zone-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFF2A8" stop-opacity="0.92"/>
            <stop offset="52%" stop-color="#FFB703" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#FFB703" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${uid}-g-nasal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#2DD4BF" stop-opacity="0.34"/>
          </linearGradient>
          <linearGradient id="${uid}-g-lip" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#EA7F7A"/>
            <stop offset="100%" stop-color="#C95653"/>
          </linearGradient>
          <clipPath id="${uid}-tongue-clip">
            <path id="${uid}-tongue-clip-path" d="M 124 184 L 206 204 L 208 242 L 138 242 Z"/>
          </clipPath>
        </defs>

        <!-- LEFT STAGE: HIGH-PRECISION SAGITTAL CROSS-SECTION (0..294) -->
        <rect x="2" y="2" width="292" height="254" rx="18" class="mouth-stage-bg"/>

        <!-- Outer Head Profile Silhouette (graceful anatomical sagittal curve) -->
        <path d="M 104 12 C 186 10 256 38 276 112 L 276 246 L 118 246 L 112 216 C 88 214 68 202 64 184 C 61 170 64 156 66 146 L 58 134 L 62 118 C 58 110 58 102 58 96 L 38 86 C 31 82 34 72 44 65 L 68 45 C 76 26 86 14 104 12 Z"
              fill="url(#${uid}-g-skin)" stroke="#D49B78" stroke-width="2" stroke-linejoin="round"/>

        <!-- Oral Cavity & Pharynx/Trachea -->
        <path d="M 74 118 C 94 100 144 88 198 93 C 228 96 242 120 242 156 L 242 242 L 198 242 L 198 186 C 164 198 106 198 74 162 Z"
              fill="url(#${uid}-g-cavity)"/>

        <!-- Nasal Cavity with subtle anatomical turbinate curves -->
        <path d="M 52 84 C 70 60 120 42 178 45 C 218 48 238 68 238 100 C 224 91 206 85 188 83 C 146 79 102 82 68 90 Z"
              fill="#511C28" stroke="#9B5662" stroke-width="1.2"/>
        <path d="M 96 66 Q 138 56 178 62 M 106 74 Q 144 66 182 71" fill="none" stroke="#7A3644" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
        <path id="${uid}-nasal-lit" d="M 52 84 C 70 60 120 42 178 45 C 218 48 238 68 238 100 C 224 91 206 85 188 83 C 146 79 102 82 68 90 Z"
              fill="url(#${uid}-g-nasal)" opacity="0"/>

        <!-- Hard Palate + Pronounced Alveolar Ridge Bump (ปุ่มเหงือก) -->
        <path d="M 78 122 C 84 114 92 106 104 104 C 118 100 132 92 156 90 C 172 89 182 91 188 94 L 186 102 C 174 99 156 97 136 101 C 122 104 112 110 104 114 C 96 118 89 122 84 126 Z"
              fill="#F6C3B5" stroke="#CC8376" stroke-width="1.2"/>
        <!-- Subtle alveolar ridge highlight mark -->
        <circle cx="101" cy="111" r="2.2" fill="#D96E64" opacity="0.65"/>

        <!-- Movable Soft Palate / Velum + Uvula (เพดานอ่อนและลิ้นไก่) -->
        <path id="${uid}-velum" d="M 186 94 C 204 95 220 98 233 103 C 235 107 230 112 224 110 C 210 107 196 104 185 102 Z"
              fill="#EC9D94" stroke="#C56A62" stroke-width="1.2"/>

        <!-- Upper Incisor Tooth (sculpted enamel) -->
        <path d="M 75 117 L 86 117 L 86 132 C 86 136 77 136 76 131 Z" fill="#FFFFFF" stroke="#CBD5DC" stroke-width="1.3"/>
        <line x1="79" y1="120" x2="79" y2="131" stroke="#EEF3F6" stroke-width="1.6" stroke-linecap="round"/>

        <!-- Movable Lower Jaw + Chin + Lower Tooth -->
        <g id="${uid}-jaw-group">
          <path d="M 65 148 C 72 146 84 148 93 156 L 154 186 L 146 218 L 112 216 C 88 214 68 202 64 184 C 61 170 63 158 65 148 Z"
                fill="url(#${uid}-g-skin)" stroke="#D49B78" stroke-width="1.8"/>
          <path d="M 76 141 L 86 141 L 85 154 C 85 157 77 157 76 153 Z" fill="#FFFFFF" stroke="#CBD5DC" stroke-width="1.3"/>
        </g>

        <!-- Ghost Overlay Comparison Tongue (rendered BEHIND active tongue when A/B compare is on!) -->
        <path id="${uid}-ghost-tongue" d="" fill="rgba(56, 189, 248, 0.22)" stroke="#0EA5E9" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round" opacity="0"/>

        <!-- Organic 8-Point Muscular Tongue Body -->
        <path id="${uid}-tongue" d="" fill="url(#${uid}-g-tongue)" stroke="#A73035" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Active Articulator Zone Illumination (clipped cleanly INSIDE tongue!) -->
        <g clip-path="url(#${uid}-tongue-clip)">
          <circle id="${uid}-zone-glow" cx="120" cy="130" r="30" fill="url(#${uid}-g-zone-glow)" opacity="0"/>
        </g>
        <!-- Glossy dorsal ridge & muscular fiber lines -->
        <path id="${uid}-tongue-hi" d="" fill="none" stroke="#FFD0C8" stroke-width="2.6" stroke-linecap="round" opacity="0.62"/>
        <path id="${uid}-tongue-fiber" d="" fill="none" stroke="#9F2C31" stroke-width="1.5" stroke-linecap="round" opacity="0.32"/>

        <!-- Dynamic Upper & Lower Lips (side view) -->
        <path id="${uid}-upper-lip" d="" fill="url(#${uid}-g-lip)" stroke="#AE4B47" stroke-width="1.2"/>
        <path id="${uid}-lower-lip" d="" fill="url(#${uid}-g-lip)" stroke="#AE4B47" stroke-width="1.2"/>

        <!-- Animated Vocal Cords (เส้นเสียงในลำคอ — glows & oscillates when voiced!) -->
        <g id="${uid}-vocal-cords" transform="translate(220, 224)">
          <rect x="-15" y="-11" width="30" height="22" rx="8" fill="#2A0C14" stroke="#8C4856" stroke-width="1" opacity="0.85"/>
          <path id="${uid}-vc-wave" d="M -11 0 Q -6 -4 0 0 T 11 0" fill="none" stroke="#8C99A0" stroke-width="2.2" stroke-linecap="round"/>
        </g>

        <!-- Dynamic Continuous Animated Airflow Particles Layer -->
        <g id="${uid}-airflow-layer"></g>

        <!-- Clean Directional Motion Arrow (shows curl/lift/drop direction visually!) -->
        <path id="${uid}-motion-arrow" d="" fill="none" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 3" opacity="0"/>

        <!-- Glowing Articulation Contact Ring -->
        <g id="${uid}-contact" opacity="0">
          <circle id="${uid}-contact-outer" cx="101" cy="114" r="12" fill="#F59E0B" opacity="0.28"/>
          <circle id="${uid}-contact-inner" cx="101" cy="114" r="5" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.8"/>
        </g>

        <!-- Clean Anatomical Callouts with Crisp Leader Lines -->
        <g class="mouth-callouts-v5" font-size="9" font-weight="800">
          <text x="148" y="34" text-anchor="middle">โพรงจมูก</text>
          <text x="90" y="96" text-anchor="middle">ปุ่มเหงือก</text>
          <line x1="94" y1="99" x2="100" y2="108" stroke="currentColor" stroke-width="1" opacity="0.55"/>
          <text x="152" y="80" text-anchor="middle">เพดานแข็ง</text>
          <text x="242" y="86" text-anchor="middle">เพดานอ่อน</text>
          <text x="220" y="250" text-anchor="middle" font-size="8.5">เส้นเสียง</text>
        </g>
        <!-- Active Zone Floating Pill Inside Stage (compact top-left, never touches forehead!) -->
        <g id="${uid}-zone-badge" transform="translate(8, 8)">
          <rect x="0" y="0" width="84" height="20" rx="10" class="mouth-zone-pill-bg"/>
          <text id="${uid}-zone-badge-txt" x="42" y="13.2" text-anchor="middle" font-size="8.6" font-weight="800" class="mouth-zone-pill-txt">พักปาก</text>
        </g>
        <!-- Ghost Legend Badge (clean empty bottom-left corner under chin!) -->
        <g id="${uid}-ghost-badge" transform="translate(8, 228)" opacity="0">
          <rect x="0" y="0" width="96" height="20" rx="10" fill="rgba(14,165,233,0.14)" stroke="#0EA5E9" stroke-width="1"/>
          <text id="${uid}-ghost-badge-txt" x="48" y="13.2" text-anchor="middle" font-size="8.8" font-weight="800" fill="#0284C7">👻 เทียบเงา</text>
        </g>

        <!-- RIGHT PANEL TOP: SYNCHRONIZED FRONT-VIEW LIP MIRROR (มุมหน้าตรง) -->
        <g transform="translate(302, 2)">
          <rect x="0" y="0" width="132" height="142" rx="18" class="mouth-stage-bg"/>
          <text x="66" y="19" text-anchor="middle" font-size="10" font-weight="800" class="mouth-panel-title">มุมหน้าตรง (รูปปาก)</text>
          <!-- Subtle face oval backdrop -->
          <ellipse cx="66" cy="78" rx="46" ry="38" fill="url(#${uid}-g-skin)" stroke="#D49B78" stroke-width="1.4" opacity="0.65"/>
          <!-- Inner mouth opening (dark cavity) -->
          <ellipse id="${uid}-front-cavity" cx="66" cy="78" rx="22" ry="8" fill="#46131F"/>
          <!-- Upper teeth visible inside open/smiling/f mouth -->
          <rect id="${uid}-front-teeth-top" x="50" y="69" width="32" height="7" rx="2.5" fill="#FFFFFF" stroke="#D5DEE3" stroke-width="0.8"/>
          <!-- Front tongue peek when mouth open -->
          <ellipse id="${uid}-front-tongue" cx="66" cy="86" rx="14" ry="6" fill="#E45C58" opacity="0.7"/>
          <!-- Outer Sculpted Lips (Cupid's bow upper + full lower lip) -->
          <path id="${uid}-front-upper-lip" d="" fill="url(#${uid}-g-lip)" stroke="#AE4B47" stroke-width="1.2"/>
          <path id="${uid}-front-lower-lip" d="" fill="url(#${uid}-g-lip)" stroke="#AE4B47" stroke-width="1.2"/>
          <!-- Front lip shape caption -->
          <text id="${uid}-front-lip-lbl" x="66" y="132" text-anchor="middle" font-size="9.5" font-weight="800" class="mouth-front-lbl">ปากผ่อนคลาย</text>
        </g>

        <!-- RIGHT PANEL BOTTOM: LIVE 4-TONE PITCH TRACK + STATUS INDICATORS -->
        <g transform="translate(302, 152)">
          <rect x="0" y="0" width="132" height="104" rx="18" class="mouth-stage-bg"/>
          <text id="${uid}-tone-title" x="66" y="18" text-anchor="middle" font-size="9.8" font-weight="800" fill="#E5483A">เสียง 1 (สูงเรียบ)</text>
          <!-- Pitch guide lines -->
          <line x1="16" y1="30" x2="116" y2="30" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3"/>
          <line x1="16" y1="48" x2="116" y2="48" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3"/>
          <line x1="16" y1="66" x2="116" y2="66" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3"/>
          <path id="${uid}-tone-path" d="M 16 32 L 116 32" fill="none" stroke="#E5483A" stroke-width="3.4" stroke-linecap="round"/>
          <circle id="${uid}-tone-dot" cx="16" cy="32" r="4.8" fill="#E5483A" stroke="#FFFFFF" stroke-width="1.8"/>
          <!-- Live Voice / Air / Nasal Status Chips -->
          <text id="${uid}-status-pill" x="66" y="92" text-anchor="middle" font-size="9.2" font-weight="800" class="mouth-status-txt">เตรียมออกเสียง</text>
        </g>
      </svg>
    `;
  }

  // ==================== APPLY POSE + CONTINUOUS AIRFLOW AT 60FPS ====================
  function applyDualPose(uid, pose, toneMeta, toneProgress, clockSec, ghostPose, ghostLabel) {
    const jawDy = pose.jaw * 24;
    const roundDx = pose.lipRound * 12;

    // 1. Lower Jaw + Lower Tooth
    const jawGroup = document.getElementById(`${uid}-jaw-group`);
    if (jawGroup) {
      jawGroup.setAttribute('transform', `translate(${(pose.jaw * 3.5).toFixed(1)}, ${jawDy.toFixed(1)})`);
    }

    // 2. Side-View Sculpted Upper & Lower Lips
    const uLip = document.getElementById(`${uid}-upper-lip`);
    if (uLip) {
      const ux = 56 - roundDx;
      const uy = 113 + (pose.lipClose * 5);
      const uBot = 125 + (pose.lipClose * 7) - (pose.jaw * 2);
      uLip.setAttribute('d', `M ${ux.toFixed(1)} ${(uy + 4).toFixed(1)} C ${(ux + 4).toFixed(1)} ${(uy - 2).toFixed(1)}, 70 ${uy.toFixed(1)}, 76 121 C 71 ${(uBot + 2).toFixed(1)}, ${(ux + 6).toFixed(1)} ${(uBot + 3).toFixed(1)}, ${(ux - 1).toFixed(1)} ${(uBot - 1).toFixed(1)} Z`);
    }
    const lLip = document.getElementById(`${uid}-lower-lip`);
    if (lLip) {
      const lx = 56 - roundDx + (pose.labioDental * 18);
      let ly = 136 + jawDy - (pose.lipClose * (9 + jawDy)) - (pose.labioDental * 8);
      if (pose.lipClose > 0.85) ly = 129;
      const lBot = ly + 12;
      lLip.setAttribute('d', `M ${lx.toFixed(1)} ${(ly + 2).toFixed(1)} C ${(lx + 7).toFixed(1)} ${(ly - 2).toFixed(1)}, ${(73 + pose.labioDental * 5).toFixed(1)} ${(ly + 1).toFixed(1)}, ${(77 + pose.labioDental * 3).toFixed(1)} ${(ly + 8).toFixed(1)} C 72 ${(lBot + 2).toFixed(1)}, ${(lx + 6).toFixed(1)} ${(lBot + 3).toFixed(1)}, ${(lx - 1).toFixed(1)} ${(lBot - 1).toFixed(1)} Z`);
    }

    // 3. Soft Palate / Velum + Uvula (seals against back wall OR lowers to open nasal port!)
    const velum = document.getElementById(`${uid}-velum`);
    const nasalLit = document.getElementById(`${uid}-nasal-lit`);
    if (velum) {
      const vx = 233 - pose.velumOpen * 26;
      const vy = 103 + pose.velumOpen * 29;
      velum.setAttribute('d', `M 186 94 C 204 ${(95 + pose.velumOpen * 8).toFixed(1)}, ${(vx - 8).toFixed(1)} ${(vy - 7).toFixed(1)}, ${vx.toFixed(1)} ${vy.toFixed(1)} C ${(vx + 1).toFixed(1)} ${(vy + 6).toFixed(1)}, ${(vx - 7).toFixed(1)} ${(vy + 9).toFixed(1)}, ${(vx - 12).toFixed(1)} ${(vy + 4).toFixed(1)} C 202 ${(104 + pose.velumOpen * 14).toFixed(1)}, 194 103, 185 102 Z`);
    }
    if (nasalLit) {
      const pulse = pose.velumOpen > 0.5 ? (0.72 + 0.22 * Math.sin(clockSec * 7)) : 0;
      nasalLit.setAttribute('opacity', (pose.velumOpen * pulse).toFixed(2));
    }

    // 4. Organic 8-Point Muscular Tongue Spline + Active Zone Glow
    const tPaths = buildTonguePaths(pose.pts, jawDy);
    const tongueEl = document.getElementById(`${uid}-tongue`);
    const clipEl = document.getElementById(`${uid}-tongue-clip-path`);
    const hiEl = document.getElementById(`${uid}-tongue-hi`);
    const fibEl = document.getElementById(`${uid}-tongue-fiber`);
    if (tongueEl) tongueEl.setAttribute('d', tPaths.bodyD);
    if (clipEl) clipEl.setAttribute('d', tPaths.bodyD);
    if (hiEl) hiEl.setAttribute('d', tPaths.hiD);
    if (fibEl) fibEl.setAttribute('d', tPaths.fiberD);

    // Ghost comparison overlay
    const ghostEl = document.getElementById(`${uid}-ghost-tongue`);
    const ghostBadge = document.getElementById(`${uid}-ghost-badge`);
    const ghostTxt = document.getElementById(`${uid}-ghost-badge-txt`);
    if (ghostEl) {
      if (ghostPose) {
        const gPaths = buildTonguePaths(ghostPose.pts, ghostPose.jaw * 24);
        ghostEl.setAttribute('d', gPaths.bodyD);
        ghostEl.setAttribute('opacity', '1');
        if (ghostBadge) ghostBadge.setAttribute('opacity', '1');
        if (ghostTxt) ghostTxt.textContent = `👻 เทียบ: ${ghostLabel || ''}`;
      } else {
        ghostEl.setAttribute('opacity', '0');
        if (ghostBadge) ghostBadge.setAttribute('opacity', '0');
      }
    }

    // Active tongue zone glow + top-left floating pill + live 4-articulator meter
    const zoneGlow = document.getElementById(`${uid}-zone-glow`);
    const zoneTxt = document.getElementById(`${uid}-zone-badge-txt`);
    if (zoneGlow) {
      if (pose.zone === 'tip') {
        zoneGlow.setAttribute('cx', ((pose.pts[2][0] + pose.pts[3][0]) * 0.5).toFixed(1));
        zoneGlow.setAttribute('cy', ((pose.pts[2][1] + pose.pts[3][1]) * 0.5 + 4).toFixed(1));
        zoneGlow.setAttribute('r', '26');
        zoneGlow.setAttribute('opacity', '0.94');
      } else if (pose.zone === 'blade') {
        zoneGlow.setAttribute('cx', pose.pts[5][0].toFixed(1));
        zoneGlow.setAttribute('cy', (pose.pts[5][1] + 12).toFixed(1));
        zoneGlow.setAttribute('r', '34');
        zoneGlow.setAttribute('opacity', '0.94');
      } else if (pose.zone === 'back') {
        zoneGlow.setAttribute('cx', pose.pts[6][0].toFixed(1));
        zoneGlow.setAttribute('cy', (pose.pts[6][1] + 12).toFixed(1));
        zoneGlow.setAttribute('r', '34');
        zoneGlow.setAttribute('opacity', '0.94');
      } else {
        zoneGlow.setAttribute('opacity', '0');
      }
    }
    if (zoneTxt) {
      const zoneLabels = {
        tip: '✨ ปลายลิ้นทำงาน',
        blade: '✨ กลางลิ้นทำงาน',
        back: '✨ โคนลิ้นทำงาน',
        lips: '✨ ริมฝีปากทำงาน',
        none: pose.jaw > 0.65 ? 'อ้าปากกว้าง' : 'พักปาก'
      };
      zoneTxt.textContent = zoneLabels[pose.zone] || 'พร้อมออกเสียง';
    }
    const meter = document.getElementById(`${uid}-zone-meter`);
    if (meter) {
      meter.querySelectorAll('[data-zm]').forEach((el) => {
        el.classList.toggle('active', el.dataset.zm === pose.zone);
      });
    }

    // 5. Contact ring & directional motion cue
    const contactG = document.getElementById(`${uid}-contact`);
    if (contactG) {
      if (pose.contact) {
        contactG.setAttribute('opacity', '1');
        const pulseR = 10 + 3.5 * Math.sin(clockSec * 6);
        const outer = document.getElementById(`${uid}-contact-outer`);
        const inner = document.getElementById(`${uid}-contact-inner`);
        if (outer) { outer.setAttribute('cx', pose.contact[0].toFixed(1)); outer.setAttribute('cy', pose.contact[1].toFixed(1)); outer.setAttribute('r', pulseR.toFixed(1)); }
        if (inner) { inner.setAttribute('cx', pose.contact[0].toFixed(1)); inner.setAttribute('cy', pose.contact[1].toFixed(1)); }
      } else {
        contactG.setAttribute('opacity', '0');
      }
    }
    const arrowEl = document.getElementById(`${uid}-motion-arrow`);
    if (arrowEl) {
      if (pose.motionArrow) {
        arrowEl.setAttribute('d', pose.motionArrow);
        arrowEl.setAttribute('opacity', '0.88');
        arrowEl.setAttribute('stroke-dashoffset', (-clockSec * 16).toFixed(1));
      } else {
        arrowEl.setAttribute('opacity', '0');
      }
    }

    // 6. Animated Vocal Cords (เส้นเสียงในลำคอ)
    const vcWave = document.getElementById(`${uid}-vc-wave`);
    if (vcWave) {
      if (pose.voiced > 0.35) {
        const amp = (3.5 + 3.5 * pose.voiced) * Math.sin(clockSec * 32);
        vcWave.setAttribute('d', `M -11 0 Q -5.5 ${(-amp).toFixed(1)} 0 0 T 11 0`);
        vcWave.setAttribute('stroke', '#F97316');
        vcWave.setAttribute('stroke-width', '2.8');
      } else {
        vcWave.setAttribute('d', 'M -11 0 L 11 0');
        vcWave.setAttribute('stroke', '#788790');
        vcWave.setAttribute('stroke-width', '2');
      }
    }

    // 7. Continuous Animated Airflow Streamlines & Particles
    const airLayer = document.getElementById(`${uid}-airflow-layer`);
    if (airLayer) {
      airLayer.innerHTML = buildAirflowSVG(pose, clockSec);
    }

    // 8. Synchronized FRONT-VIEW LIP MIRROR (มุมหน้าตรง)
    updateFrontLipMirror(uid, pose);

    // 9. Live 4-Tone Pitch Track + Status Pill
    if (toneMeta) {
      const tTitle = document.getElementById(`${uid}-tone-title`);
      const tPath = document.getElementById(`${uid}-tone-path`);
      const tDot = document.getElementById(`${uid}-tone-dot`);
      const sPill = document.getElementById(`${uid}-status-pill`);
      if (tTitle) { tTitle.textContent = toneMeta.label; tTitle.setAttribute('fill', toneMeta.color); }
      const pts = [];
      for (let i = 0; i <= 12; i++) {
        const [px, py] = toneMeta.fn(i / 12);
        pts.push(`${(16 + (px / 100) * 100).toFixed(1)},${(22 + (py / 60) * 48).toFixed(1)}`);
      }
      if (tPath) { tPath.setAttribute('d', 'M ' + pts.join(' L ')); tPath.setAttribute('stroke', toneMeta.color); }
      if (tDot) {
        const [dx, dy] = toneMeta.fn(Math.max(0, Math.min(1, toneProgress || 0)));
        tDot.setAttribute('cx', (16 + (dx / 100) * 100).toFixed(1));
        tDot.setAttribute('cy', (22 + (dy / 60) * 48).toFixed(1));
        tDot.setAttribute('fill', toneMeta.color);
      }
      if (sPill) {
        let statusStr = 'พร้อมออกเสียง';
        let statusColor = '#64748B';
        if (pose.air === 'aspirated') { statusStr = '💨 พ่นลมแรงออกจากปาก!'; statusColor = '#D97706'; }
        else if (pose.air === 'nasal') { statusStr = '👃 ลมก้องขึ้นโพรงจมูก'; statusColor = '#0284C7'; }
        else if (pose.air === 'fricative') { statusStr = pose.voiced > 0.5 ? '〰️ เสียดสี + เส้นเสียงสั่น' : '〰️ ลมเสียดสีลอดช่องแคบ'; statusColor = '#0F766E'; }
        else if (pose.air === 'pressure') { statusStr = '🔒 กักลมก่อนปล่อยออก'; statusColor = '#DC2626'; }
        else if (pose.voiced > 0.5) { statusStr = '🔊 เส้นเสียงสั่น (เสียงก้อง)'; statusColor = '#E5483A'; }
        sPill.textContent = statusStr;
        sPill.setAttribute('fill', statusColor);
      }
    }
  }

  function buildAirflowSVG(pose, clockSec) {
    const phase = (clockSec * 1.45) % 1;
    let out = '';

    if (pose.air === 'aspirated') {
      // Energetic exploding golden puff waves shooting forward out of the lips!
      for (let i = 0; i < 3; i++) {
        const p = (phase + i * 0.33) % 1;
        const x = 52 - p * 44;
        const spread = 4 + p * 16;
        const op = (1 - p) * 0.95;
        out += `<path d="M ${(x + 8).toFixed(1)} ${(132 - spread * 0.5).toFixed(1)} L ${x.toFixed(1)} ${(132 - spread).toFixed(1)} M ${(x + 10).toFixed(1)} 134 L ${(x - 4).toFixed(1)} 134 M ${(x + 8).toFixed(1)} ${(136 + spread * 0.5).toFixed(1)} L ${x.toFixed(1)} ${(136 + spread).toFixed(1)}" stroke="#F59E0B" stroke-width="${(3.2 - p * 1.6).toFixed(1)}" stroke-linecap="round" opacity="${op.toFixed(2)}"/>`;
      }
      out += `<text x="10" y="109" font-size="10.5" font-weight="900" fill="#D97706" class="mouth-air-label">พ่นลม!</text>`;
    } else if (pose.air === 'fricative') {
      // Continuous shimmering teal turbulence streaming from constriction through lips
      const dashOff = (-clockSec * 42).toFixed(1);
      const startX = pose.contact ? pose.contact[0] : 120;
      const startY = pose.contact ? pose.contact[1] + 5 : 128;
      out += `<path d="M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${((startX + 54) * 0.5).toFixed(1)} 124 46 131 T 10 131" fill="none" stroke="#14B8A6" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="7 5" stroke-dashoffset="${dashOff}"/>`;
      out += `<path d="M ${(startX - 8).toFixed(1)} ${(startY + 4).toFixed(1)} Q ${((startX + 44) * 0.5).toFixed(1)} 138 42 137 T 14 137" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 6" stroke-dashoffset="${dashOff}"/>`;
      out += `<text x="8" y="116" font-size="10" font-weight="900" fill="#0F766E" class="mouth-air-label">ลมเสียดสี</text>`;
    } else if (pose.air === 'nasal') {
      // Glowing blue air beads traveling UP behind lowered velum, through nasal cavity, and out the nose!
      const pathPts = [[224, 196], [224, 140], [216, 86], [176, 62], [126, 60], [74, 76], [34, 92], [12, 102]];
      const dashOff = (-clockSec * 36).toFixed(1);
      out += `<path d="M 224 196 L 224 140 Q 222 72 174 62 Q 124 54 74 76 L 24 96" fill="none" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="6 6" stroke-dashoffset="${dashOff}" opacity="0.85"/>`;
      for (let i = 0; i < 4; i++) {
        const u = ((clockSec * 0.75 + i * 0.25) % 1) * (pathPts.length - 1);
        const idx = Math.floor(u);
        const f = u - idx;
        const pA = pathPts[idx];
        const pB = pathPts[Math.min(pathPts.length - 1, idx + 1)];
        const bx = lerp(pA[0], pB[0], f);
        const by = lerp(pA[1], pB[1], f);
        out += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1" opacity="0.92"/>`;
      }
      out += `<text x="8" y="64" font-size="10" font-weight="900" fill="#0284C7" class="mouth-air-label">ลมขึ้นจมูก</text>`;
    } else if (pose.air === 'vocal') {
      // Warm voiced air flowing gently up from throat across mouth and out lips
      const dashOff = (-clockSec * 28).toFixed(1);
      out += `<path d="M 222 204 Q 224 142 184 128 Q 130 120 62 133 L 16 133" fill="none" stroke="#F97316" stroke-width="2.3" stroke-linecap="round" stroke-dasharray="6 8" stroke-dashoffset="${dashOff}" opacity="0.65"/>`;
    } else if (pose.air === 'pressure') {
      // Subtle pressure pulses building right behind closure point
      const px = pose.contact ? pose.contact[0] + 10 : 90;
      const py = pose.contact ? pose.contact[1] + 6 : 134;
      const r = 5 + 4 * ((clockSec * 2.2) % 1);
      out += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="#F59E0B" stroke-width="2" opacity="${(0.85 - (r - 5) * 0.16).toFixed(2)}"/>`;
    }

    return out;
  }

  function updateFrontLipMirror(uid, pose) {
    const cx = 66, cy = 78;
    // Calculate realistic front-view mouth opening width & height
    const wHalf = Math.max(9, Math.min(35, 22 + pose.lipSpread * 12 - pose.lipRound * 12.5));
    const openH = pose.lipClose > 0.78
      ? 0.5
      : pose.labioDental > 0.5
      ? 4.5
      : Math.max(3.5, pose.jaw * 20 - pose.lipRound * 3 + (pose.lipRound > 0.8 ? 5 : 0));

    const cav = document.getElementById(`${uid}-front-cavity`);
    const teeth = document.getElementById(`${uid}-front-teeth-top`);
    const fTongue = document.getElementById(`${uid}-front-tongue`);
    const uLip = document.getElementById(`${uid}-front-upper-lip`);
    const lLip = document.getElementById(`${uid}-front-lower-lip`);
    const lbl = document.getElementById(`${uid}-front-lip-lbl`);

    if (cav) {
      cav.setAttribute('rx', (wHalf * 0.88).toFixed(1));
      cav.setAttribute('ry', openH.toFixed(1));
      cav.setAttribute('opacity', pose.lipClose > 0.85 ? '0' : '1');
    }

    if (teeth) {
      const showTeeth = pose.lipClose < 0.7 && (pose.labioDental > 0.4 || pose.lipSpread > 0.3 || pose.jaw > 0.25);
      const tw = Math.min(wHalf * 1.45, 32);
      teeth.setAttribute('x', (cx - tw / 2).toFixed(1));
      teeth.setAttribute('y', (cy - openH + (pose.labioDental > 0.5 ? 2 : 0)).toFixed(1));
      teeth.setAttribute('width', tw.toFixed(1));
      teeth.setAttribute('height', (pose.labioDental > 0.5 ? 7.5 : Math.min(7, openH + 1)).toFixed(1));
      teeth.setAttribute('opacity', showTeeth ? '0.96' : '0');
    }

    if (fTongue) {
      const showT = pose.lipClose < 0.6 && pose.jaw > 0.28 && pose.lipRound < 0.75;
      fTongue.setAttribute('rx', (wHalf * 0.56).toFixed(1));
      fTongue.setAttribute('ry', Math.min(7, openH * 0.48).toFixed(1));
      fTongue.setAttribute('cy', (cy + openH * 0.52).toFixed(1));
      fTongue.setAttribute('opacity', showT ? '0.82' : '0');
    }

    const lipThick = 6.2 + pose.lipRound * 3.8;
    const cornerY = cy + (pose.lipSpread * -2.2) + (pose.lipRound * 1.2);
    if (uLip) {
      const topY = cy - openH - lipThick;
      const midInY = cy - openH;
      const d = `M ${(cx - wHalf - 4).toFixed(1)} ${cornerY.toFixed(1)} ` +
        `Q ${(cx - wHalf * 0.45).toFixed(1)} ${(topY - 2).toFixed(1)}, ${cx} ${(topY + 2).toFixed(1)} ` +
        `Q ${(cx + wHalf * 0.45).toFixed(1)} ${(topY - 2).toFixed(1)}, ${(cx + wHalf + 4).toFixed(1)} ${cornerY.toFixed(1)} ` +
        `Q ${(cx + wHalf * 0.5).toFixed(1)} ${midInY.toFixed(1)}, ${cx} ${midInY.toFixed(1)} ` +
        `Q ${(cx - wHalf * 0.5).toFixed(1)} ${midInY.toFixed(1)}, ${(cx - wHalf - 4).toFixed(1)} ${cornerY.toFixed(1)} Z`;
      uLip.setAttribute('d', d);
    }
    if (lLip) {
      const botY = cy + openH + lipThick + 1.5;
      const midInY = cy + openH - (pose.labioDental * 2);
      const d = `M ${(cx - wHalf - 4).toFixed(1)} ${cornerY.toFixed(1)} ` +
        `Q ${(cx - wHalf * 0.5).toFixed(1)} ${midInY.toFixed(1)}, ${cx} ${midInY.toFixed(1)} ` +
        `Q ${(cx + wHalf * 0.5).toFixed(1)} ${midInY.toFixed(1)}, ${(cx + wHalf + 4).toFixed(1)} ${cornerY.toFixed(1)} ` +
        `Q ${(cx + wHalf * 0.55).toFixed(1)} ${botY.toFixed(1)}, ${cx} ${botY.toFixed(1)} ` +
        `Q ${(cx - wHalf * 0.55).toFixed(1)} ${botY.toFixed(1)}, ${(cx - wHalf - 4).toFixed(1)} ${cornerY.toFixed(1)} Z`;
      lLip.setAttribute('d', d);
    }

    if (lbl) {
      let text = 'ปากผ่อนคลาย';
      if (pose.lipClose > 0.78) text = 'ริมฝีปากปิดสนิท';
      else if (pose.labioDental > 0.5) text = 'ฟันบนแตะริมฝีปากล่าง';
      else if (pose.lipRound > 0.8) text = 'ปากห่อจู๋เป็นวงกลมเล็ก';
      else if (pose.lipRound > 0.35) text = 'ปากห่อกลมเล็กน้อย';
      else if (pose.jaw > 0.7) text = 'อ้าปากกว้างเต็มที่';
      else if (pose.lipSpread > 0.65) text = 'มุมปากฉีกยิ้มออกข้าง';
      else if (pose.lipSpread > 0.28) text = 'มุมปากคลายออกด้านข้าง';
      lbl.textContent = text;
    }
  }

  // ==================== CONTINUOUS 60FPS CONTROLLER (PLAY / LOOP / SCRUB / AMBIENT) ====================
  let activeRaf = null;
  let activeTimers = [];

  function stopAnimations() {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
    activeTimers.forEach((t) => clearTimeout(t));
    activeTimers = [];
  }

  function createEngine(uid, getState) {
    let playing = false;
    let progress = 0.22; // 0..1 on timeline
    let speed = 0.65;    // 0.35 | 0.65 | 1.0
    let loop = false;
    let lastTs = 0;
    let onFinishCb = null;

    function syncUI(sample) {
      const st = getState();
      const syl = st.syl;
      const p = syl.phases[Math.min(sample.phaseIdx, syl.phases.length - 1)] || syl.phases[0];
      const tagEl = document.getElementById(`${uid}-phase-tag`);
      const tipEl = document.getElementById(`${uid}-phase-tip`);
      if (tagEl && p) tagEl.textContent = p.tag;
      if (tipEl && p) tipEl.textContent = p.tip;

      const host = document.getElementById(`${uid}-phases`);
      if (host) {
        host.querySelectorAll('[data-mouth-phase]').forEach((b) => {
          b.classList.toggle('active', Number(b.dataset.mouthPhase) === sample.phaseIdx);
        });
      }
      const scrub = document.getElementById(`${uid}-scrubber`);
      if (scrub && document.activeElement !== scrub) {
        scrub.value = String(Math.round(progress * 1000));
      }
      const playBtn = document.getElementById(`${uid}-play-btn`);
      if (playBtn) {
        playBtn.textContent = playing ? '⏸ หยุดชั่วคราว' : '▶️ เล่นพร้อมเสียง';
      }
    }

    function frame(now) {
      const svg = document.getElementById(`${uid}-svg`);
      if (!svg || !svg.isConnected) {
        activeRaf = null;
        return;
      }
      const dt = lastTs ? Math.min(0.06, Math.max(0, (now - lastTs) / 1000)) : 0.016;
      lastTs = now;

      const st = getState();
      const syl = st.syl;

      if (playing) {
        const baseDurSec = 1.05; // 1.0x natural speech duration
        progress += dt / (baseDurSec / speed);
        if (progress >= 1) {
          if (loop) {
            progress = 0;
            if (global.ZileAudio && syl.char && !st.muteLoopAudio) {
              global.ZileAudio.speak(syl.char, { slow: speed < 0.85 });
            }
          } else {
            progress = 1;
            playing = false;
            const cb = onFinishCb;
            onFinishCb = null;
            if (typeof cb === 'function') setTimeout(cb, 0);
          }
        }
      }

      const sample = sampleTimeline(syl, progress);
      const toneProg = progress < 0.2 ? 0 : Math.min(1, (progress - 0.2) / 0.72);
      applyDualPose(uid, sample.pose, syl.toneMeta, toneProg, now / 1000, st.ghostPose, st.ghostLabel);
      syncUI(sample);

      activeRaf = requestAnimationFrame(frame);
    }

    function ensureLoop() {
      if (!activeRaf) {
        lastTs = performance.now();
        activeRaf = requestAnimationFrame(frame);
      }
    }

    return {
      play(opts = {}) {
        if (typeof opts.speed === 'number') speed = opts.speed;
        progress = 0;
        playing = true;
        onFinishCb = opts.onDone || null;
        const st = getState();
        if (opts.speak !== false && global.ZileAudio && st.syl.char) {
          global.ZileAudio.speak(st.syl.char, { slow: speed < 0.85 });
        }
        ensureLoop();
      },
      togglePlay() {
        if (playing) {
          playing = false;
          syncUI(sampleTimeline(getState().syl, progress));
        } else {
          this.play({ speak: true });
        }
      },
      jumpToPhase(phaseIdx) {
        playing = false;
        const syl = getState().syl;
        const ph = syl.phases[phaseIdx] || syl.phases[0];
        progress = ph ? ph.t : 0.2;
        const sample = { pose: ph.pose, phaseIdx };
        applyDualPose(uid, sample.pose, syl.toneMeta, phaseIdx === 0 ? 0.18 : 0.72, performance.now() / 1000, getState().ghostPose, getState().ghostLabel);
        syncUI(sample);
        ensureLoop();
      },
      scrubTo(norm) {
        playing = false;
        progress = Math.max(0, Math.min(1, norm));
        const st = getState();
        const sample = sampleTimeline(st.syl, progress);
        applyDualPose(uid, sample.pose, st.syl.toneMeta, progress, performance.now() / 1000, st.ghostPose, st.ghostLabel);
        syncUI(sample);
        ensureLoop();
      },
      setSpeed(s) {
        speed = s;
      },
      setLoop(v) {
        loop = Boolean(v);
      },
      isLoop: () => loop,
      getSpeed: () => speed,
      startIdle() {
        ensureLoop();
      },
      destroy: stopAnimations
    };
  }

  let mountCounter = 0;

  // ==================== INLINE STUDY CARD MOUNT (WORKS FOR ALL 3,792 WORDS) ====================
  function mount(containerId, hanzi, pinyin, opts = {}) {
    stopAnimations();
    const container = document.getElementById(containerId);
    if (!container) return null;

    const uid = `zm-${++mountCounter}`;
    const syls = splitWordSyllables(hanzi, pinyin);
    let activeIdx = Math.min(opts.sylIdx || 0, syls.length - 1);
    let speedVal = 0.65;
    let loopVal = false;
    let engine = null;

    function renderInner() {
      stopAnimations();
      const syl = syls[activeIdx];
      const sylTabs = syls.length > 1
        ? `<div class="mouth-syl-tabs">${syls.map((s, i) => `
            <button type="button" class="mouth-syl-btn ${i === activeIdx ? 'active' : ''}" data-mouth-syl="${i}">
              <span class="ms-zh" lang="zh-Hans">${s.char || ''}</span>
              <span class="ms-py">${s.raw}</span>
            </button>
          `).join('')}</div>`
        : '';

      const phaseBtns = syl.phases.map((p, i) => `
        <button type="button" class="mouth-phase-btn ${i === 0 ? 'active' : ''}" data-mouth-phase="${i}">${p.label}</button>
      `).join('');

      container.innerHTML = `
        <div class="mouth-studio mouth-v5">
          <div class="mouth-studio-head">
            <span class="mouth-badge">👄 สตูดิโอช่องปาก &amp; ลิ้น Lv.5</span>
            <span class="mouth-syl-title"><b lang="zh-Hans">${syl.char || hanzi}</b> · ${syl.raw} · <span style="color:${syl.toneMeta.color};">${syl.toneMeta.short}</span></span>
          </div>
          ${sylTabs}
          <div class="mouth-stage-wrap">${buildDualViewSVG(uid)}</div>

          <div class="mouth-zone-meter" id="${uid}-zone-meter" aria-label="ส่วนของลิ้นและปากที่ทำงาน">
            <span data-zm="lips">👄 ริมฝีปาก</span>
            <span data-zm="tip">🔴 ปลายลิ้น</span>
            <span data-zm="blade">🟠 กลางลิ้น</span>
            <span data-zm="back">🟣 โคนลิ้น</span>
          </div>

          <div class="mouth-scrubber-row">
            <span class="scrub-lbl">เลื่อนดูทีละเสี้ยววินาที</span>
            <input type="range" id="${uid}-scrubber" class="mouth-scrubber" min="0" max="1000" value="220" aria-label="เลื่อนดูจังหวะขยับปากและลิ้น" />
          </div>

          <div class="mouth-phases-row" id="${uid}-phases">${phaseBtns}</div>

          <div class="mouth-coach-box">
            <div class="mouth-coach-tag" id="${uid}-phase-tag">${syl.phases[0].tag}</div>
            <div class="mouth-coach-tip" id="${uid}-phase-tip">${syl.phases[0].tip}</div>
          </div>

          <div class="mouth-controls">
            <button type="button" class="btn btn-primary btn-sm" id="${uid}-play-btn">▶️ เล่นพร้อมเสียง</button>
            ${syls.length > 1 ? `<button type="button" class="btn btn-jade btn-sm" id="${uid}-play-word">🔁 เล่นทั้งคำ</button>` : ''}
            <button type="button" class="btn btn-soft btn-sm mouth-loop-btn ${loopVal ? 'on' : ''}" id="${uid}-loop-btn">🔁 วนซ้ำ${loopVal ? ' (เปิด)' : ''}</button>
          </div>
          <div class="mouth-speed-bar">
            <span>ความเร็ว:</span>
            ${[[0.35, '0.35x ช้ามาก'], [0.65, '0.65x ช้า'], [1.0, '1x ปกติ']].map(([v, lb]) => `
              <button type="button" class="mouth-spd-btn ${speedVal === v ? 'active' : ''}" data-mouth-spd="${v}">${lb}</button>
            `).join('')}
            <button type="button" class="mouth-spd-btn trainer-link" id="${uid}-open-trainer">🎓 เทียบเสียงยาก</button>
          </div>
        </div>
      `;

      engine = createEngine(uid, () => ({ syl: syls[activeIdx], ghostPose: null, ghostLabel: '', muteLoopAudio: false }));
      engine.setSpeed(speedVal);
      engine.setLoop(loopVal);

      container.querySelectorAll('[data-mouth-syl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIdx = Number(btn.dataset.mouthSyl);
          renderInner();
          engine.play({ speak: true });
        });
      });

      container.querySelectorAll('[data-mouth-phase]').forEach((btn) => {
        btn.addEventListener('click', () => {
          engine.jumpToPhase(Number(btn.dataset.mouthPhase));
        });
      });

      const scrub = document.getElementById(`${uid}-scrubber`);
      if (scrub) {
        scrub.addEventListener('input', (e) => {
          engine.scrubTo(Number(e.target.value) / 1000);
        });
      }

      const playBtn = document.getElementById(`${uid}-play-btn`);
      if (playBtn) playBtn.addEventListener('click', () => engine.togglePlay());

      const loopBtn = document.getElementById(`${uid}-loop-btn`);
      if (loopBtn) {
        loopBtn.addEventListener('click', () => {
          loopVal = !loopVal;
          engine.setLoop(loopVal);
          loopBtn.classList.toggle('on', loopVal);
          loopBtn.textContent = loopVal ? '🔁 วนซ้ำ (เปิด)' : '🔁 วนซ้ำ';
          if (loopVal) engine.play({ speak: true });
        });
      }

      container.querySelectorAll('[data-mouth-spd]').forEach((btn) => {
        btn.addEventListener('click', () => {
          speedVal = Number(btn.dataset.mouthSpd);
          engine.setSpeed(speedVal);
          container.querySelectorAll('[data-mouth-spd]').forEach((b) => b.classList.toggle('active', Number(b.dataset.mouthSpd) === speedVal));
          engine.play({ speak: true });
        });
      });

      const playWordBtn = document.getElementById(`${uid}-play-word`);
      if (playWordBtn) {
        playWordBtn.addEventListener('click', () => {
          stopAnimations();
          loopVal = false;
          const playAt = (i) => {
            if (i >= syls.length) return;
            activeIdx = i;
            renderInner();
            engine.play({
              speak: true,
              onDone: () => {
                const t = setTimeout(() => playAt(i + 1), 240);
                activeTimers.push(t);
              }
            });
          };
          playAt(0);
        });
      }

      const trainerBtn = document.getElementById(`${uid}-open-trainer`);
      if (trainerBtn) {
        trainerBtn.addEventListener('click', () => {
          document.dispatchEvent(new CustomEvent('zile-open-mouth-trainer'));
        });
      }

      engine.jumpToPhase(0);
    }

    renderInner();
    if (opts.autoPlay !== false && engine) {
      const t = setTimeout(() => engine && engine.play({ speak: false }), 120);
      activeTimers.push(t);
    }

    return {
      play: (slow = true) => engine && engine.play({ speed: slow ? 0.55 : 0.95, speak: false }),
      destroy: stopAnimations
    };
  }

  // ==================== STANDALONE DIFFICULT SOUNDS TRAINER WITH GHOST OVERLAY ====================
  function mountTrainer(containerId, initialZh = '吃', initialPy = 'chī') {
    stopAnimations();
    const container = document.getElementById(containerId);
    if (!container) return;

    const uid = `zmt-${++mountCounter}`;
    let curZh = initialZh;
    let curPy = initialPy;
    let curSyl = parseSyllable(curPy, curZh);
    let ghostOn = true;
    let cmpZh = '次';
    let cmpPy = 'cì';
    let cmpSyl = parseSyllable(cmpPy, cmpZh);
    let speedVal = 0.5;
    let loopVal = false;
    let engine = null;

    function findPresetPair(zh, py) {
      for (const g of DIFFICULT_PRESETS) {
        for (const it of g.items) {
          if (it.zh === zh && it.py === py) return it;
        }
      }
      return null;
    }

    function renderTrainer() {
      stopAnimations();
      const groupsHTML = DIFFICULT_PRESETS.map((g) => `
        <div class="trainer-group">
          <div class="trainer-group-title">${g.group}</div>
          <div class="trainer-group-desc">${g.desc}</div>
          <div class="trainer-chips">
            ${g.items.map((it) => `
              <button type="button" class="trainer-chip ${it.py === curPy && it.zh === curZh ? 'active' : ''}" data-tr-zh="${it.zh}" data-tr-py="${it.py}" data-cmp-zh="${it.cmpZh || ''}" data-cmp-py="${it.cmpPy || ''}">
                <b lang="zh-Hans">${it.zh}</b>
                <span>${it.py}</span>
                <small>${it.th}</small>
              </button>
            `).join('')}
          </div>
        </div>
      `).join('');

      const phaseBtns = curSyl.phases.map((p, i) => `
        <button type="button" class="mouth-phase-btn ${i === 0 ? 'active' : ''}" data-mouth-phase="${i}">${p.label}</button>
      `).join('');

      container.innerHTML = `
        <div class="mouth-studio mouth-v5 trainer-mode">
          <div class="mouth-studio-head">
            <span class="mouth-badge">👄 สาธิตสด Lv.5</span>
            <span class="mouth-syl-title"><b lang="zh-Hans">${curZh}</b> · ${curPy} · <span style="color:${curSyl.toneMeta.color};">${curSyl.toneMeta.short}</span></span>
          </div>
          <div class="mouth-stage-wrap">${buildDualViewSVG(uid)}</div>

          <div class="mouth-zone-meter" id="${uid}-zone-meter" aria-label="ส่วนของลิ้นและปากที่ทำงาน">
            <span data-zm="lips">👄 ริมฝีปาก</span>
            <span data-zm="tip">🔴 ปลายลิ้น</span>
            <span data-zm="blade">🟠 กลางลิ้น</span>
            <span data-zm="back">🟣 โคนลิ้น</span>
          </div>

          <div class="mouth-scrubber-row">
            <span class="scrub-lbl">เลื่อนดูทีละเสี้ยววินาที</span>
            <input type="range" id="${uid}-scrubber" class="mouth-scrubber" min="0" max="1000" value="220" aria-label="เลื่อนดูจังหวะขยับปากและลิ้น" />
          </div>

          <div class="mouth-phases-row" id="${uid}-phases">${phaseBtns}</div>

          <div class="mouth-coach-box">
            <div class="mouth-coach-tag" id="${uid}-phase-tag">${curSyl.phases[0].tag}</div>
            <div class="mouth-coach-tip" id="${uid}-phase-tip">${curSyl.phases[0].tip}</div>
          </div>

          <div class="mouth-controls">
            <button type="button" class="btn btn-primary btn-sm" id="${uid}-play-btn">▶️ เล่นพร้อมเสียง</button>
            <button type="button" class="btn btn-jade btn-sm" id="${uid}-swap-ab">⇄ สลับฟังเทียบ ${cmpZh} (${cmpPy})</button>
            <button type="button" class="btn btn-soft btn-sm mouth-ghost-btn ${ghostOn ? 'on' : ''}" id="${uid}-ghost-btn">👻 ซ้อนเงา ${cmpPy}: ${ghostOn ? 'เปิด' : 'ปิด'}</button>
          </div>
          <div class="mouth-speed-bar">
            <span>ความเร็ว:</span>
            ${[[0.35, '0.35x ช้ามาก'], [0.5, '0.5x ช้า'], [1.0, '1x ปกติ']].map(([v, lb]) => `
              <button type="button" class="mouth-spd-btn ${speedVal === v ? 'active' : ''}" data-mouth-spd="${v}">${lb}</button>
            `).join('')}
            <button type="button" class="mouth-spd-btn ${loopVal ? 'active' : ''}" id="${uid}-loop-btn">🔁 วนซ้ำ</button>
          </div>
        </div>
        <div class="trainer-list">${groupsHTML}</div>
      `;

      engine = createEngine(uid, () => ({
        syl: curSyl,
        ghostPose: ghostOn && cmpSyl ? cmpSyl.signaturePose : null,
        ghostLabel: cmpSyl ? `${cmpSyl.char} ${cmpSyl.raw}` : '',
        muteLoopAudio: false
      }));
      engine.setSpeed(speedVal);
      engine.setLoop(loopVal);

      container.querySelectorAll('[data-mouth-phase]').forEach((btn) => {
        btn.addEventListener('click', () => engine.jumpToPhase(Number(btn.dataset.mouthPhase)));
      });

      const scrub = document.getElementById(`${uid}-scrubber`);
      if (scrub) scrub.addEventListener('input', (e) => engine.scrubTo(Number(e.target.value) / 1000));

      const playBtn = document.getElementById(`${uid}-play-btn`);
      if (playBtn) playBtn.addEventListener('click', () => engine.togglePlay());

      const swapBtn = document.getElementById(`${uid}-swap-ab`);
      if (swapBtn) {
        swapBtn.addEventListener('click', () => {
          const oldZ = curZh, oldP = curPy;
          curZh = cmpZh; curPy = cmpPy;
          cmpZh = oldZ; cmpPy = oldP;
          curSyl = parseSyllable(curPy, curZh);
          cmpSyl = parseSyllable(cmpPy, cmpZh);
          renderTrainer();
          engine.play({ speak: true });
        });
      }

      const ghostBtn = document.getElementById(`${uid}-ghost-btn`);
      if (ghostBtn) {
        ghostBtn.addEventListener('click', () => {
          ghostOn = !ghostOn;
          ghostBtn.classList.toggle('on', ghostOn);
          ghostBtn.textContent = `👻 ซ้อนเงา ${cmpPy}: ${ghostOn ? 'เปิด' : 'ปิด'}`;
          engine.startIdle();
        });
      }

      const loopBtn = document.getElementById(`${uid}-loop-btn`);
      if (loopBtn) {
        loopBtn.addEventListener('click', () => {
          loopVal = !loopVal;
          engine.setLoop(loopVal);
          loopBtn.classList.toggle('active', loopVal);
          if (loopVal) engine.play({ speak: true });
        });
      }

      container.querySelectorAll('[data-mouth-spd]').forEach((btn) => {
        btn.addEventListener('click', () => {
          speedVal = Number(btn.dataset.mouthSpd);
          engine.setSpeed(speedVal);
          container.querySelectorAll('[data-mouth-spd]').forEach((b) => b.classList.toggle('active', Number(b.dataset.mouthSpd) === speedVal));
          engine.play({ speak: true });
        });
      });

      container.querySelectorAll('[data-tr-py]').forEach((btn) => {
        btn.addEventListener('click', () => {
          curZh = btn.dataset.trZh;
          curPy = btn.dataset.trPy;
          curSyl = parseSyllable(curPy, curZh);
          if (btn.dataset.cmpPy) {
            cmpZh = btn.dataset.cmpZh;
            cmpPy = btn.dataset.cmpPy;
            cmpSyl = parseSyllable(cmpPy, cmpZh);
          }
          renderTrainer();
          engine.play({ speak: true });
        });
      });

      engine.jumpToPhase(0);
    }

    const found = findPresetPair(curZh, curPy);
    if (found && found.cmpPy) {
      cmpZh = found.cmpZh;
      cmpPy = found.cmpPy;
      cmpSyl = parseSyllable(cmpPy, cmpZh);
    }

    renderTrainer();
    const t = setTimeout(() => engine && engine.play({ speak: false }), 120);
    activeTimers.push(t);
  }

  global.ZileMouthAnimator = {
    parseSyllable,
    splitWordSyllables,
    mount,
    mountTrainer,
    destroy: stopAnimations,
    DIFFICULT_PRESETS
  };
})(window);
