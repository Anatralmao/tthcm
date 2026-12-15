/* =========================================================================
   Portfolio · Tư tưởng Hồ Chí Minh — tương tác & hiệu ứng
   (Nội dung nằm trong js/content.js, không cần sửa file này)
   ========================================================================= */
(() => {
  'use strict';

  const D = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const body = document.body;

  /* ---------------------------------------------------------------------
     1. HIỂN THỊ NỘI DUNG
     --------------------------------------------------------------------- */
  const has = v => Array.isArray(v) ? v.some(x => x && String(x).trim()) : !!(v && String(v).trim());
  const ph = (label, block) => `<span class="ph${block ? ' ph-block' : ''}">✎ Điền ${label.charAt(0).toLowerCase() + label.slice(1)}</span>`;
  const field = (v, label) => has(v) ? v : ph(label);
  const paras = (v, label) => {
    const list = Array.isArray(v) ? v : (v ? String(v).split(/\n\s*\n/) : []);
    const ok = list.map(s => String(s).trim()).filter(Boolean);
    return ok.length ? ok.map(p => `<p>${p}</p>`).join('') : ph(label, true);
  };
  const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), D);

  $$('[data-field]').forEach(el => { el.innerHTML = field(get(el.dataset.field), el.dataset.ph); });
  $$('[data-paras]').forEach(el => { el.innerHTML = paras(get(el.dataset.paras), el.dataset.ph); });

  if (D.student && has(D.student.avatar)) {
    $('#avatar').innerHTML = `<img src="${D.student.avatar}" alt="Ảnh sinh viên">`;
  }

  // Chương
  const chapters = D.chapters || [];
  $('#chaptersGrid').innerHTML = chapters.map((c, i) => {
    const done = [c.summary, c.essay, c.practice].filter(has).length;
    return `
    <div data-reveal style="--d:${(i % 3) * 110}ms">
      <article class="chapter-card" data-tilt data-index="${i}" data-cursor-label="Mở" tabindex="0" role="button" aria-label="Mở chương ${i + 1}">
        <span class="num">${c.num}</span>
        <span class="label">Chương ${i + 1}</span>
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <div class="card-foot">
          <span class="meter"><i style="--w:${done / 3 * 100}%"></i></span>
          <span class="meter-text">${done}/3 mục</span>
          <span class="more">Mở bài làm <i>→</i></span>
        </div>
      </article>
    </div>`;
  }).join('');

  // Dòng thời gian
  $('#tlItems').innerHTML = (D.timeline || []).map(t => `
    <div class="tl-item">
      <div data-reveal>
        <div class="tl-card" data-spot>
          <div class="tl-year">${t.year}</div>
          <span class="tl-date">${t.date}</span>
          <h4>${t.title}</h4>
          <p>${t.text}</p>
        </div>
      </div>
    </div>`).join('');

  // Lời dạy
  const quotes = D.quotes || [];
  $('#quoteTrack').innerHTML = quotes.map((q, i) => {
    let n = 0;
    const words = q.text.split(' ').map(w => `<span class="w" style="--i:${n++}">${w}</span>`).join(' ');
    return `<figure class="quote-slide${i === 0 ? ' active' : ''}"><blockquote class="quote-text">${words}</blockquote><figcaption class="quote-src">${q.source}</figcaption></figure>`;
  }).join('');
  $('#qDots').innerHTML = quotes.map((_, i) => `<button class="${i === 0 ? 'active' : ''}" aria-label="Câu ${i + 1}"></button>`).join('');

  // Dự án
  $('#projectsGrid').innerHTML = (D.projects || []).map((p, i) => {
    const media = has(p.image)
      ? `<img src="${p.image}" alt="${p.title}">`
      : `<div class="media-ph"><svg><use href="#star"/></svg><span>Ảnh bìa sẽ đặt ở đây</span></div>`;
    const tag = has(p.link) ? 'a' : 'div';
    const attrs = has(p.link) ? `href="${p.link}" target="_blank" rel="noopener"` : 'tabindex="0"';
    return `
    <div data-reveal style="--d:${i * 120}ms">
      <${tag} class="project-card" data-tilt data-cursor-label="Xem" ${attrs}>
        <div class="media">${media}</div>
        <div class="overlay">
          <span class="p-type">${p.type}</span>
          <h3>${p.title}</h3>
          <p>${field(p.desc, 'mô tả dự án, vai trò của bạn và kết quả đạt được')}</p>
        </div>
      </${tag}>
    </div>`;
  }).join('');

  // Bài học
  const lessons = (D.reflection && D.reflection.lessons) || ['', '', ''];
  $('#lessons').innerHTML = lessons.map((l, i) => `
    <div data-reveal style="--d:${i * 120}ms"><div class="lesson"><b>${i + 1}</b><p>${field(l, `bài học thứ ${i + 1}`)}</p></div></div>`).join('');

  // Tài liệu
  $('#refs').innerHTML = (D.references || []).map((r, i) => `<li data-reveal style="--d:${i * 80}ms">${r}</li>`).join('')
    + `<li data-reveal>${ph('thêm tài liệu tham khảo khác (nếu có)')}</li>`;

  /* ---------------------------------------------------------------------
     2. HOA VĂN TRỐNG ĐỒNG (SVG)
     --------------------------------------------------------------------- */
  function drumSVG() {
    const C = (r, w = 2) => `<circle r="${r}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
    let s = '';
    // Ngôi sao 14 cánh ở tâm
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const r = i % 2 ? 34 : 150, a = (i / 28) * Math.PI * 2 - Math.PI / 2;
      pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    s += `<polygon points="${pts.join(' ')}" fill="currentColor" opacity=".9"/>`;
    s += C(165) + C(175, 1);
    // Vòng chấm
    for (let i = 0; i < 40; i++) {
      const a = i / 40 * Math.PI * 2;
      s += `<circle cx="${(Math.cos(a) * 200).toFixed(1)}" cy="${(Math.sin(a) * 200).toFixed(1)}" r="6" fill="currentColor"/>`;
    }
    s += C(225, 1) + C(235);
    // Vạch răng cưa
    for (let i = 0; i < 140; i++) {
      const a = i / 140 * Math.PI * 2, c = Math.cos(a), si = Math.sin(a), b = (i % 2 ? 4 : 0);
      s += `<line x1="${(c * 245).toFixed(1)}" y1="${(si * 245).toFixed(1)}" x2="${(c * (290 - b)).toFixed(1)}" y2="${(si * (290 - b)).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
    }
    s += C(300) + C(310, 1);
    // Chim Lạc bay quanh
    const bird = 'M-34,6 C-20,-2 -8,-4 2,-2 L18,-24 C22,-12 20,-4 14,2 L34,4 C22,10 8,12 -6,10 C-16,12 -26,10 -34,6Z';
    for (let i = 0; i < 16; i++) {
      const deg = i / 16 * 360;
      s += `<g transform="rotate(${deg}) translate(0,-347) rotate(90)"><path d="${bird}" fill="currentColor"/></g>`;
    }
    s += C(385) + C(395, 1);
    // Vòng tròn tiếp tuyến
    for (let i = 0; i < 44; i++) {
      const a = i / 44 * Math.PI * 2, x = (Math.cos(a) * 432).toFixed(1), y = (Math.sin(a) * 432).toFixed(1);
      s += `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`;
    }
    s += C(470) + C(482, 3);
    return `<svg viewBox="-500 -500 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
  }
  const drum = drumSVG();
  ['#drum', '#tlBg', '#revealLayer'].forEach(sel => { const el = $(sel); if (el) el.innerHTML = drum; });

  /* ---------------------------------------------------------------------
     3. MÀN MỞ ĐẦU + TIÊU ĐỀ TÁCH CHỮ
     --------------------------------------------------------------------- */
  let ci = 0;
  $$('.split').forEach(el => {
    el.innerHTML = [...el.textContent.trim()].map(ch =>
      ch === ' ' ? `<span class="char space" style="--i:${ci++}"> </span>` : `<span class="char" style="--i:${ci++}">${ch}</span>`
    ).join('');
  });

  const loader = $('#loader');
  let started = false;
  const start = () => {
    if (started) return; started = true;
    loader.classList.add('done');
    setTimeout(() => body.classList.add('ready'), 250);
    setTimeout(() => $('#heroTitle').classList.add('settled'), 250 + 300 + ci * 45 + 900);
    setTimeout(typeLoop, 1400);
  };
  addEventListener('load', () => setTimeout(start, reduceMotion ? 0 : 700));
  setTimeout(start, 3000);

  /* ---------------------------------------------------------------------
     4. CHỮ GÕ TRONG HERO
     --------------------------------------------------------------------- */
  const heroLines = [
    'Không có gì quý hơn độc lập, tự do.',
    'Đoàn kết, đoàn kết, đại đoàn kết.',
    'Vì lợi ích trăm năm thì phải trồng người.',
    'Cần, kiệm, liêm, chính, chí công vô tư.'
  ];
  const typed = $('#typed');
  let li = 0;
  function typeLoop() {
    const line = [...heroLines[li]];
    if (reduceMotion) { typed.textContent = heroLines[0]; return; }
    let i = 0;
    const type = () => {
      typed.textContent = line.slice(0, ++i).join('');
      if (i < line.length) setTimeout(type, 55 + Math.random() * 45);
      else setTimeout(erase, 2600);
    };
    const erase = () => {
      typed.textContent = line.slice(0, --i).join('');
      if (i > 0) setTimeout(erase, 22);
      else { li = (li + 1) % heroLines.length; setTimeout(typeLoop, 400); }
    };
    type();
  }

  /* ---------------------------------------------------------------------
     5. CON TRỎ TÙY CHỈNH
     --------------------------------------------------------------------- */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, moved: false };
  const dot = $('#cursorDot'), ring = $('#cursorRing'), ringLabel = ring.querySelector('span');

  if (finePointer) {
    body.classList.add('custom-cursor');
    let rx = mouse.x, ry = mouse.y, scale = 1, targetScale = 1;
    addEventListener('mousemove', e => {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = true;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      body.classList.remove('cursor-hidden');
    }, { passive: true });
    document.addEventListener('mouseleave', () => body.classList.add('cursor-hidden'));
    addEventListener('mousedown', () => { targetScale = .7; });
    addEventListener('mouseup', () => { targetScale = 1; });

    document.addEventListener('mouseover', e => {
      const t = e.target.closest('[data-cursor-label], a, button, [data-tilt], .hero-info > div, .lesson, .refs li, .tl-card');
      body.classList.remove('cursor-hover', 'cursor-label');
      if (!t) return;
      if (t.dataset.cursorLabel) { ringLabel.textContent = t.dataset.cursorLabel; body.classList.add('cursor-label'); }
      else body.classList.add('cursor-hover');
    });

    (function ringLoop() {
      rx = lerp(rx, mouse.x, .2); ry = lerp(ry, mouse.y, .2);
      scale = lerp(scale, targetScale, .25);
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale})`;
      requestAnimationFrame(ringLoop);
    })();
  }

  /* ---------------------------------------------------------------------
     6. LỚP HIỆU ỨNG: VỆT SAO THEO CHUỘT + BÙNG SAO KHI NHẤP
     --------------------------------------------------------------------- */
  const fx = $('#fx'), fxc = fx.getContext('2d');
  let dpr = Math.min(devicePixelRatio || 1, 2), sparks = [];
  const sizeFx = () => { fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; fxc.setTransform(dpr, 0, 0, dpr, 0, 0); };
  sizeFx(); addEventListener('resize', sizeFx);

  function starPath(ctx, x, y, r, rot) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rr = i % 2 ? r * .45 : r, a = rot + i * Math.PI / 5 - Math.PI / 2;
      ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    ctx.closePath();
  }
  const spawn = (x, y, burst) => {
    const ang = Math.random() * Math.PI * 2, sp = burst ? 2 + Math.random() * 5 : Math.random() * .6;
    sparks.push({
      x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (burst ? 1 : -.3),
      r: burst ? 3 + Math.random() * 5 : 1.5 + Math.random() * 2.5,
      rot: Math.random() * 6, vr: (Math.random() - .5) * .2,
      life: 1, decay: burst ? .015 + Math.random() * .015 : .025 + Math.random() * .02,
      hue: Math.random() < .25 ? '#fff3c4' : (Math.random() < .5 ? '#f0d27a' : '#d4a73a')
    });
  };

  if (!reduceMotion) {
    let lx = 0, ly = 0;
    addEventListener('mousemove', e => {
      if (Math.hypot(e.clientX - lx, e.clientY - ly) > 16) { spawn(e.clientX, e.clientY, false); lx = e.clientX; ly = e.clientY; }
    }, { passive: true });
    addEventListener('click', e => { for (let i = 0; i < 18; i++) spawn(e.clientX, e.clientY, true); });
    (function fxLoop() {
      fxc.clearRect(0, 0, innerWidth, innerHeight);
      sparks = sparks.filter(p => p.life > 0);
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vy += .06; p.vx *= .98; p.rot += p.vr; p.life -= p.decay;
        fxc.globalAlpha = Math.max(p.life, 0);
        fxc.fillStyle = p.hue;
        starPath(fxc, p.x, p.y, p.r * (.5 + p.life * .5), p.rot);
        fxc.fill();
      }
      fxc.globalAlpha = 1;
      requestAnimationFrame(fxLoop);
    })();
  }

  /* ---------------------------------------------------------------------
     7. HERO: BỤI VÀNG TƯƠNG TÁC + THỊ SAI
     --------------------------------------------------------------------- */
  const hero = $('#home'), hc = $('#heroCanvas'), hctx = hc.getContext('2d');
  let hw, hh, dust = [], heroVisible = true;
  const hm = { x: -9999, y: -9999 };
  function sizeHero() {
    const r = hero.getBoundingClientRect();
    hw = r.width; hh = r.height;
    hc.width = hw * dpr; hc.height = hh * dpr; hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp(hw * hh / 14000, 40, 120));
    dust = Array.from({ length: n }, () => ({
      x: Math.random() * hw, y: Math.random() * hh,
      vx: (Math.random() - .5) * .25, vy: -.15 - Math.random() * .35,
      r: .6 + Math.random() * 2.2, a: .25 + Math.random() * .6, tw: Math.random() * 6
    }));
  }
  sizeHero(); addEventListener('resize', sizeHero);

  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    hm.x = e.clientX - r.left; hm.y = e.clientY - r.top;
    if (reduceMotion) return;
    const nx = hm.x / r.width - .5, ny = hm.y / r.height - .5;
    $('#heroContent').style.transform = `translate3d(${nx * -18}px, ${ny * -14}px, 0)`;
    $('#drum').style.transform = `translate3d(${nx * 40}px, ${ny * 30}px, 0) rotate(${nx * 12}deg)`;
  });
  hero.addEventListener('mouseleave', () => {
    hm.x = hm.y = -9999;
    $('#heroContent').style.transform = '';
    $('#drum').style.transform = '';
  });
  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }).observe(hero);

  (function heroLoop(t) {
    requestAnimationFrame(heroLoop);
    if (!heroVisible) return;
    hctx.clearRect(0, 0, hw, hh);
    const near = [];
    for (const p of dust) {
      const dx = p.x - hm.x, dy = p.y - hm.y, d = Math.hypot(dx, dy);
      if (d < 140 && d > 0) {
        const f = (140 - d) / 140;
        p.vx += dx / d * f * .6; p.vy += dy / d * f * .6;
        near.push([p, d]);
      }
      p.vx *= .96; p.vy = lerp(p.vy, -.25, .02);
      if (!reduceMotion) { p.x += p.vx; p.y += p.vy; }
      if (p.y < -10) { p.y = hh + 10; p.x = Math.random() * hw; }
      if (p.x < -10) p.x = hw + 10; else if (p.x > hw + 10) p.x = -10;
      const tw = .6 + Math.sin((t || 0) / 600 + p.tw) * .4;
      hctx.beginPath();
      hctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      hctx.fillStyle = `rgba(240,210,122,${p.a * tw})`;
      hctx.fill();
    }
    // Sợi chỉ vàng nối chuột với các hạt gần
    for (const [p, d] of near) {
      hctx.beginPath(); hctx.moveTo(hm.x, hm.y); hctx.lineTo(p.x, p.y);
      hctx.strokeStyle = `rgba(240,210,122,${(1 - d / 140) * .45})`;
      hctx.lineWidth = .8; hctx.stroke();
    }
  })();

  /* ---------------------------------------------------------------------
     8. THẺ NGHIÊNG 3D + ĐÈN RỌI THEO CHUỘT
     --------------------------------------------------------------------- */
  function spot(el, e) {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    return [x, y];
  }
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const [x, y] = spot(el, e);
      if (!reduceMotion && e.pointerType === 'mouse') {
        el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 12}deg) rotateY(${(x - .5) * 14}deg) translateY(-6px)`;
      }
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  $$('[data-spot]').forEach(el => el.addEventListener('pointermove', e => spot(el, e)));

  /* ---------------------------------------------------------------------
     9. NÚT NAM CHÂM
     --------------------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * .35}px, ${y * .45}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------------
     10. CUỘN: TIẾN TRÌNH, MENU, DÒNG THỜI GIAN
     --------------------------------------------------------------------- */
  const nav = $('#nav'), bar = $('#progress'), tl = $('#tl'), tlFill = $('.tl-fill'), tlItems = $$('.tl-item');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle('scrolled', scrollY > 40);
    const r = tl.getBoundingClientRect(), mark = innerHeight * .6;
    tlFill.style.setProperty('--p', clamp((mark - r.top) / r.height, 0, 1));
    tlItems.forEach(it => it.classList.toggle('lit', it.getBoundingClientRect().top + 30 < mark));
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Mục đang xem
  const links = $$('.nav-links a');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach(s => secObs.observe(s));

  // Menu di động
  $('#burger').addEventListener('click', () => { nav.classList.toggle('open'); body.classList.toggle('no-scroll', nav.classList.contains('open')); });
  links.forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); body.classList.remove('no-scroll'); }));

  /* ---------------------------------------------------------------------
     11. HIỆN DẦN KHI CUỘN + ĐẾM SỐ
     --------------------------------------------------------------------- */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revObs.observe(el));

  const countObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      countObs.unobserve(en.target);
      const el = en.target, to = +el.dataset.to, dur = reduceMotion ? 1 : 1800, t0 = performance.now();
      (function step(now) {
        const k = clamp((now - t0) / dur, 0, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: .6 });
  $$('.count').forEach(el => countObs.observe(el));

  /* ---------------------------------------------------------------------
     12. TRÌNH CHIẾU LỜI DẠY (bấm, kéo, tự chạy)
     --------------------------------------------------------------------- */
  const slides = $$('.quote-slide'), dots = $$('#qDots button'), stage = $('#quoteStage');
  let qi = 0, qTimer;
  function go(n) {
    if (!slides.length) return;
    slides[qi].classList.remove('active'); dots[qi].classList.remove('active');
    qi = (n + slides.length) % slides.length;
    slides[qi].classList.add('active'); dots[qi].classList.add('active');
    restart();
  }
  function restart() { clearInterval(qTimer); if (!reduceMotion) qTimer = setInterval(() => go(qi + 1), 7000); }
  $('#qPrev').addEventListener('click', () => go(qi - 1));
  $('#qNext').addEventListener('click', () => go(qi + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  stage.addEventListener('mouseenter', () => clearInterval(qTimer));
  stage.addEventListener('mouseleave', restart);
  let dragX = null;
  stage.addEventListener('pointerdown', e => { dragX = e.clientX; });
  addEventListener('pointerup', e => {
    if (dragX === null) return;
    const dx = e.clientX - dragX; dragX = null;
    if (Math.abs(dx) > 50) go(qi + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener('mousemove', e => {
    if (reduceMotion) return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    $('#quoteMark').style.transform = `translate(calc(-50% + ${nx * 60}px), ${ny * 40}px) rotate(${nx * 10}deg)`;
  });
  stage.addEventListener('mouseleave', () => { $('#quoteMark').style.transform = ''; });
  restart();

  /* ---------------------------------------------------------------------
     13. ĐÈN RỌI HOA VĂN Ở PHẦN SUY NGẪM
     --------------------------------------------------------------------- */
  const refl = $('#reflection');
  refl.addEventListener('mousemove', e => {
    const r = refl.getBoundingClientRect();
    refl.style.setProperty('--mx', `${e.clientX - r.left}px`);
    refl.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------------------------------------------------------------------
     14. CỬA SỔ CHI TIẾT CHƯƠNG
     --------------------------------------------------------------------- */
  const modal = $('#modal');
  const labels = {
    summary: 'tóm tắt kiến thức trọng tâm của chương',
    essay: 'bài thu hoạch / bài tập của chương',
    practice: 'liên hệ thực tiễn và liên hệ bản thân'
  };
  let mi = 0, lastFocus = null;
  function fill(i) {
    mi = (i + chapters.length) % chapters.length;
    const c = chapters[mi];
    $('#mNum').textContent = c.num;
    $('#mLabel').textContent = `Chương ${mi + 1}`;
    $('#mTitle').textContent = c.title;
    $$('.tab-panel', modal).forEach(p => { p.innerHTML = paras(c[p.dataset.panel], labels[p.dataset.panel]); });
    setTab('summary');
    $('.modal-panel').scrollTop = 0;
  }
  function setTab(name) {
    $$('.tab', modal).forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    $$('.tab-panel', modal).forEach(p => p.classList.toggle('active', p.dataset.panel === name));
  }
  function openModal(i) {
    lastFocus = document.activeElement;
    fill(i);
    modal.classList.add('open'); body.classList.add('no-scroll');
    setTimeout(() => $('.modal-close').focus(), 50);
  }
  function closeModal() {
    modal.classList.remove('open'); body.classList.remove('no-scroll');
    body.classList.remove('cursor-hover', 'cursor-label');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('.chapter-card').forEach(card => {
    card.addEventListener('click', () => openModal(+card.dataset.index));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(+card.dataset.index); } });
  });
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));
  $$('.tab', modal).forEach(t => t.addEventListener('click', () => setTab(t.dataset.tab)));
  $('#mPrev').addEventListener('click', () => fill(mi - 1));
  $('#mNext').addEventListener('click', () => fill(mi + 1));
  addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') fill(mi + 1);
    if (e.key === 'ArrowLeft') fill(mi - 1);
  });
})();
