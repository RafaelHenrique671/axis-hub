// axis hub — metamorfose dimensional da logo
// ponto (0D) -> linha (1D) -> espiral/círculo (2D) -> esfera (3D)
// -> hipersfera (4D) -> A em órbita, com ANEL no lugar do ponto.
(function () {
  const N = 360;
  const ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * t * (t * (t * 6 - 15) + 10); };
  const seg = (t, a, b) => ease((t - a) / (b - a));

  function shape(kind) {
    const pts = [];
    for (let i = 0; i < N; i++) {
      const a = i / N * 2 * Math.PI;
      let x = 0, y = 0;
      if (kind === 'linha') { x = 150 * Math.cos(a); }
      else if (kind === 'circulo') {
        const r = 125 * (0.22 + 0.78 * i / N);
        x = r * Math.cos(a * 2); y = r * Math.sin(a * 2);
      }
      else if (kind === 'esfera' || kind === 'hiper') { x = 125 * Math.cos(a); y = 125 * Math.sin(a); }
      else if (kind === 'orbita') {
        x = 175 * Math.cos(a); y = 64 * Math.sin(a);
        const ang = -0.32, xr = x * Math.cos(ang) - y * Math.sin(ang);
        y = x * Math.sin(ang) + y * Math.cos(ang); x = xr;
      }
      pts.push([x, y]);
    }
    return pts;
  }
  const KEYS = [[0, 'ponto'], [0.16, 'linha'], [0.38, 'circulo'], [0.58, 'esfera'], [0.78, 'hiper'], [1, 'orbita']];
  const SH = {}; KEYS.forEach(([, k]) => SH[k] = shape(k));
  function outline(t) {
    for (let i = 0; i < KEYS.length - 1; i++) {
      const [t0, k0] = KEYS[i], [t1, k1] = KEYS[i + 1];
      if (t <= t1) {
        const e = ease((t - t0) / (t1 - t0));
        return SH[k0].map(([x1, y1], j) => [x1 + (SH[k1][j][0] - x1) * e, y1 + (SH[k1][j][1] - y1) * e]);
      }
    }
    return SH.orbita;
  }

  function draw(ctx, W, H, t, ringAngle) {
    const cx = W / 2, cy = H / 2, U = Math.min(W, H) / 400;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineJoin = 'round';
    const pulse = 1 + 0.035 * Math.sin(t * Math.PI * 6);
    const P = ([x, y]) => [cx + x * U * pulse, cy + y * U * pulse];

    // meridianos da esfera
    const mer = seg(t, 0.42, 0.58) * (1 - seg(t, 0.68, 0.80));
    if (mer > 0.01) {
      ctx.lineWidth = 2.2 * U;
      [0, 0.5, 1].forEach(ph => {
        const rx = 125 * mer * Math.abs(Math.cos(ph * Math.PI / 2)) * U * pulse;
        const ry = 125 * mer * Math.abs(Math.sin(ph * Math.PI / 2)) * U * pulse;
        const R = 125 * U * pulse;
        ctx.globalAlpha = 0.65 * mer;
        if (rx > 2) { ctx.beginPath(); ctx.ellipse(cx, cy, rx, R, 0, 0, 7); ctx.stroke(); }
        ctx.globalAlpha = 0.45 * mer;
        if (ry > 2) { ctx.beginPath(); ctx.ellipse(cx, cy, R, ry, 0, 0, 7); ctx.stroke(); }
      });
      ctx.globalAlpha = 1;
    }
    // círculos internos da hipersfera
    const hiper = seg(t, 0.62, 0.78) * (1 - seg(t, 0.86, 0.97));
    if (hiper > 0.01) {
      ctx.lineWidth = 2.2 * U; ctx.globalAlpha = 0.75 * hiper;
      [70, 38].forEach(r => {
        ctx.beginPath(); ctx.arc(cx, cy, r * hiper * U * pulse, 0, 7); ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
    // A nasce do eixo
    const a = seg(t, 0.82, 0.98);
    if (a > 0) {
      const s = (0.75 + 0.25 * a) * pulse, w = 88 * s * U, h = 148 * s * U, tt = 33 * s * U;
      ctx.globalAlpha = a;
      ctx.beginPath();
      [[cx - w, cy + h], [cx, cy - h], [cx + w, cy + h], [cx + w - tt, cy + h],
       [cx, cy - h + tt * 2.2], [cx - w + tt, cy + h]].forEach(([x, y], i) =>
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#000'; ctx.lineWidth = 5 * s * U;
      ctx.beginPath(); ctx.moveTo(cx, cy - h - 16 * s * U); ctx.lineTo(cx, cy + h + 20 * s * U); ctx.stroke();
      ctx.strokeStyle = '#fff';
    }
    // contorno principal: a forma única em metamorfose
    const pts = outline(t).map(P);
    ctx.lineWidth = 3.4 * U;
    ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath(); ctx.stroke();
    // ponto inicial
    if (t < 0.16) {
      const r = (5 + 7 * seg(t, 0, 0.16)) * U;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
    }
    // ANEL na órbita (no lugar do ponto), viajando e depois girando devagar
    const sat = seg(t, 0.88, 1);
    if (sat > 0) {
      const ang = -0.32, aa = ringAngle;
      const x = 175 * Math.cos(aa), y = 64 * Math.sin(aa);
      const xr = cx + (x * Math.cos(ang) - y * Math.sin(ang)) * U;
      const yr = cy + (x * Math.sin(ang) + y * Math.cos(ang)) * U;
      const r = 17 * sat * U;
      ctx.beginPath(); ctx.arc(xr, yr, r, 0, 7);
      ctx.fillStyle = '#000'; ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * U; ctx.stroke();
    }
  }

  document.querySelectorAll('canvas.axis-anim').forEach(canvas => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth || 320, H = canvas.clientHeight || 250;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { draw(ctx, W, H, 1, -0.6); return; }
    const DUR = 5200, start = performance.now();
    (function tick(now) {
      const el = now - start, t = Math.min(1, el / DUR);
      // anel: viaja no fim da metamorfose e continua orbitando devagar
      const ring = t < 1 ? -0.6 + seg(t, 0.9, 1) * 2.6
                         : -0.6 + 2.6 + (el - DUR) / 1000 * 0.35;
      draw(ctx, W, H, t, ring);
      requestAnimationFrame(tick);
    })(start);
  });
})();