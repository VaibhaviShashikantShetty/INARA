/* Water-ripple effect for the hero. Mouse move = soft rings, click/tap = larger rings. */
(() => {
  const cv = document.getElementById("rp"), hero = document.getElementById("home");
  if (!cv || !hero) return;
  const cx = cv.getContext("2d"), rm = matchMedia("(prefers-reduced-motion:reduce)");
  let rings = [], raf = 0, last = 0, dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = hero.clientWidth * dpr; cv.height = hero.clientHeight * dpr; };
  new ResizeObserver(size).observe(hero); size();

  function add(e, big) {
    if (rm.matches) return;
    const r = hero.getBoundingClientRect();
    rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now(), big });
    if (rings.length > 24) rings.shift();
    if (!raf) raf = requestAnimationFrame(draw);
  }
  function draw(now) {
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, cv.width, cv.height);
    rings = rings.filter(o => now - o.t < (o.big ? 2200 : 1500));
    for (const o of rings) {
      const d = o.big ? 2200 : 1500, p = Math.min((now - o.t) / d, 1), e = 1 - Math.pow(1 - p, 3), max = o.big ? 280 : 90;
      for (let i = 0; i < 3; i++) {
        const q = e - i * 0.14; if (q <= 0) continue;
        cx.beginPath(); cx.arc(o.x, o.y, q * max, 0, Math.PI * 2);
        cx.lineWidth = o.big ? 2 : 1.2;
        cx.strokeStyle = (i === 2 ? "rgba(182,139,98," : "rgba(248,245,237,") + (1 - p) * (1 - i * 0.22) * (o.big ? 0.55 : 0.3) + ")";
        cx.stroke();
      }
    }
    raf = rings.length ? requestAnimationFrame(draw) : 0;
  }
  hero.addEventListener("pointermove", e => { const n = performance.now(); if (e.pointerType === "mouse" && n - last > 80) { last = n; add(e, false); } }, { passive: true });
  hero.addEventListener("pointerdown", e => add(e, true), { passive: true });
})();
