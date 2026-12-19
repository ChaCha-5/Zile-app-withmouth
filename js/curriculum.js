// ZìLè v2.0 · 500 Core Stages + 2,200+ Core Words + 1,650+ Explore Vault + 2,000+ Character 3-Part Visual Atlas
(function (global) {
  'use strict';

  const TONE_MAP = {
    'ā': 1, 'ē': 1, 'ī': 1, 'ō': 1, 'ū': 1, 'ǖ': 1,
    'á': 2, 'é': 2, 'í': 2, 'ó': 2, 'ú': 2, 'ǘ': 2,
    'ǎ': 3, 'ě': 3, 'ǐ': 3, 'ǒ': 3, 'ǔ': 3, 'ǚ': 3,
    'à': 4, 'è': 4, 'ì': 4, 'ò': 4, 'ù': 4, 'ǜ': 4
  };

  function detectSyllableTone(syl) {
    const lower = (syl || '').toLowerCase();
    for (const ch of lower) {
      if (TONE_MAP[ch]) return TONE_MAP[ch];
    }
    return 5;
  }

  function parseTones(pinyin) {
    return (pinyin || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(detectSyllableTone);
  }

  const isHanzi = (ch) => {
    const code = ch.charCodeAt(0);
    return code >= 0x4E00 && code <= 0x9FFF;
  };

  const TIERS = (global.ZileTiers || []).slice();
  const STORIES = (global.ZileStories || []).slice();

  const CHAPTERS = [];
  const LEVELS = [];
  const ITEMS = [];          // 1,320 primary 500-level items (keeps 500-level pace & check invariants exact)
  const CORE_EXTRA = [];     // ~900 Core HSK 1-2 gap-fillers + 600-Char Foundation + HSK 3-4 practical words
  const EXPLORE_COLLECTIONS = [];
  const EXPLORE_ITEMS = [];  // ~1,650 Optional Discovery Vault words (never auto-added to SRS)
  const ALL_ITEMS = [];      // Unified catalog (~3,870+ unique words)

  const itemById = {};
  const itemByHanzi = {};
  const levelByNum = {};
  const usedInMap = {};
  const chapterBonus = {};

  function hydrateRawItem(raw, meta) {
    const hanzi = (raw.h || '').trim();
    if (!hanzi) return null;
    if (itemByHanzi[hanzi]) return itemByHanzi[hanzi];

    const chars = Array.from(hanzi);
    const explicitParts = Array.isArray(raw.parts) && raw.parts.length ? raw.parts : null;
    const inferredType = raw.k
      ? raw.k
      : chars.length === 1 && !explicitParts
      ? 'block'
      : 'compound';

    const parts = explicitParts || (chars.length >= 2 ? chars : null);
    const tones = Array.isArray(raw.tones) ? raw.tones : parseTones(raw.p);
    const exArr = Array.isArray(raw.ex) ? raw.ex : null;

    const item = {
      id: `w_${hanzi}`,
      type: inferredType,
      hanzi,
      pinyin: raw.p || '',
      tones,
      thaiRead: raw.r || '',
      meaning: raw.m || '',
      story: inferredType === 'block' ? (raw.n || '') : '',
      formulaNote: inferredType !== 'block' ? (raw.n || '') : '',
      note: raw.n || '',
      parts,
      visual: raw.visual || null,
      artImage: raw.art || null,
      example: exArr
        ? { zh: exArr[0] || '', pinyin: exArr[1] || '', th: exArr[2] || '' }
        : null,
      tierId: meta.tierId || 'hsk1',
      tierBadge: meta.tierBadge || 'HSK 1',
      chapterId: meta.chapterId || 'ch1',
      levelNum: meta.levelNum || 0,
      band: raw.band || meta.band || 'practical',
      isCoreBonus: Boolean(meta.isCoreBonus),
      isExplore: Boolean(meta.isExplore),
      collectionId: meta.collectionId || null,
      collectionTitle: meta.collectionTitle || null
    };

    ALL_ITEMS.push(item);
    itemById[item.id] = item;
    itemByHanzi[hanzi] = item;
    return item;
  }

  // 1. Hydrate primary 220 word-sets across 4 HSK Tiers
  TIERS.forEach((tier) => {
    tier.levelNums = [];
    (tier.chapters || []).forEach((ch) => {
      const hydratedCh = {
        ...ch,
        tierId: tier.id,
        tierBadge: tier.badge,
        accent: ch.accent || tier.color,
        levels: []
      };

      (ch.levels || []).forEach((lv) => {
        const lvItems = [];
        (lv.items || []).forEach((raw) => {
          const item = hydrateRawItem(raw, {
            tierId: tier.id,
            tierBadge: tier.badge,
            chapterId: ch.id,
            levelNum: lv.num,
            band: tier.id === 'hsk1' || tier.id === 'hsk2' ? 'foundation' : 'practical'
          });
          if (!item) return;
          if (!ITEMS.includes(item)) ITEMS.push(item);
          lvItems.push(item);
        });

        const hydratedLv = {
          id: `lv_${lv.num}`,
          num: lv.num,
          title: lv.title,
          desc: lv.desc || '',
          tierId: tier.id,
          tierBadge: tier.badge,
          chapterId: ch.id,
          chapterTitle: ch.title,
          accent: hydratedCh.accent,
          blocks: lvItems.filter((x) => x.type === 'block'),
          compounds: lvItems.filter((x) => x.type !== 'block'),
          items: lvItems
        };

        hydratedCh.levels.push(hydratedLv);
        LEVELS.push(hydratedLv);
        levelByNum[lv.num] = hydratedLv;
        tier.levelNums.push(lv.num);
      });

      CHAPTERS.push(hydratedCh);
    });
  });

  LEVELS.sort((a, b) => a.num - b.num);

  // Build the 500 ordered stages (220 learn + 220 apply + 60 check)
  const sourceLevels = LEVELS.splice(0);
  const firstStep = {};
  const scenes = new Map((global.ZileScenes || []).map((s) => [s.end, s]));
  let group = [];
  for (const t of TIERS) t.levelNums = [];
  for (const ch of CHAPTERS) ch.levels = [];
  for (const src of sourceLevels) {
    const ch = CHAPTERS.find((c) => c.id === src.chapterId);
    const tier = TIERS.find((t) => t.id === src.tierId);
    const append = (kind, extra = {}) => {
      const num = LEVELS.length + 1;
      const lv = { ...src, id: 'step_' + num, num, kind, source: src.num, ...extra };
      LEVELS.push(lv);
      levelByNum[num] = lv;
      ch.levels.push(lv);
      tier.levelNums.push(num);
    };
    firstStep[src.num] = LEVELS.length + 1;
    for (const it of src.items) it.levelNum = firstStep[src.num];
    group.push(...src.items);
    append('learn');
    append('apply', { title: 'ฝึกใช้คำในบริบท' });
    if (scenes.has(src.num)) {
      const scene = scenes.get(src.num);
      append('check', { title: 'ทดสอบสะสมและเรียงประโยค', scene, items: group, blocks: [], compounds: [] });
      group = [];
    }
  }
  for (const tier of TIERS) {
    tier.levelRange = [tier.levelNums[0], tier.levelNums[tier.levelNums.length - 1]];
    tier.subtitle = tier.subtitle.replace(/เลเวล [0-9–]+/, 'เลเวล ' + tier.levelRange.join('–'));
  }

  // 2. Hydrate Core Expansion Pack (HSK 1-2 100% gap-fillers + 600-Char Foundation + Practical HSK 3-4)
  const tierBadgeMap = { hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4' };
  (global.ZileCoreExpansion || []).forEach((raw) => {
    const h = (raw.h || '').trim();
    if (!h || itemByHanzi[h]) return;
    const tId = raw.tier || 'hsk2';
    const chId = raw.ch || 'ch7';
    const item = hydrateRawItem(raw, {
      tierId: tId,
      tierBadge: tierBadgeMap[tId] || 'HSK 2',
      chapterId: chId,
      levelNum: 0,
      band: raw.band || (tId === 'hsk1' || tId === 'hsk2' ? 'foundation' : 'practical'),
      isCoreBonus: true
    });
    if (item) {
      CORE_EXTRA.push(item);
      if (!chapterBonus[chId]) chapterBonus[chId] = [];
      chapterBonus[chId].push(item);
    }
  });

  // 3. Hydrate Optional Explore Vault Packs (NEVER auto-pushed to SRS!)
  (global.ZileExplorePacks || []).forEach((col) => {
    const colItems = [];
    (col.items || []).forEach((raw) => {
      const h = (raw.h || '').trim();
      if (!h) return;
      if (itemByHanzi[h]) {
        colItems.push(itemByHanzi[h]);
        return;
      }
      const item = hydrateRawItem(raw, {
        tierId: 'explore',
        tierBadge: 'สำรวจ',
        chapterId: col.id,
        levelNum: 0,
        band: 'extend',
        isExplore: true,
        collectionId: col.id,
        collectionTitle: col.title
      });
      if (item) {
        EXPLORE_ITEMS.push(item);
        colItems.push(item);
      }
    });
    EXPLORE_COLLECTIONS.push({
      id: col.id,
      title: col.title,
      subtitle: col.subtitle,
      icon: col.icon || '🧭',
      color: col.color || '#1E8A72',
      banner: col.banner || './images/banner-stories.svg',
      items: colItems
    });
  });

  const CORE_ITEMS = [...ITEMS, ...CORE_EXTRA];

  // Reverse index: compounds/idioms containing each single character across ALL_ITEMS
  ALL_ITEMS.forEach((it) => {
    const chars = it.parts || (Array.from(it.hanzi).length >= 2 ? Array.from(it.hanzi) : []);
    if (chars.length >= 2) {
      const seen = new Set();
      chars.forEach((p) => {
        if (!seen.has(p) && isHanzi(p)) {
          seen.add(p);
          if (!usedInMap[p]) usedInMap[p] = [];
          usedInMap[p].push(it);
        }
      });
    }
  });

  // 4. Build 3-Part 2,000+ Character Visual Atlas (Foundation 600 / Practical 900 / Extend 500+)
  const charMetaMap = new Map();
  function registerChar(ch, sourceItem, priority) {
    if (!isHanzi(ch)) return;
    const existing = charMetaMap.get(ch);
    if (!existing) {
      charMetaMap.set(ch, {
        char: ch,
        priority,
        primaryItem: itemByHanzi[ch] || sourceItem,
        words: [sourceItem]
      });
    } else {
      if (priority < existing.priority) existing.priority = priority;
      if (itemByHanzi[ch]) existing.primaryItem = itemByHanzi[ch];
      if (!existing.words.includes(sourceItem)) existing.words.push(sourceItem);
    }
  }

  // Register characters in pedagogical order: Core HSK 1-2 -> Core HSK 3-4 -> Core Expansion -> Explore Vault
  ITEMS.forEach((it) => {
    const p = it.tierId === 'hsk1' ? 1 : it.tierId === 'hsk2' ? 2 : it.tierId === 'hsk3' ? 3 : 4;
    for (const ch of Array.from(it.hanzi)) registerChar(ch, it, p);
  });
  CORE_EXTRA.forEach((it) => {
    const p = it.band === 'foundation' ? 1.5 : it.tierId === 'hsk2' ? 2.5 : 3.5;
    for (const ch of Array.from(it.hanzi)) registerChar(ch, it, p);
  });
  EXPLORE_ITEMS.forEach((it) => {
    for (const ch of Array.from(it.hanzi)) registerChar(ch, it, 5);
  });

  const sortedChars = [...charMetaMap.values()].sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    const aSingle = itemByHanzi[a.char] ? 0 : 1;
    const bSingle = itemByHanzi[b.char] ? 0 : 1;
    if (aSingle !== bSingle) return aSingle - bSingle;
    return b.words.length - a.words.length;
  });

  const CHAR_ATLAS = {
    all: sortedChars,
    foundation: sortedChars.slice(0, 600),
    practical: sortedChars.slice(600, 1500),
    extend: sortedChars.slice(1500),
    byChar: charMetaMap
  };

  // Building Block Lab tiles & recipes across ALL_ITEMS (so learners discover hundreds of real words!)
  const LAB_TILES = CORE_ITEMS.filter((it) => Array.from(it.hanzi).length === 1);
  const labTileSet = new Set(LAB_TILES.map((t) => t.hanzi));
  const LAB_RECIPES = ALL_ITEMS.filter(
    (it) => it.type !== 'block' && Array.isArray(it.parts) && it.parts.length >= 2 && it.parts.length <= 3 && it.parts.every((p) => labTileSet.has(p))
  );

  function findLabRecipe(selectedHanziArr) {
    if (!selectedHanziArr || selectedHanziArr.length < 2) return null;
    const exactKey = selectedHanziArr.join('+');
    let hit = LAB_RECIPES.find((r) => r.parts.join('+') === exactKey);
    if (hit) return hit;
    const sortedKey = [...selectedHanziArr].sort().join('+');
    hit = LAB_RECIPES.find((r) => Array.from(r.hanzi).length === 1 && [...r.parts].sort().join('+') === sortedKey);
    return hit || null;
  }

  const TONE_GUIDE = [
    { tone: 1, symbol: 'ˉ', sampleZh: '妈', samplePinyin: 'mā', thaiApprox: 'มา (เสียงสามัญสูง คงที่)', meaning: 'แม่', color: '#E5483A', desc: 'ลากเสียงสูงเรียบเสมอกันตลอด (ระดับ 5→5)' },
    { tone: 2, symbol: 'ˊ', sampleZh: '麻', samplePinyin: 'má', thaiApprox: 'หมา (เสียงจัตวา ไต่ขึ้น)', meaning: 'ป่าน / ชา', color: '#D98218', desc: 'เสียงไต่ขึ้นสูงคล้ายน้ำเสียงตอนถามว่า "หือ?" (ระดับ 3→5)' },
    { tone: 3, symbol: 'ˇ', sampleZh: '马', samplePinyin: 'mǎ', thaiApprox: 'หม่า (เสียงต่ำลงแล้วตวัดขึ้น)', meaning: 'ม้า', color: '#1E8A72', desc: 'กดเสียงต่ำลงลึกแล้วตวัดปลายขึ้นเล็กน้อย (ระดับ 2→1→4)' },
    { tone: 4, symbol: 'ˋ', sampleZh: '骂', samplePinyin: 'mà', thaiApprox: 'ม่า (เสียงโท/ตกหนักสั้น)', meaning: 'ดุ / ตำหนิ', color: '#2B72C4', desc: 'ทิ้งเสียงจากสูงลงต่ำอย่างหนักแน่นและฉับไว (ระดับ 5→1)' }
  ];

  const PLACEMENT_BANK = [
    { band: 1, zh: '火山', py: 'huǒ shān', ask: 'คำนี้มีความหมายว่าอะไร?', options: ['ภูเขาไฟ', 'รถไฟ', 'ดอกไม้ไฟ', 'ป่าทึบ'], ans: 0 },
    { band: 1, zh: '明天见', py: 'míng tiān jiàn', ask: 'ประโยคนี้แปลว่าอะไร?', options: ['อรุณสวัสดิ์', 'เจอกันพรุ่งนี้', 'ขอบคุณมาก', 'ยินดีที่ได้รู้จัก'], ans: 1 },
    { band: 1, zh: '我喜欢喝花茶。', py: 'wǒ xǐhuan hē huāchá', ask: 'ประโยคนี้หมายถึงอะไร?', options: ['ฉันชอบกินผลไม้', 'ฉันชอบดื่มชาดอกไม้', 'ฉันกำลังซื้อน้ำชา', 'ฉันไม่ดื่มกาแฟ'], ans: 1 },
    { band: 2, zh: '便宜', py: 'pián yi', ask: 'คำศัพท์ HSK 2 นี้แปลว่าอะไร?', options: ['ราคาแพง', 'ราคาถูก', 'สะดวกสบาย', 'น่าสนใจ'], ans: 1 },
    { band: 2, zh: '虽然下雨了，但是我还是想去。', py: 'suīrán xiàyǔ le, dànshì wǒ háishì xiǎng qù', ask: 'โครงสร้าง "虽然...但是..." มีความหมายว่าอะไร?', options: ['เพราะว่า...ดังนั้น...', 'ถ้าหาก...ก็จะ...', 'ถึงแม้ว่า...แต่ว่า...', 'ไม่เพียงแต่...แต่ยัง...'], ans: 2 },
    { band: 2, zh: '请问去机场怎么走？', py: 'qǐngwèn qù jīchǎng zěnme zǒu', ask: 'ผู้พูดกำลังถามเรื่องอะไร?', options: ['ถามทางไปสนามบิน', 'ถามเวลาเครื่องออก', 'ถามราคาตั๋วรถไฟ', 'ถามหาโรงแรมใกล้ๆ'], ans: 0 },
    { band: 3, zh: '经验', py: 'jīng yàn', ask: 'คำศัพท์ HSK 3 นี้แปลว่าอะไร?', options: ['เศรษฐกิจ', 'ประสบการณ์', 'ความกดดัน', 'ความสำเร็จ'], ans: 1 },
    { band: 3, zh: '除了汉语以外，他还会说日语。', py: 'chúle Hànyǔ yǐwài, tā hái huì shuō Rìyǔ', ask: 'ประโยคนี้แปลว่าอะไร?', options: ['เขาพูดได้เฉพาะภาษาจีนเท่านั้น', 'นอกจากภาษาจีนแล้ว เขายังพูดภาษาญี่ปุ่นได้ด้วย', 'เขาอยากเรียนทั้งภาษาจีนและญี่ปุ่น', 'เขาไม่ค่อยถนัดภาษาญี่ปุ่น'], ans: 1 },
    { band: 3, zh: '环境', py: 'huán jìng', ask: 'คำนี้มีความหมายว่าอะไร?', options: ['สิ่งแวดล้อม', 'ประเพณี', 'การจราจร', 'เทคโนโลยี'], ans: 0 },
    { band: 4, zh: '一举两得', py: 'yī jǔ liǎng dé', ask: 'สำนวนจีนนี้ตรงกับสำนวนไทยข้อใด?', options: ['กบในกะลาครอบ', 'ยิงปืนนัดเดียวได้นกสองตัว', 'วาดงูเติมขา', 'น้ำลดตอผุด'], ans: 1 },
    { band: 4, zh: '坚持不懈', py: 'jiān chí bú xiè', ask: 'สำนวนนี้มีความหมายว่าอะไร?', options: ['ยอมแพ้กลางคัน', 'มุ่งมั่นพากเพียรไม่ย่อท้อ', 'ทำอย่างลวกๆ ไม่ตั้งใจ', 'ตัดสินใจอย่างลังเล'], ans: 1 },
    { band: 4, zh: '既然已经决定了，就不要后悔。', py: 'jìrán yǐjīng juédìng le, jiù búyào hòuhuǐ', ask: 'คำว่า "既然...就..." ในประโยคนี้แปลว่าอะไร?', options: ['ในเมื่อ...ก็...', 'แม้ว่าจะ...ก็ตาม...', 'เว้นเสียแต่ว่า...', 'สู้...ดีกว่า...'], ans: 0 }
  ];

  function colorizePinyinHTML(pinyinStr, tonesArr, enabled = true) {
    if (!enabled || !tonesArr || !tonesArr.length) return pinyinStr;
    const syllables = (pinyinStr || '').trim().split(/\s+/);
    return syllables
      .map((syl, idx) => `<span class="tone-${tonesArr[idx] || 5}">${syl}</span>`)
      .join(' ');
  }

  function colorizeHanziHTML(hanziStr, tonesArr, enabled = true) {
    if (!enabled || !tonesArr || !tonesArr.length) return hanziStr;
    return Array.from(hanziStr || '')
      .map((ch, idx) => `<span class="tone-${tonesArr[idx] || 5}">${ch}</span>`)
      .join('');
  }

  global.ZileCurriculum = {
    firstStep,
    TIERS,
    CHAPTERS,
    LEVELS,
    ITEMS,
    CORE_EXTRA,
    CORE_ITEMS,
    EXPLORE_COLLECTIONS,
    EXPLORE_ITEMS,
    ALL_ITEMS,
    CHAR_ATLAS,
    BLOCKS: ALL_ITEMS.filter((x) => x.type === 'block'),
    COMPOUNDS: ALL_ITEMS.filter((x) => x.type === 'compound'),
    IDIOMS: ALL_ITEMS.filter((x) => x.type === 'idiom'),
    STORIES,
    TONE_GUIDE,
    PLACEMENT_BANK,
    LAB_TILES,
    LAB_RECIPES,
    getTier: (id) => TIERS.find((t) => t.id === id) || TIERS[0],
    getLevel: (num) => levelByNum[Number(num)] || null,
    getItem: (id) => itemById[id] || null,
    getByHanzi: (h) => itemByHanzi[h] || null,
    getChapterBonus: (chId) => chapterBonus[chId] || [],
    getUsedIn: (ch) => (usedInMap[ch] || []).slice(0, 14),
    findLabRecipe,
    colorizePinyinHTML,
    colorizeHanziHTML
  };
})(window);
