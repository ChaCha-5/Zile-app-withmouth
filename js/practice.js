// ZìLè v2.0 Practice Engine — Adds 4 Flagship Chineasy Visual Quiz Modes (visual_pick, picto_to_hanzi, visual_match, visual_fusion)
(function (g) {
  'use strict';

  const C = g.ZileCurriculum;
  const V = g.ZileVisual;

  function shuffle(src) {
    const a = src.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const flat = (s) =>
    s
      .normalize('NFD')
      .toLowerCase()
      .replace(/[\u0300\u0301\u0304\u030c]/g, '')
      .normalize('NFC')
      .replace(/u:|ü/g, 'v')
      .replace(/[\s’']/g, '');

  const numbered = (it) =>
    it.pinyin
      .split(' ')
      .map((s, i) => flat(s) + it.tones[i])
      .join('');

  function checkPinyin(it, input) {
    const s = input.toLowerCase().trim().normalize('NFC').replace(/[\s’']/g, '');
    return (
      s === it.pinyin.toLowerCase().replace(/\s/g, '') ||
      (/^[a-zü:0-5]+$/.test(s) && flat(s).replaceAll('0', '5') === numbered(it))
    );
  }

  function distinct(pool, n, first = [], requireDistinctVisual = false) {
    const used = new Set(first.map((i) => i.id));
    const py = new Set(first.map(numbered));
    const meanings = new Set(first.flatMap((i) => i.meaning.split('/').map((x) => x.trim())));
    const vKeys = new Set(requireDistinctVisual && V ? first.map((i) => V.visualKey(i)) : []);
    const out = [];

    for (const i of pool) {
      const ms = i.meaning.split('/').map((x) => x.trim());
      if (used.has(i.id) || py.has(numbered(i)) || ms.some((m) => meanings.has(m))) continue;
      if (requireDistinctVisual && V) {
        if (!V.isStrongPictureItem(i)) continue;
        const vk = V.visualKey(i);
        if (vKeys.has(vk)) continue;
        vKeys.add(vk);
      }
      out.push(i);
      used.add(i.id);
      py.add(numbered(i));
      ms.forEach((m) => meanings.add(m));
      if (out.length === n) break;
    }
    return out;
  }

  const wordPool = (C.CORE_ITEMS || C.ITEMS).filter((i) => Array.from(i.hanzi).length === 1).map((i) => i.hanzi);
  const fullPool = C.CORE_ITEMS || C.ITEMS;
  const strongVisualPool = () => (V ? fullPool.filter((i) => V.isStrongPictureItem(i)) : fullPool);

  function canVisualFusion(item) {
    if (!V || !item || !item.parts || item.parts.length < 2 || item.parts.length > 3) return false;
    return item.parts.every((ch) => V.hasPicto(ch));
  }

  function question(kind, item, pool) {
    if (kind === 'cloze' && !(item.example && item.example.zh && item.example.zh.includes(item.hanzi))) kind = 'thai_to_hanzi';
    if (kind === 'assembly' && !(item.parts && item.parts.length >= 2)) kind = 'tones';
    if (kind === 'listen' && g.ZileStore && g.ZileStore.getState().settings.quiet) kind = 'visual_pick';

    if (kind === 'visual_fusion' && !canVisualFusion(item)) {
      kind = V && V.isStrongPictureItem(item) ? 'visual_pick' : 'meaning';
    }
    if ((kind === 'visual_pick' || kind === 'picto_to_hanzi') && V && !V.isStrongPictureItem(item)) {
      kind = 'meaning';
    }

    if (kind === 'tones') return { kind, item, slots: [] };
    if (kind === 'recall') return { kind, item };
    if (kind === 'assembly') {
      const extras = shuffle(wordPool.filter((h) => !item.parts.includes(h))).slice(0, Math.max(2, 6 - item.parts.length));
      return { kind, item, slots: [], pool: shuffle([...item.parts, ...extras]) };
    }

    const needDistinctPic = kind === 'visual_pick';
    const same = shuffle(pool || []);
    const tier = shuffle(fullPool.filter((i) => i.tierId === item.tierId));
    const allVis = shuffle(strongVisualPool());
    const size = (i) => i.hanzi.length === item.hanzi.length;

    let candidates = [...same.filter(size), ...tier.filter(size), ...same, ...tier];
    if (needDistinctPic) candidates = [...candidates, ...allVis];

    const list = distinct(candidates, 3, [item], needDistinctPic);
    if (list.length < 3) {
      // Graceful fallback if fewer than 3 distinct visual distractors exist
      const fallbackList = distinct([...same, ...tier, ...shuffle(fullPool)], 3, [item], false);
      return { kind: needDistinctPic ? 'meaning' : kind, item, options: shuffle([item, ...fallbackList]) };
    }
    return { kind, item, options: shuffle([item, ...list]) };
  }

  function match(pool) {
    const pairs = distinct(pool, 4);
    return {
      kind: 'match',
      pairs,
      left: shuffle(pairs.map((i) => ({ id: i.id, label: i.hanzi }))),
      right: shuffle(pairs.map((i) => ({ id: i.id, label: i.meaning }))),
      matchedIds: [],
      missed: [],
      selectedLeft: null,
      wrongPair: null,
      mistakes: 0
    };
  }

  function visualMatch(pool) {
    const src = [...shuffle(pool || []), ...shuffle(strongVisualPool())];
    const pairs = distinct(src, 4, [], true);
    if (pairs.length < 4) return match(pool);
    return {
      kind: 'visual_match',
      pairs,
      left: shuffle(pairs.map((i) => ({ id: i.id, item: i }))),
      right: shuffle(pairs.map((i) => ({ id: i.id, label: i.hanzi, item: i }))),
      matchedIds: [],
      missed: [],
      selectedLeft: null,
      wrongPair: null,
      mistakes: 0
    };
  }

  function sentence(scene) {
    const parts = scene.parts;
    const mixed = shuffle(parts);
    if (mixed.join('') === parts.join('')) mixed.push(mixed.shift());
    return {
      kind: 'sentence',
      scene,
      slots: [],
      pool: mixed,
      item: { hanzi: parts.join(''), pinyin: scene.pinyin, meaning: scene.th, parts }
    };
  }

  function build(level, pool = level.items) {
    const items = shuffle(pool);
    // Chineasy-infused core progression: visual_pick & picto_to_hanzi right inside core levels!
    const kinds = ['listen', 'visual_pick', 'picto_to_hanzi', 'pinyin', 'tones', 'assembly'];
    const questions = [];

    if (level.kind === 'apply') {
      kinds.splice(0, 6, 'cloze', 'visual_fusion', 'tones', 'assembly', 'cloze', 'recall');
    }
    if (level.kind === 'check') {
      const missed = (g.ZileStore && g.ZileStore.getState().mistakes) || {};
      items.sort((a, b) => (missed[b.id] || 0) - (missed[a.id] || 0));
      kinds.splice(0, 6, 'listen', 'visual_pick', 'cloze', 'picto_to_hanzi', 'tones', 'assembly', 'recall');
    }

    // Align compound item to assembly/visual_fusion slots when available
    const asmIdx = kinds.indexOf('assembly');
    const compIdx = items.findIndex((i) => i.parts && i.parts.length >= 2);
    if (asmIdx >= 0 && compIdx >= 0 && items[asmIdx]) {
      [items[asmIdx], items[compIdx]] = [items[compIdx], items[asmIdx]];
    }

    const vfIdx = kinds.indexOf('visual_fusion');
    if (vfIdx >= 0) {
      const fusionCand = items.findIndex((i, idx) => idx !== asmIdx && canVisualFusion(i));
      if (fusionCand >= 0 && items[vfIdx]) {
        [items[vfIdx], items[fusionCand]] = [items[fusionCand], items[vfIdx]];
      }
    }

    for (const [i, kind] of kinds.entries()) {
      if (!items[i]) break;
      const effKind = kind === 'assembly' && compIdx === -1 ? 'thai_to_hanzi' : kind;
      questions.push(question(effKind, items[i], pool));
    }

    if (level.kind === 'check') {
      questions.push(match(items.slice(kinds.length)));
      questions.push(sentence(level.scene));
    }
    return questions;
  }

  // Dedicated 100% Chineasy-style Visual Practice Deck (for Home/Review/Explore Collections!)
  function buildVisualDeck(sourceItems, count = 6) {
    const candidates = shuffle((sourceItems && sourceItems.length ? sourceItems : strongVisualPool()).filter((i) => !V || V.isStrongPictureItem(i)));
    const pool = candidates.length >= 4 ? candidates : shuffle(strongVisualPool());
    const qs = [];
    const used = new Set();

    const take = (pred) => {
      const idx = pool.findIndex((x) => !used.has(x.id) && (!pred || pred(x)));
      if (idx === -1) return null;
      used.add(pool[idx].id);
      return pool[idx];
    };

    const q1 = take();
    if (q1) qs.push(question('visual_pick', q1, pool));

    const q2 = take();
    if (q2) qs.push(question('picto_to_hanzi', q2, pool));

    const q3 = take(canVisualFusion) || take();
    if (q3) qs.push(question(canVisualFusion(q3) ? 'visual_fusion' : 'visual_pick', q3, pool));

    const q4 = take();
    if (q4) qs.push(question('visual_pick', q4, pool));

    const q5 = take();
    if (q5) qs.push(question('picto_to_hanzi', q5, pool));

    // Final round: 4-pair Visual Picture <-> Hanzi Matching Board!
    const matchPool = pool.filter((x) => !used.has(x.id));
    qs.push(visualMatch(matchPool.length >= 4 ? matchPool : pool));

    return qs.slice(0, count);
  }

  g.ZilePractice = {
    build,
    buildVisualDeck,
    question,
    match,
    visualMatch,
    sentence,
    numbered,
    checkPinyin,
    flat,
    shuffle
  };
})(window);
