// Mandarin speech playback, device fallback, tone contours and sound effects.
(function (global) {
  'use strict';

  let audioCtx = null;
  let voices = [];
  let selectedVoiceName = '';
  let audioSourcePref = 'auto'; // 'auto' | 'google' | 'youdao' | 'browser'
  let sfxEnabled = true;
  let defaultRate = 0.95;
  let currentAudioEl = null;
  let generation=0, quiet=false, cancelTimeout=0;
  function failed(options){
    if(options.gen!==generation)return false;
    notifySpeaking(false);
    document.dispatchEvent(new CustomEvent('zile-audio-error'));
    if(options.onError) options.onError();
    return false;
  }
  let speakingCallbacks = new Set();

  function getAudioCtx() {
    if (!audioCtx && (global.AudioContext || global.webkitAudioContext)) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function rankVoice(v) {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    let score = 0;

    if (lang === 'zh-cn' || lang === 'zh_cn') score += 100;
    else if (lang.startsWith('zh-hans') || lang.startsWith('cmn')) score += 90;
    else if (lang.startsWith('zh')) score += 50;
    else return -1;

    if (name.includes('xiaoxiao')) score += 60;
    if (name.includes('natural') || name.includes('neural')) score += 50;
    if (name.includes('google') && name.includes('普通话')) score += 48;
    if (name.includes('yunxi') || name.includes('xiaoyi')) score += 45;
    if (name.includes('tingting') || name.includes('ting-ting')) score += 44;
    if (name.includes('huihui') || name.includes('yaoyao') || name.includes('kangkang')) score += 30;
    if (name.includes('cantonese') || /hk|yue|mo$/.test(lang)) return -1;
    if (lang.includes('tw')) score -= 15;

    return score;
  }

  function loadVoices() {
    if (!('speechSynthesis' in global)) return [];
    const all = global.speechSynthesis.getVoices() || [];
    voices = all
      .map((v) => ({ voice: v, score: rankVoice(v) }))
      .filter((x) => x.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.voice);
    return voices;
  }

  if ('speechSynthesis' in global) {
    loadVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = () => {
        loadVoices();
        document.dispatchEvent(new CustomEvent('zile-voices-ready', { detail: voices }));
      };
    }
  }

  function pickVoice() {
    if (!voices.length) loadVoices();
    if (selectedVoiceName) {
      const exact = voices.find((v) => v.name === selectedVoiceName);
      if (exact) return exact;
    }
    return voices[0] || null;
  }

  function notifySpeaking(active) {
    speakingCallbacks.forEach((cb) => {
      try { cb(active); } catch (_) {}
    });
  }

  function stopCurrent() {
    generation++;clearTimeout(cancelTimeout);
    if (currentAudioEl) {
      try {
        currentAudioEl.onended = currentAudioEl.onplaying = currentAudioEl.onerror = null;
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
        currentAudioEl.src = '';
      } catch (_) {}
      currentAudioEl = null;
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
    notifySpeaking(false);
  }

  function buildOnlineUrls(text) {
    const q = encodeURIComponent(text);
    const youdaoUrl = `https://dict.youdao.com/dictvoice?audio=${q}&le=zh`;
    const googleUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=${q}`;
    if (audioSourcePref === 'google') return [googleUrl, youdaoUrl];
    if (audioSourcePref === 'youdao') return [youdaoUrl, googleUrl];
    return [youdaoUrl, googleUrl];
  }

  function speakViaBrowserTTS(text, options = {}) {
    if (options.gen!==generation) return false;
    if (!('speechSynthesis' in global) || !pickVoice()) return failed(options);
    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang || 'zh-CN';
    } else {
      utter.lang = 'zh-CN';
    }

    const isSlow = Boolean(options.slow);
    utter.rate = options.rate || (isSlow ? 0.6 : defaultRate);
    utter.pitch = 1.0;
    utter.volume = 1.0;

    let ended=false;
    const end=ok=>{
      if(ended || options.gen!==generation)return;
      ended=true;clearTimeout(cancelTimeout);
      if(!ok)return failed(options);
      notifySpeaking(false);
      if(options.onEnd)options.onEnd();
    };
    cancelTimeout=setTimeout(()=>end(false),4500);
    utter.onstart=()=>{if(options.gen!==generation)return;clearTimeout(cancelTimeout);notifySpeaking(true);};
    utter.onend=()=>end(true);
    utter.onerror=()=>end(false);
    try{global.speechSynthesis.speak(utter);return true;}catch(e){return end(false);}
  }

  function playUrlChain(urls, idx, text, options) {
    if (options.gen!==generation)return;
    if (idx >= urls.length) {
      // All online MP3 endpoints failed -> fall back gracefully to local browser speechSynthesis
      speakViaBrowserTTS(text, options);
      return;
    }

    const audio = new Audio();
    audio.preload = 'auto';
    try { audio.referrerPolicy = 'no-referrer'; } catch (_) {}
    audio.src = urls[idx];

    const isSlow = Boolean(options.slow);
    const rate = options.rate || (isSlow ? 0.68 : Math.min(1.25, Math.max(0.7, defaultRate)));
    audio.playbackRate = rate;
    audio.preservesPitch = true;
    currentAudioEl = audio;

    let settled = false;
    const timeoutId = setTimeout(() => {
      if (!settled && options.gen===generation) {
        settled = true;
        try { audio.pause(); audio.src = ''; } catch (_) {}
        playUrlChain(urls, idx + 1, text, options);
      }
    }, 3200);

    audio.onplaying = () => {
      clearTimeout(timeoutId);
      notifySpeaking(true);
    };

    audio.onended = () => {
      clearTimeout(timeoutId);
      if (settled || options.gen!==generation) return;
      settled = true;
      if (currentAudioEl === audio) currentAudioEl = null;
      notifySpeaking(false);
      if (typeof options.onEnd === 'function') options.onEnd();
    };

    audio.onerror = () => {
      clearTimeout(timeoutId);
      if (settled || options.gen!==generation) return;
      settled = true;
      if (currentAudioEl === audio) currentAudioEl = null;
      playUrlChain(urls, idx + 1, text, options);
    };

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        clearTimeout(timeoutId);
        if (settled || options.gen!==generation) return;
        settled = true;
        if (currentAudioEl === audio) currentAudioEl = null;
        playUrlChain(urls, idx + 1, text, options);
      });
    }
  }

  function speak(text, options = {}) {
    const clean = String(text || '').trim();
    if (!clean || quiet) return false;
    stopCurrent();

    options={...options,gen:generation};
    if (audioSourcePref === 'browser' || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      return speakViaBrowserTTS(clean, options);
    }

    // Use native Mandarin MP3 stream first so audio plays loudly and naturally on every PC/webview/mobile!
    const urls = buildOnlineUrls(clean);
    playUrlChain(urls, 0, clean, options);
    return true;
  }

  // Subtle pentatonic Web Audio SFX
  function playNote(freq, startOffset, duration, type = 'sine', gainVal = 0.14) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSfx(kind) {
    if (!sfxEnabled) return;
    try {
      switch (kind) {
        case 'tap':
          playNote(520, 0, 0.07, 'triangle', 0.07);
          break;
        case 'flip':
          playNote(440, 0, 0.06, 'sine', 0.06);
          playNote(587.33, 0.04, 0.08, 'sine', 0.07);
          break;
        case 'correct':
          playNote(523.25, 0, 0.14, 'triangle', 0.12);
          playNote(659.25, 0.08, 0.16, 'triangle', 0.12);
          playNote(783.99, 0.16, 0.25, 'sine', 0.11);
          break;
        case 'wrong':
          playNote(260, 0, 0.14, 'triangle', 0.1);
          playNote(215, 0.1, 0.2, 'triangle', 0.09);
          break;
        case 'combine':
          playNote(587.33, 0, 0.14, 'triangle', 0.11);
          playNote(659.25, 0.06, 0.14, 'triangle', 0.11);
          playNote(783.99, 0.12, 0.16, 'sine', 0.12);
          playNote(880.0, 0.18, 0.18, 'sine', 0.12);
          playNote(1174.66, 0.24, 0.35, 'sine', 0.11);
          break;
        case 'complete':
          playNote(523.25, 0, 0.16, 'triangle', 0.13);
          playNote(659.25, 0.1, 0.16, 'triangle', 0.13);
          playNote(783.99, 0.2, 0.18, 'triangle', 0.13);
          playNote(1046.5, 0.3, 0.45, 'sine', 0.15);
          break;
        default:
          break;
      }
    } catch (_) {}
  }

  function playToneContour(toneNum) {
    if(quiet)return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.04);

    if (toneNum === 1) {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.linearRampToValueAtTime(440, now + 0.48);
      gain.gain.setValueAtTime(0.14, now + 0.42);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    } else if (toneNum === 2) {
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.exponentialRampToValueAtTime(465, now + 0.46);
      gain.gain.setValueAtTime(0.14, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    } else if (toneNum === 3) {
      osc.frequency.setValueAtTime(290, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.24);
      osc.frequency.exponentialRampToValueAtTime(360, now + 0.55);
      gain.gain.setValueAtTime(0.14, now + 0.48);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
    } else if (toneNum === 4) {
      osc.frequency.setValueAtTime(470, now);
      osc.frequency.exponentialRampToValueAtTime(215, now + 0.34);
      gain.gain.setValueAtTime(0.14, now + 0.28);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    } else {
      osc.frequency.setValueAtTime(330, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.65);
  }

  global.ZileAudio = {
    speak,
    stop: stopCurrent,
    playSfx,
    playToneContour,
    getVoices: () => (voices.length ? voices : loadVoices()),
    hasChineseVoice: () => Boolean(pickVoice()),
    setQuiet(value){ quiet=!!value; if(quiet)stopCurrent(); },
    setVoice: (name) => { selectedVoiceName = name || ''; },
    setSource: (src) => { audioSourcePref = src || 'auto'; },
    setSfxEnabled: (enabled) => { sfxEnabled = Boolean(enabled); },
    setDefaultRate: (rate) => { defaultRate = Number(rate) || 0.95; },
    onSpeakingChange: (cb) => {
      speakingCallbacks.add(cb);
      return () => speakingCallbacks.delete(cb);
    }
  };
})(window);
