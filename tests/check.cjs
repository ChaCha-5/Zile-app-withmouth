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
 if(f.endsWith('/app.js'))script=script.replace(/\}\)\(\);\s*$/,'window.session=()=>activeSession;window.screenRender=render;})();');
 vm.runInContext(script,g,{filename:f});
};
for(const m of html.matchAll(/<script src="(.+?)"/g))load(m[1]);
for(const m of read('sw.js').matchAll(/"(\.\/[^"]*)"/g)) assert(fs.existsSync(resolve(m[1])),m[1]);
g.ZileFX.fireworks=noop;g.ZileFX.sparkle=noop;
const C=g.ZileCurriculum,S=g.ZileStore,Q=g.ZilePractice,st=()=>S.getState(),screen=()=>views['main-content'].innerHTML;
const click=(action,ds={})=>{const target={dataset:{action,...ds},classList:{contains:c=>c==='nav-item'&&action==='nav'},setAttribute:noop};listeners.click({target:{closest:()=>target}})};
assert.equal(C.LEVELS.length,500);assert.equal(C.ITEMS.length,1320);assert.equal(C.STORIES.length,20);
assert.equal(C.LEVELS.filter(l=>l.kind==='check').length,60);
assert.equal(C.LEVELS.filter(l=>l.kind==='apply').length,220);
assert.equal(new Set(C.LEVELS.flatMap(l=>l.kind==='check'?l.items:[])).size,1320);
assert.equal(C.LEVELS.filter(l=>l.kind==='check').flatMap(l=>l.items).length,1320);
assert.equal(C.CHAPTERS.flatMap(ch=>ch.levels).length,500);
for(const x of C.ALL_ITEMS){
 assert.equal(x.tones.length,x.hanzi.length);
 assert(x.example?.zh&&x.example.th&&x.meaning&&x.pinyin);
 assert(Q.checkPinyin(x,x.pinyin),x.pinyin);assert(Q.checkPinyin(x,Q.numbered(x)),x.pinyin);
 if(x.artImage)assert(fs.existsSync(resolve(x.artImage)));
}
for(const ch of [...C.CHAPTERS,...C.STORIES]) assert(fs.existsSync(resolve(ch.banner)),ch.banner);
for(const l of C.LEVELS){
 assert.equal(l.num,C.LEVELS.indexOf(l)+1);
 assert(l.items.length===6||l.kind==='check');
 const qs=Q.build(l);
 assert.equal(qs.length,l.kind==='check'?9:6);
 const answered=new Set();
 for(const q of qs){
   if(q.options){assert.equal(q.options.length,4);assert(q.options.includes(q.item));assert.equal(new Set(q.options.map(i=>Q.numbered(i))).size,4);}
   if(q.kind==='cloze')assert(q.item.example.zh.includes(q.item.hanzi));
   if(q.kind==='sentence')assert.equal(q.scene.parts.length,new Set(q.scene.parts).size);
   if(q.kind==='match')assert.equal(q.pairs.length,4);
   for(const x of q.pairs||[q.item])if(x.id){assert(!answered.has(x.id));answered.add(x.id);}
 }
 if(l.kind!=='check')assert.equal(answered.size,6);
}
console.log('Course, options, examples, tone and character counts, assets OK');
assert(screen().includes('500'));click('toggle-theme');assert.equal(st().settings.theme,'dark');
click('quiet');assert(st().settings.quiet);
for(const tab of ['review','lab','stats','library','learn']){click('nav',{tab});assert(screen().length>300);assert(!screen().includes('undefined'),tab);}
click('quick');assert.equal(g.session().quizQuestions.length,5);click("exit-session");click("start-srs-flash");assert.equal(g.session().queue.length,6);click('srs-reveal');click('srs-rate',{q:1});assert.equal(g.session().queue.length,6);
click('exit-session');click('open-placement');click('placement-jump',{target:353});assert.equal(st().completedLevels.length,0);assert.equal(Object.keys(st().srs).length,1);assert(S.isLevelUnlocked(353));assert(!S.isLevelUnlocked(354));
click('select-tier',{tier:'stories'});click('start-story',{story:C.STORIES[0].id});assert(screen().includes('story-answer'));
for(const [qi,q] of C.STORIES[0].questions.entries())click('story-answer',{qi,oi:q.answerIdx});
click('story-complete');assert.equal(st().completedStories.length,1);click('exit-session');
click('nav',{tab:'lab'});for(const hanzi of ['火','山'])click('lab-add-slot',{hanzi});click('lab-combine');assert(st().discoveredLab.includes('w_火山'));
S.resetAll();S.updateSettings({quiet:true});click('nav',{tab:'learn'});
function play(n,good=true){
 click('start-level',{level:n});
 const a=g.session();assert.equal(a.level.num,n);
 while(a.phase==='teach')click('teach-next');
 for(const q of a.quizQuestions){
   assert.equal(a.quizQuestions[a.quizIdx],q);
   if(!good)click('forgot');
   else if(q.options)click('quiz-pick',{id:good?q.item.id:q.options.find(i=>i!==q.item).id});
   else if(q.kind==='match')for(const {id} of q.pairs){click('match-left',{id});click('match-right',{id});}
   else if(q.kind==='recall'||q.kind==='context'){element('recall-entry').value=Q.numbered(q.item);listeners.submit({target:{id:'recall-form'},preventDefault:noop});}
   else if(q.kind==='assembly'){for(const char of q.item.parts)click('asm-add',{char});click('asm-check');}
   else {
     for(const x of q.kind==='tones'?q.item.tones:q.item.parts)click('push-token',{idx:q.kind==='tones'?x-1:q.pool.indexOf(x)});
     click('token-check');
   }
   assert(a.answered,q.kind);
   if(good)assert(a.isCorrect,q.kind);
   click('quiz-next');
 }
 assert.equal(a.phase,'done');assert.equal(st().completedLevels.includes(n),good);
 click('exit-session');
}
play(1,false);assert(!S.isLevelUnlocked(2));play(1);play(2);S.updateSettings({unlockAll:true});
for(const n of [7,93,94,217,353,499,500])play(n);
assert.equal(st().attempts[500].best,100);
console.log('All tabs, night options, story, lab, placement, failure and lessons through final checkpoint OK');
const saved=S.exportJSON(),code=S.exportTransferCode();
S.resetAll();S.importTransferCode(code);assert.deepEqual(JSON.parse(S.exportJSON()),JSON.parse(saved));
const before=S.exportJSON();for(const s of ['{}','null','[]','{"version":3,"completedLevels":[-2],"xp":0,"srs":{}}',saved.replace('"goal": 6','"goal": "<bad>"')]){
 assert.throws(()=>S.importJSON(s));assert.equal(S.exportJSON(),before);
}
S.importJSON(JSON.stringify({version:2,xp:701,completedLevels:[1,2,3,4],placedOutThrough:2,srs:{},settings:{showToneColors:false}}));
assert.equal(st().completedLevels.join(','),'5,8');assert.equal(st().placedOutThrough,4);assert.equal(st().xp,701);
S.resetAll();const id='w_人',day=86400000,answer=ok=>S.grade('meaning',[{id,ok}]);
answer(true);const c=st().srs[id];assert.equal(c.dueAt,clock.t+day);const first=c.dueAt;
clock.t+=3600000;answer(true);assert.equal(c.dueAt,first);assert.equal(c.reps,1);
clock.t=first;answer(true);assert(c.interval>1);assert.equal(S.today().delayed,1);
clock.t=c.dueAt;answer(false);assert.equal(c.dueAt,clock.t+600000);assert.equal(S.today().remembered,0);
const loss=c.stability;clock.t+=30000;answer(true);assert.equal(c.stability,loss);assert.equal(c.reps,0);
clock.t=c.dueAt;answer(true);assert(c.interval<=1);assert.equal(c.reps,1);
const now=c.dueAt;clock.t=now;
for(const q of [1,2,3,4]){
 const snapshot=S.exportJSON();const expected=S.planAll(st().srs[id],clock.t)[q].dueAt;const until=S.reviewCard(id,q).dueAt;
 assert.equal(S.previewNextInterval(id,3),S.previewNextInterval(id,4));assert.equal(until,expected);assert(until>clock.t);S.importJSON(snapshot);
}
console.log('Schedule, due date previews, 10-minute lapse, early review, delayed recall and backup tests OK');
S.resetAll();click('nav',{tab:'learn'});click('start-level',{level:1});click('teach-next');click('exit-session');click('start-level',{level:1});
assert.equal(g.session().teachIdx,1);
while(g.session().phase==='teach')click('teach-next');
g.session().quizQuestions[0]=Q.question('listen',C.ITEMS[0],C.ITEMS.slice(0,6));click('quiet');assert.equal(g.session().quizQuestions[0].kind,'meaning');
const current=g.session().quizQuestions;click('quiz-pick',{id:current[0].item.id});
const snapshot=S.exportJSON();click('exit-session');S.importJSON(snapshot);click('start-level',{level:1});
assert.equal(g.session().quizIdx,1);assert.equal(g.session().correctCount,1);assert.equal(g.session().quizQuestions[1].item.id,current[1].item.id);
click('exit-session');
S.resetAll();click('open-placement');click('placement-start');
for(const q of C.PLACEMENT_BANK)click('placement-pick',{idx:q.ans});
assert(views['modal-root'].innerHTML.includes('353'));click('close-modal');
console.log('Card and graded quiz resume, quiet switching and placement scoring OK');
// Exercises the same UI handlers as lessons, including restored and tiny decks.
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
const targets=qs=>qs.flatMap(q=>q.pairs||[q.item]).map(i=>i.id).filter(Boolean);
S.resetAll();S.updateSettings({quiet:true});click('nav',{tab:'review'});
assert.equal(S.getActivePoolIds().length,6);
click('focus-skill',{kind:'context'});
assert(g.session().quizQuestions.every(q=>q.kind==='context'));
answerCurrent();click('forgot');click('quiz-next');click('exit-session');
const p=st().practice, xp=st().xp;
assert(p && p.index===2 && p.ok===1 && p.missed.length===1);
S.importTransferCode(S.exportTransferCode());
click('resume-practice');assert.equal(g.session().quizIdx,2);assert.equal(st().xp,xp);
while(g.session().phase==='quiz')answerCurrent();
assert.equal(st().practice,null);assert(screen().includes('missed-only'));
const lost=p.missed[0], due=st().srs[lost].dueAt;
click('missed-only');assert.equal(g.session().totalScored,1);
assert.equal(g.session().quizQuestions[0].kind,'context');
assert.equal(g.session().quizQuestions[0].item.id,lost);
assert.equal(g.session().quizQuestions[0].origin,2);
answerCurrent();assert.equal(st().srs[lost].dueAt,due);assert(st().mistakes[lost]);click('exit-session');
clock.t=due;click('due-only');assert.equal(g.session().totalScored,1);
answerCurrent();assert(!st().mistakes[lost]);click('exit-session');
console.log('Practice resume, missed-only, single-target correction, due-only queue OK');
S.resetAll();S.updateSettings({quiet:true});
S.skipAheadToLevel(353);
const active=new Set(S.getActivePoolIds());
assert.equal(active.size,930);assert(!Object.keys(st().srs).length);
assert(!S.getActivePoolIds().some(id=>C.getItem(id).levelNum>=353));
let previous=[],totalWords=0;
const allTargets=new Set(),formats=new Set();
for(let k=0;k<40;k++){
 click('start-srs-quiz');
 const qs=g.session().quizQuestions, ids=targets(qs);
 assert.equal(qs.length,8);assert.equal(new Set(ids).size,ids.length);
 assert(ids.every(id=>active.has(id)&&!previous.includes(id)),'previous round overlap');
 assert(ids.some(id=>C.getItem(id).levelNum>=300));
 assert(!qs.some(q=>q.kind==='listen'));
 for(const q of qs){
   formats.add(q.kind);
   if(q.scene) assert(C.LEVELS.find(l=>l.scene===q.scene).num<=352);
 }
 for(const id of ids) allTargets.add(id);
 totalWords+=ids.length;previous=ids;
 while(g.session().phase==='quiz')answerCurrent();
 click('exit-session');S.importJSON(S.exportJSON());
}
console.log('40 rounds with reloads:',allTargets.size,'distinct targets /',totalWords,'word prompts, no adjacent repeats.',formats.size,'formats');
for(const scope of ['hsk1','hsk2','hsk3','hsk4']){
 click('review-scope',{scope});
 click('start-visual-mode');
 const qs=g.session().quizQuestions, ids=targets(qs);
 assert(ids.every(id=>C.getItem(id).tierId===scope));
 assert.equal(new Set(ids).size,ids.length);
 while(g.session().phase==='quiz')answerCurrent();
 click('exit-session');
}
S.resetAll();S.updateSettings({quiet:true});
click('nav',{tab:'library'});
for(const col of C.EXPLORE_COLLECTIONS){
 click('explore-visual-game',{col:col.id});
 const ids=targets(g.session().quizQuestions);
 assert(ids.length>0&&ids.every(id=>col.items.includes(C.getItem(id))));
 while(g.session().phase==='quiz')answerCurrent();
 click('exit-session');
}
assert.equal(Object.keys(st().srs).length,0);
const extra=C.EXPLORE_ITEMS[0];
S.star(extra.id);listeners.change({target:{id:'word-filter',value:'stars'}});assert(screen().includes(extra.hanzi));
click('nav',{tab:'review'});click('star-drill');assert.equal(g.session().totalScored,1);
answerCurrent();click('exit-session');
assert(S.getActivePoolIds().includes(extra.id));
click('nav',{tab:'lab'});click('lab-clear');click('lab-add-slot',{hanzi:'火'});click('lab-add-slot',{hanzi:'山'});click('lab-combine');click('lab-drill');
assert(targets(g.session().quizQuestions).includes('w_火山'));
click('exit-session');click('nav',{tab:'learn'});
for(const story of C.STORIES){
 click('start-story',{story:story.id});
 for(const [qi,q] of story.questions.entries())click('story-answer',{qi,oi:q.answerIdx});
 click('story-complete');assert(screen().includes('story-drill'));
 click('story-drill');
 assert(targets(g.session().quizQuestions).every(id=>story.vocab.includes(C.getItem(id).hanzi)));
 click('exit-session');
}
console.log('Visual targets by HSK, seven optional packs, cross-library stars, lab, 20 story drills OK');
S.resetAll();S.updateSettings({quiet:true});
for(const i of C.ITEMS.slice(0,18))S.grade('meaning',[{id:i.id,ok:true}]);
const time=st().srs[id].dueAt;
for(let pass=0;pass<8;pass++){
 const item=C.ITEMS[0], q=Q.buildReviewSession([item],{count:1})[0];
 assert.notEqual(q.kind,st().srs[id].formats.at(-1));
 S.grade(q.kind,[{id,ok:true}]);
}
assert.equal(st().srs[id].dueAt,time);assert.equal(st().srs[id].reps,1);
const prev=JSON.parse(S.exportJSON());
for(const field of ['turn','scenes','practice','recentSkills'])delete prev[field];
for(const card of Object.values(prev.srs))for(const field of ['turn','formats','clean'])delete card[field];
S.importJSON(JSON.stringify(prev));assert.equal(st().srs[id].dueAt,time);
clock.t=time;
assert.equal(S.buildReviewQueue({dueOnly:true,count:10}).length,10);
S.grade('meaning',[{id,ok:true}],true);assert.equal(S.today().delayed,0);
assert.equal(st().srs[id].interval,0.5);
const plans=S.planAll(null,clock.t);
for(const rating of [2,3,4])assert(plans[rating].dueAt>plans[rating-1].dueAt);
console.log('Persistent format rotation, early-practice cap, v2.5 state migration and hints OK');

S.resetAll();
for(const i of C.ALL_ITEMS){
 const q=Q.question('context',i,[i]);
 assert.equal(q.kind,'context',i.hanzi);
 assert(q.item.example.zh.includes(i.hanzi));
}
const examples=new Set();
for(let k=0;k<3;k++){
 const q=Q.question('cloze',C.ITEMS[0],C.ITEMS.slice(0,6));
 examples.add(q.item.example.zh);S.grade(q.kind,[{id:q.item.id,ok:true}]);
 S.importJSON(S.exportJSON());
}
assert.equal(examples.size,3);
console.log('All 3,792 terms have usable context prompts. Starter variants rotate with reloads.');
if(process.argv.includes('--full')){
  S.resetAll();S.updateSettings({quiet:true});
  for(let n=1;n<=500;n++){
    assert(S.isLevelUnlocked(n),'locked '+n);play(n);
    if(n%50===0)console.log('Completed through '+n);
  }
  assert.equal(st().completedLevels.length,500);
  assert.equal(Object.keys(st().srs).length,1320);
  assert.equal(Object.keys(st().mistakes).length,0);
  S.importTransferCode(S.exportTransferCode());
  assert.equal(st().completedLevels.length,500);
  console.log('Full 500-level journey and final backup OK');
}
