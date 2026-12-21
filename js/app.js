// ZìLè 3 · study path, sessions and settings
(function () {
  'use strict';

  const C = window.ZileCurriculum;
  const S = window.ZileStore;
  const A = window.ZileAudio;
  const P = window.ZilePictographs;
  const VIS = window.ZileVisual;
  const W = window.ZileStrokeWriter;
  const V = window.ZileVoicePractice;
  const M = window.ZileMouthAnimator;
  const FX = window.ZileFX;

  const mainEl = document.getElementById('main-content');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');
  const bottomNav = document.getElementById('bottom-nav');

  let activeTab = 'learn'; // 'learn' | 'review' | 'lab' | 'library' | 'stats'
  let activeSession = null; // lesson | srs-flash | srs-quiz | story
  let activeMouthCtrl = null;
  let reviewScope = 'auto'; // 'auto' | 'hsk1' | 'hsk2' | 'hsk3' | 'hsk4' | 'weak' | 'stars'
  let swStatus = 'checking';
  let openChapters = new Set();
  let labSlots = [];
  let labResult = null;
  let labShowAllTiles = false;
  let libMode = 'core'; // 'core' | 'explore' | 'atlas'
  let activeExploreColId = null;
  let atlasBand = 'foundation'; // 'foundation' | 'practical' | 'extend'
  let atlasLimit = 120;
  let libFilter = 'all';
  let libSearch = '';
  let libLimit=24;
  let deferredInstallPrompt = null;
  let storyPlayState = { playing: false, lineIdx: -1, stopFlag: false };

  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js')
        .then(() => navigator.serviceWorker.ready)
        .then(() => {
          swStatus = 'ready';
          if (activeTab === 'stats' && !activeSession && !modalState) renderStatsTab();
        })
        .catch(() => {
          swStatus = 'error';
        });
    });
  } else {
    swStatus = location.protocol === 'file:' ? 'file' : 'unsupported';
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (activeTab === 'stats' && !activeSession && !modalState) render();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (FX) FX.fireworks(4);
    showToast('ติดตั้ง ZìLè v3.0.1 ลงเครื่องสำเร็จแล้ว! 🎆');
    if (activeTab === 'stats' && !activeSession && !modalState) renderStatsTab();
  });

  document.addEventListener('zile-open-mouth-trainer', () => {
    openMouthTrainerModal();
  });

  document.addEventListener('zile-voices-ready', () => {
    if (activeTab === 'stats' && !activeSession && !modalState) render();
  });

  // ==================== HELPERS ====================
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function stripToneMarks(str) {
    return (str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  let toastTimer = null;
  function showToast(msg) {
    toastRoot.innerHTML = `<div class="toast">${esc(msg)}</div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastRoot.innerHTML = ''; }, 2600);
  }

  function stopStoryPlayback() {
    storyPlayState.stopFlag = true;
    storyPlayState.playing = false;
    storyPlayState.lineIdx = -1;
    A.stop();playToken++;
  }

  const Q=window.ZilePractice;
  const icons = name=>`<svg aria-hidden="true" class="ic"><use href="#i-${name}"/></svg>`;
  const keys=(C.ALL_ITEMS||C.ITEMS).map(i=>i.id);
  const media=matchMedia('(prefers-color-scheme: dark)');
  const kinds={learn:'เรียนคำศัพท์',apply:'ฝึกใช้คำ',check:'ทดสอบสะสม'};
  const skillLabels={context:'นึกคำในบริบท',listen:'ฟัง',meaning:'อ่านความหมาย',thai_to_hanzi:'แปลไทยเป็นจีน',pinyin:'เลือกพินอิน',tones:'วรรณยุกต์',assembly:'ประกอบคำ',match:'จับคู่',cloze:'เติมคำ',recall:'พิมพ์พินอิน',sentence:'เรียงประโยค',visual_pick:'เลือกภาพช่วยจำ',picto_to_hanzi:'ดูภาพทายอักษร',visual_match:'จับคู่ภาพ-อักษร',visual_fusion:'ประกอบภาพเป็นคำ'};
  function uiPrefs(){
    const {theme,quiet,focusMode}=S.getState().settings;
    document.documentElement.classList.toggle('focus-mode',focusMode);
    const dark=theme==='dark'||(theme==='system'&&media.matches);
    document.documentElement.dataset.theme=dark?'dark':'light';
    document.documentElement.classList.toggle('quiet',quiet);
    document.querySelector('meta[name=theme-color]').content=dark?'#151c23':'#fbfaf7';
    for(const [id,on,label,icon] of [['theme',dark,'โหมดมืด',dark?'sun':'moon'],['quiet',quiet,'โหมดเงียบ',quiet?'mute':'sound']]){
      const el=document.getElementById('btn-'+id);
      el.innerHTML=icons(icon);
      el.setAttribute('aria-pressed',on);
      el.title=(on?'ปิด':'เปิด')+label;
    }
  }
  media.addEventListener?.('change',uiPrefs);
  function storageStatus(){document.querySelector('#storage-warning').classList.toggle('hidden',!S.storageError());}
  window.addEventListener('zile-storage',storageStatus);
  storageStatus();
  function getNextRecommendedLevel(){
    const st=S.getState();
    if(st.resume && S.isLevelUnlocked(st.resume.n))return C.getLevel(st.resume.n);
    return C.LEVELS.find(l=>l.num>st.placedOutThrough&&!st.completedLevels.includes(l.num))||
      C.LEVELS.find(l=>!st.completedLevels.includes(l.num))||null;
  }
  function getWeak(){
    const m=S.getState().mistakes;
    return Object.keys(m).sort((a,b)=>m[b]-m[a]);
  }
  const pct=(n,total)=>Math.round(n*100/Math.max(1,total));
  function goalHTML(){
    const {goal}=S.getState().settings, d=S.today();

    const days=S.getLast7DaysActivity();
    return `<section class="sidecard goal-card">
      <div class="row-between"><h3>${icons('goal')} เป้าหมายวันนี้</h3>
        <select class="goal-select" aria-label="เป้าหมายจำนวนข้อต่อวัน" id="daily-goal">${[3,6,12,18,30].map(n=>`<option value="${n}" ${n===goal?'selected':''}>${n} ข้อ</option>`).join('')}</select>
      </div>
      <div class="goal-data"><div class="ring" style="--ratio:${Math.min(100,pct(d.total,goal))}%"><b>${Math.min(100,pct(d.total,goal))}%</b></div>
        <div><strong>${d.total>=goal?'ถึงเป้าแล้ว!':`${d.total} / ${goal} ข้อ`}</strong><small>${d.total>=goal?'พักได้เลย แล้วเจอกันพรุ่งนี้':d.total?'ค่อย ๆ ฝึกตามจังหวะของคุณ':'พร้อมเริ่มฝึกวันนี้'}</small></div>
      </div>
      <div class="week">${days.map(day=>`<span class="${day.isToday?'now':''} ${day.count?'hit':''}" title="${day.date} · ${day.count} ข้อ">${day.label}<i>${day.count?icons('check'):''}</i></span>`).join('')}</div>
    </section>`;
  }
  function wordHTML(lv){
    const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000);
    const known=S.getActivePoolIds().map(C.getItem);
    const pool=known.length?known:lv?.items||C.ITEMS;
    const word=pool[day%pool.length];
    return `<section class="sidecard daily-word"><div class="row-between"><h3>${icons('card')} คำศัพท์ประจำวัน</h3>
      <button class="icon-btn-sm" data-action="speak" data-text="${esc(word.hanzi)}" aria-label="ฟังเสียงคำศัพท์ประจำวัน">${icons('sound')}</button></div>
      <button class="featured" data-action="open-detail" data-id="${word.id}">
       ${word.artImage?`<img alt="" src="${word.artImage}">`:P.renderSVG(word.hanzi,{size:94})}
       <span><b lang="zh-Hans" style="font-size:${word.hanzi.length>2?26:37}px">${word.hanzi}</b><em>${word.pinyin}</em>${esc(word.meaning.split('/')[0])}</span>
      </button></section>`;
  }
  let chapterInit=false;
  function renderLearnTab(){
    const st=S.getState(),next=getNextRecommendedLevel();
    const now=Date.now();
    const tier=st.activeTier,due=Object.values(st.srs).filter(c=>c.dueAt<=now).length;
    const isResume=!!st.resume&&st.resume.n===next?.num;
    const chapter=next&&C.CHAPTERS.find(c=>c.id===next.chapterId);
    const chapters=C.CHAPTERS.filter(c=>c.tierId===tier);
    if(!chapterInit && chapters.length){
      openChapters.add(chapter?.tierId===tier?chapter.id:chapters[0].id);chapterInit=true;
    }
    const heroTitle=!next?'ครบทั้ง 500 เลเวลแล้ว':next.num===1?'คำจีนชุดแรกของคุณ':next.kind==='learn'?next.title:next.kind==='check'?'เรียงประโยคจีน':next.title;
    const sub=!next?'กลับมาฝึกคำที่เคยพลาดได้ทุกวัน':next.num===1?'เริ่มจากภาพง่าย ๆ แล้วลองใช้ 6 คำแรก':
      next.kind==='check'?'ทบทวนหลายบท แล้วลองแต่งประโยค':next.items.slice(0,4).map(i=>i.hanzi).join('  ·  ');
    const hero=`<section class="landscape">
      <div class="mountains" style="background-image:url('${chapter?.banner||C.CHAPTERS[0].banner}')"></div>
      <div class="hero-words">
      <div class="kicker">${next?.num===1?'บทแรก · ประมาณ 5 นาที':next?`${next.tierBadge} <span></span> เลเวล ${next.num} <span></span> ${kinds[next.kind]}`:'恭喜你'}</div>
      <h2>${esc(heroTitle)}</h2><p>${esc(sub)}</p>
      <button class="btn btn-primary start" ${next?`data-action="start-level" data-level="${next.num}"`:'data-action="go-tab" data-tab="review"'}>${icons('play')}${!next?'ทบทวนคำศัพท์':isResume?'เรียนต่อจากที่ค้าง':next.num===1?'เริ่มเรียน':'เรียนต่อ'}</button></div></section>`;
    const pills=C.TIERS.map(t=>`<button data-action="select-tier" data-tier="${t.id}" aria-pressed="${tier===t.id}">${t.badge}</button>`).join('');
    const head=`<div class="course-head row-between"><h2>เส้นทางการเรียน</h2><span>ผ่านแล้ว <b>${st.completedLevels.length} / 500</b> เลเวล</span></div>
      <div class="track"><i style="width:${st.completedLevels.length/5}%"></i></div>
      <div class="bands">${pills}<button data-action="select-tier" data-tier="stories" aria-pressed="${tier==='stories'}">${icons('learn')} นิทาน</button></div>`;
    const path=chapters.map(ch=>{
      const expanded=openChapters.has(ch.id);
      const done=ch.levels.filter(l=>st.completedLevels.includes(l.num)).length;
      const bonusList=C.getChapterBonus?C.getChapterBonus(ch.id):[];
      return `<section class="unit ${expanded?'open':''}"><button class="unit-heading" aria-expanded="${expanded}" data-action="toggle-chapter" data-chapter="${ch.id}">
        ${ch.number<=5?`<img src="${ch.banner}" alt="" loading="lazy">`:`<span class="unit-stamp" lang="zh-Hans" aria-hidden="true">${ch.levels[0].items[0].hanzi.slice(0,2)}</span>`}
        <div><small>บทที่ ${ch.number} · เลเวล ${ch.levels[0].num}–${ch.levels.at(-1).num}</small><b>${esc(ch.title)}</b></div>
        <span>${done}/${ch.levels.length}</span>${icons('down')}</button>
        ${expanded?ch.levels.map(l=>{
          const complete=st.completedLevels.includes(l.num),current=next?.num===l.num,locked=!S.isLevelUnlocked(l.num);
          const status=complete?'ผ่านแล้ว':locked?'ยังล็อก':current?'เริ่มฝึก':l.num<=st.placedOutThrough?'ข้ามไว้':'ฝึกได้';
          return `<button class="step ${current?'current':''} ${complete?'passed':''} ${locked?'locked':''}" data-action="start-level" data-level="${l.num}" ${locked?'data-locked="1"':''}>
            <span class="step-num">${l.num}</span>
            <div><b>${esc(l.num===1?'คน ปาก ไฟ และภูเขา':l.title)}</b>
            <small>${l.kind==='check'?`${l.items.length} คำในชุด · 9 ข้อ`:l.items.slice(0,4).map(i=>i.hanzi).join(' · ')}${complete&&st.attempts[l.num]?`　ดีที่สุด ${st.attempts[l.num].best}%`:''}</small></div>
            <span class="status"><span>${status}</span>${icons(complete?'check':locked?'lock':l.kind==='check'?'trophy':'play')}</span></button>`;
        }).join('')+(bonusList.length?`<div class="bonus-bar"><span>✨ คำเสริม &amp; รากศัพท์ประจำบทนี้ (+${bonusList.length} คำ)</span><div style="display:flex;gap:6px;"><button class="btn btn-soft btn-sm" data-action="chapter-visual-game" data-chapter="${ch.id}">ฝึกคำในบท</button><button class="btn btn-outline btn-sm" data-action="go-chapter-lib" data-chapter="${ch.id}">เปิดดู</button></div></div>`:''):''}</section>`;
    }).join('');
    const fresh=!st.placedOutThrough&&!st.completedLevels.length&&!st.resume&&!st.turn;
    const d=S.today(),goal=st.settings.goal;
    const open=mainEl.querySelector('#course-list')?.open;
    const toolsOpen=mainEl.querySelector('#extra-tools')?.open;
    const tools=`<details class="fold" id="extra-tools" ${toolsOpen?'open':''}>
      <summary>${icons('lab')} ฝึกเพิ่มเติม ${icons('down')}</summary>
      <div class="shortcuts">
        <button data-action="go-tab" data-tab="lab">${icons('lab')} ประกอบคำ</button>
        <button data-action="start-visual-mode">${icons('pic')} เกมภาพ</button>
        <button data-action="open-mouth-trainer">${icons('sound')} ฝึกออกเสียง</button>
        <button data-action="open-tone-guide">${icons('tone')} วรรณยุกต์</button>
        <button data-action="select-tier" data-tier="stories">${icons('learn')} นิทาน</button>
        <button data-action="open-placement">${icons('trophy')} วัดระดับ</button>
      </div>${wordHTML(next)}</details>`;
    mainEl.innerHTML=`<div class="home-flow">
      ${hero}
      ${fresh?`<div class="placement-line">มีพื้นฐานอยู่แล้ว <button data-action="open-placement">ลองวัดระดับ</button></div>`:
        `<div class="today-line"><span>${d.total>=goal?'ถึงเป้าหมายวันนี้แล้ว':'วันนี้ฝึกไปแล้ว'}</span><div class="track"><i style="width:${Math.min(100,pct(d.total,goal))}%"></i></div><b>${d.total} / ${goal} ข้อ</b></div>`}
      ${st.practice?resumeButton():due?`<button class="continue-strip" data-action="due-only">${icons('review')} ถึงเวลาทบทวน ${due} คำ <span>เริ่มทวน</span></button>`:''}
      <div class="home-menu">
        <details class="fold" id="course-list" ${open?'open':''}>
          <summary>${icons('learn')} เลือกบทเรียน ${icons('down')}</summary>
          <div class="journey">${head}${tier==='stories'?renderStoriesListHTML():path}</div>
        </details>
        ${tools}
      </div>
    </div>`;
  }
  function drill(ids,opts={}){
    if(!ids.length) return showToast('ยังไม่มีคำที่ใช้ฝึกแบบนี้ ลองเปลี่ยนระดับหรือเรียนเพิ่ม');
    const questions=Q.buildReviewSession(ids.map(id=>C.getItem(id)),{
      count:opts.count||ids.length,scope:opts.scope||'auto',focus:opts.focus,
      includeSentence:opts.includeSentence===true
    });
    beginQuiz(questions,null,{scope:opts.scope||'auto',isExplorePractice:!!opts.explore});
  }
  function sceneNumber(q){
    return q.scene?C.LEVELS.find(l=>l.scene===q.scene)?.num:null;
  }
  function saveRound(s){
    const index=s.quizIdx+Number(s.answered);
    if(s.isExplorePractice || s.level || s.keepPractice) return;
    if(index===s.quizQuestions.length){S.savePractice(null);return;}
    S.savePractice({scope:s.scope||'auto',index,ok:s.correctCount,missed:[...new Set(s.missed)],helped:s.helped,
      list:s.quizQuestions.map(q=>{
        const {kind,ids,view}=Q.snapshot(q);
        return q.scene?{kind,n:sceneNumber(q),view}:{kind,values:ids,view};
      })});
  }
  function resumePractice(){
    const p=S.getState().practice;
    if(!p) return;
    const pool=p.list.flatMap(q=>q.values||[]).map(C.getItem);
    const qs=restoreSet(p.list,{items:pool},p.index,p.ok,p.missed);
    if(p.scope.startsWith('hsk')||p.scope==='auto') reviewScope=p.scope;
    beginQuiz(qs,null,{scope:p.scope,quizIdx:p.index,missed:p.missed.slice(),correctCount:p.ok,helped:p.helped});
  }

  function updateHUD() {
    const st = S.getState();
    document.getElementById('hud-streak').textContent = S.getActiveStreak();
    document.getElementById('hud-xp').textContent = st.xp || 0;

    const now=Date.now();
    const dueCount = activeSession?0:Object.values(st.srs).reduce((n,c)=>n+Number(c.dueAt<=now),0);
    const badge = document.getElementById('nav-due-badge');
    if (dueCount > 0) {
      badge.textContent='';badge.title='พร้อมทบทวน';
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === (activeTab==='lab'?'learn':activeTab) && !activeSession);
    });
    document.querySelectorAll('.nav-item').forEach(b=>b.setAttribute('aria-current',b.classList.contains('active')?'page':'false'));
    bottomNav.classList.toggle('hidden', Boolean(activeSession));
  }

  // ==================== REUSABLE RICH STUDY CARD ====================
  function renderStudyCardHTML(item, opts = {}) {
    const st = S.getState();
    const opacity = typeof opts.opacity === 'number' ? opts.opacity : st.settings.overlayOpacity;
    const visualMode = opts.visualMode || 'concept';
    const showTrace = Boolean(opts.showTrace);
    const traceCharIdx = opts.traceCharIdx || 0;
    const showMouth = Boolean(opts.showMouth);
    const toneColors = st.settings.showToneColors;
    const thaiRead = st.settings.showThaiPhonetic;

    const pinyinHTML = C.colorizePinyinHTML(item.pinyin, item.tones, toneColors);
    const hanziHTML = C.colorizeHanziHTML(item.hanzi, item.tones, toneColors);
    const hanziChars = W.extractHanziChars(item.hanzi);

    const typePillLabel = item.isExplore ? esc(item.collectionTitle||'สำรวจ') :
      (item.type==='idiom'?'สำนวน':item.hanzi.length===1?'ตัวอักษร':'คำศัพท์')+' · '+esc(item.tierBadge);

    let visualSection = '',visualOptions='';
    if (item.type === 'block') {
      const hasArt = Boolean(item.artImage);
      const hasPicto = P.has(item.hanzi);
      const hasConcept = Boolean(VIS && VIS.hasQuizConcept && VIS.hasQuizConcept(item.hanzi));
      const hasScene = Boolean(!hasPicto && !hasConcept && VIS && VIS.resolveSceneKey(item));
      const effMode = (hasArt && visualMode==='concept') ? 'art' : (visualMode === 'art' && !hasArt) ? (hasPicto ? 'picto' : 'concept')
        : (visualMode === 'concept' && !hasConcept && !hasScene) ? 'picto'
        : (visualMode === 'picto' && !hasPicto && (hasConcept || hasScene)) ? 'concept'
        : visualMode;

      const modeButtons = [];
      if (!hasArt && (hasConcept || hasScene)) modeButtons.push(`<button class="visual-mode-btn ${effMode === 'concept' ? 'active' : ''}" data-action="set-visual-mode" data-mode="concept">ภาพช่วยจำ</button>`);
      if (hasPicto) modeButtons.push(`<button class="visual-mode-btn ${effMode === 'picto' ? 'active' : ''}" data-action="set-visual-mode" data-mode="picto">ซ้อนอักษร</button>`);
      if (hasArt) modeButtons.push(`<button class="visual-mode-btn ${effMode === 'art' ? 'active' : ''}" data-action="set-visual-mode" data-mode="art">ภาพวาด</button>`);
      visualOptions = modeButtons.length > 1 ? `<div class="visual-mode-tabs">${modeButtons.join('')}</div>` : '';

      if (hasArt && effMode === 'art') {
        visualSection = `
          <div class="picto-stage" data-action="speak" data-text="${esc(item.hanzi)}" title="แตะเพื่อฟังเสียง">
            <img class="art-img" src="${esc(item.artImage)}" alt="${esc(item.meaning)}" />
            <div class="art-char-badge">${hanziHTML}</div>
          </div>
        `;
      } else if (effMode === 'concept' && (hasConcept || hasScene)) {
        visualSection = `
          <div class="picto-stage" data-action="speak" data-text="${esc(item.hanzi)}" title="แตะเพื่อฟังเสียง">
            ${VIS.renderPurePicture(item, { size: 210 })}
            <div class="art-char-badge">${hanziHTML}</div>
          </div>
        `;
      } else {
        visualSection = `
          <div class="picto-stage" data-action="speak" data-text="${esc(item.hanzi)}" title="แตะเพื่อฟังเสียง">
            ${P.renderSVG(item.hanzi, { opacity: opacity / 100, size: 210 })}
          </div>
          ${
            hasPicto
              ? `
                <div class="opacity-control">
                  <span>อักษรล้วน</span>
                  <input type="range" min="0" max="100" value="${opacity}" data-action="overlay-slider" aria-label="ปรับความชัดภาพซ้อนอักษร" />
                  <span>ภาพซ้อน</span>
                  <button type="button" class="morph-btn" data-action="morph-picto" title="เล่นแอนิเมชันแปลงจากภาพเป็นตัวอักษร">✨ แปลงร่าง</button>
                </div>
              `
              : ''
          }
        `;
      }
    } else {
      const artBlock = item.artImage
        ? `
          <div class="picto-stage" style="width:196px;height:196px;margin-bottom:10px;" data-action="speak" data-text="${esc(item.hanzi)}" title="แตะเพื่อฟังเสียง">
            <img class="art-img" src="${esc(item.artImage)}" alt="${esc(item.meaning)}" />
            <div class="art-char-badge">${hanziHTML}</div>
          </div>
        `
        : VIS && VIS.isStrongPictureItem(item)
        ? `
          <div class="picto-stage" style="width:192px;height:192px;margin-bottom:10px;" data-action="speak" data-text="${esc(item.hanzi)}" title="แตะเพื่อฟังเสียง">
            ${VIS.renderPurePicture(item, { size: 192 })}
            <div class="art-char-badge">${hanziHTML}</div>
          </div>
        `
        : '';

      const eqChips = (item.parts || [])
        .map((partChar, idx) => {
          const partItem = C.getByHanzi(partChar);
          const partMeaning = partItem ? partItem.meaning.split('/')[0].trim() : '';
          const miniVisual = VIS && VIS.hasQuizConcept && VIS.hasQuizConcept(partChar)
            ? `<div class="eq-mini-svg">${VIS.renderPurePicture({ hanzi: partChar, meaning: partMeaning }, { size: 46 })}</div>`
            : P.has(partChar)
            ? `<div class="eq-mini-svg">${P.renderSVG(partChar, { opacity: 0.85, size: 46 })}</div>`
            : `<div style="font-family:var(--font-zh);font-size:26px;font-weight:800;line-height:46px;">${esc(partChar)}</div>`;
          const plus = idx < item.parts.length - 1 ? '<span class="eq-plus">+</span>' : '';
          return `
            <button type="button" class="eq-chip" data-action="peek-part" data-hanzi="${esc(partChar)}" title="แตะฟังเสียง ${esc(partChar)}">
              ${miniVisual}
              <span class="eq-ch" lang="zh-Hans">${esc(partChar)}</span>
              ${partMeaning ? `<span class="eq-meaning">${esc(partMeaning)}</span>` : ''}
            </button>
            ${plus}
          `;
        })
        .join('');

      const bigSize = item.hanzi.length >= 4 ? '42px' : item.hanzi.length === 3 ? '48px' : '56px';
      const hasVisualBadge = Boolean(artBlock);
      visualSection = `
        ${artBlock}
        <div class="compound-visual-box">
          ${!hasVisualBadge ? `<div class="compound-big-hanzi" style="font-size:${bigSize};cursor:pointer;" data-action="speak" data-text="${esc(item.hanzi)}">${hanziHTML}</div>` : ''}
          ${eqChips ? `<div class="equation-row">${eqChips}</div>` : ''}
        </div>
      `;
    }

    // Real Hanzi Writer Stroke Studio Panel
    const safeCharIdx = Math.min(traceCharIdx, Math.max(0, hanziChars.length - 1));
    const activeStrokeChar = hanziChars[safeCharIdx] || item.hanzi[0];
    const charPickers = hanziChars.length > 1
      ? `<div class="char-picker-row">${hanziChars.map((ch, i) => `<button type="button" class="char-pick-btn ${i === safeCharIdx ? 'active' : ''}" data-action="stroke-pick-char" data-idx="${i}">${esc(ch)}</button>`).join('')}</div>`
      : '';

    const traceHTML = showTrace
      ? `
        <div class="trace-panel">
          <div style="font-size:13px;font-weight:800;color:var(--ink);">✍️ ฝึกเขียน "${esc(activeStrokeChar)}"</div>
          ${charPickers}
          <div id="stroke-writer-mount"></div>
          <div id="stroke-writer-status" class="hw-status">กำลังเตรียมข้อมูลลำดับขีด...</div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" data-action="stroke-animate">▶️ ดูลำดับขีด</button>
            <button type="button" class="btn btn-jade btn-sm" data-action="stroke-quiz">✍️ ฝึกเขียนตรวจขีดจริง</button>
            <button type="button" class="btn btn-soft btn-sm" data-action="toggle-trace">ปิด</button>
          </div>
        </div>
      `
      : '';

    const noteTitle =
      item.type === 'idiom'
        ? '🏮 ที่มาและความหมายสำนวน'
        : item.type === 'block'
        ? '💡 ภาพช่วยจำ'
        : '🧩 สูตรการประกอบคำ & เคล็ดลับจำ';
    const noteBody = item.note || item.story || item.formulaNote;

    const exHTML = item.example && item.example.zh
      ? `
        <div class="example-box">
          <div>
            <div class="example-zh">${esc(item.example.zh)}</div>
            <div class="example-py">${esc(item.example.pinyin)}</div>
            <div class="example-th">${esc(item.example.th)}</div>
          </div>
          <button type="button" class="icon-btn-sm" data-action="speak" data-text="${esc(item.example.zh)}" aria-label="ฟังตัวอย่าง">${icons('sound')}</button>
        </div>
      `
      : '';

    // Reverse Radical Tree: show words built from this single character!
    let usedInHTML = '';
    if (Array.from(item.hanzi).length === 1) {
      const family = C.getUsedIn(item.hanzi).slice(0, 8);
      if (family.length > 0) {
        usedInHTML = `
          <div class="used-in-box">
            <strong>🌳 คำที่ต่อยอดจาก "${esc(item.hanzi)}"</strong>
            <div class="used-in-chips">
              ${family.map((f) => `<button type="button" class="hanzi-chip" data-action="open-detail" data-id="${esc(f.id)}" style="cursor:pointer;">${esc(f.hanzi)} <span style="font-family:var(--font-th);font-size:11px;color:var(--ink-muted);">${esc(f.meaning.split('/')[0].trim())}</span></button>`).join('')}
            </div>
          </div>
        `;
      }
    }

    return `
      <div class="study-card">
        <div class="row-between study-heading"><span class="card-type-pill ${item.type}">${typePillLabel}</span>
        <button class="icon-btn-sm bookmark" data-action="star" aria-pressed="${st.stars.includes(item.id)}" aria-label="ติดดาว" title="ติดดาว" data-id="${item.id}">${icons('star')}</button></div>
        ${visualSection}
        <div class="pinyin-big">${pinyinHTML}</div>
        ${thaiRead && item.thaiRead ? `<span class="thai-read-badge">เทียบเสียงไทย: ${esc(item.thaiRead)}</span>` : ''}
        <div class="meaning-big">${esc(item.meaning)}</div>

        <div class="audio-row listen-tools">
          <button type="button" class="audio-btn" data-action="speak" data-text="${esc(item.hanzi)}">${icons('sound')} ฟังเสียง</button>
          <button type="button" class="audio-btn slow" data-action="speak-slow" data-text="${esc(item.hanzi)}">ฟังช้า</button>
        </div>
        ${exHTML}
        <details class="fold card-extras" ${showMouth||showTrace||visualMode!=='concept'?'open':''}>
          <summary>${icons('lab')} เทคนิคจำและฝึกเขียน ${icons('down')}</summary>
          <div class="fold-body">
          ${visualOptions}
          ${noteBody ? `<div class="story-box"><strong>${noteTitle}</strong>${esc(noteBody)}</div>` : ''}
          <div class="audio-row">
            <button type="button" class="audio-btn mouth ${showMouth?'active':''}" data-action="toggle-mouth">${showMouth?'ซ่อนรูปปาก':'ดูรูปปาก'}</button>
            <button type="button" class="audio-btn trace" data-action="toggle-trace">${showTrace?'ซ่อนการเขียน':'ฝึกเขียน'}</button>
          </div>
          ${showMouth ? '<div id="mouth-animator-mount" style="width:100%"></div>' : ''}
          ${V.panel()}
          ${traceHTML}
          ${usedInHTML}
          </div>
        </details>
      </div>
    `;
  }

  function mountActiveMouthAnimator(item, sylIdx = 0) {
    if (!M || !item) return;
    M.destroy();
    activeMouthCtrl = null;
    setTimeout(() => {
      const mount = document.getElementById('mouth-animator-mount');
      if (!mount) return;
      activeMouthCtrl = M.mount('mouth-animator-mount', item.hanzi, item.pinyin, { sylIdx, autoPlay: true });
      mount.scrollIntoView({ block: 'nearest' });
    }, 30);
  }

  function mountActiveStrokeWriter(item, charIdx = 0) {
    const chars = W.extractHanziChars(item.hanzi);
    const ch = chars[Math.min(charIdx, Math.max(0, chars.length - 1))] || item.hanzi[0];
    setTimeout(() => {
      const mount=document.getElementById('stroke-writer-mount');
      if(!mount)return;
      W.mount('stroke-writer-mount', ch, { statusElId: 'stroke-writer-status' });
      mount.closest('.trace-panel')?.scrollIntoView({block:'nearest'});
    }, 30);
  }

  // ==================== GRADED STORIES LIST & READER ====================
  function renderStoriesListHTML() {
    const st = S.getState();
    const cards = C.STORIES.map((story) => {
      const done = st.completedStories.includes(story.id);
      return `
        <button class="story-card-item" data-action="start-story" data-story="${esc(story.id)}">
          <img class="story-thumb" src="${esc(story.banner)}" alt="${esc(story.titleTh)}" loading="lazy" />
          <div class="story-meta">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              <span class="compound-count-chip" style="background:var(--red-soft);color:var(--red);">${esc(story.badge)}</span>
              ${done ? '<span class="compound-count-chip">✓ อ่านแล้ว</span>' : ''}
            </div>
            <div style="font-family:var(--font-zh);font-size:17px;font-weight:800;color:var(--ink);">${esc(story.titleZh)}</div>
            <div style="font-size:14px;font-weight:700;color:var(--ink);">${esc(story.titleTh)}</div>
            <div style="font-size:12px;color:var(--ink-muted);margin-top:2px;">${esc(story.subtitle)} · ${story.lines.length} ประโยค</div>
          </div>
        </button>
      `;
    }).join('');

    return `
      <div style="margin-bottom:10px;">
        <strong style="font-size:16px;">📖 นิทานและบทสนทนาแบ่งระดับ (HSK 1–4)</strong>
        <div style="font-size:12.5px;color:var(--ink-muted);">ฝึกอ่านและฟังภาษาจีนในบริบทจริง พร้อมคำแปล พินอิน และคำถามวัดความเข้าใจ</div>
      </div>
      ${cards}
    `;
  }

  function startStory(storyId) {
    const story = C.STORIES.find((x) => x.id === storyId);
    if (!story) return;
    stopStoryPlayback();
    A.playSfx('tap');
    activeSession = {
      mode: 'story',
      story,
      showPinyin: true,
      showThai: true,
      answers: {}, // qIdx -> pickedIdx
      completed: S.getState().completedStories.includes(storyId)
    };
    render();
    top();
  }

  function playFullStorySequential() {
    if (!activeSession || activeSession.mode !== 'story') return;
    stopStoryPlayback();
    const lines = activeSession.story.lines;
    if(S.getState().settings.quiet)return showToast('ปิดโหมดเงียบเพื่อฟังเสียง');
    const playing=storyPlayState = { playing: true, lineIdx: 0, stopFlag: false };

    function speakNext(idx) {
      if (playing!==storyPlayState || storyPlayState.stopFlag || !activeSession || activeSession.mode !== 'story') return;
      if (idx >= lines.length) {
        storyPlayState = { playing: false, lineIdx: -1, stopFlag: false };
        render();
        return;
      }
      storyPlayState.lineIdx = idx;
      render();
      A.speak(lines[idx].zh, {
        onEnd: () => {
          if (!storyPlayState.stopFlag) {
            setTimeout(() => speakNext(idx + 1), 360);
          }
        }
      });
    }
    speakNext(0);
  }

  function renderStorySession() {
    const sess = activeSession;
    const story = sess.story;

    const vocabChips = (story.vocab || [])
      .map((w) => {
        const found = C.getByHanzi(w);
        if (found) {
          return `<button class="hanzi-chip" data-action="open-detail" data-id="${esc(found.id)}" style="cursor:pointer;">${esc(w)}</button>`;
        }
        return `<button class="hanzi-chip" data-action="speak" data-text="${esc(w)}" style="cursor:pointer;">${esc(w)}</button>`;
      })
      .join('');

    const linesHTML = story.lines
      .map((ln, idx) => `
        <div class="story-line-card ${storyPlayState.lineIdx === idx ? 'speaking' : ''}" data-action="speak" data-text="${esc(ln.zh)}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            ${ln.speaker ? `<span class="story-speaker">${esc(ln.speaker)}</span>` : '<span></span>'}
            <span style="font-size:13px;color:var(--ink-light);">🔊</span>
          </div>
          <div class="story-zh">${esc(ln.zh)}</div>
          ${sess.showPinyin ? `<div class="story-py">${esc(ln.py)}</div>` : ''}
          ${sess.showThai ? `<div class="story-th">${esc(ln.th)}</div>` : ''}
        </div>
      `)
      .join('');

    const quizHTML = (story.questions || [])
      .map((q, qi) => {
        const picked = sess.answers[qi];
        const answered = typeof picked === 'number';
        const opts = q.options
          .map((opt, oi) => {
            let cls = '';
            if (answered) {
              if (oi === q.answerIdx) cls = 'correct';
              else if (oi === picked) cls = 'wrong';
            }
            return `
              <button class="quiz-opt ${cls}" style="padding:10px 12px;align-items:flex-start;text-align:left;" data-action="story-answer" data-qi="${qi}" data-oi="${oi}" ${answered ? 'disabled' : ''}>
                <span class="opt-th" style="font-size:14px;">${esc(opt)}</span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="card" style="margin-top:12px;">
            <strong style="font-size:14.5px;display:block;margin-bottom:10px;">คำถามที่ ${qi + 1}: ${esc(q.q)}</strong>
            <div class="quiz-options single-col">${opts}</div>
            ${
              answered
                ? `<div class="feedback-banner ${picked === q.answerIdx ? 'ok' : 'bad'}" style="margin-top:10px;"><span>${esc(q.explain)}</span></div>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    const allCorrect=story.questions.every((q,i)=>sess.answers[i]===q.answerIdx);
    const allAnswered = (story.questions || []).every((_, i) => typeof sess.answers[i] === 'number');

    mainEl.innerHTML = `
      <div class="lesson-stage">
        <div class="stage-header">
          <button class="icon-btn-sm" aria-label="พักและกลับ" data-action="exit-session" title="กลับ">✕</button>
          <strong style="flex:1;font-size:15px;">${esc(story.titleZh)} · ${esc(story.titleTh)}</strong>
          <span class="stage-step-label">${esc(story.badge)}</span>
        </div>

        <div class="card" style="padding:14px;">
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:10px;">
            ${
              storyPlayState.playing
                ? `<button class="btn btn-primary btn-sm" data-action="story-stop-audio">⏹ หยุดอ่าน</button>`
                : `<button class="btn btn-primary btn-sm" data-action="story-play-all">🔊 ฟังทั้งเรื่อง</button>`
            }
            <button class="btn btn-soft btn-sm" data-action="story-toggle-py">${sess.showPinyin ? 'ซ่อนพินอิน' : 'แสดงพินอิน'}</button>
            <button class="btn btn-soft btn-sm" data-action="story-toggle-th">${sess.showThai ? 'ซ่อนคำแปล' : 'แสดงคำแปล'}</button>
          </div>
          <div style="font-size:12px;font-weight:700;color:var(--ink-muted);margin-bottom:6px;">คำศัพท์เด่นในเรื่อง (แตะเพื่อดูการ์ด):</div>
          <div style="display:flex;flex-wrap:wrap;gap:5px;">${vocabChips}</div>
        </div>

        <div>${linesHTML}</div>

        <div>
          <h3 style="margin:6px 0 0;font-size:16px;">🎯 ทดสอบความเข้าใจ</h3>
          ${quizHTML}
        </div>

        ${
          allAnswered && !allCorrect? '<button class="btn btn-soft" data-action="retry-story">อ่านเฉลยแล้วลองอีกครั้ง</button>':
          allCorrect && !sess.completed
            ? `<button class="btn btn-jade btn-block" data-action="story-complete">✓ บันทึกว่าอ่านจบเรื่องนี้ (+30 XP)</button>`
            : sess.completed
            ? `<div class="feedback-banner ok">🌟 คุณอ่านจบเรื่องนี้เรียบร้อยแล้ว!</div>`
            : ''
        }
        ${sess.completed && story.vocab?.some(h=>C.getByHanzi(h))?'<button class="btn btn-jade btn-block" data-action="story-drill">ทวนคำจากเรื่องนี้และเก็บเข้าคิว</button>':''}
        <button class="btn btn-soft btn-block" data-action="exit-session">กลับหน้ารวมนิทาน</button>
      </div>
    `;
  }

  function playLater(text,delay=140){
    const session=activeSession,card=session?.teachIdx,idx=session?.quizIdx,id=session?.queue?.[0];
    const token=++playToken;
    setTimeout(()=>{
      if(token===playToken && activeSession===session && session?.teachIdx===card && session?.quizIdx===idx &&
         session?.queue?.[0]===id && !session?.answered && !modalState) A.speak(text);
    },delay);
  }
  let playToken=0;
  function top(){window.scrollTo(0,0);}
  function restoreSet(list,lv,index,ok,missed){
    const qs=list.map(d=>{
      const desc={...d,ids:d.ids||d.values||[]};
      const scene=d.n?C.getLevel(d.n).scene:lv.scene;
      if(d.view)return Q.restore(desc,scene);
      // 3.0 only stored the kind and targets. Recover failures from the
      // completed prefix, never from the learner's long-term weak-word list.
      const q=restoreQuestion(desc,{...lv,scene});
      if(q.pairs)q.missed=desc.ids.filter(id=>missed.includes(id));
      q.failed=q.pairs?!!q.missed.length:missed.includes(q.item.id);
      return q;
    });
    const done=qs.slice(0,index);
    if(index-ok>done.filter(q=>q.failed).length){
      const sentence=done.find(q=>q.scene);
      if(sentence)sentence.failed=true;
    }
    return qs;
  }
  function restoreQuestion(desc,lv){
    if(desc.kind==='sentence')return Q.sentence(lv.scene);
    if(desc.kind==='match')return Q.match(desc.ids.map(id=>C.getItem(id)));
    if(desc.kind==='visual_match')return Q.visualMatch(desc.ids.map(id=>C.getItem(id)));
    return Q.question(desc.kind,C.getItem(desc.ids[0]),lv.items);
  }
  function quizProgress(sess){
    return {
      index:sess.quizIdx+Number(sess.answered),
      list:sess.quizQuestions.map(Q.snapshot),
      successes:sess.correctCount, missed:sess.missed.slice(), earned:sess.correctCount*3
    };
  }
  function beginQuiz(questions,level=null,options={}){
    if(!questions.length)return showToast('ยังไม่มีคำในชุดนี้ ลองเลือกหมวดอื่น');
    stopStoryPlayback();W.destroy();if(M)M.destroy();activeMouthCtrl=null;
    const resume=S.getState().resume;
    const idx=resume?.n===level?.num && level?resume.card:0;
    const teach=level?.kind==='learn'&&idx<level.items.length;
    activeSession={
      mode:level?'lesson':'srs-quiz',level,phase:teach?'teach':'quiz',teachIdx:idx,teachCards:level?.kind==='learn'?[...level.blocks,...level.compounds]:[],
      visualMode:'concept',opacity:S.getState().settings.overlayOpacity,showTrace:false,traceCharIdx:0,showMouth:false,mouthSylIdx:0,quizIdx:0,
      quizQuestions:questions,answered:false,selectedOptId:null,isCorrect:false,correctCount:0,totalScored:questions.length,missed:[],xpStart:S.getState().xp,helped:0,...options
    };
    if(level){
      S.setActiveTier(level.tierId);openChapters.add(level.chapterId);
      if(resume?.n===level.num&&resume.progress){
        const r=resume.progress;
        questions=restoreSet(r.list,level,r.index,r.successes,r.missed);
        Object.assign(activeSession,{quizQuestions:questions,quizIdx:r.index,correctCount:r.successes,missed:r.missed.slice(),xpStart:S.getState().xp-r.earned});
      }else S.bookmark(level.num,teach?idx:6,teach?undefined:quizProgress(activeSession));
    }
    activeSession.sentenceMiss=questions.some(q=>q.scene&&q.failed);
    if(!level)saveRound(activeSession);
    render();top();
    if(teach)playLater(activeSession.teachCards[idx].hanzi);
    else if(questions[activeSession.quizIdx].kind==='listen')playLater(questions[activeSession.quizIdx].item.hanzi);
  }
  function startLevel(n) {
    const level=C.getLevel(n);
    if(!level||!S.isLevelUnlocked(n))return showToast('ผ่านเลเวลก่อนหน้า หรือเลือกจุดเริ่มจากเมนูวัดระดับ');
    activeTab='learn';
    beginQuiz(Q.build(level),level);
  }
  function retryButton(s){
    const count=s.quizQuestions.filter(q=>q.failed).length;
    return count?`<button class="btn btn-jade" data-action="missed-only">ทวนเฉพาะ ${count} ข้อที่ผิด</button>`:'';
  }
  function retryFailed(){
    const s=activeSession;
    if(s?.phase!=='done')return;
    const qs=s.quizQuestions.flatMap((q,index)=>q.failed?[Q.retry(q,index)]:[]);
    // A lesson correction must not displace a separate review already in progress.
    const keepPractice=s.keepPractice||!!(s.level&&S.getState().practice);
    if(qs.length)beginQuiz(qs,null,{scope:s.scope||'auto',isExplorePractice:s.isExplorePractice,keepPractice});
  }
  function finishHTML(sess){
    const acc=pct(sess.correctCount,sess.totalScored),lv=sess.level,passed=acc>=80;
    const next=passed&&C.getLevel(lv.num+1);
    const missed=[...new Set(sess.missed)];
    return `<div class="lesson-stage"><section class="card celebration-box">
      <div class="seal-done">${icons(passed?'trophy':'review')}</div>
      <h2>${passed?`ผ่านเลเวล ${lv.num} แล้ว!`:'อีกนิดเดียว ลองใหม่ได้เลย'}</h2>
      <p>${kinds[lv.kind]} · ตอบถูก ${sess.correctCount} จาก ${sess.totalScored} ข้อ</p>

      ${missed.length?`<div class="error-list">คำที่ควรฝึกอีกครั้ง · แตะเพื่อดูการ์ด<div>${missed.map(id=>`<button class="hanzi-chip" data-action="open-detail" data-id="${id}">${C.getItem(id).hanzi}</button>`).join('')}</div></div>`:''}
      ${sess.sentenceMiss?`<div class="story-box">${esc(lv.scene.parts.join(''))}<br>${esc(lv.scene.tip)}</div>`:''}
      <p>${passed?(missed.length?'บันทึกคำที่พลาดไว้ในหน้าทบทวนแล้ว':'ฝึกครบแล้ว พักที่นี่ได้เลย'):'ผ่านที่ 80% · กลับมาฝึกเมื่อพร้อมได้เสมอ'}</p>
      <div class="stack">
        ${retryButton(sess)}
        ${next?`<button class="btn btn-primary" data-action="start-level" data-level="${next.num}">เลเวล ${next.num} · ${kinds[next.kind]}</button>`:''}
        ${passed?'':`<button class="btn btn-primary" data-action="start-level" data-level="${lv.num}">ลองอีกครั้ง</button>`}
        <button class="btn text-only" data-action="exit-session">กลับหน้าเรียน</button>
      </div>
    </section></div>`;
  }
  function grade(ok,id=null,coords=null){
    const sess=activeSession;
    if(!sess || sess.answered)return;
    const q=sess.quizQuestions[sess.quizIdx];
    const prevToday=S.today().total;
    const goal=S.getState().settings.goal;
    q.failed=!ok;
    sess.answered=true;sess.isCorrect=ok;sess.selectedOptId=id;
    if(ok)sess.correctCount++;
    const results=(q.kind==='match'||q.kind==='visual_match')?q.pairs.map(it=>({id:it.id,ok:!q.missed.includes(it.id)})):[{id:q.item.id,ok}];
    for(const r of results)if(!r.ok && r.id)sess.missed.push(r.id);
    if(q.kind==='sentence'&&!ok)sess.sentenceMiss=true;
    // Explore Vault visual play stays pressure-free: never auto-adds Explore words to SRS unless learner taps "+ เพิ่มเข้าคิวทบทวน"
    S.transaction(()=>{
      if(!sess.isExplorePractice){
        if(q.showHint)sess.helped++;
        // An exact replay is a correction, not independent evidence of recall.
        if(!q.origin)S.grade(q.kind,results,Boolean(q.showHint),sceneNumber(q));
        if(!sess.level) saveRound(sess);
      }else if(ok&&!q.origin){
        S.addXP(2);
      }
      if(sess.level){
        if(sess.quizIdx+1===sess.totalScored)S.finish(sess.level.num,pct(sess.correctCount,sess.totalScored));
        else S.bookmark(sess.level.num,6,quizProgress(sess));
      }
    });
    A.playSfx(ok?'correct':'wrong');
    if(ok && FX){
      FX.sparkle(coords?.x, coords?.y);
      if(!sess.isExplorePractice && prevToday<goal && S.today().total>=goal){
        setTimeout(()=>{
          FX.fireworks(5);
          showToast('🎯 ครบเป้าหมายวันนี้แล้ว! ยอดเยี่ยมมากครับ 🎆');
        }, 260);
      }
    }
    if(q.item)A.speak(q.item.hanzi);
    render();
    mainEl.querySelector('[data-action="quiz-next"]')?.scrollIntoView({block:'nearest'});
  }
  function saveCurrentQuiz(s){
    if(s.level)S.bookmark(s.level.num,6,quizProgress(s));
    else saveRound(s);
  }
  function skipAudio(){
    const sess=activeSession;if(!sess||sess.answered)return;
    if(sess.mode==='srs-flash'&&sess.promptMode==='audio'){sess.promptMode='hanzi';render();return;}
    const q=sess.quizQuestions?.[sess.quizIdx];
    if(sess.phase==='quiz'&&q?.kind==='listen'){
      q.kind='meaning';saveCurrentQuiz(sess);A.stop();render();
    }
  }
  document.addEventListener('zile-audio-error',()=>{
    if(storyPlayState.playing){stopStoryPlayback();render();}
    skipAudio();showToast('เล่นเสียงไม่ได้ ลองเลือกเสียงจีนในหน้า “ของฉัน” หรือฝึกแบบอ่าน');
  });
  function applicationHTML(q,sess){
    const it=q.item,done=sess.answered;
    const prompt=(label,question,stimulus)=>`<span class="quiz-prompt-badge">${label}</span>
    <h3 class="quiz-question-title">${esc(question)}</h3><div class="quiz-stimulus">${stimulus}</div>`;
    if(q.kind==='cloze'){
      const sentence=esc(it.example.zh).replaceAll(it.hanzi,'<span class="gap-word">　　</span>');
      return prompt('เติมคำในบริบท','เลือกคำที่เติมในช่องว่างแล้วตรงกับคำแปล',`<div class="cn-line" lang="zh-Hans">${sentence}</div>${esc(it.example.th)}`)+
        `<div class="quiz-options">${q.options.map(x=>`<button class="quiz-opt ${done?(x.id===it.id?'correct':sess.selectedOptId===x.id?'wrong':''):''}" data-action="quiz-pick" data-id="${x.id}" ${done?'disabled':''}><span class="opt-zh">${x.hanzi}</span></button>`).join('')}</div>`;
    }
    if(q.kind==='recall'||q.kind==='context'){
      const context=q.kind==='context';
      const stimulus=context?`<div class="cn-line" lang="zh-Hans">${esc(it.example.zh).replaceAll(it.hanzi,'<span class="gap-word">　　</span>')}</div>${esc(it.example.th)}<div class="context-key">คำเป้าหมาย · ${esc(it.meaning)} (${it.tones.length} พยางค์)</div>`:`<div class="cn-line" lang="zh-Hans">${it.hanzi}</div>${esc(it.meaning)}`;
      return prompt('ลองนึกโดยไม่ดูตัวเลือก',context?'เติมคำด้วยอักษรจีนหรือพินอินพร้อมเสียง':'พิมพ์พินอินพร้อมวรรณยุกต์',stimulus)+
        `<p>พิมพ์ mā หรือ ma1 ก็ได้ ใส่เลขทุกพยางค์ · เสียงเบาใช้ 5 และ ü ใช้ v</p>
        <form id="recall-form" class="stack"><input autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="64" aria-label="${context?'คำจีนหรือพินอิน':'พินอินพร้อมวรรณยุกต์'}" id="recall-entry" class="search-input" value="${esc(q.text||'')}" ${done?'disabled':''}>
        ${done?'':'<button class="btn btn-primary" type="submit">ตรวจคำตอบ</button><button type="button" class="btn btn-soft" data-action="forgot">ยังจำไม่ได้ ดูเฉลย</button>'}</form>`;
    }
    const tones=q.kind==='tones',answer=tones?it.tones:it.parts;
    const choices=tones?[1,2,3,4,5]:q.pool;
    const symbols=['','1 ˉ','2 ˊ','3 ˇ','4 ˋ','5 เบา'];
    const slots=answer.map((p,i)=>`<button data-action="remove-token" data-idx="${i}" ${done||!q.slots[i]?'disabled':''}>${tones?`<small>${it.hanzi[i]}</small>`:''}${q.slots[i]||'…'}</button>`).join('');
    const controls=choices.map((v,i)=>`<button data-action="push-token" data-idx="${i}" ${(done||q.slots.length===answer.length||(!tones&&q.slots.includes(v)))?'disabled':''}>${tones?symbols[v]:esc(v)}</button>`).join('');
    return prompt(tones?'วรรณยุกต์':'เรียงประโยค',''+(tones?'เลือกเสียงตามพินอินของแต่ละพยางค์':'เรียงกลุ่มคำให้ตรงกับประโยคไทย'),
      `${tones?`<div class="cn-line">${it.hanzi}</div>`:''}${esc(it.meaning)}<div class="tokens slots">${slots}</div>`)+
      `<div class="tokens ${tones?'tone-choices':''}">${controls}</div>
      ${done?'':`<small>แตะคำตอบด้านบนเพื่อนำออก${tones?' · 5 คือเสียงเบา':''}</small>
        ${tones?'':`<details class="hint"><summary>ดูคำใบ้ไวยากรณ์</summary>${esc(q.scene.tip)}</details>`}
        <button class="btn btn-primary btn-block" data-action="token-check" ${q.slots.length!==answer.length?'disabled':''}>ตรวจคำตอบ</button>`}`;
  }
  function explanation(q,correct){
    if(q.kind==='match'||q.kind==='visual_match')return q.mistakes?`<p>${q.missed.map(id=>{const i=C.getItem(id);return esc(i.hanzi+' · '+i.pinyin+' · '+i.meaning);}).join('<br>')}</p>`:'';
    const it=q.item,ex=it.example;
    const line=q.kind==='sentence'?q.scene.tip:q.kind==='tones'||q.kind==='recall'?`${it.pinyin} · ${Q.numbered(it)} · เสียง ${it.tones.join('–')}`:
      q.kind==='assembly'||q.kind==='visual_fusion'?`${(it.parts||[]).join(' + ')} = ${it.hanzi} · ${it.note||''}`:
      q.kind==='cloze'||q.kind==='context'?`${ex.zh} · ${ex.pinyin}`:
      (q.kind==='visual_pick'||q.kind==='picto_to_hanzi'||!correct)?it.note:'';
    const picked=C.getItem(activeSession.selectedOptId);
    const wrong=!correct && picked && picked.id!==it.id?`<div class="contrast">คุณเลือก <b lang="zh-Hans">${esc(picked.hanzi)}</b> · ${esc(picked.pinyin)} · ${esc(picked.meaning)}</div>`:'';
    const example=ex && !['context','cloze'].includes(q.kind) && !correct?`<div class="review-example"><strong lang="zh-Hans">${esc(ex.zh)}</strong><small>${esc(ex.pinyin)}</small>${esc(ex.th)}</div>`:'';
    return wrong+(line?`<div class="explain">${esc(line)}</div>`:'')+example+
      (it.id?`<div class="feedback-tools"><button data-action="open-detail" data-id="${it.id}">${icons('card')} ดูตัวอย่างและฝึกอ่าน</button><button class="bookmark" data-action="star" data-id="${it.id}" aria-label="ติดดาว" aria-pressed="${S.getState().stars.includes(it.id)}">${icons('star')}</button></div>`:'');
  }

  function renderLessonSession() {
    const sess = activeSession;
    if (sess.phase === 'teach') {
      const item = sess.teachCards[sess.teachIdx];
      const totalTeach = sess.teachCards.length;
      const pct = Math.round(((sess.teachIdx + 1) / (totalTeach + sess.quizQuestions.length)) * 100);
      const isCompoundStart = item.type !== 'block' && sess.level.blocks.length > 0 && sess.teachIdx === sess.level.blocks.length;

      mainEl.innerHTML = `
        <div class="lesson-stage">
          <div class="stage-header">
            <button class="icon-btn-sm" aria-label="พักและกลับ" data-action="exit-session" title="ออก">✕</button>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            <span class="stage-step-label">เลเวล ${sess.level.num} · ${sess.teachIdx + 1}/${totalTeach}</span>
          </div>
          ${isCompoundStart ? `<div class="feedback-banner ok" style="margin-top:0;">🎉 มาประกอบเป็นคำประสมใหม่กันเลย!</div>` : ''}
          ${renderStudyCardHTML(item, {
            opacity: sess.opacity,
            visualMode: sess.visualMode,
            showTrace: sess.showTrace,
            traceCharIdx: sess.traceCharIdx,
            showMouth: sess.showMouth
          })}
          <div style="display:flex;gap:10px;">
            ${sess.teachIdx > 0 ? `<button class="btn btn-soft" style="flex:1;" data-action="teach-prev">ก่อนหน้า</button>` : ''}
            <button class="btn btn-primary" style="flex:2;" data-action="teach-next">
              ${sess.teachIdx < totalTeach - 1 ? 'คำถัดไป' : 'ลองฝึก 6 ข้อ'}
            </button>
          </div>
        </div>
      `;
      if (sess.showMouth) mountActiveMouthAnimator(item, sess.mouthSylIdx);
      if (sess.showTrace) mountActiveStrokeWriter(item, sess.traceCharIdx);
      return;
    }

    if (sess.phase === 'quiz') {
      renderQuizStage();
      return;
    }
    mainEl.innerHTML=finishHTML(sess);
  }
  function renderQuizStage() {
    const sess = activeSession;
    const q = sess.quizQuestions[sess.quizIdx];
    const st = S.getState();
    const total = sess.quizQuestions.length;
    const offset = sess.mode === 'lesson' ? sess.teachCards.length : 0;
    const pct = Math.round(((offset + sess.quizIdx + 1) / (offset + total)) * 100);

    let bodyHTML = '';
    if (['context','cloze','tones','recall','sentence'].includes(q.kind)) bodyHTML=applicationHTML(q,sess);
    else if (q.kind === 'visual_pick') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt visual-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}>
            ${VIS.renderPurePicture(opt, { size: 108 })}
            ${sess.answered ? `<span class="vp-caption">${esc(opt.hanzi)} · ${esc(opt.meaning.split('/')[0].trim())}</span>` : ''}
          </button>
        `;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">เลือกภาพช่วยจำ</span>
        <h3 class="quiz-question-title">ภาพไหนตรงกับคำนี้?</h3>
        <div class="quiz-stimulus">
          <div class="quiz-big-char" style="font-size:${q.item.hanzi.length >= 4 ? 42 : 56}px;">${C.colorizeHanziHTML(q.item.hanzi, q.item.tones, st.settings.showToneColors)}</div>
          <div style="font-weight:800;font-size:17px;margin:4px 0 8px;">${C.colorizePinyinHTML(q.item.pinyin, q.item.tones, st.settings.showToneColors)}</div>
          <button class="btn btn-soft btn-sm" data-action="speak" data-text="${esc(q.item.hanzi)}">ฟังเสียง</button>
        </div>
        <div class="visual-grid">${optsHTML}</div>
      `;
    } else if (q.kind === 'picto_to_hanzi') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}>
            <span class="opt-zh" style="font-size:${opt.hanzi.length > 2 ? 22 : 32}px;">${esc(opt.hanzi)}</span>
            ${sess.answered ? `<span class="opt-py">${esc(opt.pinyin)} · ${esc(opt.meaning.split('/')[0].trim())}</span>` : ''}
          </button>
        `;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🎨 ดูภาพทายอักษรจีน</span>
        <h3 class="quiz-question-title">ภาพช่วยจำนี้คืออักษรจีนคำไหน?</h3>
        <div class="quiz-stimulus">
          <div class="vp-hero-box">${VIS.renderPurePicture(q.item, { size: 176 })}</div>
          <div style="font-size:13.5px;color:var(--ink-muted);font-weight:700;">สังเกตรูปร่างและเรื่องราวของภาพ แล้วเลือกอักษรจีนด้านล่าง</div>
        </div>
        <div class="quiz-options">${optsHTML}</div>
      `;
    } else if (q.kind === 'visual_fusion') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}>
            <span class="opt-zh" style="font-size:${opt.hanzi.length > 2 ? 22 : 30}px;">${esc(opt.hanzi)}</span>
            <span class="opt-th" style="font-size:13px;">${esc(opt.meaning.split('/')[0].trim())}</span>
          </button>
        `;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🧩 ผสมภาพตัวต่อเป็นคำใหม่</span>
        <h3 class="quiz-question-title">เมื่อนำภาพตัวต่อเหล่านี้มารวมกัน จะได้คำจีนว่าอะไร?</h3>
        <div class="quiz-stimulus">
          <div class="vf-equation">${VIS.renderFusionEquation(q.item, { size: 80, showLabels: true })}</div>
        </div>
        <div class="quiz-options">${optsHTML}</div>
      `;
    } else if (q.kind === 'visual_match') {
      const leftHTML = q.left.map((t) => {
        const matched = q.matchedIds.includes(t.id);
        const selected = q.selectedLeft === t.id;
        const shake = q.wrongPair && q.wrongPair.left === t.id;
        return `<button class="match-tile vm-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${shake ? 'shake' : ''}" data-action="match-left" data-id="${esc(t.id)}" ${matched ? 'disabled' : ''}>${VIS.renderPurePicture(t.item, { size: 68 })}</button>`;
      }).join('');
      const rightHTML = q.right.map((t) => {
        const matched = q.matchedIds.includes(t.id);
        const shake = q.wrongPair && q.wrongPair.right === t.id;
        return `<button class="match-tile zh-tile ${matched ? 'matched' : ''} ${shake ? 'shake' : ''}" style="font-size:${t.label.length > 2 ? 20 : 28}px;" data-action="match-right" data-id="${esc(t.id)}" ${matched ? 'disabled' : ''}>${esc(t.label)}</button>`;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🃏 จับคู่ภาพช่วยจำ ↔ อักษรจีน</span>
        <h3 class="quiz-question-title">แตะภาพช่วยจำฝั่งซ้าย แล้วจับคู่กับอักษรจีนฝั่งขวา</h3>
        <div class="match-grid"><div class="match-col">${leftHTML}</div><div class="match-col">${rightHTML}</div></div>
      `;
    } else if (q.kind === 'listen') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}>
            <span class="opt-zh" style="font-size:${opt.hanzi.length > 2 ? 22 : 30}px;">${esc(opt.hanzi)}</span>
            <span class="opt-th" style="font-size:13px;">${esc(opt.meaning.split('/')[0].trim())}</span>
          </button>
        `;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🎧 แบบทดสอบการฟัง</span>
        <h3 class="quiz-question-title">ฟังเสียงภาษาจีนแล้วเลือกคำที่ถูกต้อง</h3>
        <div class="quiz-stimulus">
          <div style="display:flex;gap:10px;">
            <button class="btn btn-primary" data-action="speak" data-text="${esc(q.item.hanzi)}">ฟังอีกครั้ง</button>
            <button class="btn btn-soft" data-action="speak-slow" data-text="${esc(q.item.hanzi)}">ฟังช้า</button>
          </div>
          ${sess.answered ? `<div style="margin-top:10px;font-weight:800;font-size:18px;">${C.colorizePinyinHTML(q.item.pinyin, q.item.tones, st.settings.showToneColors)}</div>` : ''}
        </div>
        <div class="quiz-options">${optsHTML}</div>
        ${!sess.answered?'<button class="btn btn-soft btn-sm" data-action="skip-audio">ฟังไม่สะดวก เปลี่ยนเป็นข้ออ่าน</button>':''}
      `;
    } else if (q.kind === 'meaning') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `<button class="quiz-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}><span class="opt-th">${esc(opt.meaning)}</span></button>`;
      }).join('');

      const stimVisual = q.showHint && VIS && VIS.isStrongPictureItem(q.item)
        ? VIS.renderPurePicture(q.item, { size: 156 })
        : `<div class="quiz-big-char" style="font-size:${q.item.hanzi.length >= 4 ? 44 : 58}px;">${C.colorizeHanziHTML(q.item.hanzi, q.item.tones, st.settings.showToneColors)}</div>`;

      bodyHTML = `
        <span class="quiz-prompt-badge">👁️ อ่านอักษรจีน</span>
        <h3 class="quiz-question-title">คำนี้มีความหมายว่าอะไร?</h3>
        <div class="quiz-stimulus">
          ${stimVisual}
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button class="btn btn-soft btn-sm" data-action="speak" data-text="${esc(q.item.hanzi)}">ฟังเสียง</button>
            ${VIS && VIS.isStrongPictureItem(q.item) && !q.showHint && !sess.answered ? `<button class="btn btn-soft btn-sm" data-action="quiz-hint">ดูภาพช่วยจำ</button>` : ''}
          </div>
        </div>
        <div class="quiz-options single-col">${optsHTML}</div>
      `;
    } else if (q.kind === 'pinyin') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}>
            <span class="opt-py" style="font-size:17px;">${C.colorizePinyinHTML(opt.pinyin, opt.tones, st.settings.showToneColors)}</span>
            ${st.settings.showThaiPhonetic && opt.thaiRead ? `<span style="font-size:11.5px;color:var(--ink-light);">${esc(opt.thaiRead)}</span>` : ''}
          </button>
        `;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🔤 พินอิน &amp; วรรณยุกต์</span>
        <h3 class="quiz-question-title">คำนี้ออกเสียงพินอินว่าอย่างไร?</h3>
        <div class="quiz-stimulus">
          <div class="quiz-big-char" style="font-size:${q.item.hanzi.length >= 4 ? 44 : 58}px;">${esc(q.item.hanzi)}</div>
          <div style="color:var(--ink-muted);font-weight:700;margin-top:4px;">${esc(q.item.meaning)}</div>
        </div>
        <div class="quiz-options">${optsHTML}</div>
      `;
    } else if (q.kind === 'thai_to_hanzi') {
      const optsHTML = q.options.map((opt) => {
        let cls = '';
        if (sess.answered) {
          if (opt.id === q.item.id) cls = 'correct';
          else if (opt.id === sess.selectedOptId) cls = 'wrong';
        }
        return `
          <button class="quiz-opt ${cls}" data-action="quiz-pick" data-id="${esc(opt.id)}" ${sess.answered ? 'disabled' : ''}>
            <span class="opt-zh" style="font-size:${opt.hanzi.length > 2 ? 22 : 30}px;">${esc(opt.hanzi)}</span>
            ${sess.answered ? `<span class="opt-py">${esc(opt.pinyin)}</span>` : ''}
          </button>
        `;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🇹🇭 แปลไทยเป็นจีน</span>
        <h3 class="quiz-question-title">เลือกอักษรจีนที่ตรงกับความหมายนี้</h3>
        <div class="quiz-stimulus"><div style="font-size:21px;font-weight:800;color:var(--ink);text-align:center;">${esc(q.item.meaning)}</div></div>
        <div class="quiz-options">${optsHTML}</div>
      `;
    } else if (q.kind === 'assembly') {
      const needed = q.item.parts.length;
      const slotsHTML = Array.from({ length: needed }).map((_, idx) => {
        const val = q.slots[idx] || '';
        const plus = idx < needed - 1 ? '<span class="eq-plus">+</span>' : '';
        return `<button class="slot-box ${val ? 'filled' : ''}" style="width:${needed >= 4 ? 54 : 66}px;height:${needed >= 4 ? 54 : 66}px;font-size:${needed >= 4 ? 26 : 32}px;" data-action="asm-remove" data-idx="${idx}" ${sess.answered ? 'disabled' : ''}>${val ? esc(val) : '?'}</button>${plus}`;
      }).join('');

      const poolHTML = q.pool.map((ch, i) => {
        const it = C.getByHanzi(ch);
        return `<button class="pool-tile" data-action="asm-add" data-char="${esc(ch)}" data-pool-idx="${i}" ${sess.answered || q.slots.filter(v=>v===ch).length>q.pool.slice(0,i).filter(v=>v===ch).length ? 'disabled' : ''}><span class="pt-zh">${esc(ch)}</span><span class="pt-th">${esc(it ? it.meaning.split('/')[0].trim() : '')}</span></button>`;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🧩 ประกอบร่างอักษร</span>
        <h3 class="quiz-question-title">เรียงตัวต่อให้ได้คำว่า "${esc(q.item.meaning)}"</h3>
        <div class="quiz-stimulus">
          <div style="font-size:14.5px;font-weight:700;color:var(--ink-muted);margin-bottom:10px;">แตะตัวต่อเรียงลำดับ ${needed} ชิ้น (${esc(q.item.pinyin)})</div>
          <div class="assembly-slots">${slotsHTML}</div>
          ${!sess.answered ? `<button class="btn btn-primary btn-sm" data-action="asm-check" ${q.slots.length < needed ? 'disabled style="opacity:0.5;"' : ''}>ตรวจคำตอบ</button>` : ''}
        </div>
        <div class="tile-pool">${poolHTML}</div>
      `;
    } else if (q.kind === 'match') {
      const leftHTML = q.left.map((t) => {
        const matched = q.matchedIds.includes(t.id);
        const selected = q.selectedLeft === t.id;
        const shake = q.wrongPair && q.wrongPair.left === t.id;
        return `<button class="match-tile zh-tile ${matched ? 'matched' : ''} ${selected ? 'selected' : ''} ${shake ? 'shake' : ''}" style="font-size:${t.label.length > 2 ? 19 : 24}px;" data-action="match-left" data-id="${esc(t.id)}" ${matched ? 'disabled' : ''}>${esc(t.label)}</button>`;
      }).join('');
      const rightHTML = q.right.map((t) => {
        const matched = q.matchedIds.includes(t.id);
        const shake = q.wrongPair && q.wrongPair.right === t.id;
        return `<button class="match-tile ${matched ? 'matched' : ''} ${shake ? 'shake' : ''}" style="font-size:13.5px;" data-action="match-right" data-id="${esc(t.id)}" ${matched ? 'disabled' : ''}>${esc(t.label)}</button>`;
      }).join('');

      bodyHTML = `
        <span class="quiz-prompt-badge">🔗 จับคู่ความหมาย</span>
        <h3 class="quiz-question-title">แตะอักษรจีนฝั่งซ้าย แล้วแตะความหมายไทยฝั่งขวา</h3>
        <div class="match-grid"><div class="match-col">${leftHTML}</div><div class="match-col">${rightHTML}</div></div>
      `;
    }

    let feedbackHTML = '';
    if (sess.answered) {
      const infoItem = q.item;
      const msg = (q.kind === 'match' || q.kind === 'visual_match')
        ? (sess.isCorrect?'จับคู่ถูกครบทุกคำ':'ครบทุกคู่แล้ว ลองจำคำเหล่านี้อีกครั้ง')
        : sess.isCorrect
        ? `ถูกต้อง · ${infoItem.hanzi} (${infoItem.pinyin}) = ${infoItem.meaning}`
        : `คำตอบคือ ${infoItem.hanzi} (${infoItem.pinyin}) = ${infoItem.meaning}`;

      feedbackHTML = `
        <div class="feedback-banner ${sess.isCorrect ? 'ok' : 'bad'}">
          <span>${esc(msg)}</span>
          ${infoItem ? `<button class="icon-btn-sm" data-action="speak" data-text="${esc(infoItem.hanzi)}">🔊</button>` : ''}
        </div>
        ${explanation(q,sess.isCorrect)}
        <button class="btn btn-primary btn-block" style="margin-top:12px;" data-action="quiz-next">
          ${sess.quizIdx < total - 1 ? 'ข้อถัดไป' : 'ดูผลการฝึก'}
        </button>
      `;
    }

    mainEl.innerHTML = `
      <div class="lesson-stage">
        <div class="stage-header">
          <button class="icon-btn-sm" aria-label="พักและกลับ" data-action="exit-session" title="ออก">✕</button>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <span class="stage-step-label">${sess.level?`เลเวล ${sess.level.num} · `:''}${q.origin?`ข้อเดิมที่ ${q.origin} · ทวน `:'ข้อ '}${sess.quizIdx + 1}/${total}</span>
        </div>
        <div class="quiz-card">${bodyHTML}${feedbackHTML}</div>
      </div>
    `;
  }

  function reviewScopeNow(){
    return activeTab==='review'?reviewScope:'auto';
  }
  function suggestion(){
    const candidates=Object.entries(Q.recentRates())
      .filter(([k,r])=>r.total>=3 && r.ok/r.total<0.85 && !k.includes('match') && k!=='sentence' &&
        !(k==='listen' && S.getState().settings.quiet))
      .sort(([,a],[,b])=>a.ok/a.total-b.ok/b.total);
    return candidates[0];
  }
  function resumeButton(){
    const p=S.getState().practice;
    return p?`<button class="continue-strip" data-action="resume-practice">${icons('play')} ทำชุดที่ค้างต่อ <span>ข้อ ${p.index+1} / ${p.list.length}</span></button>`:'';
  }
  function renderReviewTab(){
    const customOpen=mainEl.querySelector('#custom-review')?.open;
    const st=S.getState(),scope=reviewScope, pool=S.getActivePoolIds(scope), due=S.getDueItems(pool);
    const frontier=S.getFrontierLevel(), target=getNextRecommendedLevel();
    const upcoming=pool.map(id=>st.srs[id]?.dueAt).filter(t=>t>Date.now()).sort((a,b)=>a-b)[0];
    const date=upcoming?new Date(upcoming).toLocaleString('th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'';
    const auto=scope==='auto', starter=auto&&!st.completedLevels.length&&!st.placedOutThrough&&!st.resume&&!st.turn;
    const focus=suggestion();
    const recommended=focus && !['tones','context','cloze'].includes(focus[0]) && pool.some(id=>Q.allowed(C.getItem(id),focus[0]));
    const mode=(action,icon,name,caption,attrs='')=>`<button class="mode" data-action="${action}" ${attrs}>
      <i>${icons(icon)}</i><span><b>${name}</b><small>${caption}</small></span>${icons('down')}</button>`;
    const scopeName=auto?'ตามที่เรียน':C.TIERS.find(t=>t.id===scope)?.badge;
    const eligible=pool.filter(id=>VIS.isStrongPictureItem(C.getItem(id))).length;
    const mixCount=S.buildReviewQueue({count:8,scope}).length;
    const count=Math.min(8,due.length||mixCount);
    const waiting=pool.filter(id=>st.srs[id]?.relearning && st.srs[id].dueAt>Date.now()).length;
    const hint=auto?`เลือกจาก ${pool.length} คำ · เลเวล ${frontier}`:`${scopeName} ทั้งระดับ · รวมคำที่ยังไม่เรียน`;
    const resume=st.practice;
    mainEl.innerHTML=`<div class="section-header"><h2>ทบทวน</h2></div>
      <section class="review-hero">
        <div class="review-art" aria-hidden="true"><i></i><i></i><i lang="zh-Hans">复<small>fù</small></i></div>
        <div class="eyebrow">${icons('calendar')} ${resume?'บันทึกไว้แล้ว':due.length?'ถึงนัดวันนี้':date?'นัดต่อไป '+date+' น.':'ชุดแนะนำ'}</div>
        <h2>${resume?'ทำต่อจากที่ค้างไว้':due.length?`ทวน ${due.length} คำที่ถึงนัด`:starter?'ลองทบทวนชุดแรก':waiting===pool.length?'รอทวนอีกครั้ง':'ฝึกให้จำได้ขึ้นใจ'}</h2>
        <p>${resume?`ทำไปแล้ว ${st.practice.index} จาก ${st.practice.list.length} ข้อ`:starter?'ลองฝึกจาก 6 คำแรกของบทเรียน':hint}</p>
        <div class="btn-group">
          ${resume?`<button class="btn btn-jade" data-action="resume-practice">${icons('play')} ทำข้อต่อไป</button>`:
            `<button class="btn btn-jade" data-action="${due.length?'due-only':'start-srs-quiz'}">${icons('play')} เริ่มทบทวน · ${count} ข้อ</button>`}
        </div>
      </section>
      ${starter?`<div class="placement-line">ยังไม่รู้จักคำเหล่านี้ <button data-action="start-level" data-level="1">เริ่มจากบทแรก</button></div>`:''}
      ${!starter && target && !due.length && pool.length<=10 && !resume?`<div class="placement-line">อยากเพิ่มคำใหม่ <button data-action="start-level" data-level="${target.num}">เรียนต่อเลเวล ${target.num}</button></div>`:''}
      <div class="home-menu review-menu">
      <details id="custom-review" class="fold" ${customOpen?'open':''}>
        <summary>${icons('lab')} เลือกชุดฝึกเอง ${icons('down')}</summary>
        <div class="fold-body">
        <div class="scope-tabs" role="group" aria-label="เลือกคลังคำ">
          ${[{id:'auto',badge:'ตามที่เรียน'},...C.TIERS].map(t=>`<button aria-pressed="${scope===t.id}" data-action="review-scope" data-scope="${t.id}">${t.badge}</button>`).join('')}
        </div>
        <p>${hint}</p>
        ${st.practice?'<p>เริ่มชุดใหม่จะแทนที่ชุดทบทวนที่ค้างไว้</p>':''}
        <section class="mode-list">
          ${mode('start-srs-quiz','review','ชุดผสม',mixCount+' ข้อ')}
          ${mode('quick','bolt','ชุดสั้น',Math.min(5,mixCount)+' ข้อ')}
          ${recommended?mode('focus-skill','goal',skillLabels[focus[0]],`แนะนำจากผลล่าสุด · ถูก ${focus[1].ok}/${focus[1].total} ข้อ`,`data-kind="${focus[0]}"`):''}
          ${mode('focus-skill','tone','วรรณยุกต์','เลือกเสียงทีละพยางค์','data-kind="tones"')}
          ${mode('focus-skill','learn','เติมคำในประโยค','อ่านแล้วเลือกคำจีน','data-kind="cloze"')}
          ${mode('focus-skill','lab','ลองนึกคำเอง','พิมพ์คำจีนหรือพินอิน','data-kind="context"')}
          ${eligible?mode('start-visual-mode','pic','เกมภาพช่วยจำ',`มีภาพให้ฝึก ${eligible} คำ`):''}
          ${mode('start-srs-flash','card','บัตรคำ','เปิดเฉลยแล้วประเมินตัวเอง','data-mode="hanzi"')}
          ${mode('start-srs-flash','sound','บัตรคำจากเสียง','ฟังแล้วนึกถึงคำและความหมาย','data-mode="audio"')}
        </section>
        </div>
      </details>
      ${st.stars.length||getWeak().length?`<details class="fold"><summary>${icons('star')} คำที่พลาดและคำติดดาว ${icons('down')}</summary>${reviewExtras()}</details>`:''}
      <details class="fold"><summary>${icons('calendar')} แอปเลือกคำอย่างไร ${icons('down')}</summary>
        <div class="fold-body">
        <p>ชุดผสมสลับคำที่ถึงนัด คำจากบทล่าสุด และคำเก่าที่ห่างไปนาน เมื่อคลังคำยังเล็ก แอปจะสลับวิธีถามคำเดิม ลองเรียนบทถัดไปเพื่อเพิ่มคำใหม่</p>
        <p>คำที่ลืมจะกลับมาใน 10 นาที ตอบถูกก่อนถึงนัดจะยังคงนัดเดิม เมื่อถึงนัดแล้วตอบได้เอง ช่วงห่างจะค่อย ๆ ยาวขึ้น</p>
        <p>เลือก HSK เพื่อฝึกทั้งระดับได้ คำที่ตอบจะเข้าคิวของคุณ ส่วนการฝึกในหมวดสำรวจจะเก็บคำเมื่อเลือกเพิ่มเองเท่านั้น</p>
        </div></details>
      </div>`;
  }
  function quick(){
    const scope=reviewScopeNow();
    drill(S.buildReviewQueue({count:5,scope}),{count:5,scope,includeSentence:false});
  }
  function startSrsQuiz(dueOnly=false){
    const scope=reviewScopeNow();
    const ids=S.buildReviewQueue({count:8,scope,dueOnly});
    if(!ids.length){render();return showToast('ยังไม่มีคำถึงนัดในชุดนี้');}
    // Reserve optional extra items for matching without diluting the main queue.
    if(!dueOnly && ids.length===8){
      const spare=S.buildReviewQueue({count:3,scope,filter:i=>!ids.includes(i.id)});
      if(spare.length===3) ids.push(...spare);
    }
    drill(ids,{count:8,scope,includeSentence:!dueOnly});
  }

  function startSrsFlash(promptMode = 'hanzi', customIds = null) {
    let queueIds = customIds;
    if (!queueIds) {
      queueIds = S.buildReviewQueue({ count: 12, scope: reviewScope });
    }
    if (!queueIds.length) return showToast('ยังไม่มีคำศัพท์ในหมวดนี้ ลองเปลี่ยนขอบเขตหรือเริ่มเรียนเลเวลแรกครับ');
    if (S.getState().settings.quiet) promptMode = 'hanzi';
    A.stop();

    activeSession = {
      mode: 'srs-flash',
      promptMode,
      queue: [...queueIds],
      doneCount: 0,
      totalInitial: queueIds.length,
      revealed: false,
      visualMode: 'concept',
      opacity: S.getState().settings.overlayOpacity,
      showTrace: false,
      traceCharIdx: 0,
      showMouth: false,
      mouthSylIdx: 0
    };
    render(); top();
    if (promptMode === 'audio') {
      const first = C.getItem(activeSession.queue[0]);
      if (first) playLater(first.hanzi);
    }
  }

  function renderSrsFlashSession() {
    const sess = activeSession;
    if (!sess.queue.length) {
      mainEl.innerHTML = `
        <div class="lesson-stage">
          <div class="card celebration-box">
            <div class="celebration-emoji">🌟</div>
            <h2 style="margin:0 0 6px;">ทบทวนครบทุกใบแล้ว!</h2>
            <p style="margin:0 0 18px;color:var(--ink-muted);">ฝึกไป ${sess.doneCount} คำ พักได้เลย แล้วค่อยกลับมาเมื่อพร้อม</p>
            <button class="btn btn-jade btn-block" data-action="finish-to-review">กลับไปเลือกชุดทบทวน</button>
            <button class="btn btn-soft btn-block" data-action="exit-session">พักก่อน</button>
          </div>
        </div>
      `;
      return;
    }

    const item = C.getItem(sess.queue[0]);
    const pct = Math.min(100, Math.round((sess.doneCount / Math.max(1, sess.totalInitial)) * 100));

    if (!sess.revealed) {
      const frontVisual = sess.promptMode === 'audio'
        ? `
          <div style="font-size:56px;margin:12px 0;">🎧</div>
          <p style="color:var(--ink-muted);margin:0 0 14px;font-weight:700;">ฟังเสียงแล้วนึกภาพอักษรและความหมายในใจ</p>
          <div class="audio-row">
            <button class="btn btn-primary" data-action="speak" data-text="${esc(item.hanzi)}">ฟังเสียง</button>
            <button class="btn btn-soft" data-action="speak-slow" data-text="${esc(item.hanzi)}">ฟังช้า</button>
          </div>
        `
        : `
          <div style="font-family:var(--font-zh);font-size:${item.hanzi.length >= 4 ? 54 : 78}px;font-weight:800;line-height:1.15;margin:20px 0 10px;">
            ${esc(item.hanzi)}
          </div>
          <button class="btn btn-soft btn-sm" data-action="speak" data-text="${esc(item.hanzi)}">ฟังเสียงช่วยจำ</button>
          <p style="color:var(--ink-light);font-size:13.5px;margin:16px 0 0;">นึกพินอินและความหมายในใจ แล้วเปิดดูเฉลย</p>
        `;

      mainEl.innerHTML = `
        <div class="lesson-stage">
          <div class="stage-header">
            <button class="icon-btn-sm" aria-label="พักและกลับ" data-action="exit-session">✕</button>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            <span class="stage-step-label">เหลือ ${sess.queue.length} คำ</span>
          </div>
          <div class="study-card" style="min-height:330px;justify-content:center;">
            <span class="card-type-pill ${item.type}">${esc(item.tierBadge)}</span>
            ${frontVisual}
          </div>
          <button class="btn btn-primary btn-block" data-action="srs-reveal">เปิดดูเฉลย 👀</button>
        </div>
      `;
      return;
    }

    mainEl.innerHTML = `
      <div class="lesson-stage">
        <div class="stage-header">
          <button class="icon-btn-sm" aria-label="พักและกลับ" data-action="exit-session">✕</button>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
          <span class="stage-step-label">เหลือ ${sess.queue.length} คำ</span>
        </div>

        ${renderStudyCardHTML(item, {
          opacity: sess.opacity,
          visualMode: sess.visualMode,
          showTrace: sess.showTrace,
          traceCharIdx: sess.traceCharIdx,
          showMouth: sess.showMouth
        })}

        <div class="card" style="padding:14px;">
          <div style="text-align:center;font-size:13px;font-weight:700;color:var(--ink-muted);">คุณจำคำนี้ได้ดีแค่ไหน?</div>
          <div class="srs-rating-grid">
            <button class="rate-btn r1" data-action="srs-rate" data-q="1"><span class="r-lbl">😵 ลืม</span><span class="r-iv">${S.previewNextInterval(item.id, 1)}</span></button>
            <button class="rate-btn r2" data-action="srs-rate" data-q="2"><span class="r-lbl">🤔 ยาก</span><span class="r-iv">${S.previewNextInterval(item.id, 2)}</span></button>
            <button class="rate-btn r3" data-action="srs-rate" data-q="3"><span class="r-lbl">🙂 จำได้</span><span class="r-iv">${S.previewNextInterval(item.id, 3)}</span></button>
            <button class="rate-btn r4" data-action="srs-rate" data-q="4"><span class="r-lbl">🤩 ง่ายมาก</span><span class="r-iv">${S.previewNextInterval(item.id, 4)}</span></button>
          </div>
        </div>
      </div>
    `;
    if (sess.showMouth) mountActiveMouthAnimator(item, sess.mouthSylIdx);
    if (sess.showTrace) mountActiveStrokeWriter(item, sess.traceCharIdx);
  }

  function renderSrsQuizDone(){
    const s=activeSession, mistakes=[...new Set(s.missed)], next=getNextRecommendedLevel();
    const due=S.getDueItems(S.getActivePoolIds(reviewScopeNow())).length;

    const failed=mistakes.length>0||s.sentenceMiss;
    const levelButton=next?`<button class="btn ${due||failed?'btn-soft':'btn-primary'}" data-action="start-level" data-level="${next.num}">${icons('learn')} เรียนต่อเลเวล ${next.num}</button>`:'';
    mainEl.innerHTML=`<div class="lesson-stage"><section class="card celebration-box">
      <div class="seal-done">${icons(failed?'review':'check')}</div>
      <h2>ตอบถูก ${s.correctCount} จาก ${s.totalScored} ข้อ</h2>
      ${s.helped?`<p>ใช้คำใบ้ ${s.helped} ข้อ</p>`: ''}
      ${mistakes.length?`<div class="recap"><h3>ทวนสิ่งที่พลาด</h3>${mistakes.map(id=>{
        const i=C.getItem(id);
        return `<button data-action="open-detail" data-id="${id}"><b lang="zh-Hans">${esc(i.hanzi)}</b><span>${esc(i.pinyin)}<small>${esc(i.meaning)}</small></span>${icons('card')}</button>`;
      }).join('')}</div>`:''}
      ${s.sentenceMiss?`<div class="explain">${esc(s.quizQuestions.find(q=>q.scene&&q.failed).item.hanzi)}<br>${esc(s.quizQuestions.find(q=>q.scene&&q.failed).scene.tip)}</div>`:''}
      <p>${s.isExplorePractice?'ชุดสำรวจไม่เพิ่มคำเข้าคิวอัตโนมัติ':failed?'ลองทำข้อเดิมอีกครั้งได้โดยไม่เปลี่ยนคะแนนและนัดทบทวน':s.quizQuestions[0].origin?'แก้ครบแล้ว คะแนนและนัดทบทวนเดิมยังอยู่':due?`ยังมีอีก ${due} คำที่ถึงนัด`:'ครบชุดแล้ว ลองใช้คำในบทถัดไปได้เลย'}</p>
      ${next && !s.isExplorePractice && !failed && !due?`<div class="next-words"><small>เลเวล ${next.num} · ${kinds[next.kind]}</small><b lang="zh-Hans">${next.items.slice(0,4).map(i=>i.hanzi).join('　')}</b></div>`:''}
      <div class="stack">
        ${retryButton(s)}
        ${!s.isExplorePractice?(due?`<button class="btn ${failed?'btn-soft':'btn-primary'}" data-action="due-only">ทวนคำที่ถึงนัดต่อ</button>`:levelButton+'<button class="btn btn-soft" data-action="start-srs-quiz">ฝึกชุดผสมต่อ</button>'):''}
        <button class="btn text-only" data-action="exit-session">พักก่อน</button>
      </div></section></div>`;
  }

  // ==================== TAB 3: BUILDING BLOCK LAB ====================
  function availableTiles(){
    const st=S.getState(), frontier=Math.max(C.firstStep[4],S.getFrontierLevel());
    return C.LAB_TILES.filter(t=>labShowAllTiles||st.settings.unlockAll||st.srs[t.id]||(t.levelNum>0&&t.levelNum<=frontier));
  }
  function renderLabTab() {
    const st = S.getState();
    const unlockedTiles=availableTiles();

    const slotsHTML = [0, 1, 2].map((idx) => {
      const ch = labSlots[idx] || '';
      const plus = idx < 2 ? '<span class="eq-plus">+</span>' : '';
      return `<button class="slot-box ${ch ? 'filled' : ''}" data-action="lab-remove-slot" data-idx="${idx}">${ch ? esc(ch) : idx === 2 ? '·' : '?'}</button>${plus}`;
    }).join('');

    let resultHTML = '';
    if (labResult) {
      if (labResult.found) {
        const item = labResult.item;
        resultHTML = `
          <div class="feedback-banner ok" style="margin-bottom:12px;">
            <span>✨ ${labResult.isNew ? 'ค้นพบคำใหม่ (+15 XP)!' : 'ประกอบร่างสำเร็จ!'} ${esc(item.hanzi)} (${esc(item.pinyin)}) = ${esc(item.meaning)}</span>
            <button class="btn btn-soft btn-sm" data-action="open-detail" data-id="${esc(item.id)}">ดูการ์ดเต็ม</button>
          </div>
        `;
      } else {
        resultHTML = `<div class="feedback-banner bad" style="margin-bottom:12px;"><span>ยังไม่มีสูตรนี้ในคลัง ลองสลับตัวต่อ หรือกด "💡 ขอคำใบ้สูตร" ดูสิ!</span></div>`;
      }
    }

    const paletteHTML = unlockedTiles.map((t) => `
      <button class="lab-tile" data-action="lab-add-slot" data-hanzi="${esc(t.hanzi)}">
        <span class="lt-zh">${esc(t.hanzi)}</span>
        <span class="lt-th">${esc(t.meaning.split('/')[0].trim())}</span>
      </button>
    `).join('');

    const discoveredChips = st.discoveredLab
      .map((id) => C.getItem(id))
      .filter(Boolean)
      .map((it) => `<button class="hanzi-chip" data-action="open-detail" data-id="${esc(it.id)}" style="cursor:pointer;">${esc(it.hanzi)} <span style="font-family:var(--font-th);font-size:11.5px;color:var(--ink-muted);">${esc(it.meaning.split('/')[0].trim())}</span></button>`)
      .join('');

    mainEl.innerHTML = `
      <div class="section-header">
        <h2>ประกอบคำ</h2>
        <span class="compound-count-chip">ค้นพบ ${st.discoveredLab.length}/${C.LAB_RECIPES.length}</span>
      </div>

      <div class="lab-workbench">
        <div style="font-size:13.5px;color:var(--ink-muted);font-weight:700;margin-bottom:10px;">เลือกตัวต่ออักษร 2–3 ชิ้นเพื่อผสมเป็นคำจีนใหม่ (เช่น 火 + 山 หรือ 日 + 月)</div>
        <div class="assembly-slots">${slotsHTML}</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" data-action="lab-combine" ${labSlots.length < 2 ? 'disabled style="opacity:0.5;"' : ''}>✨ ประกอบร่าง!</button>
          <button class="btn btn-soft btn-sm" data-action="lab-clear">ล้างช่อง</button>
          <button class="btn btn-outline btn-sm" data-action="lab-hint">💡 ขอคำใบ้สูตร</button>
        </div>
      </div>

      ${resultHTML}

      <div class="card" style="margin-bottom:14px;">
        <div class="section-header" style="margin-bottom:8px;">
          <strong style="font-size:14.5px;">🧱 ตัวต่ออักษร (${unlockedTiles.length} ตัว)</strong>
          <button class="btn btn-soft btn-sm" data-action="lab-toggle-all" style="padding:5px 10px;font-size:12px;">
            ${labShowAllTiles ? 'แสดงเฉพาะที่เรียนแล้ว' : `แสดงทุกตัวต่อ (${C.LAB_TILES.length})`}
          </button>
        </div>
        <input id="tile-search" class="search-input" type="search" placeholder="ค้นหาตัวต่อด้วยอักษรจีน พินอิน หรือไทย" aria-label="ค้นหาตัวต่อ">
        <div class="lab-palette">${paletteHTML}</div>
        <p class="hidden" id="no-tiles">ไม่พบตัวต่อ ลองเปิดตัวต่อทั้งหมด</p>
      </div>

      <div class="card">
        ${discoveredChips?'<button class="btn btn-jade btn-sm" data-action="lab-drill">ฝึกคำที่ค้นพบ</button>':''}
        <strong style="display:block;font-size:14.5px;margin-bottom:8px;">🏆 สมุดสะสมคำที่ค้นพบ (${st.discoveredLab.length})</strong>
        ${discoveredChips ? `<div style="display:flex;flex-wrap:wrap;gap:6px;">${discoveredChips}</div>` : `<p style="margin:0;font-size:13px;color:var(--ink-muted);">ลองกด 火 + 山 แล้วกด "ประกอบร่าง!" เพื่อเริ่มต้นสะสมได้เลยครับ!</p>`}
      </div>
    `;
  }

  // ==================== TAB 4: VISUAL LIBRARY, EXPLORE VAULT & 2,000-CHAR ATLAS ====================
  function getKnownCharSet() {
    const st = S.getState();
    const known = new Set();
    for (const id of Object.keys(st.srs || {})) {
      const it = C.getItem(id);
      if (!it) continue;
      for (const ch of Array.from(it.hanzi)) known.add(ch);
    }
    return known;
  }

  const searchKeys=new WeakMap();
  function matchesSearch(it,q,pyQuery){
    if(!q) return true;
    if(!searchKeys.has(it)) searchKeys.set(it,[
      stripToneMarks([it.hanzi,it.meaning,it.pinyin,it.thaiRead].join(' ')),
      Q.flat(it.pinyin),Q.numbered(it)
    ]);
    const [plain,letters,numbered]=searchKeys.get(it);
    return plain.includes(q)||Boolean(pyQuery&&(letters.includes(pyQuery)||numbered.includes(pyQuery)));
  }
  function renderLibraryCardsHTML(sourceList = null) {
    const st = S.getState();
    const q = stripToneMarks(libSearch.trim());
    const pyQuery = Q.flat(libSearch.trim());
    const pool = sourceList || (['all','stars','mastered','idiom'].includes(libFilter)?C.ALL_ITEMS:C.CORE_ITEMS);

    const stars=new Set(st.stars);
    const filtered = pool.filter((it) => {
      if (!sourceList) {
        if (libFilter === 'stars' && !stars.has(it.id)) return false;
        if (libFilter === 'block' && it.type !== 'block') return false;
        if (libFilter === 'compound' && it.type !== 'compound') return false;
        if (libFilter === 'idiom' && it.type !== 'idiom') return false;
        if (libFilter === 'picto' && !(P.has(it.hanzi) || it.artImage)) return false;
        if (libFilter === 'art' && !(it.artImage || (VIS && VIS.isStrongPictureItem(it)))) return false;
        if (libFilter.startsWith('hsk') && it.tierId !== libFilter) return false;
        if (libFilter.startsWith('ch') && it.chapterId !== libFilter) return false;
        if (libFilter === 'mastered' && S.getMasteryLevel(it.id) !== 'mastered') return false;
      }

      return matchesSearch(it,q,pyQuery);
    });

    if (!filtered.length) {
      return `<div class="card" style="text-align:center;color:var(--ink-muted);">ไม่พบคำที่ค้นหา ลองเปลี่ยนคำค้นหรือตัวกรองดูนะครับ</div>`;
    }

    if(q){
      // Direct matches come before longer words that happen to contain the query.
      const rank=i=>i.hanzi===q?0:Q.numbered(i)===pyQuery||Q.flat(i.pinyin)===pyQuery?1:
        i.meaning.split('/').some(m=>m.trim().toLowerCase()===q)?2:3;
      const ranks=new Map(filtered.map(i=>[i.id,rank(i)]));
      filtered.sort((a,b)=>ranks.get(a.id)-ranks.get(b.id));
    }
    const slice = filtered.slice(0, libLimit);
    const cardsHTML = slice.map((it) => {
      const mastery = S.getMasteryLevel(it.id);
      const sz = it.hanzi.length >= 4 ? '18px' : it.hanzi.length === 3 ? '22px' : '25px';
      const thumb = VIS && VIS.isStrongPictureItem(it) ? `<div class="dict-thumb">${VIS.renderPurePicture(it, { size: 52 })}</div>` : '';
      return `
        <button class="dict-card" data-action="open-detail" data-id="${esc(it.id)}">
          <span class="mastery-dot ${mastery}" title="สถานะ: ${mastery}"></span>
          ${thumb}
          <div class="dc-hanzi" style="font-size:${sz};">${C.colorizeHanziHTML(it.hanzi, it.tones, st.settings.showToneColors)}</div>
          <div class="dc-py">${C.colorizePinyinHTML(it.pinyin, it.tones, st.settings.showToneColors)}</div>
          <div class="dc-th">${esc(it.meaning.split('/')[0].trim())}</div>
        </button>
      `;
    }).join('');

    const moreBtn = filtered.length > libLimit
      ? `<button class="btn btn-soft btn-block" style="margin-top:12px;" data-action="lib-load-more">แสดงเพิ่มเติม (กำลังแสดง ${slice.length}/${filtered.length} คำ)</button>`
      : `<div style="text-align:center;font-size:12px;color:var(--ink-light);margin-top:10px;">แสดงครบทั้งหมด ${filtered.length} คำ</div>`;

    return `<div class="dict-grid">${cardsHTML}</div>${moreBtn}`;
  }

  function renderExploreVaultHTML() {
    const cols = C.EXPLORE_COLLECTIONS || [];
    if (activeExploreColId) {
      const col = cols.find((c) => c.id === activeExploreColId);
      if (!col) { activeExploreColId = null; return renderExploreVaultHTML(); }
      return `
        <div class="section-header" style="margin-bottom:10px;">
          <button class="btn btn-soft btn-sm" data-action="close-explore-col">← รวมคอลเลกชัน</button>
          <button class="btn btn-primary btn-sm" data-action="explore-visual-game" data-col="${esc(col.id)}">ฝึกคำหมวดนี้</button>
        </div>
        <div class="card" style="margin-bottom:12px;padding:15px;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;">
            <span style="font-size:26px;">${col.icon}</span>
            <div>
              <strong style="font-size:16.5px;display:block;">${esc(col.title)} (${col.items.length} คำ)</strong>
              <small style="color:var(--ink-muted);">${esc(col.subtitle)}</small>
            </div>
          </div>
        </div>
        <div class="explore-note">🧭 คำในหมวดนี้เลือกสำรวจและทำแบบฝึกได้อย่างสบายใจ — ระบบจะ <b>ไม่เพิ่มเข้าคิวทบทวนอัตโนมัติ</b> จนกว่าคุณจะเลือก “เพิ่มเข้าคิวทบทวน” ในการ์ดที่อยากจำเอง</div>
        <div class="search-row">
          <input id="lib-search-input" class="search-input" type="search" placeholder="ค้นหาในหมวด ${esc(col.title)}..." value="${esc(libSearch)}" />
        </div>
        <div id="lib-results-container">${renderLibraryCardsHTML(col.items)}</div>
      `;
    }

    const cards = cols.map((col) => `
      <div class="explore-card">
        <div class="explore-card-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="explore-icon">${col.icon}</span>
            <div>
              <strong style="font-size:15.5px;display:block;line-height:1.25;">${esc(col.title)}</strong>
              <span style="font-size:12px;color:var(--ink-muted);font-weight:700;">${col.items.length} คำต่อยอด</span>
            </div>
          </div>
        </div>
        <p style="font-size:13px;color:var(--ink-muted);margin:0;">${esc(col.subtitle)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin:2px 0 4px;">
          ${col.items.slice(0, 5).map((it) => `<span class="hanzi-chip" style="font-size:13px;">${esc(it.hanzi)}</span>`).join('')}
        </div>
        <div style="display:flex;gap:8px;margin-top:auto;">
          <button class="btn btn-soft btn-sm" style="flex:1;" data-action="open-explore-col" data-col="${esc(col.id)}">เปิดสำรวจ</button>
          <button class="btn btn-primary btn-sm" style="flex:1;" data-action="explore-visual-game" data-col="${esc(col.id)}">ลองฝึก</button>
        </div>
      </div>
    `).join('');

    return `
      <div class="explore-note">🌿 <b>คลังคำศัพท์ต่อยอด (${(C.EXPLORE_ITEMS || []).length} คำ)</b> — หยิบมาอ่านเล่นหรือทำแบบฝึกก่อนนอนตามหัวข้อที่ชอบได้โดยไม่เพิ่มการบ้านค้างในคิวทบทวน SRS ครับ</div>
      <div class="explore-grid">${cards}</div>
    `;
  }

  function renderCharAtlasHTML() {
    const atlas = C.CHAR_ATLAS || { all: [], foundation: [], practical: [], extend: [] };
    const knownSet = getKnownCharSet();
    const totalChars = atlas.all.length;
    const knownTotal = atlas.all.filter((x) => knownSet.has(x.char)).length;

    const bands = [
      { id: 'foundation', label: `พื้นฐาน (${atlas.foundation.length})`, desc: '600 อักษรภาพและคำใช้บ่อยที่สุด — ฐานรากในการอ่านจีน' },
      { id: 'practical', label: `ใช้งานจริง (${atlas.practical.length})`, desc: '900 อักษรคำประสม ประโยค และบทสนทนาในชีวิตประจำวัน' },
      { id: 'extend', label: `ต่อยอด (${atlas.extend.length})`, desc: 'อักษรจากการอ่าน นิทาน วัฒนธรรม และคลังสำรวจ' }
    ];

    const list = atlas[atlasBand] || atlas.foundation;
    const bandKnown = list.filter((x) => knownSet.has(x.char)).length;
    const activeMeta = bands.find((b) => b.id === atlasBand) || bands[0];
    const q = libSearch.trim();
    const filtered = q ? atlas.all.filter((x) => x.char.includes(q) || (x.primaryItem && (stripToneMarks(x.primaryItem.pinyin).includes(stripToneMarks(q)) || x.primaryItem.meaning.includes(q)))) : list;
    const slice = filtered.slice(0, atlasLimit);

    const cells = slice.map((entry) => {
      const it = entry.primaryItem;
      const known = knownSet.has(entry.char);
      const hasPic = P.has(entry.char);
      const py = it ? it.pinyin.split(' ')[Array.from(it.hanzi).indexOf(entry.char)]||'' : '';
      return `
        <button class="atlas-cell ${known ? 'known' : ''} ${hasPic ? 'has-pic' : ''}" data-action="open-detail" data-id="${esc(it ? it.id : '')}" title="${esc(entry.char)} · ${esc(it ? it.meaning : '')} (${entry.words.length} คำ)">
          <span class="ac-ch" lang="zh-Hans">${esc(entry.char)}</span>
          <span class="ac-py">${esc(py)}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:14px;">
        <div class="row-between" style="margin-bottom:8px;">
          <strong style="font-size:16px;">🧱 เป้าหมาย ${totalChars.toLocaleString()} ตัวอักษรจีน</strong>
          <span style="font-weight:800;color:var(--jade);">ผ่านตาแล้ว ${knownTotal} / ${totalChars} ตัว</span>
        </div>
        <div class="progress-track" style="margin-bottom:10px;"><div class="progress-fill" style="width:${Math.min(100, Math.round(knownTotal * 100 / Math.max(1, totalChars)))}%;"></div></div>
        <div style="font-size:12.5px;color:var(--ink-muted);">จุดสีทองมุมซ้ายบน = มีภาพซ้อนอักษร SVG · กรอบสีเขียว = เคยฝึกในคิวแล้ว · แตะตัวอักษรใดก็ได้เพื่อดูภาพช่วยจำและคำที่ต่อยอด</div>
      </div>

      <div class="search-row">
        <input id="lib-search-input" class="search-input" type="search" placeholder="ค้นหาตัวอักษรเดี่ยวจากทั้ง ${totalChars} ตัว..." value="${esc(libSearch)}" />
      </div>

      <div class="filter-pills">
        ${bands.map((b) => `<button class="filter-pill ${atlasBand === b.id ? 'active' : ''}" data-action="atlas-band" data-band="${b.id}">${b.label}</button>`).join('')}
      </div>

      ${!q ? `<p style="font-size:13px;color:var(--ink-muted);margin:0 0 10px;">${activeMeta.desc} (ผ่านตาแล้ว ${bandKnown}/${list.length} ตัว)</p>` : ''}
      <div class="atlas-grid">${cells}</div>
      ${filtered.length > atlasLimit ? `<button class="btn btn-soft btn-block" style="margin-top:12px;" data-action="atlas-load-more">แสดงเพิ่มเติม (${slice.length}/${filtered.length} ตัว)</button>` : ''}
    `;
  }

  function renderLibraryTab() {
    const coreCount=C.ALL_ITEMS.length;
    const subtabs=`<select aria-label="เลือกคลัง" class="goal-select" id="collection">
      ${[['core','คำศัพท์'],['explore','สำรวจตามหมวด'],['atlas','แผนที่อักษร']].map(([k,v])=>`<option value="${k}" ${libMode===k?'selected':''}>${v}</option>`).join('')}
    </select>`;

    let body = '';
    if (libMode === 'explore') {
      body = renderExploreVaultHTML();
    } else if (libMode === 'atlas') {
      body = renderCharAtlasHTML();
    } else {
      const filters = [
        { id: 'all', label: `ทั้งหมด (${coreCount})` },
        { id: 'stars', label: `ติดดาว (${S.getState().stars.length})` },
        { id: 'hsk1', label: 'HSK 1' },
        { id: 'hsk2', label: 'HSK 2' },
        { id: 'hsk3', label: 'HSK 3' },
        { id: 'hsk4', label: 'HSK 4' },
        { id: 'picto', label: `🎨 ภาพซ้อนอักษร (${(C.CORE_ITEMS || C.ITEMS).filter((x) => P.has(x.hanzi) || x.artImage).length})` },
        { id: 'block', label: `ตัวอักษรเดี่ยว (${(C.CORE_ITEMS || C.ITEMS).filter((x) => x.type === 'block').length})` },
        { id: 'idiom', label: `🏮 สำนวนจีน (${C.IDIOMS.length})` },
        { id: 'mastered', label: '⭐ จำแม่นแล้ว' }
      ];
      if (libFilter.startsWith('ch')) {
        const ch = C.CHAPTERS.find((x) => x.id === libFilter);
        filters.unshift({ id: libFilter, label: `บท ${ch ? ch.number : ''}: ${ch ? ch.title : libFilter}` });
      }
      const pillsHTML=`<select aria-label="กรองคำศัพท์" class="goal-select" id="word-filter">
        ${filters.map(f=>`<option value="${f.id}" ${libFilter===f.id?'selected':''}>${esc(f.label)}</option>`).join('')}
      </select>`;

      body = `
        <div class="search-row">
          <input id="lib-search-input" class="search-input" type="search" placeholder="ค้นหาด้วยอักษรจีน พินอิน หรือไทย" value="${esc(libSearch)}" />
        </div>
        <div class="filter-line">${pillsHTML}</div>
        <div id="lib-results-container">${renderLibraryCardsHTML()}</div>
      `;
    }

    mainEl.innerHTML = `
      <div class="section-header">
        <h2>คลังศัพท์</h2>
        ${subtabs}
      </div>
      ${body}
    `;

    const input = document.getElementById('lib-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        libSearch = e.target.value;
        libLimit=24;
        atlasLimit = 120;
        if (libMode === 'atlas') {
          const caret = e.target.selectionStart;
          renderLibraryTab();
          const fresh = document.getElementById('lib-search-input');
          if (fresh) { fresh.focus(); fresh.setSelectionRange(caret, caret); }
          return;
        }
        const container = document.getElementById('lib-results-container');
        if (container) {
          const activeCol = libMode === 'explore' && activeExploreColId ? (C.EXPLORE_COLLECTIONS || []).find((c) => c.id === activeExploreColId) : null;
          container.innerHTML = renderLibraryCardsHTML(activeCol ? activeCol.items : null);
        }
      });
    }
  }

  function insightHTML(st) {
    const focus=suggestion();
    const stats=Object.entries(st.skills).filter(([,r])=>r.total).sort((a,b)=>a[1].ok/a[1].total-b[1].ok/b[1].total);
    const delayed=Object.values(st.daily).reduce((r,d)=>[r[0]+d.remembered,r[1]+d.delayed],[0,0]);
    const checks=st.completedLevels.filter(n=>C.getLevel(n).kind==='check').length;
    return `<section class="card insights"><h3>จำได้เมื่อกลับมาทบทวน</h3>
      <strong>${delayed[1]?`${pct(...delayed)}% · ${delayed[0]} / ${delayed[1]} ข้อ`:'ยังไม่มีผลทบทวนข้ามวัน'}</strong>
      <p>นับข้อฝึกคำเดี่ยวที่ถึงกำหนดและห่างจากครั้งก่อนอย่างน้อย 20 ชั่วโมง รวมข้อเลือกตอบ ไม่นับการเปิดภาพใบ้หรือประเมินตัวเอง</p>
      ${focus?`<button class="btn btn-jade btn-block" data-action="focus-skill" data-kind="${focus[0]}">ฝึก${skillLabels[focus[0]]}เพิ่ม · ช่วงล่าสุดถูก ${focus[1].ok}/${focus[1].total}</button>`:''}
      <h3>ความแม่นยำแต่ละทักษะ</h3>
      ${stats.map(([k,r])=>`<div class="skill-line"><span>${skillLabels[k]}</span><div class="track"><i style="width:${pct(r.ok,r.total)}%"></i></div><b>${r.ok}/${r.total}</b></div>`).join('')||'<p>ทำแบบฝึกหัดเพื่อเริ่มเก็บสถิติ</p>'}
      <p>ผ่านด่านทดสอบสะสม ${checks}/60 ด่าน · ข้ามไว้ ${st.placedOutThrough-st.completedLevels.filter(n=>n<=st.placedOutThrough).length} เลเวล</p>
      <div class="medals">${[[st.completedLevels.length>=1,'ก้าวแรก'],[S.getActiveStreak()>=3,'ต่อเนื่อง 3 วัน'],[checks>=1,'ผ่านจุดทดสอบ'],[delayed[0]>=30,'จำได้ 30 ครั้ง']].map(([unlocked,name])=>`<span class="${unlocked?'won':''}">${icons(unlocked?'trophy':'lock')}${name}</span>`).join('')}</div>
    </section>`;
  }
  function reviewExtras(){
    const st=S.getState(),weak=getWeak();
    return `<div class="card fixes"><h3>แก้จุดที่ยังจำสับสน</h3>
      <p>คำที่พลาดจะอยู่ที่นี่จนกว่าจะตอบได้เองเมื่อถึงนัด ฝึกครั้งละไม่เกิน 6 คำ</p>
      <div class="tokens">${weak.slice(0,8).map(id=>`<button data-action="open-detail" data-id="${id}">${C.getItem(id).hanzi}</button>`).join('')}</div>
      <div class="btn-group"><button class="btn btn-soft" data-action="weak" ${weak.length?'':'disabled'}>ทวนคำที่เคยพลาด (${weak.length})</button>
      <button class="btn btn-soft" data-action="star-drill" ${st.stars.length?'':'disabled'}>คำติดดาว (${st.stars.length})</button></div>
    </div>`;
  }

  // ==================== TAB 5: STATS, TIER PROGRESS & SYNC ====================
  function renderStatsTab() {
    const st = S.getState();
    const allIds = (C.ALL_ITEMS || C.ITEMS).map((i) => i.id);
    const learnedCount = S.getLearnedItems(allIds).length;
    const masteredCount = allIds.filter((id) => S.getMasteryLevel(id) === 'mastered').length;
    const knownCharCount = getKnownCharSet().size;
    const totalAtlasChars = (C.CHAR_ATLAS && C.CHAR_ATLAS.all.length) || 2000;
    const week = S.getLast7DaysActivity();
    const maxAct = Math.max(4, ...week.map((w) => w.count));

    const weekHTML = week.map((d) => {
      const h = d.count > 0 ? Math.max(16, Math.round((d.count / maxAct) * 82)) : 8;
      return `
        <div class="week-bar-col">
          <span style="font-size:11px;font-weight:700;color:var(--ink-light);">${d.count || ''}</span>
          <div class="week-bar ${d.isToday ? 'today' : d.count > 0 ? 'filled' : ''}" style="height:${h}px;"></div>
          <span style="font-size:11.5px;font-weight:700;color:${d.isToday ? 'var(--red)' : 'var(--ink-muted)'};">${d.label}</span>
        </div>
      `;
    }).join('');

    const tierRows = C.TIERS.map((t) => {
      const done = t.levelNums.filter((n) => st.completedLevels.includes(n)).length;
      const pct = Math.round((done / Math.max(1, t.levelNums.length)) * 100);
      return `
        <div class="tier-progress-row">
          <span style="min-width:56px;color:${t.color};">${esc(t.badge)}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${t.color};"></div></div>
          <span style="min-width:68px;text-align:right;color:var(--ink-muted);">${done}/${t.levelNums.length}</span>
        </div>
      `;
    }).join('');

    const fold=(key,label)=>`<details id="${key}" class="fold" ${mainEl.querySelector('#'+key)?.open?'open':''}><summary>${label}${icons('down')}</summary><div class="fold-body">`;
    const voices = A.getVoices();
    const voiceOpts = [
      `<option value="">อัตโนมัติ (แนะนำเสียงจีนกลางที่ดีที่สุด)</option>`,
      ...voices.map((v) => `<option value="${esc(v.name)}" ${st.settings.voiceName === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`)
    ].join('');

    mainEl.innerHTML = `
      <div class="section-header">
        <h2>ของฉัน</h2>
        <button class="btn btn-outline btn-sm" data-action="open-placement">วัดระดับ</button>
      </div>

      ${goalHTML()}
      <div class="my-summary">${st.streak.count?'ฝึกต่อเนื่อง '+S.getActiveStreak()+' วัน · ':''}${st.xp} XP · v3.0.1</div>
      <div class="srs-summary-grid" style="grid-template-columns:repeat(2,1fr);">
        <div class="stat-mini"><div class="val" style="color:var(--red);">${learnedCount}</div><div class="lbl">คำในคิวฝึก</div></div>
        <div class="stat-mini"><div class="val" style="color:var(--blue);">${knownCharCount} / ${totalAtlasChars}</div><div class="lbl">ตัวอักษรที่เคยฝึก</div></div>
        <div class="stat-mini"><div class="val" style="color:var(--jade);">${st.completedLevels.length}/${C.LEVELS.length}</div><div class="lbl">เลเวลที่ผ่าน</div></div>
        <div class="stat-mini"><div class="val" style="color:var(--gold);">${masteredCount}</div><div class="lbl">จำแม่นแล้ว</div></div>
      </div>

      <div class="home-menu">
      ${fold('all-stats','ผลการเรียนและทักษะ')}
      <div class="card" style="margin-bottom:14px;">
        <strong style="font-size:15px;display:block;margin-bottom:4px;"> ความคืบหน้าแต่ละระดับ HSK 1–4</strong>
        ${tierRows}
      </div>

      <div class="card" style="margin-bottom:14px;">
        <strong style="font-size:15px;">จำนวนข้อที่ฝึก 7 วันล่าสุด</strong>
        <div class="week-bars">${weekHTML}</div>
      </div>
      ${insightHTML(st)}
      </div></details>
      ${fold('preferences','การเรียนและเสียง')}
        <div class="setting-row">
          <div><label>โหมดเรียบง่าย</label><small>ซ่อนคะแนนและเป้าหมายประจำวัน</small></div>
          <button class="toggle-switch ${st.settings.focusMode?'on':''}" role="switch" aria-label="ฝึกแบบสบาย ๆ" aria-checked="${st.settings.focusMode}" data-action="toggle-setting" data-key="focusMode"></button>
        </div>
        <div class="setting-row"><label for="theme-mode">รูปแบบหน้าจอ</label>
          <select class="setting-select" id="theme-mode">${[['system','ตามระบบ'],['light','สว่าง'],['dark','มืด']].map(([v,t])=>`<option value="${v}" ${st.settings.theme===v?'selected':''}>${t}</option>`).join('')}</select>
        </div>

        <div class="setting-row">
          <div>
            <label>แหล่งเสียงอ่านภาษาจีนกลาง</label>
            <small>โหมดออนไลน์ส่งเฉพาะข้อความที่อ่านให้ Youdao หรือ Google</small>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <select id="sel-audio-source" class="setting-select">
              <option value="auto" ${(st.settings.audioSource || 'auto') === 'auto' ? 'selected' : ''}>อัตโนมัติ (MP3 ชัดเจน)</option>
              <option value="google" ${st.settings.audioSource === 'google' ? 'selected' : ''}>เสียงจีน Google (MP3)</option>
              <option value="youdao" ${st.settings.audioSource === 'youdao' ? 'selected' : ''}>เสียงจีน Youdao (MP3)</option>
              <option value="browser" ${st.settings.audioSource === 'browser' ? 'selected' : ''}>เสียงในเครื่อง (ออฟไลน์)</option>
            </select>
            <button class="icon-btn-sm" data-action="test-voice" title="ทดสอบเสียง">🔊</button>
          </div>
        </div>

        <div class="setting-row">
          <div>
            <label>เสียงออฟไลน์ในเบราว์เซอร์</label>
            <small>${voices.length ? `พบ ${voices.length} เสียงจีนในเครื่อง (ใช้เมื่อไม่มีเน็ต)` : 'ใช้เมื่อเปิดโหมดออฟไลน์'}</small>
          </div>
          <select id="sel-voice" class="setting-select">${voiceOpts}</select>
        </div>

        <div class="setting-row">
          <div><label>ความเร็วเสียงพูดเริ่มต้น</label><small>ปรับให้ฟังทันสบายๆ</small></div>
          <select id="sel-speed" class="setting-select">
            <option value="0.72" ${st.settings.defaultSpeed === 0.72 ? 'selected' : ''}>ช้าชัด (0.72x)</option>
            <option value="0.92" ${st.settings.defaultSpeed === 0.92 ? 'selected' : ''}>พอดี (0.92x)</option>
            <option value="1.05" ${st.settings.defaultSpeed === 1.05 ? 'selected' : ''}>ธรรมชาติ (1.05x)</option>
          </select>
        </div>

        <div class="setting-row">
          <div><label>แยกสีตาม 4 เสียงวรรณยุกต์</label><small><span class="tone-1">เสียง1</span> · <span class="tone-2">เสียง2</span> · <span class="tone-3">เสียง3</span> · <span class="tone-4">เสียง4</span></small></div>
          <button class="toggle-switch ${st.settings.showToneColors ? 'on' : ''}" data-action="toggle-setting" data-key="showToneColors" role="switch" aria-label="สีวรรณยุกต์" aria-checked="${st.settings.showToneColors}"></button>
        </div>

        <div class="setting-row">
          <div><label>แสดงคำอ่านเทียบเสียงไทย</label><small>ช่วยอ่านออกเสียงเบื้องต้น</small></div>
          <button class="toggle-switch ${st.settings.showThaiPhonetic ? 'on' : ''}" data-action="toggle-setting" data-key="showThaiPhonetic" role="switch" aria-label="คำอ่านไทย" aria-checked="${st.settings.showThaiPhonetic}"></button>
        </div>

        <div class="setting-row">
          <div><label>เสียงเอฟเฟกต์ UI</label><small>เสียงดนตรีเพนทาโทนิกเบาๆ</small></div>
          <button class="toggle-switch ${st.settings.soundEffects ? 'on' : ''}" data-action="toggle-setting" data-key="soundEffects" role="switch" aria-label="เสียงเอฟเฟกต์" aria-checked="${st.settings.soundEffects}"></button>
        </div>

        <div class="setting-row">
          <div><label>🎆 พลุและประกายดาวฉลองความสำเร็จ</label><small>ยิงพลุเล็กๆ เมื่อตอบถูก ประกอบคำ ผ่านเลเวล หรือครบเป้า</small></div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="btn btn-soft btn-sm" data-action="test-fireworks" style="min-height:36px;padding:0 10px;">🎆 ทดสอบ</button>
            <button class="toggle-switch ${st.settings.celebrationFx !== false ? 'on' : ''}" data-action="toggle-setting" data-key="celebrationFx" role="switch" aria-label="เอฟเฟกต์พลุฉลอง" aria-checked="${st.settings.celebrationFx !== false}"></button>
          </div>
        </div>

        <div class="setting-row">
          <div><label>ปลดล็อกครบทุก 500 เลเวล (โหมดอิสระ)</label><small>เลือกเรียนเลเวลใดก็ได้ทันทีในทุก HSK</small></div>
          <button class="toggle-switch ${st.settings.unlockAll ? 'on' : ''}" data-action="toggle-setting" data-key="unlockAll" role="switch" aria-label="โหมดอิสระ" aria-checked="${st.settings.unlockAll}"></button>
        </div>
      </div></details>
      ${fold('backups','สำรองและย้ายข้อมูล')}
        <p>ประวัติอยู่ในเบราว์เซอร์นี้ สำรองไว้ก่อนเปลี่ยนเครื่องหรือล้างข้อมูล</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <button class="btn btn-jade btn-sm" data-action="copy-transfer-code">📋 คัดลอกรหัสย้ายเครื่อง</button>
          <button class="btn btn-outline btn-sm" data-action="paste-transfer-code">📥 วางรหัสย้ายเครื่อง</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-soft btn-sm" data-action="export-backup">⬇️ ส่งออกไฟล์ .json</button>
          <button class="btn btn-soft btn-sm" data-action="import-backup">⬆️ กู้คืนไฟล์ .json</button>
          <button class="btn btn-outline btn-sm" style="color:var(--red);" data-action="reset-all">🗑️ รีเซ็ตทั้งหมด</button>
        </div>
        <input type="file" id="import-file-input" accept="application/json" class="hidden" />
      </div></details>
      ${fold('install','ติดตั้งแอป')}
        <div class="pwa-status-pills">
          <span class="pwa-pill ${location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1' ? 'ok' : 'warn'}">
            ${location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1' ? '✓ เปิดผ่าน HTTPS/Localhost แล้ว' : '⚠️ ต้องเปิดผ่านลิงก์เว็บ HTTPS (เช่น GitHub Pages)'}
          </span>
          <span class="pwa-pill ${swStatus === 'ready' ? 'ok' : 'warn'}">
            ${swStatus === 'ready' ? '✓ Service Worker v3.0.1 พร้อมติดตั้ง' : swStatus === 'error'?'โหลดข้อมูลออฟไลน์ไม่สำเร็จ':swStatus === 'file' ? 'เปิดจากไฟล์ตรง (ยังติดตั้งไม่ได้)' : 'กำลังเตรียมระบบออฟไลน์...'}
          </span>
          <span class="pwa-pill ${window.matchMedia && window.matchMedia('(display-mode: standalone)').matches ? 'ok' : ''}">
            ${window.matchMedia && window.matchMedia('(display-mode: standalone)').matches ? '✓ เปิดในโหมดแอปติดเครื่องแล้ว' : 'โหมดเบราว์เซอร์'}
          </span>
        </div>
        ${deferredInstallPrompt ? `<button class="btn btn-primary btn-block" style="margin-bottom:10px;" data-action="pwa-install">📲 ติดตั้ง ZìLè v3.0.1 ลงเครื่องนี้ทันที</button>` : ''}
        <p>ใช้รุ่นเว็บผ่าน HTTPS แล้วเลือกติดตั้งหรือเพิ่มลงหน้าจอหลักจากเมนูเบราว์เซอร์ ไฟล์ HTML ที่เปิดโดยตรงใช้เรียนได้โดยไม่ต้องติดตั้ง</p>
      </div></details></div>
    `;

    const selAudioSource = document.getElementById('sel-audio-source');
    if (selAudioSource) selAudioSource.addEventListener('change', (e) => { S.updateSettings({ audioSource: e.target.value }); A.speak('你好，欢迎学习中文！'); });
    const selVoice = document.getElementById('sel-voice');
    if (selVoice) selVoice.addEventListener('change', (e) => { S.updateSettings({ voiceName: e.target.value }); A.speak('你好，欢迎学习中文！'); });
    const selSpeed = document.getElementById('sel-speed');
    if (selSpeed) selSpeed.addEventListener('change', (e) => { S.updateSettings({ defaultSpeed: Number(e.target.value) }); A.speak('你好，欢迎学习中文！'); });

    const importInput = document.getElementById('import-file-input');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if(file.size>3000000)return showToast('ไฟล์ใหญ่เกินไป');
        if(!confirm('แทนที่ความคืบหน้าบนเครื่องนี้ด้วยข้อมูลจากไฟล์หรือไม่'))return;
        const reader = new FileReader();
        reader.onload = () => {
          try { S.importJSON(String(reader.result));openChapters.clear();chapterInit=false;labSlots=[];labResult=null;reviewScope='auto'; showToast('กู้คืนข้อมูลสำเร็จ!'); render(); }
          catch (_) { showToast('ไฟล์สำรองไม่ถูกต้อง'); }
        };
        reader.readAsText(file);
      });
    }
  }

  // ==================== MODALS (DETAIL, 4-TONE STUDIO, PLACEMENT TEST) ====================
  let modalState = null, modalOpener=null;

  function openDetailModal(itemId) {
    const item = C.getItem(itemId);
    if (!item) return;
    if(storyPlayState.playing){stopStoryPlayback();render();}
    W.destroy();
    if (M) M.destroy();
    activeMouthCtrl = null;
    modalState = {
      type: 'detail',
      item,
      opacity: S.getState().settings.overlayOpacity,
      visualMode: 'concept',
      showTrace: false,
      traceCharIdx: 0,
      showMouth: false,
      mouthSylIdx: 0
    };
    renderModal();
  }

  function openToneGuideModal() {
    if (M) M.destroy();
    activeMouthCtrl = null;
    modalState = { type: 'tones' };
    renderModal();
  }

  function openMouthTrainerModal(zh = '吃', py = 'chī') {
    W.destroy();
    if (M) M.destroy();
    activeMouthCtrl = null;
    modalState = { type: 'mouth-trainer', zh, py };
    renderModal();
  }

  function openPlacementModal() {
    modalState = {
      type: 'placement',
      step: 'intro', // 'intro' | 'test' | 'result'
      qIdx: 0,
      bandScores: { 1: 0, 2: 0, 3: 0, 4: 0 },
      totalCorrect: 0,
      recommendedLevel: 1
    };
    renderModal();
  }

  function closeModal() {
    V.reset();
    W.destroy();
    if (M) M.destroy();
    activeMouthCtrl = null;
    A.stop();playToken++;
    modalState=null;
    modalRoot.innerHTML = '';
    document.querySelector('.app-shell').inert=false;
    modalOpener?.focus?.({preventScroll:true});
    modalOpener=null;
    if(activeSession?.showTrace || activeSession?.showMouth)render();
  }


  function computePlacementTarget(scores){
    return scores[1]<2?1:scores[2]<2?C.firstStep[21]:scores[3]<2?C.firstStep[41]:scores[4]<2?C.firstStep[96]:C.firstStep[156];
  }
  function renderModal() {
    const shell=document.querySelector('.app-shell');
    if(shell) shell.inert=Boolean(modalState);
    const opener=document.activeElement;
    if(opener && !modalRoot.contains(opener)) modalOpener=opener;
    if(typeof requestAnimationFrame==='function') requestAnimationFrame(()=>{
      if(modalState && !modalRoot.contains(document.activeElement)) modalRoot.querySelector('[data-action=close-modal]')?.focus({preventScroll:true});
    });
    V.reset();
    if (!modalState) {
      modalRoot.innerHTML = '';
      return;
    }

    if (modalState.type === 'detail') {
      const item = modalState.item;
      const inSrs = Boolean(S.getState().srs[item.id]);
      modalRoot.innerHTML = `
        <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="รายละเอียดการ์ดคำศัพท์">
          <div class="modal-sheet">
            <div class="section-header" style="margin-bottom:10px;">
              <strong style="font-size:16px;">รายละเอียดการ์ด (${item.levelNum ? `Lv.${item.levelNum}` : esc(item.isExplore ? item.collectionTitle || 'สำรวจต่อยอด' : item.tierBadge)})</strong>
              <button class="icon-btn-sm" aria-label="ปิดหน้าต่าง" data-action="close-modal">✕</button>
            </div>
            ${renderStudyCardHTML(item, {
              opacity: modalState.opacity,
              visualMode: modalState.visualMode,
              showTrace: modalState.showTrace,
              traceCharIdx: modalState.traceCharIdx,
              showMouth: modalState.showMouth
            })}
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button class="btn ${inSrs ? 'btn-soft' : 'btn-jade'} btn-block" data-action="add-to-srs" data-id="${esc(item.id)}">
                ${inSrs ? (activeSession?'อยู่ในคิวแล้ว · กลับไปฝึก':'เปิดบัตรคำนี้ทันที') : '+ เพิ่มเข้าคิวทบทวน'}
              </button>
            </div>
          </div>
        </div>
      `;
      if (modalState.showMouth) mountActiveMouthAnimator(item, modalState.mouthSylIdx);
      if (modalState.showTrace) mountActiveStrokeWriter(item, modalState.traceCharIdx);
      return;
    }

    if (modalState.type === 'mouth-trainer') {
      modalRoot.innerHTML = `
        <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="สตูดิโอฝึกออกเสียงด้วยรูปปากและลิ้น">
          <div class="modal-sheet">
            <div class="section-header" style="margin-bottom:8px;">
              <h2 style="font-size:18px;">👄 สตูดิโอรูปปากและลิ้น (เสียงจีนสำหรับคนไทย)</h2>
              <button class="icon-btn-sm" aria-label="ปิดหน้าต่าง" data-action="close-modal">✕</button>
            </div>
            <p style="margin:0 0 10px;font-size:13.5px;color:var(--ink-muted);">แตะเสียงด้านล่างเพื่อเทียบ <b>ตำแหน่งปลายลิ้น กลางลิ้น รูปปาก และแรงลม</b> จากมุมมองด้านข้างแบบเรียลไทม์ครับ</p>
            <div id="mouth-trainer-mount"></div>
          </div>
        </div>
      `;
      setTimeout(() => {
        if (M && document.getElementById('mouth-trainer-mount')) {
          M.mountTrainer('mouth-trainer-mount', modalState.zh, modalState.py);
        }
      }, 20);
      return;
    }

    if (modalState.type === 'tones') {
      const curves = {
        1: '<path d="M12 18 L88 18" stroke="#E5483A" stroke-width="5" stroke-linecap="round"/>',
        2: '<path d="M14 44 Q50 34 86 14" fill="none" stroke="#D98218" stroke-width="5" stroke-linecap="round"/>',
        3: '<path d="M12 32 Q42 54 58 46 Q74 36 88 22" fill="none" stroke="#1E8A72" stroke-width="5" stroke-linecap="round"/>',
        4: '<path d="M16 14 Q52 28 84 48" fill="none" stroke="#2B72C4" stroke-width="5" stroke-linecap="round"/>'
      };
      const cards = C.TONE_GUIDE.map((t) => `
        <button class="tone-card" data-action="play-tone" data-tone="${t.tone}" data-zh="${esc(t.sampleZh)}">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
            <span style="font-weight:800;font-size:14px;color:${t.color};">เสียงที่ ${t.tone} (${t.symbol})</span>
            <span style="font-family:var(--font-zh);font-size:24px;font-weight:800;color:${t.color};">${t.sampleZh}</span>
          </div>
          <svg viewBox="0 0 100 60" width="100%" height="44" style="background:var(--bg-soft);border-radius:10px;margin-bottom:6px;">${curves[t.tone]}</svg>
          <div style="font-weight:800;font-size:16px;color:${t.color};">${t.samplePinyin} · "${t.meaning}"</div>
          <div style="font-size:12px;font-weight:700;color:var(--ink);margin-top:2px;">${t.thaiApprox}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:3px;">${t.desc}</div>
        </button>
      `).join('');

      modalRoot.innerHTML = `
        <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="คู่มือ 4 เสียงวรรณยุกต์จีน">
          <div class="modal-sheet">
            <div class="section-header">
              <h2 style="font-size:18px;">🎵 คู่มือ 4 เสียงวรรณยุกต์จีน</h2>
              <button class="icon-btn-sm" aria-label="ปิดหน้าต่าง" data-action="close-modal">✕</button>
            </div>
            <p style="margin:0 0 12px;font-size:13.5px;color:var(--ink-muted);">แตะการ์ดเพื่อฟัง <b>ระดับเสียงสูง-ต่ำ</b> ตามด้วย <b>เสียงอ่านจริง</b></p>
            <div class="tone-grid">${cards}</div>
            <div class="story-box" style="margin-top:12px;margin-bottom:0;">
              <strong>💡 เคล็ดลับจำง่าย</strong>
              เมื่อเจอ <b>เสียง 3 ติดกัน 2 ตัว</b> (เช่น 你好 nǐ hǎo) ตัวแรกจะเปลี่ยนไปออกเสียงเป็น <b>เสียง 2</b> (ní hǎo — หนีห่าว) ครับ!
            </div>
            <button class="btn btn-jade btn-block" style="margin-top:12px;" data-action="open-mouth-trainer">👄 เปิดสตูดิโอรูปปากและลิ้น (ฝึกเสียงยาก zh/ch/sh/r · j/q/x · ü)</button>
          </div>
        </div>
      `;
      return;
    }

    if (modalState.type === 'placement') {
      if (modalState.step === 'intro') {
        modalRoot.innerHTML = `
          <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="สอบวัดระดับและข้ามด่าน">
            <div class="modal-sheet">
              <div class="section-header">
                <h2 style="font-size:18px;">เลือกจุดเริ่มเรียน</h2>
                <button class="icon-btn-sm" aria-label="ปิดหน้าต่าง" data-action="close-modal">✕</button>
              </div>
              <p style="margin:0 0 14px;font-size:14px;color:var(--ink-muted);">
                ตอบ 12 ข้อเพื่อหาจุดเริ่ม หรือเลือกระดับด้วยตัวเอง ย้อนกลับได้ทุกเมื่อ ด่านที่ข้ามจะไม่นับเป็นด่านที่ผ่าน
              </p>

              <button class="btn btn-primary btn-block" style="margin-bottom:14px;" data-action="placement-start">วัดระดับ · 12 ข้อ</button>

              <details class="fold">
                <summary>เลือกระดับเอง ${icons('down')}</summary>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <button class="btn btn-outline btn-sm btn-block" data-action="placement-jump" data-target="1">HSK 1 · กลับไปเริ่มที่เลเวล 1</button>
                  <button class="btn btn-outline btn-sm btn-block" data-action="placement-jump" data-target="93">HSK 2 · เลเวล 93</button>
                  <button class="btn btn-outline btn-sm btn-block" data-action="placement-jump" data-target="217">HSK 3 · เลเวล 217</button>
                  <button class="btn btn-outline btn-sm btn-block" data-action="placement-jump" data-target="353">HSK 4 · เลเวล 353</button>
                </div>
              </details>
            </div>
          </div>
        `;
      } else if (modalState.step === 'test') {
        const q = C.PLACEMENT_BANK[modalState.qIdx];
        const total = C.PLACEMENT_BANK.length;
        const pct = Math.round(((modalState.qIdx + 1) / total) * 100);
        const opts = shuffle(q.options.map((opt,idx)=>({opt,idx}))).map(({opt,idx}) => `
          <button class="quiz-opt" style="padding:12px;" data-action="placement-pick" data-idx="${idx}">
            <span class="opt-th" style="font-size:14.5px;">${esc(opt)}</span>
          </button>
        `).join('');

        modalRoot.innerHTML = `
          <div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="แบบทดสอบวัดระดับ">
            <div class="modal-sheet">
              <div class="stage-header" style="margin-bottom:12px;">
                <button class="icon-btn-sm" aria-label="ปิดหน้าต่าง" data-action="close-modal">✕</button>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
                <span class="stage-step-label">HSK ${q.band} · ${modalState.qIdx + 1}/${total}</span>
              </div>
              <h3 style="margin:0 0 12px;font-size:16.5px;">${esc(q.ask)}</h3>
              <div class="quiz-stimulus" style="margin-bottom:14px;">
                <div style="font-family:var(--font-zh);font-size:28px;font-weight:800;text-align:center;">${esc(q.zh)}</div>
                <button class="btn btn-soft btn-sm" style="margin-top:8px;" data-action="speak" data-text="${esc(q.zh)}">ฟังเสียง</button>
              </div>
              <div class="quiz-options single-col">${opts}</div>
            </div>
          </div>
        `;
      } else if (modalState.step === 'result') {
        const targetLv = modalState.recommendedLevel;
        const tierLabel = targetLv >= 353 ? 'HSK 4 (ระดับก้าวหน้า)' : targetLv >= 217 ? 'HSK 3 (ระดับกลาง)' : targetLv >= 93 ? 'HSK 2 (ชีวิตประจำวัน)' : targetLv >= 47 ? 'HSK 1 ตอนปลาย' : 'HSK 1 เริ่มต้น';
        modalRoot.innerHTML = `
          <div class="modal-backdrop" data-action="close-modal-backdrop" role="dialog" aria-modal="true" aria-label="ผลสอบวัดระดับ">
            <div class="modal-sheet" style="text-align:center;">
              <div class="celebration-emoji">🎓</div>
              <h2 style="margin:0 0 6px;">ผลวัดระดับของคุณ: ${esc(tierLabel)}</h2>
              <p style="margin:0 0 16px;font-size:14px;color:var(--ink-muted);">
                ตอบถูก ${modalState.totalCorrect}/${C.PLACEMENT_BANK.length} ข้อ — แนะนำให้เริ่มต้นที่ <b>เลเวล ${targetLv}</b> ${targetLv > 1 ? `(ระบบจะปลดล็อกและข้ามเลเวล 1–${targetLv - 1} ให้ทันที)` : ''}
              </p>
              <div style="display:flex;flex-direction:column;gap:10px;">
                <button class="btn btn-primary btn-block" data-action="placement-jump" data-target="${targetLv}">
                  ${targetLv > 1 ? `🚀 ข้ามไปเริ่มที่เลเวล ${targetLv} ทันที!` : '▶ เริ่มต้นที่เลเวล 1'}
                </button>
                <button class="btn btn-soft btn-block" data-action="close-modal">ไว้ทีหลัง</button>
              </div>
            </div>
          </div>
        `;
      }
    }
  }

  // ==================== MASTER RENDER ====================
  function render() {
    V.reset();uiPrefs();updateHUD();
    mainEl.dataset.page=activeSession?'session':activeTab;
    if (activeSession) {
      if(activeSession.phase==='quiz'&&S.getState().settings.quiet){
        const a=activeSession,q=a.quizQuestions[a.quizIdx];
        if(q.kind==='listen'&&!a.answered){q.kind='meaning';saveCurrentQuiz(a);}
      }
      if (activeSession.mode === 'lesson') renderLessonSession();
      else if (activeSession.mode === 'srs-flash') renderSrsFlashSession();
      else if (activeSession.mode === 'srs-quiz') {
        if (activeSession.phase === 'done') renderSrsQuizDone();
        else renderQuizStage();
      } else if (activeSession.mode === 'story') {
        renderStorySession();
      }
      return;
    }

    if (activeTab === 'learn') renderLearnTab();
    else if (activeTab === 'review') renderReviewTab();
    else if (activeTab === 'lab') renderLabTab();
    else if (activeTab === 'library') renderLibraryTab();
    else if (activeTab === 'stats') renderStatsTab();
  }

  // ==================== EVENTS ====================
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action], .nav-item, #btn-tone-guide');
    if (!target) return;

    if (target.id === 'btn-tone-guide') { A.playSfx('tap'); openToneGuideModal(); return; }

    if (target.classList.contains('nav-item')) {
      A.playSfx('tap');
      stopStoryPlayback();
      W.destroy();
      if (M) M.destroy();
      activeMouthCtrl = null;
      if(target.dataset.tab==='review' && activeTab!=='review')reviewScope='auto';
      activeTab = target.dataset.tab;
      activeSession = null;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      return;
    }

    const action = target.dataset.action;
    if(action==='record'){playToken++;V.toggle(target,showToast);return;}
    if(action==='speak'||action==='speak-slow'||action==='peek-part'){playToken++;V.pause();}

    switch (action) {
      case 'quick': quick(); break;
      case 'resume-practice':resumePractice();break;
      case 'due-only':startSrsQuiz(true);break;
      case 'focus-skill':{
        const focus=target.dataset.kind,scope=reviewScopeNow();
        const ids=S.buildReviewQueue({scope,count:6,filter:i=>Q.allowed(i,focus)});
        drill(ids,{scope,focus});break;
      }
      case 'story-drill':{
        const ids=activeSession.story.vocab.map(h=>C.getByHanzi(h)?.id).filter(Boolean);
        drill([...new Set(ids)].slice(0,12));break;
      }
      case 'review-scope':
        A.playSfx('tap');
        reviewScope = target.dataset.scope || 'auto';
        renderReviewTab();
        break;
      case 'morph-picto': {
        const card = target.closest('.study-card');
        const slider = card && card.querySelector('[data-action="overlay-slider"]');
        const artLayer = card && card.querySelector('.picto-art-layer');
        if (!slider || !artLayer) break;
        A.playSfx('flip');
        let frame = 0;
        const totalFrames = 44;
        const anim = () => {
          frame++;
          // Smooth pulse: 100% illustration -> 8% pure Hanzi -> pause -> 88% overlay!
          const p = frame / totalFrames;
          const val = p < 0.45 ? Math.round(100 - (p / 0.45) * 92) : p < 0.65 ? 8 : Math.round(8 + ((p - 0.65) / 0.35) * 80);
          slider.value = String(val);
          artLayer.style.opacity = String(val / 100);
          if (frame < totalFrames && artLayer.isConnected) requestAnimationFrame(anim);
        };
        requestAnimationFrame(anim);
        break;
      }
      case 'start-visual-mode': {
        A.playSfx('tap');
        const visIds = S.buildReviewQueue({ count: 9, scope: activeTab === 'review' ? reviewScope : 'auto', filter: (it) => Boolean(it && VIS && VIS.isStrongPictureItem(it)) });
        const visItems = visIds.map(id => C.getItem(id)).filter(Boolean);
        const qs=Q.buildVisualDeck(visItems,6);
        if(!qs.length){showToast('ชุดนี้ยังไม่มีภาพ ลองฝึกแบบผสมแทน');return quick();}
        beginQuiz(qs,null,{scope:activeTab==='review'?reviewScope:'auto'});
        break;
      }
      case 'chapter-visual-game': {
        A.playSfx('tap');
        const chId = target.dataset.chapter;
        const ch = C.CHAPTERS.find((c) => c.id === chId);
        const chItems = [...(ch ? ch.levels.flatMap((l) => l.items) : []), ...(C.getChapterBonus ? C.getChapterBonus(chId) : [])];
        const unique=[...new Map(chItems.map(i=>[i.id,i])).values()];
        const deck=Q.buildVisualDeck(shuffle(unique),6);
        const qs=deck.length>=4?deck:Q.buildReviewSession(shuffle(unique),{count:6,includeSentence:false});
        beginQuiz(qs);
        break;
      }
      case 'go-chapter-lib':
        A.playSfx('tap');
        activeTab = 'library';
        libMode = 'core';
        libFilter = target.dataset.chapter;
        libSearch = '';
        libLimit=24;
        render();
        top();
        break;
      case 'lib-mode':
        A.playSfx('tap');
        libMode = target.dataset.mode;
        libSearch = '';
        libLimit=24;
        atlasLimit = 120;
        if (libMode !== 'explore') activeExploreColId = null;
        renderLibraryTab();
        break;
      case 'open-explore-col':
        A.playSfx('tap');
        activeExploreColId = target.dataset.col;
        libSearch = '';
        libLimit=24;
        renderLibraryTab();
        top();
        break;
      case 'close-explore-col':
        A.playSfx('tap');
        activeExploreColId = null;
        libSearch = '';
        renderLibraryTab();
        break;
      case 'explore-visual-game': {
        A.playSfx('tap');
        const col = (C.EXPLORE_COLLECTIONS || []).find((c) => c.id === target.dataset.col);
        if (!col || !col.items.length) return;
        const deck=Q.buildVisualDeck(shuffle(col.items),6);
        const qs=deck.length>=4?deck:Q.buildReviewSession(shuffle(col.items).slice(0,6),{count:6,includeSentence:false});
        beginQuiz(qs,null,{isExplorePractice:true});
        break;
      }
      case 'atlas-band':
        A.playSfx('tap');
        atlasBand = target.dataset.band;
        atlasLimit = 120;
        renderLibraryTab();
        break;
      case 'atlas-load-more':
        atlasLimit += 120;
        renderLibraryTab();
        break;
      case 'toggle-theme':
        S.updateSettings({theme:document.documentElement.dataset.theme==='dark'?'light':'dark'});
        uiPrefs();
        if(activeTab==='stats'&&!activeSession)renderStatsTab();
        break;
      case 'quiet':{
        const quiet=!S.getState().settings.quiet;V.reset();
        stopStoryPlayback();S.updateSettings({quiet});uiPrefs();
        if(quiet)skipAudio();
        if(activeSession?.mode==='story'||!activeSession)render();
        showToast(quiet?'เปิดโหมดเงียบ · ฝึกด้วยการอ่าน':'เปิดเสียงแล้ว');
        break;
      }
      case 'missed-only':retryFailed();break;
      case 'weak':drill(S.buildReviewQueue({scope:'weak',count:6}),{scope:'weak'});break;
      case 'star-drill':drill(S.buildReviewQueue({scope:'stars',count:8}),{scope:'stars'});break;
      case 'star':{
        S.star(target.dataset.id);
        const chosen=S.getState().stars.includes(target.dataset.id);
        target.setAttribute('aria-pressed',chosen);target.title=chosen?'เอาดาวออก':'ติดดาว';
        if(chosen && FX) FX.sparkle(e.clientX, e.clientY, { count: 14 });
        if(!activeSession&&activeTab==='library')renderLibraryTab();
        if(!activeSession&&activeTab==='review')renderReviewTab();
        break;
      }
      case 'skip-audio':skipAudio();break;
      case 'forgot':grade(false);break;
      case 'remove-token':
      case 'push-token':
      case 'token-check':{
        if(!activeSession||activeSession.answered)return;
        const q=activeSession.quizQuestions[activeSession.quizIdx],i=Number(target.dataset.idx);
        const tones=q.kind==='tones',answer=tones?q.item.tones:q.item.parts;
        if(action==='token-check'){
          grade(answer.length===q.slots.length&&answer.every((a,k)=>a===q.slots[k]));break;
        }
        if(action==='remove-token')q.slots.splice(i,1);
        else if(q.slots.length<answer.length)q.slots.push(tones?i+1:q.pool[i]);
        render();break;
      }
      case 'retry-story':activeSession.answers={};render();break;



      case 'go-tab':
        if(target.dataset.tab==='review')reviewScope='auto';
        A.playSfx('tap');
        stopStoryPlayback();
        activeTab = target.dataset.tab;
        activeSession = null;top();
        render();
        break;

      case 'select-tier': {
        const tierId = target.dataset.tier;
        A.playSfx('tap');
        S.setActiveTier(tierId);
        const course=mainEl.querySelector('#course-list');
        if(course)course.open=true;
        // Auto-open first chapter of newly chosen tier if none open inside it
        const chs = C.CHAPTERS.filter((c) => c.tierId === tierId);
        if (chs.length && !chs.some((c) => openChapters.has(c.id))) {
          openChapters.add(chs[0].id);
        }
        renderLearnTab();
        if(tierId==='stories')mainEl.querySelector('#course-list')?.scrollIntoView({block:'start'});
        break;
      }

      case 'toggle-chapter': {
        const cid = target.dataset.chapter;
        A.playSfx('tap');
        if (openChapters.has(cid)) openChapters.delete(cid);
        else openChapters.add(cid);
        renderLearnTab();
        break;
      }

      case 'open-tone-guide': A.playSfx('tap'); openToneGuideModal(); break;
      case 'open-mouth-trainer': A.playSfx('tap'); openMouthTrainerModal(); break;
      case 'open-placement': A.playSfx('tap'); openPlacementModal(); break;

      case 'placement-start':
        A.playSfx('tap');
        modalState.step = 'test';
        modalState.qIdx = 0;
        renderModal();
        break;

      case 'placement-pick': {
        if (!modalState || modalState.type !== 'placement') return;
        const q = C.PLACEMENT_BANK[modalState.qIdx];
        const picked = Number(target.dataset.idx);
        if (picked === q.ans) {
          modalState.bandScores[q.band] = (modalState.bandScores[q.band] || 0) + 1;
          modalState.totalCorrect += 1;
          A.playSfx('correct');
        } else {
          A.playSfx('wrong');
        }
        if (modalState.qIdx < C.PLACEMENT_BANK.length - 1) {
          modalState.qIdx += 1;
          renderModal();
        } else {
          modalState.recommendedLevel = computePlacementTarget(modalState.bandScores);
          modalState.step = 'result';
          A.playSfx('complete');
          if (FX) FX.fireworks(3);
          renderModal();
        }
        break;
      }

      case 'placement-jump': {
        const targetNum = Number(target.dataset.target);
        if (targetNum >= 1) {
          S.skipAheadToLevel(targetNum, C.LEVELS);
          const targetLv = C.getLevel(targetNum);
          if (targetLv) {
            openChapters.clear();
            openChapters.add(targetLv.chapterId);
          }
          A.playSfx('complete');
          showToast(`เริ่มได้ที่เลเวล ${targetNum} โดยไม่เพิ่มคะแนนให้ด่านที่ข้าม`);
        }
        closeModal();
        activeTab = 'learn';
        activeSession = null;
        render();
        break;
      }

      case 'play-tone': {
        const toneNum = Number(target.dataset.tone);
        A.playToneContour(toneNum);
        setTimeout(() => {if(modalState?.type==='tones')A.speak(target.dataset.zh, { slow: true });}, 540);
        break;
      }

      case 'speak':
        if(storyPlayState.playing){stopStoryPlayback();render();}
        if(S.getState().settings.quiet)showToast('ปิดโหมดเงียบเพื่อฟังเสียง');
        A.speak(target.dataset.text);
        if (activeMouthCtrl && document.getElementById('mouth-animator-mount')) activeMouthCtrl.play(false);
        break;
      case 'speak-slow':
        A.speak(target.dataset.text, { slow: true });
        if (activeMouthCtrl && document.getElementById('mouth-animator-mount')) activeMouthCtrl.play(true);
        break;

      case 'toggle-mouth':
        A.playSfx('tap');
        if (M) M.destroy();
        activeMouthCtrl = null;
        if (modalState && modalState.type === 'detail') {
          modalState.showMouth = !modalState.showMouth;
          modalState.mouthSylIdx = 0;
          renderModal();
        } else if (activeSession) {
          activeSession.showMouth = !activeSession.showMouth;
          activeSession.mouthSylIdx = 0;
          render();
        }
        break;

      case 'test-fireworks':
        A.playSfx('complete');
        if (FX) FX.fireworks(3, { force: true });
        showToast('🎆 ยิงพลุฉลองแล้ว!');
        break;

      case 'peek-part': {
        const ch = target.dataset.hanzi;
        const partIt = C.getByHanzi(ch);
        A.speak(ch);
        if (partIt) showToast(`${partIt.hanzi} (${partIt.pinyin}) = ${partIt.meaning}`);
        break;
      }

      case 'set-visual-mode': {
        const mode = target.dataset.mode;
        A.playSfx('flip');
        if (modalState && modalState.type === 'detail') { modalState.visualMode = mode; renderModal(); }
        else if (activeSession) { activeSession.visualMode = mode; render(); }
        break;
      }

      case 'toggle-trace':
        A.playSfx('tap');
        W.destroy();
        if (modalState && modalState.type === 'detail') {
          modalState.showTrace = !modalState.showTrace;
          modalState.traceCharIdx = 0;
          renderModal();
        } else if (activeSession) {
          activeSession.showTrace = !activeSession.showTrace;
          activeSession.traceCharIdx = 0;
          render();
        }
        break;

      case 'stroke-pick-char': {
        const idx = Number(target.dataset.idx);
        A.playSfx('tap');
        if (modalState && modalState.type === 'detail') { modalState.traceCharIdx = idx; renderModal(); }
        else if (activeSession) { activeSession.traceCharIdx = idx; render(); }
        break;
      }

      case 'stroke-animate':
        A.playSfx('tap');
        W.animate('stroke-writer-status');
        break;

      case 'stroke-quiz':
        A.playSfx('tap');
        W.startQuiz('stroke-writer-status');
        break;

      // Levels & Lessons
      case 'start-level': {
        if (target.dataset.locked === '1') {
          showToast('เรียนเลเวลก่อนหน้าหรือแตะ “วัดระดับ” เพื่อเลือกจุดเริ่ม');
          return;
        }
        startLevel(Number(target.dataset.level));
        top();
        break;
      }

      case 'exit-session':
        top();
        A.playSfx('tap');
        stopStoryPlayback();
        W.destroy();
        if (M) M.destroy();
        activeMouthCtrl = null;
        activeSession = null;
        render();
        break;

      case 'finish-to-review':
        A.playSfx('tap');
        if (M) M.destroy();
        activeMouthCtrl = null;
        activeSession = null;
        activeTab = 'review';top();
        render();
        break;

      case 'teach-prev':
        if (activeSession && activeSession.teachIdx > 0) {
          A.playSfx('tap');
          W.destroy();
          if (M) M.destroy();
          activeMouthCtrl = null;
          activeSession.teachIdx -= 1;S.bookmark(activeSession.level.num,activeSession.teachIdx);top();
          activeSession.visualMode = 'concept';
          activeSession.showTrace = false;
          activeSession.showMouth = false;
          render();
          A.speak(activeSession.teachCards[activeSession.teachIdx].hanzi);
        }
        break;

      case 'teach-next':
        if (activeSession) {
          A.playSfx('flip');
          W.destroy();
          if (M) M.destroy();
          activeMouthCtrl = null;
          if (activeSession.teachIdx < activeSession.teachCards.length - 1) {
            activeSession.teachIdx += 1;S.bookmark(activeSession.level.num,activeSession.teachIdx);
            activeSession.visualMode = 'concept';
            activeSession.showTrace = false;
            activeSession.showMouth = false;
            render();
            A.speak(activeSession.teachCards[activeSession.teachIdx].hanzi);
          } else {
            activeSession.phase = 'quiz';S.bookmark(activeSession.level.num,6,quizProgress(activeSession));
            activeSession.quizIdx = 0;
            activeSession.answered = false;
            render();
            const q0 = activeSession.quizQuestions[0];
            if (q0 && q0.kind === 'listen') playLater(q0.item.hanzi);
          }
          top();
        }
        break;

      case 'quiz-hint':
        if (activeSession) {
          const q = activeSession.quizQuestions[activeSession.quizIdx];
          if (q && !activeSession.answered) { q.showHint = true; saveCurrentQuiz(activeSession); A.playSfx('flip'); render(); }
        }
        break;

      case 'quiz-pick': {
        if (!activeSession || activeSession.answered) return;
        const q = activeSession.quizQuestions[activeSession.quizIdx];
        const pickedId = target.dataset.id;
        grade(pickedId===q.item.id,pickedId,{x:e.clientX,y:e.clientY});
        break;
      }

      case 'asm-add': {
        if (!activeSession || activeSession.answered) return;
        const q = activeSession.quizQuestions[activeSession.quizIdx];
        if (q.slots.length < q.item.parts.length && q.slots.filter(v=>v===target.dataset.char).length<q.pool.filter(v=>v===target.dataset.char).length) {
          q.slots.push(target.dataset.char);
          A.playSfx('tap');
          render();
        }
        break;
      }

      case 'asm-remove': {
        if (!activeSession || activeSession.answered) return;
        const q = activeSession.quizQuestions[activeSession.quizIdx];
        const idx = Number(target.dataset.idx);
        if (q.slots[idx]) { q.slots.splice(idx, 1); A.playSfx('tap'); render(); }
        break;
      }

      case 'asm-check': {
        if (!activeSession || activeSession.answered) return;
        const q = activeSession.quizQuestions[activeSession.quizIdx];
        if (q.slots.length < q.item.parts.length) return;
        const exactOk = q.slots.join('+') === q.item.parts.join('+');
        const ok=exactOk;
        grade(ok);
        break;
      }

      case 'match-left': {
        if (!activeSession || activeSession.answered) return;
        const q = activeSession.quizQuestions[activeSession.quizIdx];
        q.selectedLeft = target.dataset.id;
        q.wrongPair = null;
        const item = C.getItem(q.selectedLeft);
        if (item) A.speak(item.hanzi);
        render();
        break;
      }

      case 'match-right': {
        if (!activeSession || activeSession.answered) return;
        const q = activeSession.quizQuestions[activeSession.quizIdx];
        if (!q.selectedLeft) { showToast('แตะอักษรจีนฝั่งซ้ายก่อนนะครับ'); return; }
        const rightId = target.dataset.id;
        if(q.matchedIds.includes(rightId)||q.matchedIds.includes(q.selectedLeft))return;
        if (q.selectedLeft === rightId) {
          q.matchedIds.push(rightId);
          q.selectedLeft = null;
          q.wrongPair = null;
          A.playSfx('correct');
          if (FX) FX.sparkle(e.clientX, e.clientY, { count: 10, speed: 0.65 });
          if (q.matchedIds.length === q.pairs.length) {
            grade(q.mistakes===0,null,{x:e.clientX,y:e.clientY});return;
          }
        } else {
          if(!q.missed.includes(q.selectedLeft))q.missed.push(q.selectedLeft);
          q.mistakes += 1;
          q.wrongPair = { left: q.selectedLeft, right: rightId };
          A.playSfx('wrong');
          setTimeout(() => { if (q.wrongPair && activeSession?.quizQuestions?.[activeSession.quizIdx]===q) { q.wrongPair = null; render(); } }, 420);
        }
        saveCurrentQuiz(activeSession);
        render();
        break;
      }

      case 'quiz-next': {
        if (!activeSession||!activeSession.answered) return;
        A.stop();
        if (activeSession.quizIdx < activeSession.quizQuestions.length - 1) {
          activeSession.quizIdx += 1;
          activeSession.answered = false;
          activeSession.selectedOptId = null;
          render();
          const nextQ = activeSession.quizQuestions[activeSession.quizIdx];
          if (nextQ && nextQ.kind === 'listen') playLater(nextQ.item.hanzi);
        } else {
          activeSession.phase = 'done';
          A.playSfx('complete');
          if (FX && pct(activeSession.correctCount, activeSession.totalScored) >= 80) {
            FX.fireworks(4);
          }
          render();
        }
        top();
        break;
      }

      // Stories
      case 'start-story': top();startStory(target.dataset.story); break;
      case 'story-play-all': playFullStorySequential(); break;
      case 'story-stop-audio': stopStoryPlayback(); render(); break;
      case 'story-toggle-py':
        if (activeSession && activeSession.mode === 'story') { activeSession.showPinyin = !activeSession.showPinyin; render(); }
        break;
      case 'story-toggle-th':
        if (activeSession && activeSession.mode === 'story') { activeSession.showThai = !activeSession.showThai; render(); }
        break;
      case 'story-answer': {
        if (!activeSession || activeSession.mode !== 'story') return;
        const qi = Number(target.dataset.qi);
        const oi = Number(target.dataset.oi);
        activeSession.answers[qi] = oi;
        const q = activeSession.story.questions[qi];
        A.playSfx(oi === q.answerIdx ? 'correct' : 'wrong');
        render();
        break;
      }
      case 'story-complete':
        if (activeSession && activeSession.mode === 'story') {
          if(!activeSession.story.questions.every((q,i)=>activeSession.answers[i]===q.answerIdx))return;
          S.completeStory(activeSession.story.id, 30);
          activeSession.completed = true;
          A.playSfx('complete');
          if (FX) FX.fireworks(4);
          showToast('อ่านจบนิทานแล้ว! +30 XP 🎉');
          render();
        }
        break;

      // SRS
      case 'start-srs-flash': A.playSfx('tap'); startSrsFlash(target.dataset.mode || 'hanzi'); break;
      case 'start-srs-quick-core': {
        A.playSfx('tap');
        const coreIds = ['人', '口', '火', '山', '木', '日', '月', '水'].map((h) => `w_${h}`).filter((id) => C.getItem(id));
        startSrsFlash('hanzi', coreIds);
        break;
      }
      case 'start-srs-quiz': A.playSfx('tap'); startSrsQuiz(); break;
      case 'srs-reveal':
        if (activeSession && activeSession.mode === 'srs-flash') {
          activeSession.revealed = true;
          A.playSfx('flip');
          const cur = C.getItem(activeSession.queue[0]);
          if (cur) A.speak(cur.hanzi);
          render();
        }
        break;
      case 'srs-rate': {
        if (!activeSession || !activeSession.revealed || activeSession.mode !== 'srs-flash') return;
        const qVal = Number(target.dataset.q);
        const curId = activeSession.queue.shift();
        S.reviewCard(curId, qVal);
        if (qVal <= 1) {
          A.playSfx('wrong');
          // Allow one retry after at least two other cards.
          if (!activeSession.requeued) activeSession.requeued = {};
          if (activeSession.queue.length>=2 && !activeSession.requeued[curId]) {
            activeSession.requeued[curId] = (activeSession.requeued[curId] || 0) + 1;
            activeSession.queue.splice(Math.min(3, activeSession.queue.length), 0, curId);
          } else {
            activeSession.doneCount += 1;
          }
        } else {
          activeSession.doneCount += 1;
          A.playSfx('correct');
          if (qVal >= 3 && FX) FX.sparkle(e.clientX, e.clientY, { count: 16 });
        }
        W.destroy();
        if (M) M.destroy();
        activeMouthCtrl = null;
        top();activeSession.revealed = false;
        activeSession.visualMode = 'concept';
        activeSession.showTrace = false;
        activeSession.showMouth = false;
        if (!activeSession.queue.length) {
          A.playSfx('complete');
          if (FX) FX.fireworks(3);
        }
        render();
        if (activeSession.queue.length && activeSession.promptMode === 'audio') {
          const nxt = C.getItem(activeSession.queue[0]);
          if (nxt) playLater(nxt.hanzi);
        }
        break;
      }

      // Lab
      case 'lab-add-slot':
        if (labSlots.length < 3) {
          labSlots.push(target.dataset.hanzi);
          labResult = null;
          A.playSfx('tap');
          A.speak(target.dataset.hanzi);
          renderLabTab();
        } else showToast('ใส่ได้สูงสุด 3 ชิ้น แตะช่องด้านบนเพื่อเอาออกครับ');
        break;
      case 'lab-remove-slot': {
        const idx = Number(target.dataset.idx);
        if (labSlots[idx]) { labSlots.splice(idx, 1); labResult = null; A.playSfx('tap'); renderLabTab(); }
        break;
      }
      case 'lab-clear': labSlots = []; labResult = null; A.playSfx('tap'); renderLabTab(); break;
      case 'lab-toggle-all': labShowAllTiles = !labShowAllTiles; A.playSfx('tap'); renderLabTab(); break;
      case 'lab-combine': {
        if (labSlots.length < 2) return;
        const found = C.findLabRecipe(labSlots);
        if (found) {
          const isNew = S.recordLabDiscovery(found.id);
          labResult = { found: true, item: found, isNew };
          A.playSfx('combine');
          if (FX) {
            if (isNew) FX.fireworks(3);
            else FX.sparkle(e.clientX, e.clientY, { count: 22 });
          }
          playLater(found.hanzi);
          updateHUD();
        } else {
          labResult = { found: false };
          A.playSfx('wrong');
        }
        renderLabTab();
        break;
      }
      case 'lab-drill':{
        const known=new Set(S.getState().discoveredLab);
        drill(S.buildReviewQueue({count:8,filter:i=>known.has(i.id)}));break;
      }
      case 'lab-hint': {
        const st = S.getState();
        const avail=new Set(availableTiles().map(t=>t.hanzi));
        const cands = C.LAB_RECIPES.filter((r) => !st.discoveredLab.includes(r.id) && r.parts.every((p) => avail.has(p)));
        const pick = cands.length ? cands[Math.floor(Math.random() * cands.length)] : null;
        if(!pick)return showToast('ลองเปิดตัวต่อทั้งหมดเพื่อหาคำใหม่');
        if (pick) showToast(`💡 คำใบ้: ลองผสม "${pick.parts.join(' + ')}" เพื่อสร้าง "${pick.meaning.split('/')[0].trim()}"`);
        break;
      }

      // Library & Modals
      case 'lib-load-more': {
        libLimit += 24;
        const c = document.getElementById('lib-results-container');
        const activeCol = libMode === 'explore' && activeExploreColId ? (C.EXPLORE_COLLECTIONS || []).find((x) => x.id === activeExploreColId) : null;
        if (c) c.innerHTML = renderLibraryCardsHTML(activeCol ? activeCol.items : null);
        break;
      }
      case 'open-detail': A.playSfx('tap'); openDetailModal(target.dataset.id); break;
      case 'close-modal': A.playSfx('tap'); closeModal(); break;
      case 'close-modal-backdrop': if (e.target === target) closeModal(); break;
      case 'add-to-srs': {
        const id = target.dataset.id;
        const already = Boolean(S.getState().srs[id]);
        if(!already) S.ensureCard(id, true);
        if (!already && FX) FX.sparkle(e.clientX, e.clientY, { count: 18 });
        closeModal();
        if(activeSession){showToast('อยู่ในคิวทบทวนแล้ว');updateHUD();return;}
        if (already) startSrsFlash('hanzi', [id]);
        else { showToast('เพิ่มเข้าคิวทบทวนแล้ว'); render(); }
        break;
      }

      // Settings & Sync
      case 'test-voice': A.speak('你好！欢迎来到字乐，我们一起学中文吧！'); break;
      case 'toggle-setting': {
        const key = target.dataset.key;
        S.updateSettings({ [key]: !S.getState().settings[key] });uiPrefs();
        A.playSfx('tap');
        renderStatsTab();
        break;
      }
      case 'pwa-install':
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; renderStatsTab(); });
        }
        break;
      case 'copy-transfer-code': {
        const code = S.exportTransferCode();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(() => showToast('คัดลอกรหัสย้ายเครื่องแล้ว! ส่งไปวางในอีกเครื่องได้เลย')).catch(() => window.prompt('คัดลอกรหัสย้ายเครื่องนี้:', code));
        } else {
          window.prompt('คัดลอกรหัสย้ายเครื่องนี้:', code);
        }
        break;
      }
      case 'paste-transfer-code': {
        const code = window.prompt('วางรหัส ZILE2 หรือ ZILE3 จากเครื่องเดิม');
        if (!code) return;
        try {
          if(!confirm('แทนที่ความคืบหน้าบนเครื่องนี้ด้วยข้อมูลจากรหัสนี้หรือไม่'))return;
          S.importTransferCode(code);openChapters.clear();chapterInit=false;labSlots=[];labResult=null;reviewScope='auto';
          showToast('นำเข้าข้อมูลจากรหัสย้ายเครื่องสำเร็จ!');
          render();
        } catch (err) {
          showToast('รหัสย้ายเครื่องไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง');
        }
        break;
      }
      case 'export-backup': {
        const blob = new Blob([S.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `zile-chinese-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('บันทึกไฟล์สำรองข้อมูลแล้ว!');
        break;
      }
      case 'import-backup': {
        const inp = document.getElementById('import-file-input');
        if (inp) inp.click();
        break;
      }
      case 'reset-all':
        if (window.confirm('ต้องการลบความคืบหน้าและสถิติทั้งหมดใช่ไหมครับ?')) {
          try{S.resetAll();}catch(e){showToast('บันทึกไม่ได้ ข้อมูลเดิมยังอยู่');break;}
          labSlots = [];
          labResult = null;
          openChapters.clear();chapterInit=false;labSlots=[];labResult=null;reviewScope='auto';reviewScope='auto';
          showToast('รีเซ็ตข้อมูลเรียบร้อยแล้ว');
          render();
        }
        break;
      default:
        break;
    }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if(el.id==='tile-search'){
      const q=stripToneMarks(el.value.trim());
      let count=0;
      for(const btn of mainEl.querySelectorAll('.lab-tile')){
        const it=C.getByHanzi(btn.dataset.hanzi);
        const match=matchesSearch(it,q,Q.flat(q));
        btn.classList.toggle('hidden',!match);
        if(match) count++;
      }
      document.getElementById('no-tiles').classList.toggle('hidden',count>0);
    }
    if (el && el.dataset && el.dataset.action === 'overlay-slider') {
      const val = Number(el.value);
      S.getState().settings.overlayOpacity=val;
      if (modalState && modalState.type === 'detail') modalState.opacity = val;
      if (activeSession) activeSession.opacity = val;
      const card = el.closest('.study-card');
      const artLayer = card && card.querySelector('.picto-art-layer');
      if (artLayer) artLayer.style.opacity = String(val / 100);
    }
  });

  document.addEventListener('keydown', (e) => {
    if(modalState){if(e.key==='Escape')closeModal();return;}
    if(!activeSession || e.repeat || e.altKey || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    let selector;
    if(e.key==='Escape')selector='[data-action=exit-session]';
    if(e.key==='Enter' && e.target.tagName!=='BUTTON'){
      if(activeSession.phase==='quiz'&&activeSession.answered)selector='[data-action=quiz-next]';
      else if(activeSession.phase==='teach')selector='[data-action=teach-next]';
      else if(activeSession.mode==='srs-flash')selector='[data-action=srs-reveal]';
    }
    if(/^[1-4]$/.test(e.key)){
      const choice=mainEl.querySelectorAll('[data-action=quiz-pick]:enabled,[data-action=srs-rate]')[Number(e.key)-1];
      if(choice){e.preventDefault();choice.click();}
    }
    if(selector){e.preventDefault();mainEl.querySelector(selector)?.click();}
  });

  document.addEventListener('submit',e=>{
    if(e.target.id!=='recall-form')return;
    e.preventDefault();
    const q=activeSession.quizQuestions[activeSession.quizIdx];
    q.text=document.getElementById('recall-entry').value.trim();
    if(!q.text)return showToast('ลองพิมพ์คำตอบ หรือเลือกดูเฉลย');
    grade((q.kind==='context' && q.text===q.item.hanzi)||Q.checkPinyin(q.item,q.text));
  });
  document.addEventListener('change',e=>{
    if(e.target.dataset?.action==='overlay-slider') S.updateSettings({overlayOpacity:Number(e.target.value)});
    if(e.target.id==='collection'){
      libMode=e.target.value; libFilter='all'; libSearch=''; activeExploreColId=null; libLimit=24; atlasLimit=120;renderLibraryTab();
    }
    if(e.target.id==='word-filter'){libFilter=e.target.value;libLimit=24;renderLibraryTab();}
    if(e.target.id==='daily-goal'){S.updateSettings({goal:Number(e.target.value)});renderStatsTab();}
    if(e.target.id==='theme-mode'){S.updateSettings({theme:e.target.value});uiPrefs();}
  });
  function refreshDue(){
    if(document.hidden||activeSession||modalState)return;
    updateHUD();
    if(['learn','review'].includes(activeTab)&&!mainEl.querySelector('details[open]')&&!mainEl.contains(document.activeElement))render();
  }
  document.addEventListener('visibilitychange',refreshDue);
  setInterval(refreshDue,60000);
  render();
})();
