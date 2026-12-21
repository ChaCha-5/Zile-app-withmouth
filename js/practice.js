// ZìLè 3.0.1 Practice Engine — Zero-Spoiler Visual Quizzes + Adaptive Level-Scaled Review & 500-Level Drills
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
      if (!i) continue;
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
  const byTier=new Map(C.TIERS.map(t=>[t.id,fullPool.filter(i=>i.tierId===t.id)]));
  const pictures=fullPool.filter(i=>V.isStrongPictureItem(i));
  const strongVisualPool=()=>pictures;
  const unique=items=>[...new Map(items.filter(Boolean).map(i=>[i.id,i])).values()];

  function canVisualFusion(item) {
    if (!V || !item || !item.parts || item.parts.length < 2 || item.parts.length > 3) return false;
    return item.parts.every((ch) => (V.hasQuizConcept ? V.hasQuizConcept(ch) : V.hasPicto(ch)));
  }

  const examples=new Map();
  for(const item of C.ALL_ITEMS){
    const ex=item.example;
    if(ex?.zh.includes(item.hanzi)) examples.set(item.id,[ex]);
  }
  for(const [h,zh,pinyin,th] of g.ZileContexts){
    const item=C.getByHanzi(h);
    if(!item || !zh.includes(h)) continue;
    if(!examples.has(item.id)) examples.set(item.id,[]);
    examples.get(item.id).push({zh,pinyin,th});
  }
  function hasCloze(item){ return examples.has(item.id); }
  function question(kind,item,pool){
    if(kind==='cloze'||kind==='context'){
      const variants=examples.get(item.id);
      if(!variants) kind=kind==='context'?'recall':'thai_to_hanzi';
      else{
        const seen=g.ZileStore.getState().srs[item.id]?.contexts||0;
        if(variants.length>1 || variants[0]!==item.example)
          item={...item,example:variants[seen%variants.length]};
      }
    }
    if (kind === 'assembly' && !(item.parts && item.parts.length >= 2)) kind = 'tones';
    if (kind === 'listen' && g.ZileStore && g.ZileStore.getState().settings.quiet) {
      kind = V && V.isStrongPictureItem(item) ? 'visual_pick' : 'meaning';
    }

    if (kind === 'visual_fusion' && !canVisualFusion(item)) {
      kind = V && V.isStrongPictureItem(item) ? 'visual_pick' : (hasCloze(item) ? 'cloze' : 'meaning');
    }
    if ((kind === 'visual_pick' || kind === 'picto_to_hanzi') && V && !V.isStrongPictureItem(item)) {
      kind = hasCloze(item) ? 'cloze' : 'meaning';
    }

    if (kind === 'tones') return { kind, item, slots: [] };
    if (kind === 'recall'||kind==='context') return { kind, item };
    if (kind === 'assembly') {
      const extras = shuffle(wordPool.filter((h) => !item.parts.includes(h))).slice(0, Math.max(2, 6 - item.parts.length));
      return { kind, item, slots: [], pool: shuffle([...item.parts, ...extras]) };
    }

    const picture=kind==='visual_pick';
    const same=shuffle(pool||[]), size=i=>i.hanzi.length===item.hanzi.length;
    // With more successful recalls, favour options close in sound or form.
    // Distinct still rejects overlapping glosses and exact homophones.
    const memory=g.ZileStore.getState().srs[item.id];
    if(!picture && (memory?.clean>=2 || memory?.reps>=2 || item.levelNum>=217)){
      const sound=flat(item.pinyin), chars=new Set(item.hanzi);
      const ranked=shuffle(byTier.get(item.tierId)||[]).filter(size).map(i=>{
        const py=flat(i.pinyin);
        const shared=Array.from(i.hanzi).some(ch=>chars.has(ch));
        const alike=py===sound?4:py.slice(0,2)===sound.slice(0,2)?2:py.slice(-2)===sound.slice(-2)?1:0;
        return {i,score:(kind==='listen'||kind==='pinyin'?alike*2:alike)+(shared?3:0)+Math.random()*2};
      }).sort((a,b)=>b.score-a.score);
      same.unshift(...ranked.slice(0,2).map(r=>r.i));
    }
    const group=picture?pictures:(byTier.get(item.tierId)||fullPool);
    let list=distinct(same.filter(size),3,[item],picture);
    if(list.length<3){
      const other=shuffle(group);
      list=distinct([...same.filter(size),...other.filter(size),...same,...other],3,[item],picture);
    }
    if(list.length<3) return question('meaning',item,fullPool);
    return {kind,item,options:shuffle([item,...list])};
  }

  function board(kind,left,right,missed=[],matchedIds=[]){
    const visual=kind==='visual_match';
    return {
      kind, pairs:left, matchedIds:[...matchedIds], missed:[...missed],
      left:left.map(item=>visual?{id:item.id,item}:{id:item.id,label:item.hanzi}),
      right:right.map(item=>visual?{id:item.id,item,label:item.hanzi}:{id:item.id,label:item.meaning}),
      selectedLeft:null, wrongPair:null, mistakes:missed.length
    };
  }
  function match(pool) {
    const pairs=distinct(pool,4);
    return board('match',shuffle(pairs),shuffle(pairs));
  }
  function visualMatch(pool) {
    const pairs=distinct(shuffle(pool||[]),4,[],true);
    if(pairs.length<4)return match(pool);
    return board('visual_match',shuffle(pairs),shuffle(pairs));
  }
  function sentence(scene,order) {
    const parts=scene.parts;
    const mixed=order?order.slice():shuffle(parts);
    if(!order && mixed.join('')===parts.join(''))mixed.push(mixed.shift());
    return {
      kind: 'sentence',
      scene,
      slots: [],
      pool: mixed,
      item: { hanzi: parts.join(''), pinyin: scene.pinyin, meaning: scene.th, parts }
    };
  }

  // Persist identifiers and presentation order only. Never persist typed answers,
  // markup or translated strings. A retry must not call the adaptive generator.
  const idsOf=rows=>rows.map(row=>row.id);
  function snapshot(q){
    const view={failed:!!q.failed,origin:q.origin||0,hint:!!q.showHint};
    if(q.options)view.options=idsOf(q.options);
    if(q.pool)view.pool=q.pool.slice();
    if(q.pairs)Object.assign(view,{left:idsOf(q.left),missed:q.missed.slice(),matched:q.matchedIds.slice()});
    if(q.kind==='cloze'||q.kind==='context')view.variant=examples.get(q.item.id).indexOf(q.item.example);
    return {kind:q.kind,ids:q.pairs?idsOf(q.right):q.scene?[]:[q.item.id],view};
  }
  function restore({kind,ids,view:v},scene){
    const items=list=>list.map(id=>C.getItem(id));
    let q;
    if(kind==='sentence') q=sentence(scene,v.pool);
    else if(v.left) q=board(kind,items(v.left),items(ids),v.missed,v.matched);
    else{
      let item=C.getItem(ids[0]);
      if(v.variant!==undefined)item={...item,example:examples.get(item.id)[v.variant]};
      q={kind,item};
      if(v.options)q.options=items(v.options).map(x=>x.id===item.id?item:x);
      if(v.pool)q.pool=v.pool.slice();
      if(kind==='tones'||kind==='assembly')q.slots=[];
    }
    if(v.origin)q.origin=v.origin;
    if(v.hint)q.showHint=true;
    if(v.failed)q.failed=true;
    return q;
  }
  function retry(q,index){
    const d=snapshot(q),v=d.view;
    v.origin=q.origin||index+1;
    v.failed=false;v.hint=false;
    if(v.left){
      v.left=v.left.filter(id=>v.missed.includes(id));
      v.missed=[];v.matched=[];
    }
    return restore(d,q.scene);
  }

  function recentRates(){
    const stats={};
    for(const [k,ok] of g.ZileStore.getState().recentSkills){
      const r=stats[k]??={total:0,ok:0}; r.total++; r.ok+=Number(ok);
    }
    return stats;
  }
  function allowed(i,k){
    if(k==='listen') return !g.ZileStore.getState().settings.quiet;
    if(k==='assembly') return i.parts?.length>=2;
    if(k==='visual_fusion') return canVisualFusion(i);
    if(k==='picto_to_hanzi'||k==='visual_pick') return V.isStrongPictureItem(i);
    if(k==='context'||k==='cloze') return hasCloze(i);
    return true;
  }

  // Score valid formats separately for each word. Recent errors on a skill
  // influence the mix but never force an identical prompt twice in succession.
  function mix(items,mode='auto',focus=null){
    const state=g.ZileStore.getState(), stats=recentRates(), counts={};
    const questions=[];
    for(const item of items){
      const c=state.srs[item.id], history=c?.formats||[];
      const recovering=c?.relearning || (c?.clean===0 && c?.wrongCount);
      const proficient=!recovering && (c?.reps>=2 || c?.clean>=3 || (item.levelNum && item.levelNum<=state.placedOutThrough));
      const weights={meaning:3,thai_to_hanzi:3,pinyin:3,listen:3.6,tones:2,visual_pick:2.5,picto_to_hanzi:2.5,visual_fusion:2,assembly:2,cloze:2};
      if(mode==='learn') Object.assign(weights,{visual_pick:5,picto_to_hanzi:4,meaning:4,assembly:4,listen:5});
      if(mode==='apply'||mode==='check'||proficient||item.levelNum>=93||c?.clean>=1)
        Object.assign(weights,{cloze:5,assembly:4,recall:4,tones:4});
      if(proficient||mode==='check'||(mode==='apply' && item.levelNum>=93))
        Object.assign(weights,{context:6,recall:5,cloze:5,meaning:1,pinyin:2});
      if(recovering) Object.assign(weights,{meaning:5,thai_to_hanzi:4,pinyin:5,context:0,recall:0,visual_pick:4});
      if(mode==='visual'){
        for(const k of Object.keys(weights)) weights[k]=['visual_pick','picto_to_hanzi','visual_fusion'].includes(k)?4:0;
      }
      const scores=[];
      for(const [kind,base] of Object.entries(weights)){
        if(!base || !allowed(item,kind)) continue;
        const stat=stats[kind];
        let score=base+Math.random()*2.5-(counts[kind]||0)*4;
        if(stat?.total>=3) score+=3*(1-stat.ok/stat.total);
        if(c?.slip===kind) score+=3;
        if(history.includes(kind)) score-=3;
        if(history.at(-1)===kind) score-=50;
        if(questions.at(-1)?.kind===kind) score-=3;
        scores.push({kind,score});
      }
      const kind=focus && allowed(item,focus) ? focus : scores.sort((a,b)=>b.score-a.score)[0]?.kind||'meaning';
      counts[kind]=(counts[kind]||0)+1;
      questions.push(question(kind,item,items));
    }
    return questions;
  }
  function build(level,pool=level.items){
    const items=shuffle(unique(pool));
    if(level.kind!=='check'){
      const qs=mix(items,level.kind);
      if(level.num===1 && !g.ZileStore.getState().attempts[1]){
        // Guided first step before asking for tones or free recall.
        const first=qs.findIndex(q=>q.kind==='visual_pick'||q.kind==='meaning');
        if(first>0) qs.unshift(qs.splice(first,1)[0]);
        if(first<0) qs[0]=question('meaning',qs[0].item,items);
      }
      return qs;
    }
    const st=g.ZileStore.getState();
    const priority=i=>(st.mistakes[i.id]||0)*1000000-(st.srs[i.id]?.turn||0);
    items.sort((a,b)=>priority(b)-priority(a));
    const qs=mix(items.slice(0,7),'check');
    const board=match(items.slice(7));
    qs.push(board.pairs.length===4 ? board : question('meaning',items[7],items));
    if(level.scene) qs.push(sentence(level.scene));
    return qs;
  }

  function buildReviewSession(items,opts={}){
    const pool=unique(items||[]), st=g.ZileStore.getState();
    const count=Math.min(pool.length,opts.count||8);
    if(!count) return [];
    const extra=[];
    if(opts.includeSentence!==false && count>=7 && !opts.focus && st.recentSkills.at(-1)?.[0]!=='sentence'){
      const checks=C.LEVELS.filter(l=>l.scene && (st.completedLevels.includes(l.num)||l.num<=st.placedOutThrough)
        && (!opts.scope?.startsWith('hsk')||l.tierId===opts.scope));
      const available=checks.filter(l=>!st.scenes.includes(l.num));
      const recycled=st.scenes.map(n=>checks.find(l=>l.num===n)).filter(Boolean);
      const choice=(st.turn-(st.lastSceneTurn??-100)>=12)
        ? shuffle(available.slice(-8))[0] || recycled[0] : null;
      if(choice && !st.srs[pool[count-1].id]?.relearning && !pool.slice(0,count).every(i=>st.srs[i.id]?.dueAt<=Date.now())){
        extra.push(sentence(choice.scene));
      }
    }
    // A matching board consumes four distinct targets, never borrowed from
    // answers that have already appeared as individual questions.
    const n=count-extra.length;
    if(!opts.focus && pool.length>=n+3 && n>=5 && Math.random()<0.55){
      const candidates=pool.slice(n-1,n+3);
      const board=candidates.every(i=>V.isStrongPictureItem(i))?visualMatch(candidates):match(candidates);
      if(board.pairs.length===4) extra.unshift(board);
    }
    return [...mix(shuffle(pool.slice(0,count-extra.length)), 'auto',opts.focus),...extra];
  }

  function buildVisualDeck(sourceItems,count=6){
    const pool=unique(sourceItems||strongVisualPool()).filter(i=>V.isStrongPictureItem(i));
    const tail=pool.slice(count-1);
    const candidate=tail.length>=4 ? visualMatch(tail) : null;
    const board=candidate?.pairs.length===4?candidate:null;
    const qs=mix(shuffle(pool.slice(0,board?count-1:count)),'visual');
    if(board) qs.push(board);
    return qs;
  }

  g.ZilePractice = {
    build, recentRates, allowed, snapshot, restore, retry,
    buildReviewSession,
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
