// The big animation behind the hero picture on Home: light rays, a heartbeat, embers and mist.
// To remove it, delete this file and its <script> line in index.html. The simpler animation in more.css takes over.
(() => {
  const dl = document.querySelector('.dl'), top = document.querySelector('.top'), art = top && top.querySelector('.art'), home = document.getElementById('home-tab');
  if (!dl || !art || !home) return;
  const cv = document.createElement('canvas'), c = cv.getContext('2d');
  if (!c) return;
  cv.className = 'fxc';
  art.prepend(cv);
  const css = document.createElement('style');
  css.textContent = '.dl .fxc{position:absolute;inset:0;width:100%;height:100%;display:none}.dl.fx9 .fxc{display:block}@media (min-width:861px){.dl .fxc{-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%);mask-image:linear-gradient(90deg,transparent,#000 45%)}}.dl.fx9 .top .art::before{display:none}.dl.fx9 .top::before{animation:none;opacity:.2}.dl.fx9 .mina9{translate:var(--fx,0) 0;scale:1.005;transform-origin:100% 100%}';
  document.head.append(css);

  const less = matchMedia('(prefers-reduced-motion:reduce)'), mouse = matchMedia('(hover:hover) and (pointer:fine)');
  const BEAT = 3.6, rnd = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, cx = 0, cy = 0, R = 0, small = false, bits = [], glow, raf = 0, last = 0, t = 0, seen = true, px = 0, tx = 0, rgb = '255,45,85', hot = '255,150,165';

  // one soft dot, drawn once and reused
  const dot = col => {
    const s = document.createElement('canvas'); s.width = s.height = 64;
    const x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${col},1)`); g.addColorStop(.18, `rgba(${col},.75)`); g.addColorStop(.45, `rgba(${col},.18)`); g.addColorStop(1, `rgba(${col},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return s;
  };
  // red on the vampire looks, the theme's own colour on the others
  const paint = () => {
    const own = ['v-brass', 'v-nord', 'v-google', 'v-macos', 'v-code', 'v-atom'].some(v => dl.classList.contains(v));
    const m = own && getComputedStyle(dl).getPropertyValue('--ac').trim().match(/^#([0-9a-f]{6})$/i);
    const n = m && parseInt(m[1], 16);
    const cherry = dl.classList.contains('v-blood');
    rgb = m ? [n >> 16, n >> 8 & 255, n & 255].join() : cherry ? '240,80,143' : '255,45,85';
    hot = m ? rgb : cherry ? '255,165,205' : '255,150,165';
    glow = [dot(rgb), dot(hot)];
  };
  const born = low => {
    const z = Math.random();
    return { x: rnd(.02, 1), y: low ? 1.06 : Math.random(), z, r: 1.6 + z * z * 7, v: .035 + z * .085, a: rnd(.35, .95), s: rnd(0, 6.3), w: rnd(.5, 1.4), h: Math.random() < .3 ? 1 : 0 };
  };
  const size = () => {
    W = art.clientWidth; H = art.clientHeight;
    if (!W || !H) return;
    const d = Math.min(devicePixelRatio || 1, 1.5), pic = art.querySelector('.mina9');
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); c.setTransform(d, 0, 0, d, 0, 0);
    small = W < 640;
    const w = pic ? pic.offsetWidth : 0, h = pic ? pic.offsetHeight : 0;
    cx = w ? pic.offsetLeft + w * .52 : W * .82; cy = h ? pic.offsetTop + h * .42 : H * .45;
    R = small ? 210 : Math.max(300, H * 1.15);
    const n = small ? 26 : 64;
    bits = Array.from({ length: n }, () => born(false));
  };
  // two quick thumps, then rest
  const thump = p => Math.exp(-((p - .1) ** 2) / .0016) + .65 * Math.exp(-((p - .27) ** 2) / .0022);

  const draw = dt => {
    const p = t % BEAT / BEAT, b = thump(p), ox = cx + px * 10;
    c.clearRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    // glow behind her
    const gr = R * (.95 + b * .16);
    c.globalAlpha = .3 + b * .3; c.drawImage(glow[0], ox - gr, cy - gr, gr * 2, gr * 2);
    // light rays, turning slowly
    const len = R * 1.75, g = c.createRadialGradient(ox, cy, R * .12, ox, cy, len);
    g.addColorStop(0, `rgba(${rgb},.42)`); g.addColorStop(.5, `rgba(${rgb},.13)`); g.addColorStop(1, `rgba(${rgb},0)`);
    c.fillStyle = g;
    for (let i = 0; i < 11; i++) {
      const a = i * .571 + t * .055 + Math.sin(t * .21 + i) * .09, w = .045 + .04 * (1 + Math.sin(t * .5 + i * 2.1)) / 2;
      c.globalAlpha = .3 + .2 * Math.sin(t * .7 + i * 1.7) + b * .3;
      for (const k of [1, 2]) {
        c.beginPath(); c.moveTo(ox, cy); c.lineTo(ox + Math.cos(a - w * k) * len, cy + Math.sin(a - w * k) * len); c.lineTo(ox + Math.cos(a + w * k) * len, cy + Math.sin(a + w * k) * len); c.fill();
      }
    }
    // a thin ring leaves on each heartbeat
    for (const [at, pow] of [[.1, 1], [.27, .6]]) {
      const q = (p - at) / .5;
      if (q <= 0 || q >= 1) continue;
      const e = 1 - (1 - q) ** 3;
      c.globalAlpha = (1 - q) ** 2 * (small ? .28 : .55) * pow; c.strokeStyle = `rgb(${hot})`; c.lineWidth = 1 + (1 - q) * 2.5;
      c.beginPath(); c.arc(ox, cy, R * (.3 + e * .95), 0, 6.2832); c.stroke();
    }
    // mist along the bottom
    for (let i = 0; i < 5; i++) {
      const w = W * (small ? .9 : .5), x = ((i * .27 + t * (.008 + i * .002)) % 1.5 - .25) * W;
      c.globalAlpha = .1 + .05 * Math.sin(t * .4 + i * 2); c.drawImage(glow[0], x - w / 2, H - 70 + Math.sin(t * .3 + i) * 12, w, 170);
    }
    // embers, nearer ones are bigger and faster
    for (let i = 0; i < bits.length; i++) {
      const o = bits[i]; o.y -= o.v * dt * (1 + b * .8);
      if (o.y < -.06) { bits[i] = born(true); continue; }
      const x = o.x * W + Math.sin(t * o.w + o.s) * (6 + o.z * 16) + px * (6 + o.z * 26), y = o.y * H, side = small ? .5 : Math.min(1, .16 + Math.max(0, x / W - .3) * 1.7);
      c.globalAlpha = Math.min(1, o.a * side * Math.min(1, (1.06 - o.y) * 5) * Math.min(1, (o.y + .06) * 4) * (.75 + .25 * Math.sin(t * 3 * o.w + o.s)));
      c.drawImage(glow[o.h], x - o.r * 2, y - o.r * 2, o.r * 4, o.r * 4);
    }
    c.globalAlpha = 1;
  };
  const tick = now => {
    raf = requestAnimationFrame(tick);
    if (now - last < 14) return; // about 60 a second is plenty
    const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
    px += (tx - px) * Math.min(1, dt * 4);
    dl.style.setProperty('--fx', (px * -7).toFixed(2) + 'px');
    draw(dt);
  };
  const check = () => {
    const calm = dl.classList.contains('still') || dl.classList.contains('noglow') || (less.matches && !dl.classList.contains('mv'));
    const on = !calm && !home.hidden && !top.classList.contains('slim');
    if (dl.classList.contains('fx9') !== on) dl.classList.toggle('fx9', on);
    const go = on && seen && !document.hidden;
    if (go && !raf) { paint(); size(); last = performance.now(); raf = requestAnimationFrame(tick); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  let look = '';
  new MutationObserver(() => { check(); if (raf && look !== dl.className) paint(); look = dl.className; }).observe(dl, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(check).observe(home, { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(check).observe(top, { attributes: true, attributeFilter: ['class'] });
  new ResizeObserver(() => { if (raf) size(); }).observe(art);
  new IntersectionObserver(l => { seen = l[l.length - 1].isIntersecting; check(); }).observe(top);
  document.addEventListener('visibilitychange', check);
  less.addEventListener('change', check);
  top.addEventListener('pointermove', e => { if (mouse.matches) { const r = top.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * .2; } });
  top.addEventListener('pointerleave', () => { tx = 0; });
  check();
})();
