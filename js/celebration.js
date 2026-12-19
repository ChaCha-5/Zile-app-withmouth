// ZìLè v2.5 · Celebration Micro-Effects Engine (Canvas Fireworks & Sparkles)
// Zero-idle-CPU, dark-mode-aware, respects prefers-reduced-motion & Settings toggle.
(function (global) {
  'use strict';

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let rockets = [];
  let particles = [];
  let launchTimers = [];
  let lastTime = 0;

  const LIGHT_PALETTE = ['#E5483A', '#F2A93B', '#1E8A72', '#F07167', '#2B72C4', '#FFB703'];
  const DARK_PALETTE = ['#FF9786', '#F6BE70', '#70D5B6', '#F4A261', '#92C7FF', '#FFD166'];

  function isDark() {
    return document.documentElement.dataset.theme === 'dark';
  }

  function isReducedMotion() {
    try {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (_) {
      return false;
    }
  }

  function isEnabled() {
    if (isReducedMotion()) return false;
    try {
      const st = global.ZileStore && global.ZileStore.getState();
      if (st && st.settings && st.settings.celebrationFx === false) return false;
    } catch (_) {}
    return true;
  }

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'zile-fx-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:260;';
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      window.addEventListener('resize', resizeCanvas, { passive: true });
    }
    resizeCanvas();
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth || 800;
    const h = window.innerHeight || 600;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function pickPalette() {
    return isDark() ? DARK_PALETTE : LIGHT_PALETTE;
  }

  function spawnBurst(cx, cy, count, speedScale, isStarHeavy) {
    const pal = pickPalette();
    const baseColor = pal[Math.floor(Math.random() * pal.length)];
    const accentColor = pal[Math.floor(Math.random() * pal.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
      const speed = (1.6 + Math.random() * 4.4) * speedScale;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isStarHeavy ? 0.6 : 0.35),
        size: isStarHeavy ? (2.6 + Math.random() * 2.8) : (2.1 + Math.random() * 2.4),
        color: i % 3 === 0 ? accentColor : i % 5 === 0 ? pal[Math.floor(Math.random() * pal.length)] : baseColor,
        alpha: 1,
        decay: (isStarHeavy ? 0.022 : 0.014) + Math.random() * 0.011,
        gravity: isStarHeavy ? 0.06 : 0.085,
        drag: 0.965,
        shape: (isStarHeavy || i % 3 === 0) ? 'star' : 'dot',
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.22,
        twinkle: Math.random() * Math.PI * 2
      });
    }
  }

  function drawStar(c, x, y, r, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const b = a + Math.PI / 4;
      const ox = Math.cos(a) * r * 1.45;
      const oy = Math.sin(a) * r * 1.45;
      const ix = Math.cos(b) * r * 0.45;
      const iy = Math.sin(b) * r * 0.45;
      if (i === 0) c.moveTo(ox, oy);
      else c.lineTo(ox, oy);
      c.lineTo(ix, iy);
    }
    c.closePath();
    c.fill();
    c.restore();
  }

  function startLoop() {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    if (!ctx || !canvas) { rafId = null; return; }
    const dt = Math.min(2.2, (now - lastTime) / 16.67 || 1);
    lastTime = now;

    const w = window.innerWidth || 800;
    const h = window.innerHeight || 600;
    ctx.clearRect(0, 0, w, h);

    // Update rising firework rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const rk = rockets[i];
      rk.trail.push({ x: rk.x, y: rk.y });
      if (rk.trail.length > 7) rk.trail.shift();

      rk.x += rk.vx * dt;
      rk.y += rk.vy * dt;
      rk.vy += 0.14 * dt;

      // Draw glowing tail
      for (let t = 0; t < rk.trail.length; t++) {
        const pt = rk.trail[t];
        const frac = (t + 1) / rk.trail.length;
        ctx.globalAlpha = frac * 0.65;
        ctx.fillStyle = rk.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.5 + frac * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (rk.y <= rk.targetY || rk.vy >= -0.8) {
        spawnBurst(rk.x, rk.y, rk.burstCount, 1.05, false);
        rockets.splice(i, 1);
      }
    }

    // Update sparkling particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= Math.pow(p.drag, dt);
      p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.alpha -= p.decay * dt;
      p.rot += p.vRot * dt;
      p.twinkle += 0.3 * dt;

      if (p.alpha <= 0.02) {
        particles.splice(i, 1);
        continue;
      }

      const flicker = 0.78 + 0.22 * Math.sin(p.twinkle);
      ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * flicker * (isDark() ? 0.88 : 0.96)));
      ctx.fillStyle = p.color;

      if (p.shape === 'star') {
        drawStar(ctx, p.x, p.y, p.size, p.rot);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;

    if (rockets.length > 0 || particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, w, h);
      rafId = null;
    }
  }

  // Public: Gentle mini-sparkle for small everyday wins (correct answer, stroke complete, starring)
  function sparkle(x, y, opts = {}) {
    if (!opts.force && !isEnabled()) return false;
    ensureCanvas();
    const w = window.innerWidth || 800;
    const h = window.innerHeight || 600;
    const cx = typeof x === 'number' && Number.isFinite(x) ? x : w * 0.5;
    const cy = typeof y === 'number' && Number.isFinite(y) ? y : h * 0.36;
    spawnBurst(cx, cy, opts.count || 18, opts.speed || 0.78, true);
    startLoop();
    return true;
  }

  // Public: Festive fireworks launcher for milestones (level pass, lab discovery, story done, daily goal)
  function fireworks(bursts = 3, opts = {}) {
    if (!opts.force && !isEnabled()) return false;
    ensureCanvas();
    const pal = pickPalette();
    const w = window.innerWidth || 800;
    const h = window.innerHeight || 600;
    const total = Math.max(1, Math.min(7, bursts));

    for (let i = 0; i < total; i++) {
      const t = setTimeout(() => {
        const lane = total === 1 ? 0.5 : (0.18 + (0.64 * i) / (total - 1)) + (Math.random() - 0.5) * 0.08;
        const startX = Math.max(48, Math.min(w - 48, w * lane));
        const targetY = h * (0.20 + Math.random() * 0.22);
        const startY = h * 0.92;
        const travel = startY - targetY;
        const vy = -Math.sqrt(Math.max(120, 2 * 0.14 * travel));

        rockets.push({
          x: startX,
          y: startY,
          vx: (Math.random() - 0.5) * 1.4,
          vy,
          targetY,
          color: pal[i % pal.length],
          burstCount: opts.density || 32,
          trail: []
        });
        startLoop();
      }, i * 240);
      launchTimers.push(t);
    }
    return true;
  }

  function clear() {
    launchTimers.forEach((t) => clearTimeout(t));
    launchTimers = [];
    rockets = [];
    particles = [];
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (ctx && canvas) {
      ctx.clearRect(0, 0, window.innerWidth || 800, window.innerHeight || 600);
    }
  }

  global.ZileFX = {
    sparkle,
    fireworks,
    clear,
    isEnabled
  };
})(window);
