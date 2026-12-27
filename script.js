(() => {
  'use strict';

  /* ---------- helpers ---------- */
  const svgNS = 'http://www.w3.org/2000/svg';
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const sign = () => (Math.random() < 0.5 ? -1 : 1);

  const VIEWBOXES = {
    'sym-heart': '0 0 32 30',
    'sym-petal': '0 0 32 46',
    'sym-sparkle': '0 0 32 32',
    'sym-rose': '0 0 64 64',
    'sym-rose-blush': '0 0 64 64',
    'sym-blossom': '0 0 64 64',
    'sym-daisy': '0 0 64 64',
    'sym-leaf': '0 0 40 24',
  };

  function makeIcon(symbolId) {
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', VIEWBOXES[symbolId] || '0 0 32 32');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(svgNS, 'use');
    use.setAttribute('href', '#' + symbolId);
    svg.appendChild(use);
    return svg;
  }

  function weightedPicker(defs) {
    const total = defs.reduce((sum, d) => sum + d.weight, 0);
    return () => {
      let r = Math.random() * total;
      for (const d of defs) {
        r -= d.weight;
        if (r <= 0) return d;
      }
      return defs[defs.length - 1];
    };
  }

  /* ---------- palette ---------- */
  const PETAL_COLORS = ['#e8899a', '#f2b3be', '#d9647c', '#f8d4d2', '#c94563', '#f4c7c0'];
  const HEART_COLORS = ['#d63f5c', '#e5657d', '#b02444', '#f19aa7', '#c39b5c', '#e8c07d'];
  const BLOSSOM_COLORS = ['#fff8f2', '#fbe7e4', '#f3cfd2', '#f9e0d3'];
  const DAISY_COLORS = ['#cdb0d6', '#f3b8a6', '#f6e4d8', '#e8a7b9'];
  const SPARKLE_COLORS = ['#dcb675', '#f2d59f', '#fff4dc', '#e9c98e'];
  const LEAF_COLORS = ['#9aab8e', '#b3c0a4', '#84977c'];
  const STAR_COLORS = ['#d9b26d', '#e6c68b', '#c9a2a6', '#e8b7a6'];

  /* ---------- particle catalogue ---------- */
  const BURST_TYPES = [
    { id: 'sym-petal', weight: 24, colors: PETAL_COLORS, size: [17, 32], spin: 540, grav: [90, 230], dur: [1500, 2400] },
    { id: 'sym-heart', weight: 21, colors: HEART_COLORS, size: [15, 30], spin: 140, grav: [30, 140], dur: [1500, 2500] },
    { id: 'sym-rose', weight: 13, colors: [null], size: [26, 42], spin: 200, grav: [60, 180], dur: [1500, 2400] },
    { id: 'sym-rose-blush', weight: 10, colors: [null], size: [22, 38], spin: 200, grav: [60, 180], dur: [1500, 2400] },
    { id: 'sym-blossom', weight: 12, colors: BLOSSOM_COLORS, size: [20, 34], spin: 160, grav: [50, 160], dur: [1500, 2400] },
    { id: 'sym-daisy', weight: 8, colors: DAISY_COLORS, size: [20, 32], spin: 160, grav: [50, 160], dur: [1500, 2400] },
    { id: 'sym-sparkle', weight: 8, colors: SPARKLE_COLORS, size: [10, 19], spin: 90, grav: [-30, 40], dur: [850, 1500] },
    { id: 'sym-leaf', weight: 4, colors: LEAF_COLORS, size: [16, 26], spin: 220, grav: [70, 170], dur: [1500, 2400] },
  ];
  const pickBurstType = weightedPicker(BURST_TYPES);

  const SHOWER_TYPES = [
    { id: 'sym-petal', weight: 50, colors: PETAL_COLORS, size: [16, 30] },
    { id: 'sym-heart', weight: 22, colors: HEART_COLORS, size: [12, 22] },
    { id: 'sym-blossom', weight: 16, colors: BLOSSOM_COLORS, size: [16, 28] },
    { id: 'sym-sparkle', weight: 12, colors: SPARKLE_COLORS, size: [8, 14] },
  ];
  const pickShowerType = weightedPicker(SHOWER_TYPES);

  const AMBIENT_TYPES = [
    { id: 'sym-petal', weight: 38, colors: PETAL_COLORS, size: [14, 28], dur: [18, 32], o: [0.38, 0.7] },
    { id: 'sym-heart', weight: 22, colors: HEART_COLORS, size: [11, 20], dur: [19, 30], o: [0.36, 0.64] },
    { id: 'sym-blossom', weight: 16, colors: BLOSSOM_COLORS, size: [16, 28], dur: [20, 34], o: [0.36, 0.62] },
    { id: 'sym-rose-blush', weight: 10, colors: [null], size: [18, 30], dur: [22, 36], o: [0.3, 0.55] },
    { id: 'sym-sparkle', weight: 14, colors: SPARKLE_COLORS, size: [7, 13], dur: [14, 24], o: [0.4, 0.7] },
  ];
  const pickAmbientType = weightedPicker(AMBIENT_TYPES);

  const FRONT_TYPES = [
    { id: 'sym-petal', weight: 55, colors: PETAL_COLORS, size: [11, 19], dur: [15, 25], o: [0.5, 0.74] },
    { id: 'sym-heart', weight: 45, colors: HEART_COLORS, size: [9, 15], dur: [16, 26], o: [0.45, 0.68] },
  ];
  const pickFrontType = weightedPicker(FRONT_TYPES);

  /* ---------- elements ---------- */
  const btn = document.getElementById('loveBtn');
  const heartSvg = btn.querySelector('.heart-svg');
  const hero = document.querySelector('.hero');
  const letterScene = document.getElementById('letterScene');
  const letterEl = document.getElementById('letter');
  const orbitA = document.querySelector('.orbit--a');
  const orbitB = document.querySelector('.orbit--b');
  const backBtn = document.getElementById('backBtn');
  const sky = document.getElementById('sky');
  const topbarNote = document.getElementById('topbarNote');
  const loveStatus = document.getElementById('loveStatus');
  const ambient = document.getElementById('ambient');
  const ambientFront = document.getElementById('ambientFront');
  const fxLayer = document.getElementById('fxLayer');
  const music = document.getElementById('loveMusic');
  const musicBtn = document.getElementById('musicBtn');

  /* ---------- motion preference ---------- */
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = motionQuery.matches;

  /* ---------- ambient drifting petals & hearts ---------- */
  let ambientBuilt = false;

  function createFloat(layer, def, front) {
    const el = document.createElement('span');
    el.className = 'float';
    const size = rand(def.size[0], def.size[1]);
    const dur = rand(def.dur[0], def.dur[1]);
    const sway = sign() * rand(30, front ? 70 : 95);

    el.style.setProperty('--x', rand(2, 96).toFixed(1) + '%');
    el.style.setProperty('--s', size.toFixed(1) + 'px');
    if (def.colors && def.colors[0] !== null) el.style.setProperty('--c', pick(def.colors));
    el.style.setProperty('--o', rand(def.o[0], def.o[1]).toFixed(2));
    el.style.setProperty('--dur', dur.toFixed(1) + 's');
    el.style.setProperty('--delay', (-rand(0, dur)).toFixed(1) + 's');
    el.style.setProperty('--sway', sway.toFixed(0) + 'px');
    el.style.setProperty('--r1', rand(-80, 80).toFixed(0) + 'deg');
    el.style.setProperty('--r2', (sign() * rand(70, 170)).toFixed(0) + 'deg');
    el.appendChild(makeIcon(def.id));
    layer.appendChild(el);
  }

  function buildAmbient() {
    if (ambientBuilt || reduceMotion) return;
    ambientBuilt = true;
    const narrow = window.innerWidth < 680;
    const backCount = narrow ? 9 : 16;
    const frontCount = narrow ? 2 : 4;

    for (let i = 0; i < backCount; i++) createFloat(ambient, pickAmbientType(), false);
    for (let i = 0; i < frontCount; i++) createFloat(ambientFront, pickFrontType(), true);
  }

  function clearAmbient() {
    ambient.replaceChildren();
    ambientFront.replaceChildren();
    ambientBuilt = false;
  }

  /* ---------- burst particles ---------- */
  let activeParticles = 0;
  const MAX_PARTICLES = 260;
  let lastShower = -Infinity;

  function removeLater(el, anim) {
    const cleanup = () => {
      el.remove();
      activeParticles = Math.max(0, activeParticles - 1);
    };
    anim.onfinish = cleanup;
    anim.oncancel = cleanup;
  }

  function spawnParticle(cx, cy, type) {
    if (activeParticles >= MAX_PARTICLES) return;
    const compact = window.innerWidth < 640;
    const size = rand(type.size[0], type.size[1]) * (compact ? 0.9 : 1);
    const angle = rand(0, Math.PI * 2);
    const dist = rand(120, compact ? 250 : 340) * (0.86 + (size / 46) * 0.28);
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    const drop = rand(type.grav[0], type.grav[1]);
    const driftX = rand(-28, 28);
    const rot = sign() * rand(0.45, 1) * type.spin;

    const el = document.createElement('span');
    el.className = 'particle';
    el.style.left = (cx + rand(-10, 10)).toFixed(1) + 'px';
    el.style.top = (cy + rand(-8, 8)).toFixed(1) + 'px';
    el.style.width = size.toFixed(1) + 'px';
    el.style.height = size.toFixed(1) + 'px';
    if (type.colors && type.colors[0] !== null) el.style.setProperty('--c', pick(type.colors));
    el.appendChild(makeIcon(type.id));
    fxLayer.appendChild(el);
    activeParticles++;

    const lift = rand(8, 26);
    const mx = dx * 0.78;
    const my = dy * 0.78 - lift;

    const frames = [
      {
        transform: 'translate(-50%, -50%) translate(0px, 0px) rotate(0deg) scale(0.4)',
        opacity: 0,
        easing: 'cubic-bezier(0.12, 0.72, 0.3, 1)',
      },
      {
        transform: `translate(-50%, -50%) translate(${(mx * 0.42).toFixed(1)}px, ${(my * 0.42).toFixed(1)}px) rotate(${(rot * 0.2).toFixed(1)}deg) scale(1.06)`,
        opacity: 1,
        offset: 0.2,
        easing: 'cubic-bezier(0.2, 0.6, 0.35, 1)',
      },
      {
        transform: `translate(-50%, -50%) translate(${mx.toFixed(1)}px, ${my.toFixed(1)}px) rotate(${(rot * 0.62).toFixed(1)}deg) scale(1)`,
        opacity: 1,
        offset: 0.5,
        easing: 'cubic-bezier(0.3, 0.1, 0.55, 1)',
      },
      {
        transform: `translate(-50%, -50%) translate(${(dx + driftX).toFixed(1)}px, ${(dy + drop).toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(0.86)`,
        opacity: 0,
      },
    ];

    const anim = el.animate(frames, {
      duration: rand(type.dur[0], type.dur[1]),
      delay: rand(0, 80),
      fill: 'both',
    });
    removeLater(el, anim);
  }

  function spawnShockwave(cx, cy, color, delay, duration) {
    const size = 84;
    const el = document.createElement('span');
    el.className = 'shockwave';
    el.style.left = cx.toFixed(1) + 'px';
    el.style.top = cy.toFixed(1) + 'px';
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.border = `1.5px solid ${color}`;
    fxLayer.appendChild(el);

    const anim = el.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.35)', opacity: 0.85 },
        { transform: 'translate(-50%, -50%) scale(5.4)', opacity: 0 },
      ],
      { duration, delay, easing: 'cubic-bezier(0.16, 0.72, 0.3, 1)', fill: 'both' }
    );
    const cleanup = () => el.remove();
    anim.onfinish = cleanup;
    anim.oncancel = cleanup;
  }

  function spawnShower(count) {
    const vh = window.innerHeight;

    for (let i = 0; i < count; i++) {
      if (activeParticles >= MAX_PARTICLES) break;
      const type = pickShowerType();
      const size = rand(type.size[0], type.size[1]);

      const el = document.createElement('span');
      el.className = 'shower';
      el.style.left = rand(-2, 102).toFixed(1) + '%';
      el.style.top = '-56px';
      el.style.width = size.toFixed(1) + 'px';
      el.style.height = size.toFixed(1) + 'px';
      if (type.colors && type.colors[0] !== null) el.style.setProperty('--c', pick(type.colors));
      el.appendChild(makeIcon(type.id));
      fxLayer.appendChild(el);
      activeParticles++;

      const drift = rand(-130, 130);
      const sway = sign() * rand(24, 70);
      const spin = sign() * rand(0.6, 1.4) * 360;
      const stops = [0, 0.1, 0.28, 0.48, 0.68, 0.87, 1];

      const frames = stops.map((p) => {
        const x = drift * p + Math.sin(p * Math.PI * 2.4) * sway;
        const y = p * (vh + 150);
        return {
          offset: p,
          transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(spin * p).toFixed(1)}deg)`,
          opacity: p === 0 || p === 1 ? 0 : 1,
        };
      });

      const anim = el.animate(frames, {
        duration: rand(3800, 5800),
        delay: rand(0, 260) + i * 14,
        easing: 'linear',
        fill: 'both',
      });
      removeLater(el, anim);
    }
  }

  function gentlePuff(cx, cy) {
    const types = [
      { id: 'sym-sparkle', colors: SPARKLE_COLORS, size: [12, 18] },
      { id: 'sym-heart', colors: HEART_COLORS, size: [13, 18] },
      { id: 'sym-petal', colors: PETAL_COLORS, size: [14, 20] },
    ];

    for (let i = 0; i < 6; i++) {
      const type = types[i % types.length];
      const size = rand(type.size[0], type.size[1]);
      const angle = rand(0, Math.PI * 2);
      const dist = rand(36, 72);
      const el = document.createElement('span');
      el.className = 'particle';
      el.style.left = cx.toFixed(1) + 'px';
      el.style.top = cy.toFixed(1) + 'px';
      el.style.width = size.toFixed(1) + 'px';
      el.style.height = size.toFixed(1) + 'px';
      el.style.setProperty('--c', pick(type.colors));
      el.appendChild(makeIcon(type.id));
      fxLayer.appendChild(el);
      activeParticles++;

      const anim = el.animate(
        [
          { transform: 'translate(-50%, -50%) translate(0px, 0px) scale(0.7)', opacity: 0 },
          { transform: `translate(-50%, -50%) translate(${(Math.cos(angle) * dist).toFixed(1)}px, ${(Math.sin(angle) * dist).toFixed(1)}px) scale(1)`, opacity: 0.9, offset: 0.45 },
          { transform: `translate(-50%, -50%) translate(${(Math.cos(angle) * dist * 1.25).toFixed(1)}px, ${(Math.sin(angle) * dist * 1.25 + 16).toFixed(1)}px) scale(0.85)`, opacity: 0 },
        ],
        { duration: 1100, delay: i * 30, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', fill: 'both' }
      );
      removeLater(el, anim);
    }
  }

  /* ---------- sky: twinkling sparkles + falling stars ---------- */

  let skyOn = false;
  let skyTimer = null;
  let skyFront = false;

  // Stars can live in the open margins behind the paper. When the letter nearly
  // fills the screen (phones, portrait tablets), let them glide across the front instead.
  function syncSkyLayer() {
    if (document.body.dataset.scene !== 'letter') {
      skyFront = false;
      sky.classList.remove('is-front');
      return;
    }
    const lr = letterEl.getBoundingClientRect();
    const sr = letterScene.getBoundingClientRect();
    const left = lr.left - sr.left;
    const right = sr.right - lr.right;
    const top = lr.top - sr.top;
    const bottom = sr.bottom - lr.bottom;
    skyFront = !(Math.max(left, right) >= 46 || bottom >= 64 || top >= 64);
    sky.classList.toggle('is-front', skyFront);
  }

  function startSkyMagic() {
    stopSkyMagic();
    syncSkyLayer();
    sky.replaceChildren();

    const compact = window.innerWidth < 680;
    const sparkCount = compact ? 6 : skyFront ? 8 : 11;

    for (let i = 0; i < sparkCount; i++) {
      const el = document.createElement('span');
      el.className = 'sky__spark';
      const size = rand(8, compact ? 12 : 16);
      el.style.left = rand(3, 97).toFixed(1) + '%';
      el.style.top = rand(3, 82).toFixed(1) + '%';
      el.style.setProperty('--s', size.toFixed(1) + 'px');
      el.style.setProperty('--c', pick(STAR_COLORS));
      el.style.setProperty('--td', rand(2.8, 5.6).toFixed(2) + 's');
      el.style.setProperty('--tdel', (-rand(0, 5.6)).toFixed(2) + 's');
      el.appendChild(makeIcon('sym-sparkle'));
      sky.appendChild(el);
    }

    if (reduceMotion) return;

    skyOn = true;
    skyTimer = setTimeout(shootLoop, 280);
  }

  function stopSkyMagic() {
    skyOn = false;
    if (skyTimer) {
      clearTimeout(skyTimer);
      skyTimer = null;
    }
    sky.querySelectorAll('.shooting-star').forEach((el) => el.remove());
  }

  function shootLoop() {
    if (!skyOn) return;
    const compact = window.innerWidth < 680;
    const pair = !skyFront && Math.random() < 0.3;
    spawnShootingStar(0);
    if (pair) spawnShootingStar(rand(140, 250));
    const wait = skyFront
      ? compact
        ? rand(1350, 2300)
        : rand(1100, 1900)
      : rand(750, 1450);
    skyTimer = setTimeout(shootLoop, wait);
  }

  function spawnShootingStar(delay) {
    const skyRect = sky.getBoundingClientRect();
    const w = skyRect.width || window.innerWidth;
    const h = skyRect.height || window.innerHeight;
    if (!w || !h || document.body.dataset.scene !== 'letter') return;

    const compact = window.innerWidth < 680;
    const viewTop = Math.max(0, -skyRect.top) + 14;
    const viewBottom = Math.min(h, window.innerHeight - skyRect.top) - 20;
    const baseMin = compact ? 66 : 96;
    const baseMax = compact ? 108 : 150;
    let angle;
    let len;
    let travel;
    let sx;
    let sy;

    if (skyFront) {
      // Narrow screens: the sky layer sits in front of the letter, so stars glide across the open page.
      const toLeft = Math.random() < 0.74;
      angle = toLeft ? rand(148, 159) : rand(21, 32);
      const a = (angle * Math.PI) / 180;
      len = Math.max(64, rand(baseMin, baseMax));
      const spanY = Math.max(120, viewBottom - viewTop);
      const maxDrop = toLeft ? spanY * rand(0.34, 0.52) : spanY * 0.45;
      const maxTravelY = maxDrop / Math.max(0.2, Math.abs(Math.sin(a)));
      travel = Math.min(w * rand(0.55, 0.92), Math.max(130, maxTravelY));
      sx = toLeft ? w * rand(0.56, 1.0) + rand(4, 22) : w * rand(0.02, 0.36);
      sy = rand(viewTop, Math.max(viewTop + 10, Math.min(viewBottom - 30, viewTop + spanY * 0.46)));
      const ey = sy + Math.sin(a) * travel;
      if (ey > viewBottom) travel = Math.max(90, (viewBottom - sy) / Math.max(0.2, Math.sin(a)));
    } else {
      const lr = letterEl.getBoundingClientRect();
      const left = Math.max(0, lr.left - skyRect.left);
      const right = Math.max(0, skyRect.right - lr.right);
      const top = Math.max(0, lr.top - skyRect.top);
      const bottom = Math.max(0, skyRect.bottom - lr.bottom);
      const lanes = [];

      if (right >= 110) lanes.push({ side: 'right', weight: right * 1.3, margin: right });
      else if (right >= 46) lanes.push({ side: 'right', weight: right * 0.45, margin: right });
      if (left >= 110) lanes.push({ side: 'left', weight: left * 1.3, margin: left });
      else if (left >= 46) lanes.push({ side: 'left', weight: left * 0.45, margin: left });

      // top & bottom lanes only count while that strip is inside the visible viewport
      const topVisible = top > 40 && top + 30 < viewBottom;
      const bottomVisible = bottom > 40 && h - bottom < viewBottom + 10;
      if (bottomVisible) lanes.push({ side: 'bottom', weight: bottom * 1.15, margin: bottom });
      if (topVisible && top >= 78) lanes.push({ side: 'top', weight: top * 0.85, margin: top });

      if (!lanes.length) {
        if (right >= left) lanes.push({ side: 'right', weight: 1, margin: right, soft: true });
        else lanes.push({ side: 'left', weight: 1, margin: left, soft: true });
      }

      let roll = Math.random() * lanes.reduce((sum, lane) => sum + lane.weight, 0);
      let lane = lanes[lanes.length - 1];
      for (const item of lanes) {
        roll -= item.weight;
        if (roll <= 0) {
          lane = item;
          break;
        }
      }

      if (lane.side === 'right' || lane.side === 'left') {
        const margin = Math.max(30, lane.margin);
        angle = rand(151, 159);
        const a = (angle * Math.PI) / 180;
        len = Math.min(rand(baseMin, baseMax), Math.max(56, margin * 0.95)) * (margin >= 110 ? 1.06 : 0.9);
        const spanY = Math.max(120, viewBottom - viewTop);
        const desired = rand(margin * 0.9, margin * 1.35) + rand(15, 45) + (lane.soft ? 50 : 0);
        travel = Math.max(100, Math.min(desired, (spanY / Math.sin(a)) * 1.5));
        if (Math.sin(a) * travel > spanY * 0.8) travel = (spanY * 0.8) / Math.sin(a);
        const drop = Math.sin(a) * travel;
        const yMin = Math.max(14, viewTop + 4);
        const yMax = Math.max(yMin + 8, viewBottom - drop);
        sy = rand(yMin, yMax);
        if (lane.side === 'right') {
          sx = w + rand(-6, 22);
        } else {
          sx = Math.min(margin + len * rand(0.18, 0.46), w - 4);
          travel = Math.max(90, Math.min(travel, sx + len * 0.55 + 18));
        }
      } else if (lane.side === 'bottom') {
        const gap = Math.max(26, lane.margin);
        angle = rand(158, 166);
        const a = (angle * Math.PI) / 180;
        const letterBottomRel = h - gap;
        sy = letterBottomRel + Math.max(6, gap * rand(0.1, 0.28));
        const maxDrop = Math.max(24, viewBottom - sy);
        const maxTravel = Math.max(80, maxDrop / Math.sin(a));
        travel = Math.min(w * rand(0.5, 0.8), maxTravel);
        travel = Math.max(90, travel);
        len = Math.min(rand(baseMin + 20, baseMax - 10), Math.max(52, travel * 0.58));
        sx = w * rand(0.8, 1.0) + 16;
      } else {
        const gap = Math.max(24, lane.margin);
        angle = rand(158, 166);
        const a = (angle * Math.PI) / 180;
        const yLow = Math.max(viewTop, gap * 0.14);
        const yHigh = Math.min(viewBottom - 20, gap * 0.46);
        if (yHigh - yLow < 12) return;
        sy = rand(yLow, yHigh);
        const maxDrop = gap - 8 - sy;
        if (maxDrop < 26) return;
        const maxTravel = maxDrop / Math.sin(a);
        travel = Math.min(w * rand(0.44, 0.72), maxTravel);
        if (travel < 84) return;
        len = Math.min(rand(baseMin, baseMax), travel * 0.6);
        sx = w * rand(0.62, 0.98) + 22;
      }
    }

    const el = document.createElement('span');
    el.className = 'shooting-star';
    el.style.width = Math.max(40, len).toFixed(0) + 'px';
    sky.appendChild(el);

    const rad = (angle * Math.PI) / 180;
    const ex = sx + Math.cos(rad) * travel;
    const ey = sy + Math.sin(rad) * travel;
    const start = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;
    const end = `translate(${ex.toFixed(1)}px, ${ey.toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;

    const anim = el.animate(
      [
        { transform: start, opacity: 0 },
        { opacity: 1, offset: 0.12 },
        { opacity: 0.95, offset: 0.7 },
        { transform: end, opacity: 0 },
      ],
      {
        duration: rand(760, 1180) * (compact ? 0.85 : 1),
        delay,
        easing: 'cubic-bezier(0.22, 0.45, 0.6, 1)',
        fill: 'both',
      }
    );
    const cleanup = () => el.remove();
    anim.onfinish = cleanup;
    anim.oncancel = cleanup;
  }

  /* ---------- orbiting flower rings, fitted around the letter ---------- */
  const orbitDefs = [
    {
      el: orbitA,
      phase: 0.6,
      period: 38000,
      dir: 1,
      padX: 42,
      padY: 26,
      padXc: -2,
      padYc: 22,
      items: [...orbitA.querySelectorAll('.orbit__item')].map((node) => ({
        node,
        base: (parseFloat(node.style.getPropertyValue('--a')) || 0) * (Math.PI / 180),
      })),
    },
    {
      el: orbitB,
      phase: 2.1,
      period: 56000,
      dir: -1,
      padX: 78,
      padY: 48,
      padXc: 14,
      padYc: 50,
      items: [...orbitB.querySelectorAll('.orbit__item')].map((node) => ({
        node,
        base: (parseFloat(node.style.getPropertyValue('--a')) || 0) * (Math.PI / 180),
      })),
    },
  ];

  let orbitFrame = 0;
  let orbitClock = 0;
  let orbitLast = 0;
  let orbitGeo = null;

  function measureOrbits() {
    const w = letterEl.offsetWidth;
    const h = letterEl.offsetHeight;
    if (!w || !h) return null;
    const compact = window.innerWidth < 680;
    const cx = letterEl.offsetLeft + w / 2;
    const cy = letterEl.offsetTop + h / 2;
    if (compact) {
      // phones: the two rings become a small spinning floral halo hovering above the paper
      return {
        cx,
        cy: -40,
        radii: [
          { rx: 26, ry: 26 },
          { rx: 44, ry: 44 },
        ],
      };
    }
    return {
      cx,
      cy,
      radii: orbitDefs.map((def) => ({ rx: w / 2 + def.padX, ry: h / 2 + def.padY })),
    };
  }

  function paintOrbits() {
    if (!orbitGeo) return;
    const { cx, cy, radii } = orbitGeo;
    orbitDefs.forEach((def, index) => {
      const { rx, ry } = radii[index];
      const theta = def.phase + def.dir * ((orbitClock / def.period) * Math.PI * 2);
      def.items.forEach((item) => {
        const a = theta + item.base;
        const x = cx + rx * Math.cos(a);
        const y = cy + ry * Math.sin(a);
        item.node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      });
    });
  }

  function layoutOrbits() {
    orbitGeo = measureOrbits();
    paintOrbits();
  }

  function startOrbits() {
    stopOrbits();
    orbitClock = 0;
    layoutOrbits();
    if (reduceMotion) return;
    orbitLast = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - orbitLast);
      orbitLast = now;
      orbitClock += dt;
      paintOrbits();
      orbitFrame = requestAnimationFrame(tick);
    };
    orbitFrame = requestAnimationFrame(tick);
  }

  function stopOrbits() {
    if (orbitFrame) {
      cancelAnimationFrame(orbitFrame);
      orbitFrame = 0;
    }
  }

  /* ---------- music for the love button ----------

     assets/music.mp3 (or .m4a / .ogg / .wav) starts the moment the heart is
     pressed, loops softly while the letter is open, and stops when returning
     to the heart. The top-bar toggle can pause/resume it. If the file is
     missing, everything stays silent and the toggle stays hidden. */
  const MUSIC_VOLUME = 0.55;
  let musicPlaying = false;
  let musicFadeTimer = 0;

  function clearMusicFade() {
    if (musicFadeTimer) {
      clearInterval(musicFadeTimer);
      musicFadeTimer = 0;
    }
  }

  function fadeMusicTo(target, ms, done) {
    if (!music) return;
    clearMusicFade();
    const startVol = music.volume;
    const startedAt = performance.now();
    const step = () => {
      const p = ms > 0 ? Math.min(1, (performance.now() - startedAt) / ms) : 1;
      const eased = p * (2 - p);
      music.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      if (p >= 1) {
        clearMusicFade();
        if (done) done();
      }
    };
    if (ms <= 0) {
      step();
      return;
    }
    musicFadeTimer = setInterval(step, 40);
    step();
  }

  function setMusicUI(playing) {
    if (!musicBtn) return;
    musicBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    musicBtn.title = playing ? 'Jeda musik' : 'Putar musik';
  }

  function onMusicStarted() {
    if (!music) return;
    if (!musicPlaying) {
      music.pause();
      try {
        music.currentTime = 0;
      } catch (error) {
        /* noop */
      }
      return;
    }
    if (musicBtn) musicBtn.hidden = false;
    fadeMusicTo(MUSIC_VOLUME, 1600);
  }

  function startMusic() {
    if (!music) return;
    if (musicPlaying && !music.paused) return;
    clearMusicFade();
    musicPlaying = true;
    setMusicUI(true);
    try {
      music.currentTime = 0;
    } catch (error) {
      /* metadata not ready yet; playback begins at 0 anyway */
    }
    music.volume = 0;
    let attempt;
    try {
      attempt = music.play();
    } catch (error) {
      attempt = Promise.reject(error);
    }
    if (attempt && typeof attempt.then === 'function') {
      attempt.then(onMusicStarted).catch(() => {
        if (!musicPlaying) return;
        musicPlaying = false;
        clearMusicFade();
        setMusicUI(false);
        if (musicBtn) musicBtn.hidden = true;
      });
    } else {
      onMusicStarted();
    }
  }

  function stopMusic() {
    if (!music) return;
    musicPlaying = false;
    clearMusicFade();
    setMusicUI(false);
    // the toggle only belongs to the open letter; hide it the moment we leave
    if (musicBtn) musicBtn.hidden = true;
    if (music.paused) {
      try {
        music.currentTime = 0;
      } catch (error) {
        /* noop */
      }
      return;
    }
    fadeMusicTo(0, 420, () => {
      if (musicPlaying) return;
      music.pause();
      try {
        music.currentTime = 0;
      } catch (error) {
        /* noop */
      }
    });
  }

  function toggleMusic() {
    // ignore clicks while the letter is opening/leaving so the track can't
    // restart itself on the way back to the hero
    if (!music || scene !== 'letter' || transitioning) return;
    if (musicPlaying) {
      musicPlaying = false;
      clearMusicFade();
      setMusicUI(false);
      music.pause();
      return;
    }
    musicPlaying = true;
    setMusicUI(true);
    let attempt;
    try {
      attempt = music.play();
    } catch (error) {
      attempt = Promise.reject(error);
    }
    if (attempt && typeof attempt.then === 'function') {
      attempt.then(() => fadeMusicTo(MUSIC_VOLUME, 600)).catch(() => {
        musicPlaying = false;
        setMusicUI(false);
      });
    } else {
      fadeMusicTo(MUSIC_VOLUME, 600);
    }
  }

  if (music && musicBtn) {
    musicBtn.addEventListener('click', toggleMusic);
    // unhide the toggle as soon as the track is confirmed playable
    // keep the toggle hidden on the hero until the song is actually playing
    // (or until the letter scene is open, so a paused track can be resumed)
    const revealMusicBtn = () => {
      if (!musicPlaying && document.body.dataset.scene !== 'letter') return;
      musicBtn.hidden = false;
    };
    music.addEventListener('canplay', revealMusicBtn);
    if (music.readyState >= 2) revealMusicBtn();
  }

  /* ---------- scene flow: hero -> letter -> hero ---------- */
  let scene = 'hero';
  let transitioning = false;
  let enterTimer = null;
  let swapTimer = null;

  function celebrate() {
    if (scene !== 'hero' || transitioning) return;

    // start synchronously inside the click so browsers allow audio playback
    startMusic();

    const rect = heartSvg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.49;

    btn.classList.remove('is-beating');
    void btn.offsetWidth;
    btn.classList.add('is-beating');

    if (reduceMotion) {
      gentlePuff(cx, cy);
    } else {
      spawnShockwave(cx, cy, 'rgba(196, 62, 92, 0.6)', 0, 920);
      spawnShockwave(cx, cy, 'rgba(194, 154, 94, 0.55)', 90, 1040);

      const compact = window.innerWidth < 640;
      const count = compact ? 30 : 42;
      for (let i = 0; i < count; i++) {
        spawnParticle(cx, cy, pickBurstType());
      }

      const now = performance.now();
      if (now - lastShower > 420) {
        lastShower = now;
        spawnShower(compact ? 12 : 18);
      }
    }

    if (enterTimer === null) {
      enterTimer = setTimeout(beginHeroExit, reduceMotion ? 240 : 900);
    }
  }

  function beginHeroExit() {
    enterTimer = null;
    if (scene !== 'hero') return;
    transitioning = true;
    hero.classList.add('is-leaving');
    swapTimer = setTimeout(showLetter, reduceMotion ? 0 : 300);
  }

  function showLetter() {
    swapTimer = null;
    document.body.dataset.scene = 'letter';
    hero.setAttribute('aria-hidden', 'true');
    hero.classList.remove('is-leaving');
    letterScene.setAttribute('aria-hidden', 'false');
    topbarNote.textContent = 'sebuah surat kecil untukmu';
    scene = 'letter';
    transitioning = false;
    startOrbits();
    window.scrollTo(0, 0);
    loveStatus.textContent = 'Surat untukmu telah terbuka.';
    startSkyMagic();
    // let leftover burst petals settle quickly so the letter is calm to read
    fxLayer.getAnimations({ subtree: true }).forEach((anim) => {
      try {
        anim.updatePlaybackRate(2.4);
      } catch (error) {
        /* noop */
      }
    });
    requestAnimationFrame(() => letterEl.focus({ preventScroll: true }));
  }

  function backToHero() {
    if (scene !== 'letter' || transitioning) return;
    transitioning = true;
    stopMusic();
    stopSkyMagic();
    stopOrbits();
    if (reduceMotion) {
      showHero();
      return;
    }
    letterScene.classList.add('is-leaving');
    swapTimer = setTimeout(showHero, 300);
  }

  function showHero() {
    swapTimer = null;
    stopOrbits();
    stopSkyMagic();
    document.body.dataset.scene = 'hero';
    letterScene.setAttribute('aria-hidden', 'true');
    letterScene.classList.remove('is-leaving');
    hero.setAttribute('aria-hidden', 'false');
    topbarNote.textContent = 'sebuah surat cinta yang mekar';
    scene = 'hero';
    transitioning = false;
    window.scrollTo(0, 0);
    btn.classList.remove('is-beating');
    loveStatus.textContent = 'Kembali ke halaman awal.';
    requestAnimationFrame(() => btn.focus({ preventScroll: true }));
  }

  btn.addEventListener('click', celebrate);
  backBtn.addEventListener('click', backToHero);
  heartSvg.addEventListener('animationend', (event) => {
    if (event.animationName === 'heartbeat') btn.classList.remove('is-beating');
  });

  let orbitRaf = 0;
  window.addEventListener('resize', () => {
    if (scene !== 'letter' || orbitRaf) return;
    orbitRaf = requestAnimationFrame(() => {
      orbitRaf = 0;
      layoutOrbits();
      syncSkyLayer();
    });
  });

  /* ---------- photos: 2 flanking the heart, 3 beside the letter ----------

     assets/foto1.* + assets/foto2.*  -> soft portraits left / right of the heart
     assets/foto.jpg                  -> still accepted as the left landing photo
     assets/surat1.* .. surat3.*      -> backdrop beside the paper (wide) / faint memories (narrow)
     Each accepts .jpeg, .jpg, .png or .webp; missing files are simply skipped. */
  const PHOTO_EXTS = ['jpeg', 'jpg', 'png', 'webp'];

  function findPhoto(names) {
    return new Promise((resolve) => {
      const queue = [];
      names.forEach((name) => PHOTO_EXTS.forEach((ext) => queue.push('assets/' + name + '.' + ext)));
      let i = 0;
      const next = () => {
        if (i >= queue.length) {
          resolve(null);
          return;
        }
        const src = queue[i++];
        const probe = new Image();
        probe.onload = () => resolve(src);
        probe.onerror = next;
        probe.src = src;
      };
      next();
    });
  }

  // landing page: foto1 sits to the left of the heart, foto2 to the right
  const heroPhotoBox = document.getElementById('heartPhoto');
  const heroPhotoImgs = heroPhotoBox ? Array.from(heroPhotoBox.querySelectorAll('[data-hero-photo]')) : [];

  if (heroPhotoBox && heroPhotoImgs.length) {
    Promise.all([
      findPhoto(['foto1', 'foto']),
      findPhoto(['foto2']),
    ]).then((sources) => {
      let loaded = 0;
      sources.forEach((src, slot) => {
        const img = heroPhotoImgs[slot];
        if (!src || !img) return;
        img.src = src;
        const frame = img.closest('.heart-photo__frame');
        if (frame) frame.classList.add('is-loaded');
        loaded += 1;
      });
      heroPhotoBox.classList.add(loaded ? 'is-loaded' : 'is-missing');
    });
  }

  // letter scene: 3 photos shared by the wide-screen backdrop and the in-paper memories
  const letterPhotoImgs = Array.from(document.querySelectorAll('img[data-letter-photo]'));
  const letterPhotoSlots = Array.from(new Set(letterPhotoImgs.map((img) => img.dataset.letterPhoto))).sort();
  if (letterPhotoSlots.length) {
    Promise.all(letterPhotoSlots.map((slot, i) => findPhoto(['surat' + (i + 1)]))).then((sources) => {
      sources.forEach((src, i) => {
        if (!src) return;
        const slot = letterPhotoSlots[i];
        letterPhotoImgs.forEach((img) => {
          if (img.dataset.letterPhoto !== slot) return;
          img.src = src;
          const fig = img.closest('figure');
          if (fig) fig.classList.add('is-ready');
        });
      });
    });
  }

  /* ---------- init ---------- */
  buildAmbient();

  const onMotionChange = (event) => {
    reduceMotion = event.matches;
    if (reduceMotion) {
      clearAmbient();
      if (scene === 'letter') {
        stopOrbits();
        layoutOrbits();
        startSkyMagic();
      }
    } else {
      buildAmbient();
      if (scene === 'letter') {
        startOrbits();
        startSkyMagic();
      }
    }
  };
  if (typeof motionQuery.addEventListener === 'function') {
    motionQuery.addEventListener('change', onMotionChange);
  } else if (typeof motionQuery.addListener === 'function') {
    motionQuery.addListener(onMotionChange);
  }
})();
