// ZìLè v2 Stroke Studio: Official Hanzi Writer Animation + Directional Arrows + Numbered Step-by-Step Diagrams + Interactive Quiz
(function (global) {
  'use strict';

  let activeWriter = null;
  let loading;
  function fetchWriter(){
    if(!loading) loading=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
      script.referrerPolicy='no-referrer';
      script.onload=()=>global.HanziWriter?resolve():reject();
      script.onerror=reject;
      document.head.append(script);
    }).catch(err=>{loading=null;throw err;});
    return loading;
  }
  let activeContainer = null;
  let activeCharData = null;

  function isHanziChar(ch) {
    return /[\u4e00-\u9fff]/.test(ch);
  }

  function extractHanziChars(text) {
    return Array.from(text || '').filter(isHanziChar);
  }

  function destroy() {
    activeWriter = null;
    activeCharData = null;
    if (activeContainer) {
      activeContainer.innerHTML = '';
      activeContainer = null;
    }
  }

  // Convert MakeMeAHanzi / HanziWriter (0..1024, y-up) coordinate to SVG (0..1024, y-down)
  function toSvgPt(pt) {
    return [pt[0], 900 - pt[1]];
  }

  function directionNameTh(median) {
    if (!median || median.length < 2) return 'ลากเส้น';
    const start = toSvgPt(median[0]);
    const end = toSvgPt(median[median.length - 1]);
    const dx = end[0] - start[0];
    const dy = end[1] - start[1];
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    if (median.length >= 3) {
      const mid = toSvgPt(median[Math.floor(median.length / 2)]);
      const d1x = mid[0] - start[0], d1y = mid[1] - start[1];
      const d2x = end[0] - mid[0], d2y = end[1] - mid[1];
      if (Math.abs(d1x) > 120 && d2y > 120) return 'ขวาแล้วหักลง (横折)';
      if (d1y > 120 && Math.abs(d2x) > 120) return 'ลงแล้วตวัด (竖折/钩)';
    }
    if (angle >= -25 && angle <= 25) return 'ซ้าย → ขวา (横)';
    if (angle > 25 && angle < 68) return 'เฉียงลงขวา (捺)';
    if (angle >= 68 && angle <= 112) return 'บน ↓ ล่าง (竖)';
    if (angle > 112 && angle <= 165) return 'เฉียงลงซ้าย (撇)';
    if (angle < -25 && angle > -80) return 'ตวัดขึ้นขวา (提)';
    return 'ลากตามลูกศร';
  }

  // Build directional arrowhead SVG polygon at the end or midpoint of a stroke's median
  function buildMedianArrowSVG(median, strokeIdx) {
    if (!median || median.length < 2) return '';
    const pts = median.map(toSvgPt);
    const polyStr = pts.map((p) => `${Math.round(p[0])},${Math.round(p[1])}`).join(' ');

    const start = pts[0];
    const end = pts[pts.length - 1];
    const prev = pts[Math.max(0, pts.length - 2)];
    let angle = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
    if (Math.hypot(end[0] - prev[0], end[1] - prev[1]) < 5 && pts.length >= 2) {
      angle = Math.atan2(end[1] - start[1], end[0] - start[0]);
    }
    const deg = (angle * 180) / Math.PI;

    return `
      <polyline points="${polyStr}" fill="none" stroke="#F2A93B" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="46 34" opacity="0.95"/>
      <g transform="translate(${Math.round(end[0])},${Math.round(end[1])}) rotate(${Math.round(deg)})">
        <polygon points="36,0 -28,-30 -16,0 -28,30" fill="#F2A93B" stroke="#FFFFFF" stroke-width="10" stroke-linejoin="round"/>
      </g>
      <circle cx="${Math.round(start[0])}" cy="${Math.round(start[1])}" r="52" fill="#E5483A" stroke="#FFFFFF" stroke-width="16"/>
      <text x="${Math.round(start[0])}" y="${Math.round(start[1]) + 22}" text-anchor="middle" font-size="68" font-weight="900" fill="#FFFFFF" font-family="sans-serif">${strokeIdx + 1}</text>
    `;
  }

  // Render numbered step-by-step directional stroke cards (ขีด 1 → 2 → 3 → ...)
  function renderStepDiagrams(stepsHost, charData) {
    if (!stepsHost || !charData || !charData.strokes) return;
    const total = charData.strokes.length;

    const cards = charData.strokes.map((_, stepIdx) => {
      const paths = charData.strokes
        .map((d, i) => {
          const fill = i < stepIdx ? '#1E2430' : i === stepIdx ? '#E5483A' : '#EBE2D4';
          return `<path d="${d}" fill="${fill}"/>`;
        })
        .join('');

      const arrow = buildMedianArrowSVG(charData.medians && charData.medians[stepIdx], stepIdx);
      const dirHint = directionNameTh(charData.medians && charData.medians[stepIdx]);

      return `
        <button type="button" class="stroke-step-card" data-stroke-step="${stepIdx}" title="ขีดที่ ${stepIdx + 1}: ${dirHint}">
          <span class="stroke-step-num">ขีด ${stepIdx + 1}</span>
          <svg viewBox="0 0 1024 1024" width="58" height="58">
            <line x1="512" y1="0" x2="512" y2="1024" stroke="#E5483A" stroke-opacity="0.14" stroke-width="18" stroke-dasharray="36 36"/>
            <line x1="0" y1="512" x2="1024" y2="512" stroke="#E5483A" stroke-opacity="0.14" stroke-width="18" stroke-dasharray="36 36"/>
            <g transform="translate(0, 900) scale(1, -1)">
              ${paths}
            </g>
            ${arrow}
          </svg>
          <span class="stroke-step-dir">${dirHint.split('(')[0].trim()}</span>
        </button>
      `;
    }).join('');

    stepsHost.innerHTML = `
      <div class="stroke-steps-header">🧭 ลำดับและทิศทางการเขียน (${total} ขีด · แตะแต่ละขีดเพื่อดูแอนิเมชัน):</div>
      <div class="stroke-steps-strip">${cards}</div>
    `;

    stepsHost.querySelectorAll('[data-stroke-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.strokeStep);
        if (activeWriter && typeof activeWriter.animateStroke === 'function') {
          activeWriter.showOutline();
          activeWriter.animateStroke(idx);
        }
        const statusEl = document.getElementById('stroke-writer-status');
        if (statusEl && activeCharData && activeCharData.medians) {
          statusEl.textContent = `ขีดที่ ${idx + 1}/${total}: ${directionNameTh(activeCharData.medians[idx])}`;
        }
      });
    });
  }

  // Render numbered start-point guide overlay right on top of the main writing box
  function renderMainGuideOverlay(overlayEl, charData) {
    if (!overlayEl || !charData || !charData.medians) return;
    const markers = charData.medians.map((med, i) => {
      if (!med || !med.length) return '';
      const start = toSvgPt(med[0]);
      const next = toSvgPt(med[Math.min(1, med.length - 1)]);
      const angle = (Math.atan2(next[1] - start[1], next[0] - start[0]) * 180) / Math.PI;
      return `
        <g opacity="0.88">
          <g transform="translate(${Math.round(start[0])},${Math.round(start[1])}) rotate(${Math.round(angle)})">
            <line x1="0" y1="0" x2="115" y2="0" stroke="#F2A93B" stroke-width="20" stroke-linecap="round"/>
            <polygon points="140,0 92,-24 102,0 92,24" fill="#F2A93B"/>
          </g>
          <circle cx="${Math.round(start[0])}" cy="${Math.round(start[1])}" r="44" fill="#E5483A" stroke="#FFFFFF" stroke-width="12"/>
          <text x="${Math.round(start[0])}" y="${Math.round(start[1]) + 18}" text-anchor="middle" font-size="56" font-weight="900" fill="#FFFFFF" font-family="sans-serif">${i + 1}</text>
        </g>
      `;
    }).join('');

    overlayEl.innerHTML = `<svg viewBox="0 0 1024 1024" width="192" height="192" style="pointer-events:none;">${markers}</svg>`;
  }

  function initFallbackCanvas(container, ch) {
    container.innerHTML = `
      <div class="trace-canvas-wrap">
        <div class="trace-grid"></div>
        <div class="trace-ghost">${ch}</div>
        <canvas class="trace-canvas" id="fallback-trace-canvas" width="220" height="220"></canvas>
      </div>
    `;
    const canvas = container.querySelector('#fallback-trace-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 11;
    ctx.strokeStyle = '#1E2430';

    let drawing = false;
    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height)
      };
    }

    const clear=document.createElement('button');
    clear.className='btn btn-soft btn-sm'; clear.textContent='ล้างกระดาน';clear.dataset.action='clear-pad';
    clear.onclick=()=>ctx.clearRect(0,0,canvas.width,canvas.height);
    container.append(clear);
    canvas.addEventListener('pointerdown', (e) => {
      canvas.dataset.drawing='yes';
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const stop = () => { drawing = false; };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
  }

  function mount(containerId, char, opts = {}) {
    destroy();
    const container = document.getElementById(containerId);
    if (!container || !char) return false;
    activeContainer = container;

    const statusEl = opts.statusElId ? document.getElementById(opts.statusElId) : null;
    const setStatus = (msg) => { if (statusEl) statusEl.textContent = msg; };

    if (typeof global.HanziWriter === 'undefined') {
      initFallbackCanvas(container, char);
      const pad=container.querySelector('canvas');
      const offline=()=>setStatus('กระดานฝึกเขียนอิสระ · ไม่มีการตรวจขีดเมื่อโหลดข้อมูลไม่ได้');
      offline();
      if(navigator.onLine!==false){
        setStatus('กำลังโหลดลำดับขีด ระหว่างนี้ลองเขียนได้เลย');
        fetchWriter().then(()=>{
          if(container!==activeContainer||!container.isConnected)return;
          if(!pad.dataset.drawing)mount(containerId,char,opts);
          else setStatus('กำลังฝึกอิสระ · ปิดแล้วเปิดกระดานอีกครั้งเพื่อดูลำดับขีด');
        }).catch(offline);
      }
      return false;
    }

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;">
        <div class="hw-box">
          <div class="trace-grid"></div>
          <div id="hw-svg-target" class="hw-svg-target"></div>
          <div id="hw-direction-overlay" class="hw-direction-overlay"></div>
        </div>
        <div id="hw-steps-host" class="hw-steps-host"></div>
      </div>
    `;

    try {
      let dataHandled = false;
      const handleCharData = (data) => {
        if (container!==activeContainer || !container.isConnected || dataHandled || !data || !data.strokes) return;
        dataHandled = true;
        activeCharData = data;
        renderMainGuideOverlay(document.getElementById('hw-direction-overlay'), data);
        renderStepDiagrams(document.getElementById('hw-steps-host'), data);
        setStatus(`ทั้งหมด ${data.strokes.length} ขีด · จุดเลขแดงคือจุดเริ่มต้น ลูกศรเหลืองคือทิศทางการลาก`);
        setTimeout(() => {
          if (activeWriter && activeContainer===container) {
            const ov = document.getElementById('hw-direction-overlay');
            if (ov) ov.style.opacity = '0.25';
            activeWriter.animateCharacter({
              onComplete: () => {
                if (ov) ov.style.opacity = '1';
              }
            });
          }
        }, 260);
      };

      activeWriter = global.HanziWriter.create('hw-svg-target', char, {
        width: 216,
        height: 216,
        padding: 12,
        showOutline: true,
        showCharacter: true,
        strokeAnimationSpeed: 1.0,
        delayBetweenStrokes: 300,
        strokeColor: '#1E2430',
        radicalColor: '#E5483A',
        outlineColor: '#DDD2C2',
        drawingColor: '#E5483A',
        drawingWidth: 22,
        highlightColor: '#1E8A72',
        showHintAfterMisses: 1,
        highlightOnComplete: true,
        onLoadCharDataSuccess: handleCharData,
        onLoadCharDataError: () => {
          if(activeContainer!==container)return;
          activeWriter=null;
          initFallbackCanvas(container, char);
          setStatus('ใช้กระดานฝึกเขียนอิสระ (โหลดข้อมูลลำดับขีดไม่สำเร็จ)');
        }
      });

      if (typeof global.HanziWriter.loadCharacterData === 'function') {
        Promise.resolve(global.HanziWriter.loadCharacterData(char))
          .then(handleCharData)
          .catch(() => {});
      }

      return true;
    } catch (_) {
      initFallbackCanvas(container, char);
      setStatus('โหมดกระดานฝึกเขียนออฟไลน์');
      return false;
    }
  }

  function animate(statusElId) {
    const statusEl = statusElId ? document.getElementById(statusElId) : null;
    if (!activeWriter) return;
    const ov = document.getElementById('hw-direction-overlay');
    if (ov) ov.style.opacity = '0.2';
    if (statusEl) statusEl.textContent = 'กำลังเล่นแอนิเมชันลำดับขีด 1 → จบ...';
    activeWriter.showCharacter();
    activeWriter.animateCharacter({
      onComplete: () => {
        if (ov) ov.style.opacity = '1';
        if (statusEl) statusEl.textContent = 'แสดงครบทุกขีดแล้ว! กด "ฝึกเขียนตรวจขีดจริง" เพื่อลองลากตามลำดับได้เลย';
      }
    });
  }

  function startQuiz(setStatusFn, onComplete) {
    if (!activeWriter) return;
    const ov = document.getElementById('hw-direction-overlay');
    if (ov) ov.style.opacity = '0.32';

    const setStatus = typeof setStatusFn === 'function'
      ? setStatusFn
      : (msg) => {
          const el = setStatusFn ? document.getElementById(setStatusFn) : null;
          if (el) el.textContent = msg;
        };

    const firstDir = activeCharData && activeCharData.medians ? directionNameTh(activeCharData.medians[0]) : '';
    setStatus(`เริ่มลากขีดที่ 1: ${firstDir || 'ลากตามจุดเลข 1'} (ผิด 1 ครั้งจะมีแสงสีเขียวบอกทิศทางให้!)`);

    activeWriter.quiz({
      onMistake: (strokeData) => {
        if (global.ZileAudio) global.ZileAudio.playSfx('wrong');
        const dir = activeCharData && activeCharData.medians ? directionNameTh(activeCharData.medians[strokeData.strokeNum]) : '';
        setStatus(`ขีดที่ ${strokeData.strokeNum + 1} ยังไม่ตรงลำดับ/ทิศทาง (${dir}) — ดูแสงสีเขียวแล้วลากตามเลยครับ!`);
      },
      onCorrectStroke: (strokeData) => {
        if (global.ZileAudio) global.ZileAudio.playSfx('tap');
        const remain = strokeData.strokesRemaining;
        const nextIdx = strokeData.strokeNum + 1;
        const nextDir = activeCharData && activeCharData.medians && activeCharData.medians[nextIdx]
          ? ` (${directionNameTh(activeCharData.medians[nextIdx])})`
          : '';
        setStatus(remain > 0 ? `เยี่ยมมาก! ต่อไปขีดที่ ${nextIdx + 1}${nextDir}` : 'ครบทุกขีดแล้ว!');
      },
      onComplete: (summaryData) => {
        if (ov) ov.style.opacity = '0';
        if (global.ZileAudio) global.ZileAudio.playSfx('correct');
        const mistakes = summaryData.totalMistakes || 0;
        if (global.ZileFX) global.ZileFX.sparkle(undefined, undefined, { count: mistakes === 0 ? 28 : 16 });
        setStatus(mistakes === 0 ? '🎉 เป๊ะ 100%! เขียนถูกลำดับและทิศทางทุกขีดโดยไม่ผิดเลย!' : `🎉 เขียนครบทุกขีดแล้ว! (พลาด ${mistakes} ครั้ง)`);
        if (typeof onComplete === 'function') onComplete(summaryData);
      }
    });
  }

  global.ZileStrokeWriter = {
    extractHanziChars,
    mount,
    animate,
    startQuiz,
    destroy,
    isAvailable: () => typeof global.HanziWriter !== 'undefined'
  };
})(window);
