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
const file=process.argv[2]||'../../Zile-Chinese-3.0.1.html';
const html=fs.readFileSync(path.resolve(__dirname,file),'utf8');
Object.assign(g,{Blob,URL});
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)){
  vm.runInContext(m[1],g);
}
const screen=()=>views['main-content'].innerHTML;
const click=(action,ds={})=>{const target={dataset:{action,...ds},classList:{contains:c=>c==='nav-item'&&action==='nav'},setAttribute:noop};listeners.click({target:{closest:()=>target}})};
g.ZileFX.fireworks=noop;g.ZileFX.sparkle=noop;
const C=g.ZileCurriculum,S=g.ZileStore;
assert(C.LEVELS.length===500 && C.ALL_ITEMS.length===3792);
assert([...C.CHAPTERS,...C.STORIES].every(c=>c.banner.startsWith('blob:')));
assert(C.ALL_ITEMS.filter(i=>i.artImage?.startsWith('blob:')).length===11);
assert(!html.includes('<script src='));
const screens={};
function record(k,markup=screen()){
 assert(!markup.includes('undefined') && !markup.includes('NaN'),k);
 assert(!markup.includes('./images/'),k);
 screens[k]=markup;
}
record('first');
click('open-placement');record('placement',views['modal-root'].innerHTML);click('close-modal');
click('quiet');click('start-level',{level:1});record('study');
for(let k=0;k<6;k++)click('teach-next');
record('quiz');click('exit-session');
for(const tab of ['learn','review','library','stats','lab']){click('nav',{tab});record(tab);}
click('nav',{tab:'review'});click('focus-skill',{kind:'context'});record('context');
click('forgot');record('feedback');click('exit-session');record('resume');
S.importJSON(S.exportJSON());click('resume-practice');assert(screen().includes('2/6'));
console.log('Portable script startup, embedded art, markup and saved quiz restoration OK');
// Exercise the exact distributed scripts without accessing the session closure.
S.resetAll();click('quiet');click('nav',{tab:'review'});click('focus-skill',{kind:'context'});
const expected=[];
const card=()=>screen().split('<div class="quiz-card">')[1];
const enter=value=>{
 element('recall-entry').value=value;
 listeners.submit({target:{id:'recall-form'},preventDefault:noop});
 click('quiz-next');
};
const list=S.getState().practice.list;
assert.equal(list.length,6);
for(const [i,q] of list.entries()){
 const item=C.getItem(q.values[0]);
 assert.equal(q.kind,'context');
 if(i===1||i===4){expected.push([card(),item]);enter('xxx');}
 else enter(item.hanzi);
 if(i===2){click('exit-session');S.importJSON(S.exportJSON());click('resume-practice');}
}
assert(screen().includes('missed-only'));record('two-wrong');
const xp=S.getState().xp;
click('missed-only');record('retry');
assert.equal(S.getState().practice.list.length,2);
for(const [i,[markup,item]] of expected.entries()){
 assert.equal(S.getState().practice.list[i].values[0],item.id);
 assert.equal(card(),markup,'Retry card did not match '+item.hanzi);
 enter(i?'xxx':item.hanzi);
}
click('missed-only');assert.equal(S.getState().practice.list.length,1);
assert.equal(card(),expected[1][0]);enter(expected[1][1].hanzi);
assert(!screen().includes('missed-only'));assert.equal(S.getState().xp,xp);
record('corrected');click('exit-session');click('nav',{tab:'stats'});
assert(screen().includes('v3.0.1'));
console.log('Packaged HTML: wrong #2 and #5 -> same cards in order -> only #5 -> cleared, XP unchanged');
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(screens));
