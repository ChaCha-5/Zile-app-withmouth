// Run with Node 20+ from any directory. No dependencies or access to browser storage.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=fs.existsSync(path.join(__dirname,'../dist/index.html'))?'../dist':'..';
const resolve=f=>path.resolve(__dirname,root,f),read=f=>fs.readFileSync(resolve(f),'utf8');
const noop=()=>{}, data={},listeners={},views={}, clock={t:1780000000000};
function element(id){
 return views[id]??={id,innerHTML:'',dataset:{},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},addEventListener:noop,setAttribute:noop,querySelector:()=>null,scrollIntoView:noop};
}
const g={
 document:{getElementById:element,querySelector:element,querySelectorAll:()=>[],documentElement:element('html'),
 addEventListener:(k,f)=>listeners[k]=f,dispatchEvent:noop},
 location:{protocol:'file:'},matchMedia:()=>({matches:false}),navigator:{},Audio:class{play(){} pause(){}},setInterval:noop,setTimeout:noop,clearTimeout:noop,
 dispatchEvent:noop,addEventListener:noop,Event,TextEncoder,TextDecoder,atob,btoa,scrollTo:noop,confirm:()=>true,
 Date:class extends Date {constructor(...args){super(...(args.length?args:[clock.t]));}static now(){return clock.t;}},
 localStorage:{getItem:k=>data[k],setItem:(k,v)=>{data[k]=v}}
};
g.window=g;vm.createContext(g);
const html=read('index.html');
const load=f=>{
 let script=read(f);
 if(f.endsWith('/app.js'))script=script.replace(/\}\)\(\);\s*$/,'window.begin=beginQuiz;window.session=()=>activeSession;window.screenRender=render;})();');
 vm.runInContext(script,g,{filename:f});
};
for(const m of html.matchAll(/<script src="(.+?)"/g))load(m[1]);
for(const m of read('sw.js').matchAll(/"(\.\/[^"]*)"/g)) assert(fs.existsSync(resolve(m[1])),m[1]);
g.ZileFX.fireworks=noop;g.ZileFX.sparkle=noop;
const C=g.ZileCurriculum,S=g.ZileStore,Q=g.ZilePractice,st=()=>S.getState(),screen=()=>views['main-content'].innerHTML;
const click=(action,ds={})=>{const target={dataset:{action,...ds},classList:{contains:c=>c==='nav-item'&&action==='nav'},setAttribute:noop};listeners.click({target:{closest:()=>target}})};
function answerCurrent(){
 const a=g.session(),q=a.quizQuestions[a.quizIdx];
 assert(!screen().includes('undefined'),q.kind);
 if(q.options) click('quiz-pick',{id:q.item.id});
 else if(q.pairs) for(const {id} of q.pairs){click('match-left',{id});click('match-right',{id});}
 else if(['recall','context'].includes(q.kind)){
   element('recall-entry').value=q.kind==='context'?q.item.hanzi:Q.numbered(q.item);
   listeners.submit({target:{id:'recall-form'},preventDefault:noop});
 }else if(q.kind==='assembly'){for(const char of q.item.parts)click('asm-add',{char});click('asm-check');}
 else{
   for(const x of q.kind==='tones'?q.item.tones:q.item.parts)click('push-token',{idx:q.kind==='tones'?x-1:q.pool.indexOf(x)});
   click('token-check');
 }
 assert(a.answered&&a.isCorrect,q.kind);click('quiz-next');
}
const card=()=>screen().split('<div class="quiz-card">')[1];
const current=()=>g.session().quizQuestions[g.session().quizIdx];
const progress=()=>{const x=JSON.parse(S.exportJSON());delete x.practice;return x;};
function reload(n){
 click('exit-session');S.importTransferCode(S.exportTransferCode());
 if(n)click('start-level',{level:n});else click('resume-practice');
}
function wrong(){
 const q=current();
 if(q.options){
   const id=q.options.find(i=>i.id!==q.item.id).id;
   click('quiz-pick',{id});click('quiz-pick',{id:q.item.id}); // no double credit
 }else if(['context','recall'].includes(q.kind)){
   element('recall-entry').value='xxx';
   listeners.submit({target:{id:'recall-form'},preventDefault:noop});
 }else if(q.kind==='tones'){
   for(const tone of q.item.tones)click('push-token',{idx:tone%5});
   click('token-check');
 }else if(q.kind==='sentence'){
   for(const [idx] of q.pool.entries())click('push-token',{idx});
   click('token-check');
 }else if(q.kind==='assembly'){
   const extra=q.pool.find(x=>!q.item.parts.includes(x));
   for(const char of [extra,...q.item.parts.slice(1)])click('asm-add',{char});
   click('asm-check');
 }else throw Error(q.kind);
 assert(g.session().answered&&!g.session().isCorrect,q.kind);click('quiz-next');
}
function checkTwo(lesson){
 S.resetAll();S.updateSettings({quiet:true});
 if(lesson){
   click('nav',{tab:'learn'});click('start-level',{level:1});
   while(g.session().phase==='teach')click('teach-next');
 }else{
   click('nav',{tab:'review'});click('focus-skill',{kind:'context'});
 }
 const first=card();reload(lesson);assert.equal(card(),first);
 const expected=[];
 for(let i=0;i<6;i++){
   if(i===1||i===4){
     expected.push([current().item.id,current().kind,card()]);wrong();
   }else answerCurrent();
   if(i===2)reload(lesson);
 }
 assert.equal(g.session().correctCount,4);assert(screen().includes('ทวนเฉพาะ 2 ข้อที่ผิด'));
 const before=progress();
 click('missed-only');assert.equal(g.session().totalScored,2);
 assert.deepEqual([current().item.id,current().kind,card()],expected[0]);
 assert.equal(current().origin,2);answerCurrent();
 reload();assert.deepEqual([current().item.id,current().kind,card()],expected[1]);
 assert.equal(current().origin,5);wrong();
 assert(screen().includes('ทวนเฉพาะ 1 ข้อที่ผิด'));click('missed-only');
 assert.equal(g.session().totalScored,1);assert.equal(current().origin,5);
 assert.equal(card(),expected[1][2]);answerCurrent();
 assert(!screen().includes('missed-only'));assert.deepEqual(progress(),before);
 if(lesson)assert(!S.isLevelUnlocked(2));
 click('exit-session');
}
checkTwo(null);checkTwo(1);
console.log('2 of 6 missed -> 2 exact cards -> 1 -> 0, original numbers 2 and 5, reloads, lesson lock and score OK');
S.resetAll();
const pool=C.ITEMS, visual=pool.filter(i=>g.ZileVisual.isStrongPictureItem(i));
const fusion=pool.find(i=>i.parts?.length===2&&i.parts.every(ch=>g.ZileVisual.hasQuizConcept(ch)));
const scene=C.LEVELS.find(l=>l.scene).scene;
const kinds=['meaning','pinyin','thai_to_hanzi','listen','visual_pick','picto_to_hanzi','visual_fusion','cloze','context','recall','tones','assembly','sentence'];
for(const kind of kinds){
 const item=['visual_pick','picto_to_hanzi'].includes(kind)?visual[0]:['visual_fusion','assembly'].includes(kind)?fusion:pool[0];
 const q=kind==='sentence'?Q.sentence(scene):Q.question(kind,item,pool.slice(0,12));
 assert.equal(q.kind,kind);
 g.begin([q]);const original=card();
 wrong();assert(screen().includes('missed-only'),kind);
 const before=progress();click('missed-only');
 assert.equal(current().kind,kind);assert.equal(card(),original,kind);
 reload();assert.equal(card(),original,kind);answerCurrent();
 assert.deepEqual(progress(),before,kind);assert(!screen().includes('missed-only'));
 click('exit-session');
}
console.log('Exact card HTML before and after retry and restore OK:',kinds.join(', '));
for(const kind of ['match','visual_match']){
 S.resetAll();const q=kind==='match'?Q.match(pool):Q.visualMatch(visual);
 assert.equal(q.kind,kind);assert.equal(q.left.length,4);
 g.begin([q]);const [a,b,c,d]=q.left.map(x=>x.id);
 const pair=(id,right=id)=>{click('match-left',{id});click('match-right',{id:right});};
 pair(a,b);pair(a);pair(b);reload();
 assert.equal(current().matchedIds.length,2);pair(c,d);pair(c);pair(d);
 assert(g.session().answered&&!g.session().isCorrect);click('quiz-next');
 assert.equal(st().srs[b].wrongCount,0);assert.equal(st().srs[d].wrongCount,0);
 const before=progress();click('missed-only');reload();
 assert.equal(current().kind,kind);
 assert.deepEqual([...current().left.map(x=>x.id)],[a,c]);
 assert.deepEqual([...current().right.map(x=>x.id)],[...q.right.map(x=>x.id)]);
 assert.equal(current().matchedIds.length,0);
 pair(a);pair(c,b);pair(c);click('quiz-next');click('missed-only');
 assert.deepEqual([...current().left.map(x=>x.id)],[c]);
 answerCurrent();assert.deepEqual(progress(),before);click('exit-session');
}
console.log('Matching and picture matching: correct pairs excluded, distractors intact, partial progress restored OK');
S.resetAll();
g.begin([Q.sentence(scene),Q.question('meaning',pool[0],pool)]);
const sentence=card();wrong();reload();answerCurrent();click('missed-only');
assert.equal(card(),sentence);answerCurrent();click('exit-session');
S.resetAll();g.begin([Q.question('meaning',C.EXPLORE_ITEMS[0],pool)],null,{isExplorePractice:true});
wrong();click('missed-only');answerCurrent();assert.equal(Object.keys(st().srs).length,0);click('exit-session');
S.resetAll();click('focus-skill',{kind:'context'});const lost=current().item.id;wrong();
const legacy=JSON.parse(S.exportJSON());for(const d of legacy.practice.list)delete d.view;
click('exit-session');S.importJSON(JSON.stringify(legacy));click('resume-practice');
while(g.session().phase==='quiz')answerCurrent();
click('missed-only');assert.equal(current().item.id,lost);assert.equal(current().kind,'context');answerCurrent();
console.log('Sentence-only error, Explore isolation and 3.0 bookmark migration OK');
// Enumerate all results in a six-question review, including all 15 ways
// to miss two questions. Use the actual mixed review entry point.
for(let mask=0; mask<64;mask++){
 S.resetAll();click('nav',{tab:'review'});click('start-srs-quiz');
 assert.equal(g.session().totalScored,6);
 const originals=[];
 for(let i=0;i<6;i++){
   if(mask&(1<<i)){originals.push([i+1,current().item.id,card()]);wrong();}
   else answerCurrent();
   if(i===3)reload();
 }
 assert.equal(screen().includes('missed-only'),!!mask);
 if(mask){
   click('missed-only');assert.equal(g.session().totalScored,originals.length);
   for(const [origin,id,markup] of originals){
     assert.equal(current().origin,origin);assert.equal(current().item.id,id);
     assert.equal(card(),markup,current().kind);answerCurrent();
   }
   assert(!screen().includes('missed-only'));
 }
 click('exit-session');
}
console.log('All 64 correct/incorrect combinations in 6-question mixed review OK');
S.resetAll();g.begin([Q.question('meaning',visual[0],pool)]);
click('quiz-hint');reload();assert(current().showHint);answerCurrent();
assert.equal(g.session().helped,1);assert.equal(st().srs[visual[0].id].clean,0);
click('exit-session');S.resetAll();click('focus-skill',{kind:'context'});answerCurrent();
click('exit-session');const paused=JSON.stringify(st().practice);
click('start-level',{level:1});while(g.session().phase==='teach')click('teach-next');
wrong();while(g.session().phase==='quiz')answerCurrent();
click('missed-only');answerCurrent();assert.equal(JSON.stringify(st().practice),paused);
click('exit-session');click('resume-practice');assert.equal(g.session().quizIdx,1);
console.log('Hints stay assisted on resume, lesson correction preserves unrelated paused review OK');
