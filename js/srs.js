// ZìLè 3 · All scheduling and scoring uses the same local store.
(function(g) {
  'use strict';
  const C = g.ZileCurriculum, KEY = 'zile_chinese_state_v3', DAY = 86400000;
  const validIds = new Set((C.ALL_ITEMS || C.ITEMS).map(i=>i.id));
  const today = (ago=0) => {
    const d = new Date(); d.setDate(d.getDate()-ago);
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  };
  const base = () => ({
    version:3, xp:0, streak:{count:0,lastDate:null}, activityLog:{}, srs:{},
    completedLevels:[], placedOutThrough:0, completedStories:[], discoveredLab:[], stars:[],
    activeTier:'hsk1', attempts:{}, skills:{}, mistakes:{}, daily:{}, resume:null,
    settings:{audioSource:'auto',voiceName:'',defaultSpeed:0.92,showToneColors:true,showThaiPhonetic:true,
      soundEffects:true,celebrationFx:true,unlockAll:false,overlayOpacity:88,theme:'system',quiet:false,focusMode:false,goal:6}
  });
  function assert(ok){if(!ok) throw Error('รูปแบบข้อมูลไม่ถูกต้อง');}
  function map(obj) {assert(obj && typeof obj==='object' && !Array.isArray(obj)); return Object.entries(obj);}
  function num(v,max=1e12){assert(Number.isFinite(v) && v>=0 && v<=max);return v;}
  function integer(v,max){const n=num(v,max);assert(Number.isSafeInteger(n));return n;}
  function level(n,max=C.LEVELS.length){assert(integer(n,max)>0);return n;}
  function ids(list,valid) {
    assert(Array.isArray(list) && list.every(x=>valid.has(x)));
    return [...new Set(list)];
  }
  const skills=['listen','meaning','pinyin','thai_to_hanzi','assembly','match','cloze','tones','sentence','recall','visual_pick','picto_to_hanzi','visual_match','visual_fusion'];
  function decode(p) {
    map(p);
    assert([2,3].includes(p.version) && Array.isArray(p.completedLevels));
    const x=base(), old=p.version===2;
    x.xp=integer(p.xp);
    x.placedOutThrough=integer(p.placedOutThrough??0,old?220:500);
    if(old && x.placedOutThrough) x.placedOutThrough=(C.firstStep[x.placedOutThrough+1]||501)-1;
    const done = new Set();
    for(const n of p.completedLevels){
      level(n,old?220:500);
      if(old && n<=p.placedOutThrough) continue;
      done.add(old ? C.firstStep[n] : n);
    }
    x.completedLevels=[...done].sort((a,b)=>a-b);
    // Never grant credit for the newly introduced practice and checkpoint stages.
    if(p.activeTier && [...C.TIERS.map(t=>t.id),'stories'].includes(p.activeTier)) x.activeTier=p.activeTier;
    x.completedStories=ids(p.completedStories??[],new Set(C.STORIES.map(s=>s.id)));
    x.discoveredLab=ids(p.discoveredLab??[],validIds);
    x.stars=ids(p.stars??[],validIds);
    const isDate=k=>typeof k==='string' && /^\d{4}-\d{2}-\d{2}$/.test(k);
    if(p.streak){assert(isDate(p.streak.lastDate)||p.streak.lastDate===null);x.streak={count:integer(p.streak.count),lastDate:p.streak.lastDate};}
    for(const [date,n] of map(p.activityLog??{})){assert(isDate(date));x.activityLog[date]=integer(n);}
    for(const [k,v] of map(p.settings??{})){
      if(!Object.hasOwn(x.settings,k)) continue;
      assert(typeof v===typeof x.settings[k]);
      if(k==='theme') assert(['light','dark','system'].includes(v));
      if(k==='audioSource') assert(['browser','auto','google','youdao'].includes(v));
      if(k==='overlayOpacity') num(v,100);
      if(k==='defaultSpeed') assert(num(v,2)>=0.4);
      if(k==='goal') assert([3,6,12,18,30].includes(v));
      if(k==='voiceName') assert(v.length<512);
      x.settings[k]=v;
    }
    for(const [id,c] of map(p.srs)){
      assert(validIds.has(id)); map(c);
      const card={};
      for(const k of ['reps','lapses','correctCount','wrongCount'])card[k]=integer(c[k]??0);
      for(const k of ['dueAt','lastReviewed'])card[k]=num(c[k],8e15);
      if(c.stability!==undefined){
        card.stability=num(c.stability,365);card.difficulty=num(c.difficulty,10);
        assert(c.difficulty>=1&&c.stability>0);card.relearning=!!c.relearning;card.anchor=num(c.anchor,8e15);
      }
      card.interval=num(c.interval,1e8); card.ease=num(c.ease,5); assert(c.ease>=1);
      // v2 generated two fictitious successes for skipped cards. Remove untouched ones only.
      if(old && C.getItem(id).levelNum<=x.placedOutThrough && c.reps===2 && c.correctCount===2 &&
        !c.wrongCount && !c.lapses && c.ease===2.5 && c.interval>=3 && c.interval<=20 &&
        c.dueAt-c.lastReviewed===c.interval*DAY && !x.discoveredLab.includes(id)) continue;
      x.srs[id]=card;
    }
    for(const [id,count] of map(p.mistakes??{})){assert(validIds.has(id));x.mistakes[id]=integer(count);}
    for(const [k,record] of map(p.skills??{})){
      assert(skills.includes(k));
      x.skills[k]={total:integer(record.total),ok:integer(record.ok,record.total)};
    }
    for(const [k,a] of map(p.attempts??{})){
      assert(String(level(+k))===k);x.attempts[k]={best:integer(a.best,100),count:integer(a.count)};
    }
    for(const [date,a] of map(p.daily??{})){
      assert(isDate(date)); x.daily[date]={total:integer(a.total),ok:integer(a.ok,a.total),delayed:integer(a.delayed,a.total),remembered:integer(a.remembered,a.delayed)};
    }
    if(p.resume) {
      const n=level(p.resume.n);
      x.resume={n,card:integer(p.resume.card,6)};
      if(p.resume.progress){
        const a=p.resume.progress,lv=C.getLevel(n),pool=new Set(lv.items.map(i=>i.id));
        const size=lv.kind==='check'?9:6;
        assert(x.resume.card===6&&Array.isArray(a.list)&&a.list.length===size);
        const index=integer(a.index,size-1),successes=integer(a.successes,index);
        const list=a.list.map(entry=>{
          const kind=entry.kind,values=ids(entry.ids,pool);
          assert(skills.includes(kind));
          if(kind==='sentence')assert(lv.scene&&values.length===0);
          else if(kind==='match'||kind==='visual_match')assert(values.length===4);
          else assert(values.length===1);
          return {kind,ids:values};
        });
        x.resume.progress={index,successes,list,earned:successes*3,missed:ids(a.missed,pool)};
      }
    }
    return x;
  }
  let writeError=false,protectedState=false;
  function load(){
    try{
      const raw=localStorage.getItem(KEY)||localStorage.getItem('zile_chinese_state_v2');
      if(raw) return decode(JSON.parse(raw));
      const v1=localStorage.getItem('zile_chinese_state_v1');
      if(v1){
        const p=JSON.parse(v1);
        return decode({...base(),version:2,xp:p.xp||0,streak:p.streak,settings:p.settings,activityLog:p.activityLog,
          completedLevels:(p.completedLessons||[]).slice(0,220).map((_,i)=>i+1)});
      }
    }catch(e){writeError=true;protectedState=true;}
    return base();
  }
  let state=load();
  function save(){
    try{
      if(protectedState)throw Error();
      localStorage.setItem(KEY,JSON.stringify(state));
      writeError=false;
    }catch(e){writeError=true;}
    g.dispatchEvent(new Event('zile-storage'));
    return !writeError;
  }
  function applyAudioSettings(){
    const a=g.ZileAudio,s=state.settings;
    if(!a)return;
    a.setSource(s.audioSource);a.setVoice(s.voiceName);a.setDefaultRate(s.defaultSpeed);
    a.setSfxEnabled(s.soundEffects && !s.quiet);
    a.setQuiet(s.quiet);
  }
  const streak=()=>[today(),today(1)].includes(state.streak.lastDate)?state.streak.count:0;
  function addXP(points){
    const d=today();
    if(state.streak.lastDate!==d)state.streak={lastDate:d,count:streak()+1};
    state.xp+=points;
    state.activityLog[d]=(state.activityLog[d]||0)+1;
    save();
  }
  function blank(){return {total:0,ok:0,delayed:0,remembered:0};}
  function log(kind, ok, delayed=false) {
    const d=state.daily[today()]??=blank();
    d.total++;d.ok+=Number(ok);
    if(delayed){d.delayed++;d.remembered+=Number(ok);}
    if(kind){
      const s=state.skills[kind]??={total:0,ok:0};
      s.total++;s.ok+=Number(ok);
    }
  }
  function card(key,now=Date.now()){
    assert(validIds.has(key));
    return state.srs[key]??={ease:2.5,interval:0,reps:0,lapses:0,dueAt:now,lastReviewed:now,correctCount:0,wrongCount:0};
  }
  function ensureCard(key,due=false){const c=card(key);save();return c;}
  // FSRS-4.5, published 17-weight defaults. Course-specific short steps and caps below.
  // https://open-spaced-repetition.github.io/ts-fsrs/guide/model/fsrs-4dot5
  const w=[.4872,1.4003,3.7145,13.8206,5.1618,1.2298,.8975,.031,1.6474,.1367,1.0461,2.1072,.0793,.3246,1.587,.2272,2.8755];
  const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
  function retrievability(c,now) {
    const elapsed=Math.max(0, (now-(c.anchor??c.lastReviewed))/DAY);
    return (1+19/81*elapsed/Math.max(.01,c.stability||c.interval||.5))**(-.5);
  }
  function plan(c,q,now){
    // A preview or immediate do-over must never push a due date into the future.
    if(c && c.dueAt>now && (q>1 || c.relearning))return {dueAt:c.dueAt};
    let reps=c?.reps||0;
    let stability=c?.stability||c?.interval||0;
    let difficulty=c?.difficulty||clamp(w[4]-(q-3)*w[5],1,10);
    if(!stability){
      stability=w[q-1];
    }else if(!c.relearning){
      const r=retrievability(c,now);
      const d=difficulty,s=stability;
      if(q===1)stability=Math.min(s,w[11]*d**(-w[12])*((s+1)**w[13]-1)*Math.exp(w[14]*(1-r)));
      else stability=s*(1+Math.exp(w[8])*(11-d)*s**(-w[9])*Math.expm1(w[10]*(1-r))*(q===2?w[15]:1)*(q===4?w[16]:1));
      difficulty=clamp(w[7]*w[4]+(1-w[7])*(d-w[6]*(q-3)),1,10);
    }
    stability=clamp(stability,.05,365);
    const retention=.90;
    const raw=stability*81/19*(retention**-2-1);
    // First exposures and lapse recovery get an extra early check. Limit growth on sparse histories.
    const cap=reps===0?(q===2 ? 0.5 : q===3 ? 1 : 3):Math.min(180,Math.max(1,c.interval)*4);
    const interval=q===1?0:clamp(Math.round(raw*2)/2,.5,cap);
    return {difficulty,stability,interval,anchor:now,relearning:q===1,
      reps:q===1?0:reps+1,dueAt:now+(q===1?600000:interval*DAY)};
  }
  function dueItems(keys){
    const now=Date.now();
    const rank=k=>state.srs[k].relearning?-1:retrievability(state.srs[k],now);
    return keys.filter(k=>state.srs[k]?.dueAt<=now).sort((a,b)=>rank(a)-rank(b)||state.srs[a].dueAt-state.srs[b].dueAt);
  }
  function previewNextInterval(id,q){
    const now=Date.now(),ms=plan(state.srs[id],q,now).dueAt-now;
    return ms<3600000?Math.ceil(ms/60000)+' นาที':ms<DAY?Math.ceil(ms/3600000)+' ชม.':Math.round(ms/DAY*10)/10+' วัน';
  }
  function outcome(id,quality,now){
    const c=card(id,now), ok=quality>1;
    if(ok) {
      c.correctCount++;
      if(state.mistakes[id]) {
        state.mistakes[id]--;
        if(!state.mistakes[id])delete state.mistakes[id];
      }
    }else{
      c.wrongCount++;c.lapses++;
      state.mistakes[id]=Math.min(5,(state.mistakes[id]||0)+1);
    }
    Object.assign(c,plan(c,quality,now),{lastReviewed:now});
  }
  function reviewCard(id,q){
    const now=Date.now();log(null,q>1);outcome(id,q,now);addXP(q>1?4:0);return state.srs[id];
  }
  function grade(kind,results,assisted=false) {
    const now=Date.now();
    const ok=results.every(r=>r.ok);
    // Only a first attempt on one due word, at least 20 hours after practice, counts as delayed recall.
    const c=results.length===1 && state.srs[results[0].id];
    log(kind,ok,Boolean(!assisted && c && c.dueAt<=now && now-c.lastReviewed>=20*3600000 && c.correctCount+c.wrongCount>0));
    for(const r of results) if(r.id)outcome(r.id,r.ok?(assisted?2:3):1,now);
    addXP(ok?3:0);
  }
  function finish(n,score){
    const a=state.attempts[n]??={best:0,count:0};
    a.best=Math.max(a.best,score);a.count++;
    state.resume=null;
    let bonus=0;
    if(score>=80 && !state.completedLevels.includes(n)){
      state.completedLevels.push(n);state.completedLevels.sort((a,b)=>a-b);
      bonus=C.getLevel(n).kind==='check'?50:25;
      addXP(bonus);
    }else save();
    return bonus;
  }
  function skipAheadToLevel(n) {
    level(n);
    state.placedOutThrough=n-1;
    state.activeTier=C.getLevel(n).tierId;
    state.resume=null;save();
  }
  function isLevelUnlocked(n) {
    return Boolean(C.getLevel(n)) && (state.settings.unlockAll || n<=state.placedOutThrough+1 ||
      state.completedLevels.includes(n-1) || state.completedLevels.includes(n));
  }
  function getMasteryLevel(id){
    const c=state.srs[id];
    return !c?'new':c.interval>=14&&c.reps>=4?'mastered':c.interval>=3&&c.reps>=2?'familiar':'learning';
  }
  function restore(p){
    const clean=decode(p);
    localStorage.setItem(KEY,JSON.stringify(clean));
    protectedState=false;writeError=false;state=clean;
    applyAudioSettings();g.dispatchEvent(new Event('zile-storage'));return state;
  }
  function exportTransferCode(){
    const bytes=new TextEncoder().encode(JSON.stringify(state)); let bin='';
    for(const b of bytes)bin+=String.fromCharCode(b);
    return 'ZILE3:'+btoa(bin);
  }
  function importTransferCode(text){
    const code=text.trim();assert(/^ZILE[23]:/.test(code)&&code.length<4000000);
    const p=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(6)),c=>c.charCodeAt(0))));
    if(code[4]==='3')return restore(p);
    assert(p.v===2);
    return restore({version:2,xp:p.x,streak:p.s,completedLevels:p.cl,placedOutThrough:p.po,completedStories:p.cs,
      discoveredLab:p.dl,activityLog:p.al,activeTier:p.at,srs:p.srs,settings:state.settings});
  }
  applyAudioSettings();
  g.ZileStore={
    getState:()=>state, storageError:()=>writeError, getActiveStreak:streak, addXP,ensureCard,reviewCard,previewNextInterval,
    grade,finish,getMasteryLevel,isLevelUnlocked,skipAheadToLevel, today:()=>state.daily[today()]||blank(),
    getDueItems:dueItems,
    getLearnedItems:keys=>keys.filter(k=>state.srs[k]),
    getLast7DaysActivity:()=>Array.from({length:7},(_,i)=>{
      const date=today(6-i);
      return {date,label:['อา','จ','อ','พ','พฤ','ศ','ส'][new Date(date+'T12:00:00').getDay()],count:state.daily[date]?.total||0,isToday:i===6};
    }),
    completeStory(id){if(!state.completedStories.includes(id)){state.completedStories.push(id);addXP(30);}},
    recordLabDiscovery(id){if(state.discoveredLab.includes(id))return false;state.discoveredLab.push(id);card(id);addXP(15);return true;},
    setActiveTier(id){state.activeTier=id;save();},
    bookmark(n,idx,progress){state.resume={n,card:idx,progress};save();},
    star(id){if(state.stars.includes(id))state.stars=state.stars.filter(x=>x!==id);else state.stars.push(id);save();},
    updateSettings(patch){Object.assign(state.settings,patch);applyAudioSettings();save();},
    exportJSON:()=>JSON.stringify(state,null,2),importJSON:text=>restore(JSON.parse(text)),exportTransferCode,importTransferCode,
    resetAll(){const x=base();x.settings.theme=state.settings.theme;restore(x);}
  };
})(window);
