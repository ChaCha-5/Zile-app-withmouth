// ZìLè 3.0.1 · spaced retrieval, practice history and migration
(function(g) {
  'use strict';
  const C = g.ZileCurriculum, KEY = 'zile_chinese_state_v3', DAY = 86400000;
  const validIds = new Set((C.ALL_ITEMS || C.ITEMS).map(i => i.id));
  const today = (ago = 0) => {
    const d = new Date(); d.setDate(d.getDate() - ago);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  };
  const base = () => ({
    version: 3, turn: 0, recentSkills: [], scenes: [], practice: null, xp: 0, streak: { count: 0, lastDate: null }, activityLog: {}, srs: {},
    completedLevels: [], placedOutThrough: 0, completedStories: [], discoveredLab: [], stars: [],
    activeTier: 'hsk1', attempts: {}, skills: {}, mistakes: {}, daily: {}, resume: null,
    settings: {
      audioSource: 'auto', voiceName: '', defaultSpeed: 0.92, showToneColors: true, showThaiPhonetic: true,
      soundEffects: true, celebrationFx: true, unlockAll: false, overlayOpacity: 88, theme: 'system', quiet: false, focusMode: false, goal: 6
    }
  });
  function assert(ok) { if (!ok) throw Error('รูปแบบข้อมูลไม่ถูกต้อง'); }
  function map(obj) { assert(obj && typeof obj === 'object' && !Array.isArray(obj)); return Object.entries(obj); }
  function num(v, max = 1e12) { assert(Number.isFinite(v) && v >= 0 && v <= max); return v; }
  function integer(v, max) { const n = num(v, max); assert(Number.isSafeInteger(n)); return n; }
  function level(n, max = C.LEVELS.length) { assert(integer(n, max) > 0); return n; }
  function ids(list, valid) {
    assert(Array.isArray(list) && list.every(x => valid.has(x)));
    return [...new Set(list)];
  }
  const skills = ['context','listen', 'meaning', 'pinyin', 'thai_to_hanzi', 'assembly', 'match', 'cloze', 'tones', 'sentence', 'recall', 'visual_pick', 'picto_to_hanzi', 'visual_match', 'visual_fusion'];

  // Sanitize any anomalous cards produced by older pre-2.5 scheduler versions without losing progress
  function healCard(card, now) {
    if (!card) return card;
    if (card.relearning && card.interval > 0) {
      card.interval = 0;
      card.stability = Math.min(card.stability || 0.5, 0.5);
    }
    // Sub-day hard ratings and long, recovered cards are valid. Loading must
    // never promote a card just because the learner practised it repeatedly.
    return card;
  }

  // Only accept display data that points back into the local curriculum.
  function presentation(v,kind,values,scene){
    if(v===undefined)return {}; // legacy 3.0 bookmark
    const view={failed:v.failed===true,origin:integer(v.origin||0,24),hint:v.hint===true};
    const item=C.getItem(values[0]);
    if(kind.includes('match')){
      view.left=ids(v.left,new Set(values));
      assert(view.left.length>0);
      const targets=new Set(view.left);
      view.missed=ids(v.missed,targets);
      view.matched=ids(v.matched,targets);
    }else if(kind==='assembly'||kind==='sentence'){
      const parts=scene&&kind==='sentence'?scene.parts:item.parts;
      assert(parts && Array.isArray(v.pool) && v.pool.length<=24);
      const rest=v.pool.slice();
      for(const part of parts){
        const i=rest.indexOf(part);assert(i!==-1);rest.splice(i,1);
      }
      if(kind==='sentence')assert(!rest.length);
      else assert(rest.every(x=>typeof x==='string'&&Array.from(x).length===1&&C.getByHanzi(x)));
      view.pool=v.pool.slice();
    }else if(kind!=='tones'&&kind!=='context'&&kind!=='recall'){
      view.options=ids(v.options,validIds);
      assert(view.options.length===4 && view.options.includes(item.id));
    }
    if(kind==='context'||kind==='cloze'){
      const count=Number(!!item.example?.zh.includes(item.hanzi))+
        g.ZileContexts.filter(([h,zh])=>h===item.hanzi&&zh.includes(h)).length;
      view.variant=integer(v.variant,count-1);
    }
    return {view};
  }

  function decode(p) {
    map(p);
    assert([2, 3].includes(p.version) && Array.isArray(p.completedLevels));
    const x = base(), old = p.version === 2;
    const now = Date.now();
    x.xp = integer(p.xp);
    x.turn = integer(p.turn ?? 0);
    if (p.recentSkills) {
      assert(Array.isArray(p.recentSkills) && p.recentSkills.length <= 60);
      x.recentSkills = p.recentSkills.map(([k,v]) => {
        assert(skills.includes(k) && typeof v === 'boolean'); return [k,v];
      });
    }
    if (p.scenes) x.scenes = ids(p.scenes, new Set(C.LEVELS.filter(l=>l.scene).map(l=>l.num))).slice(-12);
    if(p.lastSceneTurn!==undefined) x.lastSceneTurn=integer(p.lastSceneTurn,x.turn);
    if (p.practice) {
      const a=p.practice;
      assert(Array.isArray(a.list) && a.list.length > 0 && a.list.length <= 24);
      assert(['auto','weak','stars','due','hsk1','hsk2','hsk3','hsk4'].includes(a.scope));
      const list=a.list.map(({kind,values,n,view})=>{
        assert(skills.includes(kind));
        if(kind==='sentence'){ assert(C.getLevel(level(n)).scene); return {kind,n,...presentation(view,kind,[],C.getLevel(n).scene)}; }
        const clean=ids(values,validIds);
        assert(clean.length=== (kind.includes('match') ? 4 : 1));
        return {kind,values:clean,...presentation(view,kind,clean)};
      });
      const index=integer(a.index,list.length-1);
      x.practice={list,index,scope:a.scope,ok:integer(a.ok,index),missed:ids(a.missed,validIds),helped:integer(a.helped||0,index)};
    }
    x.placedOutThrough = integer(p.placedOutThrough ?? 0, old ? 220 : 500);
    if (old && x.placedOutThrough) x.placedOutThrough = (C.firstStep[x.placedOutThrough + 1] || 501) - 1;
    const done = new Set();
    for (const n of p.completedLevels) {
      level(n, old ? 220 : 500);
      if (old && n <= p.placedOutThrough) continue;
      done.add(old ? C.firstStep[n] : n);
    }
    x.completedLevels = [...done].sort((a, b) => a - b);
    if (p.activeTier && [...C.TIERS.map(t => t.id), 'stories'].includes(p.activeTier)) x.activeTier = p.activeTier;
    x.completedStories = ids(p.completedStories ?? [], new Set(C.STORIES.map(s => s.id)));
    x.discoveredLab = ids(p.discoveredLab ?? [], validIds);
    x.stars = ids(p.stars ?? [], validIds);
    const isDate = k => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k);
    if (p.streak) { assert(isDate(p.streak.lastDate) || p.streak.lastDate === null); x.streak = { count: integer(p.streak.count), lastDate: p.streak.lastDate }; }
    for (const [date, n] of map(p.activityLog ?? {})) { assert(isDate(date)); x.activityLog[date] = integer(n); }
    for (const [k, v] of map(p.settings ?? {})) {
      if (!Object.hasOwn(x.settings, k)) continue;
      assert(typeof v === typeof x.settings[k]);
      if (k === 'theme') assert(['light', 'dark', 'system'].includes(v));
      if (k === 'audioSource') assert(['browser', 'auto', 'google', 'youdao'].includes(v));
      if (k === 'overlayOpacity') num(v, 100);
      if (k === 'defaultSpeed') assert(num(v, 2) >= 0.4);
      if (k === 'goal') assert([3, 6, 12, 18, 30].includes(v));
      if (k === 'voiceName') assert(v.length < 512);
      x.settings[k] = v;
    }
    for (const [id, c] of map(p.srs)) {
      assert(validIds.has(id)); map(c);
      const card = {};
      for (const k of ['reps', 'lapses', 'correctCount', 'wrongCount']) card[k] = integer(c[k] ?? 0);
      for (const k of ['dueAt', 'lastReviewed']) card[k] = num(c[k], 8e15);
      if (c.stability !== undefined) {
        card.stability = num(c.stability, 365); card.difficulty = num(c.difficulty, 10);
        assert(c.difficulty >= 1 && c.stability > 0); card.relearning = !!c.relearning; card.anchor = num(c.anchor, 8e15);
      }
      card.interval = num(c.interval, 1e8); card.ease = num(c.ease, 5); assert(c.ease >= 1);
      if (old && C.getItem(id).levelNum <= x.placedOutThrough && c.reps === 2 && c.correctCount === 2 &&
        !c.wrongCount && !c.lapses && c.ease === 2.5 && c.interval >= 3 && c.interval <= 20 &&
        c.dueAt - c.lastReviewed === c.interval * DAY && !x.discoveredLab.includes(id)) continue;
      if(c.contexts)card.contexts=integer(c.contexts);
      card.turn=integer(c.turn ?? 0,x.turn);
      card.formats=(c.formats || []).slice(-3);
      assert(Array.isArray(card.formats) && card.formats.every(k=>skills.includes(k)||k==='flash'));
      card.clean=integer(c.clean ?? Math.min(3,card.reps));
      if(c.slip && skills.includes(c.slip)) card.slip=c.slip;
      x.srs[id] = healCard(card, now);
    }
    for (const [id, count] of map(p.mistakes ?? {})) { assert(validIds.has(id)); x.mistakes[id] = integer(count); }
    for (const [k, record] of map(p.skills ?? {})) {
      assert(skills.includes(k));
      x.skills[k] = { total: integer(record.total), ok: integer(record.ok, record.total) };
    }
    for (const [k, a] of map(p.attempts ?? {})) {
      assert(String(level(+k)) === k); x.attempts[k] = { best: integer(a.best, 100), count: integer(a.count) };
    }
    for (const [date, a] of map(p.daily ?? {})) {
      assert(isDate(date)); x.daily[date] = { total: integer(a.total), ok: integer(a.ok, a.total), delayed: integer(a.delayed, a.total), remembered: integer(a.remembered, a.delayed) };
    }
    if (p.resume) {
      const n = level(p.resume.n);
      x.resume = { n, card: integer(p.resume.card, 6) };
      if (p.resume.progress) {
        const a = p.resume.progress, lv = C.getLevel(n), pool = new Set(lv.items.map(i => i.id));
        const size = lv.kind === 'check' ? 9 : 6;
        assert(x.resume.card === 6 && Array.isArray(a.list) && a.list.length === size);
        const index = integer(a.index, size - 1), successes = integer(a.successes, index);
        const list = a.list.map(entry => {
          const kind = entry.kind, values = ids(entry.ids, pool);
          assert(skills.includes(kind));
          if (kind === 'sentence') assert(lv.scene && values.length === 0);
          else if (kind === 'match' || kind === 'visual_match') assert(values.length === 4);
          else assert(values.length === 1);
          return {kind,ids:values,...presentation(entry.view,kind,values,lv.scene)};
        });
        x.resume.progress = { index, successes, list, earned: successes * 3, missed: ids(a.missed, pool) };
      }
    }
    return x;
  }

  let writeError = false, protectedState = false, batching=false;
  // Grading and moving a bookmark are a single persistent update.
  function transaction(fn){
    if(batching) return fn();
    batching=true;
    try { fn(); } finally { batching=false; save(); }
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY) || localStorage.getItem('zile_chinese_state_v2');
      if (raw) return decode(JSON.parse(raw));
      const v1 = localStorage.getItem('zile_chinese_state_v1');
      if (v1) {
        const p = JSON.parse(v1);
        return decode({
          ...base(), version: 2, xp: p.xp || 0, streak: p.streak, settings: p.settings, activityLog: p.activityLog,
          completedLevels: (p.completedLessons || []).slice(0, 220).map((_, i) => i + 1)
        });
      }
    } catch (e) { writeError = true; protectedState = true; }
    return base();
  }
  let state = load();

  function save() {
    if(batching) return true;
    try {
      if (protectedState) throw Error();
      localStorage.setItem(KEY, JSON.stringify(state));
      writeError = false;
    } catch (e) { writeError = true; }
    g.dispatchEvent(new Event('zile-storage'));
    return !writeError;
  }

  function applyAudioSettings() {
    const a = g.ZileAudio, s = state.settings;
    if (!a) return;
    a.setSource(s.audioSource); a.setVoice(s.voiceName); a.setDefaultRate(s.defaultSpeed);
    a.setSfxEnabled(s.soundEffects && !s.quiet);
    a.setQuiet(s.quiet);
  }

  const streak = () => [today(), today(1)].includes(state.streak.lastDate) ? state.streak.count : 0;
  function addXP(points) {
    const d = today();
    if (state.streak.lastDate !== d) state.streak = { lastDate: d, count: streak() + 1 };
    state.xp += points;
    state.activityLog[d] = (state.activityLog[d] || 0) + 1;
    save();
  }
  function blank() { return { total: 0, ok: 0, delayed: 0, remembered: 0 }; }
  function log(kind, ok, delayed = false) {
    const d = state.daily[today()] ??= blank();
    if(kind){ state.recentSkills.push([kind,ok]); if(state.recentSkills.length>60) state.recentSkills.shift(); }
    d.total++; d.ok += Number(ok);
    if (delayed) { d.delayed++; d.remembered += Number(ok); }
    if (kind) {
      const s = state.skills[kind] ??= { total: 0, ok: 0 };
      s.total++; s.ok += Number(ok);
    }
  }
  function card(key, now = Date.now()) {
    assert(validIds.has(key));
    return state.srs[key] ??= {
      ease: 2.5, interval: 0, reps: 0, lapses: 0, formats: [], clean: 0, turn: 0,
      dueAt: now, lastReviewed: now, correctCount: 0, wrongCount: 0,
      stability: 0.5, difficulty: 5, relearning: false, anchor: now
    };
  }
  function ensureCard(key, dueNow = false) {
    const now = Date.now();
    const existed = Boolean(state.srs[key]);
    const c = card(key, now);
    if (!existed && !dueNow) {
      c.interval = 1;
      c.stability = 1;
      c.dueAt = now + DAY;
    } else if (dueNow) {
      c.dueAt = Math.min(c.dueAt, now);
    }
    save();
    return c;
  }

  // ==================== STANDARDIZED MONOTONIC SRS SCHEDULER ====================
  const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
  function roundStep(days) {
    if (days < 1) return 0.5; // 12 hours
    if (days < 7) return Math.round(days * 2) / 2;
    return Math.round(days);
  }

  function retrievability(c, now) {
    if (!c) return 0;
    const elapsed = Math.max(0, (now - (c.anchor ?? c.lastReviewed)) / DAY);
    return Math.pow(1 + (19 / 81) * elapsed / Math.max(0.25, c.stability || c.interval || 0.5), -0.5);
  }

  // On-time ratings grow monotonically. Early practice can keep the same appointment.
  function planAll(c, now) {
    const reps = c ? (c.reps || 0) : 0;
    const curIv = c ? Math.max(0, c.interval || 0) : 0;
    const ease = clamp(c ? (c.ease || 2.5) : 2.5, 1.3, 3.0);
    const diff = clamp(c && Number.isFinite(c.difficulty) ? c.difficulty : 5, 1, 10);
    const relearning = Boolean(c && c.relearning);
    const early = c && c.dueAt > now && c.correctCount + c.wrongCount > 0;
    const elapsedDays = (c && c.lastReviewed) ? Math.max(0, (now - c.lastReviewed) / DAY) : curIv;

    // q = 1 (ลืม / Again): always 10 minutes, resets reps, drops ease & stability
    const p1 = {
      interval: 0,
      reps: 0,
      ease: clamp(ease - 0.20, 1.3, 3.0),
      difficulty: clamp(diff + 1.1, 1, 10),
      stability: clamp((c?.stability || 1) * 0.25, 0.2, 0.8),
      relearning: true,
      anchor: now,
      dueAt: now + 10 * 60 * 1000
    };

    // q = 2 (ยาก / Hard): ALWAYS bounded (0.5d .. max 10d). NEVER jumps to 30 days!
    let iv2;
    if (reps === 0 || relearning || curIv < 0.5) {
      iv2 = 0.5; // 12 hours
    } else if (reps === 1) {
      iv2 = Math.min(1.5, Math.max(0.5, roundStep(curIv * 0.85)));
    } else {
      iv2 = Math.min(10, Math.max(1, roundStep(curIv * 1.1)));
    }
    const p2 = {
      interval: iv2,
      reps: relearning ? 1 : reps + 1,
      ease: clamp(ease - 0.14, 1.3, 3.0),
      difficulty: clamp(diff + 0.5, 1, 10),
      stability: clamp(iv2, 0.5, 10),
      relearning: false,
      anchor: now,
      dueAt: now + iv2 * DAY
    };

    // q = 3 (จำได้ / Good): clean progressive curve 1d -> 3d -> 7d -> iv * ease (max 180d)
    let baseGood;
    if (reps === 0 || relearning) {
      baseGood = 1;
    } else if (reps === 1) {
      baseGood = Math.max(3, roundStep(curIv * 2.2));
    } else if (reps === 2) {
      baseGood = Math.max(7, roundStep(curIv * 2.1));
    } else {
      const overdueBonus = Math.min(curIv * 0.35, Math.max(0, elapsedDays - curIv) * 0.25);
      baseGood = Math.min(180, roundStep(Math.max(curIv + 2, (curIv + overdueBonus) * ease)));
    }
    const iv3 = Math.min(180, Math.max(baseGood,roundStep(iv2 + 0.5)));
    const p3 = {
      interval: iv3,
      reps: reps + 1,
      ease: clamp(ease + 0.02, 1.3, 3.0),
      difficulty: clamp(diff - 0.15, 1, 10),
      stability: clamp(iv3, 1, 180),
      relearning: false,
      anchor: now,
      dueAt: now + iv3 * DAY
    };

    // q = 4 (ง่ายมาก / Easy): accelerates cleanly 4d -> 7d -> 14d -> iv * ease * 1.35 (max 240d)
    let baseEasy;
    if (reps === 0 || relearning) {
      baseEasy = 4;
    } else if (reps === 1) {
      baseEasy = Math.max(7, roundStep(iv3 * 1.8));
    } else if (reps === 2) {
      baseEasy = Math.max(14, roundStep(iv3 * 1.6));
    } else {
      baseEasy = Math.min(240, roundStep(Math.max(iv3 * 1.4, curIv * ease * 1.35)));
    }
    const iv4 = Math.min(240, roundStep(Math.max(baseEasy, iv3 + 2)));
    const p4 = {
      interval: iv4,
      reps: reps + 1,
      ease: clamp(ease + 0.14, 1.3, 3.0),
      difficulty: clamp(diff - 0.65, 1, 10),
      stability: clamp(iv4, 4, 240),
      relearning: false,
      anchor: now,
      dueAt: now + iv4 * DAY
    };

    // Extra practice is not a delayed memory test. Preserve both the anchor
    // and the original appointment. Hard can bring a distant due date closer.
    if (early) {
      const keep = {dueAt:c.dueAt, interval:c.interval, reps:c.reps, anchor:c.anchor ?? c.lastReviewed};
      return {1:p1,2: p2.dueAt<c.dueAt ? {...p2,reps:c.reps} : keep,3:keep,4:keep};
    }
    return { 1: p1, 2: p2, 3: p3, 4: p4 };
  }

  function plan(c, q, now) {
    const all = planAll(c, now);
    return all[q] || all[3];
  }

  function formatIntervalMs(ms) {
    if (ms < 3600000) return Math.max(1, Math.round(ms / 60000)) + ' นาที';
    if (ms < DAY) return Math.max(1, Math.round(ms / 3600000)) + ' ชม.';
    const days = ms / DAY;
    if (days < 7) return (Math.round(days * 2) / 2) + ' วัน';
    if (days >= 60) return Math.round(days / 30) + ' เดือน';
    return Math.round(days) + ' วัน';
  }

  function previewNextInterval(id, q) {
    const now = Date.now();
    const next = plan(state.srs[id], q, now);
    return (next.dueAt===state.srs[id]?.dueAt?'คงนัด · ':'')+formatIntervalMs(Math.max(60000, next.dueAt - now));
  }

  function dueItems(keys) {
    const now = Date.now();
    const rank = k => state.srs[k].relearning ? -1 : retrievability(state.srs[k], now);
    return keys
      .filter(k => state.srs[k]?.dueAt <= now)
      .sort((a, b) => rank(a) - rank(b) || state.srs[a].dueAt - state.srs[b].dueAt);
  }

  function outcome(id, quality, now, kind) {
    const c=card(id,now), next=plan(c,quality,now);
    c.turn=++state.turn;
    if(kind==='context'||kind==='cloze') c.contexts=(c.contexts||0)+1;
    c.formats=[...c.formats,kind].slice(-3);
    if(quality===1){
      c.clean=0;
      c.wrongCount++; c.lapses++;
      if(kind!=='flash') c.slip=kind;
      state.mistakes[id]=Math.min(5,(state.mistakes[id]||0)+1);
    }else{
      c.correctCount++;
      if(quality>=3){
        c.clean++;
        // An immediate correction keeps the word available until a later test.
        if(state.mistakes[id] && c.dueAt<=now){
          if(--state.mistakes[id]===0) delete state.mistakes[id];
        }
        if(kind===c.slip) delete c.slip;
      }else c.clean=0;
    }
    Object.assign(c,next,{lastReviewed:now});
  }
  function reviewCard(id,q){
    log(null,q>1); outcome(id,q,Date.now(),'flash'); addXP(q>1?4:0);
    return state.srs[id];
  }
  function grade(kind,results,assisted=false,sceneNum=null){
    const now=Date.now(), ok=results.every(r=>r.ok);
    const c=results.length===1&&state.srs[results[0].id];
    log(kind,ok,Boolean(!assisted && c && c.dueAt<=now && now-c.lastReviewed>=20*3600000 && c.correctCount+c.wrongCount>0));
    if(sceneNum) state.lastSceneTurn=state.turn;
    if(sceneNum) state.scenes=[...state.scenes.filter(n=>n!==sceneNum),sceneNum].slice(-12);
    for(const r of results) if(r.id) outcome(r.id,r.ok?(assisted?2:3):1,now,kind);
    addXP(ok?3:0);
  }

  function finish(n, score) {
    const a = state.attempts[n] ??= { best: 0, count: 0 };
    a.best = Math.max(a.best, score); a.count++;
    state.resume = null;
    let bonus = 0;
    const lv = C.getLevel(n);
    if (score >= 80) {
      // A checkpoint samples a group. Never award correct answers to untested words.
      if (!state.completedLevels.includes(n)) {
        state.completedLevels.push(n); state.completedLevels.sort((a, b) => a - b);
        bonus = lv.kind === 'check' ? 50 : 25;
        addXP(bonus);
      } else save();
    } else save();
    return bonus;
  }

  function skipAheadToLevel(n) {
    level(n);
    state.practice=null;
    state.placedOutThrough = n - 1;
    state.activeTier = C.getLevel(n).tierId;
    state.resume = null;
    save();
  }

  function isLevelUnlocked(n) {
    return Boolean(C.getLevel(n)) && (state.settings.unlockAll || n <= state.placedOutThrough + 1 ||
      state.completedLevels.includes(n - 1) || state.completedLevels.includes(n));
  }

  function getMasteryLevel(id) {
    const c = state.srs[id];
    return !c ? 'new' : c.interval >= 14 && c.reps >= 3 ? 'mastered' : c.interval >= 3 && c.reps >= 2 ? 'familiar' : 'learning';
  }

  // ==================== PROGRESSION-AWARE REVIEW POOL & QUEUE BUILDER ====================
  function getFrontierLevel() {
    const maxCompleted = state.completedLevels.length ? state.completedLevels[state.completedLevels.length - 1] : 0;
    const maxAttempted = Object.keys(state.attempts || {}).reduce((mx, k) => Math.max(mx, Number(k) || 0), 0);
    const placed = state.placedOutThrough ? state.placedOutThrough+1 : 0;
    const res = state.resume ? state.resume.n : 0;
    return Math.max(1, maxCompleted, maxAttempted, placed, res);
  }

  const tiers = new Map(C.TIERS.map(t=>[t.id,C.ITEMS.filter(i=>i.tierId===t.id).map(i=>i.id)]));
  function getActivePoolIds(scope='auto') {
    if(scope==='weak') return Object.keys(state.mistakes);
    if(scope==='stars') return [...state.stars];
    if(tiers.has(scope)) return [...tiers.get(scope)];
    const pool=new Set(Object.keys(state.srs));
    const completed=new Set(state.completedLevels);
    for(const lv of C.LEVELS){
      if(lv.kind==='check') continue;
      if(lv.num<=state.placedOutThrough || completed.has(lv.num) || state.attempts[lv.num]){
        for(const i of lv.items) pool.add(i.id);
      }
    }
    const r=state.resume, lv=r&&C.getLevel(r.n);
    if(lv?.kind==='learn') for(const i of [...lv.blocks,...lv.compounds].slice(0,r.card+1)) pool.add(i.id);
    if(!pool.size || (!completed.size && !state.placedOutThrough && !lv)) C.getLevel(1).items.forEach(i=>pool.add(i.id));
    return [...pool];
  }

  // Rotate by persisted answer order, even after a reload or multiple answers
  // within one millisecond. Only due cards may bypass the recent-word window.
  function buildReviewQueue({count=8,scope='auto',filter,dueOnly=false}={}){
    const now=Date.now(), frontier=getFrontierLevel();
    const ids=getActivePoolIds(scope).filter(id=>!filter||filter(C.getItem(id)));
    const due=dueItems(ids);
    if(dueOnly) return due.slice(0,count);
    const picked=new Set();
    function take(rows,limit=count){
      for(const id of rows){
        if(limit<=0 || picked.size>=count) break;
        if(!picked.has(id)){picked.add(id);limit--;}
      }
    }
    const turn=id=>state.srs[id]?.turn||0;
    const oldest=(a,b)=>turn(a)-turn(b) ||
      (state.srs[a]?.lastReviewed||0)-(state.srs[b]?.lastReviewed||0);
    const rows=ids.map(id=>({id,tie:Math.random()}))
      .sort((a,b)=>oldest(a.id,b.id)||a.tie-b.tie).map(x=>x.id);
    const windowSize=Math.min(Math.max(12,count*2),Math.max(0,ids.length-count));
    const fresh=rows.filter(id=>!turn(id)||state.turn-turn(id)>=windowSize);
    const waiting=id=>state.srs[id]?.relearning && state.srs[id].dueAt>now;
    const ready=fresh.filter(id=>!waiting(id));
    const weak=ready.filter(id=>state.mistakes[id]).sort((a,b)=>state.mistakes[b]-state.mistakes[a]);
    const recent=ready.filter(id=>{
      const n=C.getItem(id).levelNum;
      return n>0 && n<=frontier && n>=frontier-Math.max(12,Math.floor(frontier*0.15));
    });
    take(due,Math.ceil(count*0.6));
    take(weak,Math.ceil(count*0.15));
    if(scope==='auto')take(recent,Math.ceil(count*0.35));
    take(due);
    take(ready);
    take(rows.filter(id=>!waiting(id)));
    // Keep a short set if the only remaining candidates are in relearning.
    if(!picked.size || scope==='weak'||scope==='stars') take(rows);
    return [...picked];
  }

  function restore(p) {
    const clean = decode(p);
    localStorage.setItem(KEY, JSON.stringify(clean));
    protectedState = false; writeError = false; state = clean;

    applyAudioSettings(); g.dispatchEvent(new Event('zile-storage')); return state;
  }
  function exportTransferCode() {
    const bytes = new TextEncoder().encode(JSON.stringify(state)); let bin = '';
    for (const b of bytes) bin += String.fromCharCode(b);
    return 'ZILE3:' + btoa(bin);
  }
  function importTransferCode(text) {
    const code = text.trim(); assert(/^ZILE[23]:/.test(code) && code.length < 4000000);
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(6)), c => c.charCodeAt(0))));
    if (code[4] === '3') return restore(p);
    assert(p.v === 2);
    return restore({
      version: 2, xp: p.x, streak: p.s, completedLevels: p.cl, placedOutThrough: p.po, completedStories: p.cs,
      discoveredLab: p.dl, activityLog: p.al, activeTier: p.at, srs: p.srs, settings: state.settings
    });
  }
  applyAudioSettings();

  g.ZileStore = {
    transaction, getState: () => state, storageError: () => writeError, getActiveStreak: streak, addXP, ensureCard, reviewCard,
    previewNextInterval, planAll, grade, finish, getMasteryLevel, isLevelUnlocked, skipAheadToLevel,
    getFrontierLevel, getActivePoolIds, buildReviewQueue,
    savePractice(value){state.practice=value;save();},
    today: () => state.daily[today()] || blank(),
    getDueItems: dueItems,
    getLearnedItems: keys => keys.filter(k => state.srs[k]),
    getLast7DaysActivity: () => Array.from({ length: 7 }, (_, i) => {
      const date = today(6 - i);
      return { date, label: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'][new Date(date + 'T12:00:00').getDay()], count: state.daily[date]?.total || 0, isToday: i === 6 };
    }),
    completeStory(id) { if (!state.completedStories.includes(id)) { state.completedStories.push(id); addXP(30); } },
    recordLabDiscovery(id) { if (state.discoveredLab.includes(id)) return false; state.discoveredLab.push(id); ensureCard(id, false); addXP(15); return true; },
    setActiveTier(id) { state.activeTier = id; save(); },
    bookmark(n, idx, progress) { state.resume = { n, card: idx, progress }; save(); },
    star(id) { if (state.stars.includes(id)) state.stars = state.stars.filter(x => x !== id); else state.stars.push(id); save(); },
    updateSettings(patch) { Object.assign(state.settings, patch); applyAudioSettings(); save(); },
    exportJSON: () => JSON.stringify(state, null, 2), importJSON: text => restore(JSON.parse(text)), exportTransferCode, importTransferCode,
    resetAll() { const x = base(); x.settings.theme = state.settings.theme; restore(x); }
  };
})(window);
