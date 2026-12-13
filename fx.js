// 프로젝트 페이지 강조 효과: 보일 때 형광펜 칠하기, 숫자 올라가기, 단색 → 컬러 쓸기, 의상 하나씩
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('fx');
  const cnts = [...document.querySelectorAll('.cnt')].map(el => {
    const t = el.textContent, dec = (t.split('.')[1] || '').length;
    return { el, t, n: +t.replace(/,/g, ''), dec, comma: t.includes(',') };
  });
  const run = o => {
    const t0 = performance.now(), dur = 1000;
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), v = o.n * (1 - Math.pow(1 - p, 3));
      o.el.textContent = p < 1 ? (o.comma ? Math.round(v).toLocaleString('en-US') : v.toFixed(o.dec)) : o.t;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  document.querySelectorAll('.shelf').forEach(s => [...s.querySelectorAll('img')].forEach((im, i) => im.style.transitionDelay = (.1 + i * .08) + 's'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    cnts.filter(o => e.target.contains(o.el)).forEach(run);
    io.unobserve(e.target);
  }), { threshold: .3 });
  document.querySelectorAll('.work, .phero').forEach(el => io.observe(el));
})();
