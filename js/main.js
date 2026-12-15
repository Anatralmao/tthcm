/* =========================================================================
   Tư tưởng Hồ Chí Minh · Chuyên san học tập — tương tác & hiệu ứng
   (Nội dung nằm trong js/content.js, không cần sửa file này)
   ========================================================================= */
(() => {
  'use strict';

  const D = window.NOI_DUNG || {};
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
  const issue = Object.assign({ number: '01', place: '', tagline: 'Chuyên san học tập' }, D.issue);
  const STAR = '<svg><use href="#star"/></svg>';

  $$('[data-field]').forEach(el => { el.innerHTML = field(get(el.dataset.field), el.dataset.ph); });
  $$('[data-paras]').forEach(el => { el.innerHTML = paras(get(el.dataset.paras), el.dataset.ph); });
  $$('[data-issue]').forEach(el => { el.textContent = issue[el.dataset.issue] || ''; });

  // Ngày tháng kiểu báo
  const now = new Date();
  const thu = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][now.getDay()];
  const ngay = `${thu}, ngày ${now.getDate()} tháng ${now.getMonth() + 1} năm ${now.getFullYear()}`;
  $('#today').textContent = ngay;
  $('#bylineDate').textContent = (issue.place ? issue.place + ', ' : '') + `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

  if (D.student && has(D.student.avatar)) {
    $('#avatar').innerHTML = `<img src="${D.student.avatar}" alt="Ảnh tác giả">`;
  }

  const chapters = D.chapters || [];
  const timeline = D.timeline || [];
  const quotes = D.quotes || [];
  $('#earChapters').textContent = chapters.length;
  $('#earEvents').textContent = timeline.length;
  $('#earQuotes').textContent = quotes.length;

  // Mục lục
  const tocRow = (href, text, pg, extra = '') =>
    `<a href="${href}" ${extra}><span>${text}</span><span class="dots"></span><span class="pg">tr. ${pg}</span></a>`;
  $('#toc').innerHTML = [
    `<li>${tocRow('#trang-nhat', 'Xã luận', 1)}</li>`,
    `<li>${tocRow('#chuyen-de', 'Chuyên đề', 2)}</li>`,
    ...chapters.map((c, i) => `<li class="sub">${tocRow('#chuyen-de', `Chương ${c.num}`, 2, `data-open="${i}"`)}</li>`),
    `<li>${tocRow('#bien-nien', 'Biên niên', 3)}</li>`,
    `<li>${tocRow('#loi-bac', 'Lời Bác dạy', 4)}</li>`,
    `<li>${tocRow('#phong-su', 'Phóng sự ảnh', 5)}</li>`,
    `<li>${tocRow('#suy-ngam', 'Góc suy ngẫm', 6)}</li>`,
    `<li>${tocRow('#tu-lieu', 'Tư liệu', 7)}</li>`
  ].join('');

  // Dải tin chạy (nhân đôi để chạy liền mạch)
  const tick = quotes.map(q => `<span class="ticker-item">${STAR}“${q.text}”</span>`).join('');
  $('#ticker').innerHTML = tick + tick;

  // Chuyên đề
  $('#chapters').innerHTML = chapters.map((c, i) => {
    const done = [c.summary, c.essay, c.practice].filter(has).length;
    const extra = i === 0 ? `<div class="lead-extra">Gồm 3 phần: Tóm tắt kiến thức · Bài thu hoạch · Liên hệ thực tiễn</div>` : '';
    return `
      <article class="chapter" data-spot data-index="${i}" data-cursor-label="Đọc" tabindex="0" role="button" aria-label="Đọc chuyên đề ${c.num}" data-reveal style="--d:${(i % 3) * 90}ms">
        <span class="num">${c.num}</span>
        <span class="kicker">Chuyên đề ${c.num}</span>
        <h3><span>${c.title}</span></h3>
        <p>${c.desc}</p>
        ${extra}
        <div class="card-foot">
          <span class="meter"><i style="--w:${done / 3 * 100}%"></i></span>
          <span class="meter-text">${done}/3 mục</span>
          <span class="more">Đọc toàn văn <i>→</i></span>
        </div>
      </article>`;
  }).join('');

  // Biên niên
  $('#tlTrack').innerHTML = timeline.map(t => `
    <div class="tl-item" data-spot>
      <span class="tl-pin"></span>
      <div class="tl-year">${t.year}</div>
      <span class="tl-date">${t.date}</span>
      <h4>${t.title}</h4>
      <p>${t.text}</p>
    </div>`).join('');

  // Lời Bác
  $('#quoteTrack').innerHTML = quotes.map((q, i) => {
    let n = 0;
    const words = q.text.split(' ').map(w => `<span class="w" style="--i:${n++}">${w}</span>`).join(' ');
    return `<figure class="quote-slide${i === 0 ? ' active' : ''}"><blockquote class="quote-text">${words}</blockquote><figcaption class="quote-src">${q.source}</figcaption></figure>`;
  }).join('');
  $('#qDots').innerHTML = quotes.map((_, i) => `<button class="${i === 0 ? 'active' : ''}" aria-label="Câu ${i + 1}"></button>`).join('');

  // Phóng sự ảnh
  $('#photos').innerHTML = (D.projects || []).map((p, i) => {
    const media = has(p.image)
      ? `<img src="${p.image}" alt="${p.title}">`
      : `<div class="media-ph">${STAR}<span>Ảnh sẽ đặt ở đây</span></div>`;
    const tag = has(p.link) ? 'a' : 'div';
    const attrs = has(p.link) ? `href="${p.link}" target="_blank" rel="noopener"` : 'tabindex="0"';
    return `
      <${tag} class="photo-fig" ${attrs} data-reveal style="--d:${i * 120}ms">
        <div class="photo" data-tilt data-cursor-label="Xem">
          <span class="p-type">${p.type}</span>
          <div class="media">${media}</div>
          <div class="overlay"><p>${field(p.desc, 'mô tả, vai trò của bạn và kết quả đạt được')}</p></div>
        </div>
        <figcaption>
          <h3>${p.title}</h3>
          <p class="credit">Ảnh: ${field(p.credit, 'nguồn ảnh')}</p>
        </figcaption>
      </${tag}>`;
  }).join('');

  // Ba điều đọng lại
  const lessons = (D.reflection && D.reflection.lessons) || ['', '', ''];
  $('#lessons').innerHTML = lessons.map((l, i) =>
    `<div class="lesson" data-reveal style="--d:${i * 120}ms"><b>${i + 1}</b><p>${field(l, `bài học thứ ${i + 1}`)}</p></div>`).join('');

  // Tư liệu
  $('#refs').innerHTML = (D.references || []).map(r => `<li data-reveal>${r}</li>`).join('')
    + `<li data-reveal>${ph('thêm tư liệu tham khảo khác (nếu có)')}</li>`;

  /* ---------------------------------------------------------------------
     2. HOA VĂN TRỐNG ĐỒNG (SVG)
     --------------------------------------------------------------------- */
  function drumSVG() {
    const C = (r, w = 2) => `<circle r="${r}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
    let s = '';
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const r = i % 2 ? 34 : 150, a = (i / 28) * Math.PI * 2 - Math.PI / 2;
      pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    s += `<polygon points="${pts.join(' ')}" fill="currentColor" opacity=".9"/>`;
    s += C(165) + C(175, 1);
    for (let i = 0; i < 40; i++) {
      const a = i / 40 * Math.PI * 2;
      s += `<circle cx="${(Math.cos(a) * 200).toFixed(1)}" cy="${(Math.sin(a) * 200).toFixed(1)}" r="6" fill="currentColor"/>`;
    }
    s += C(225, 1) + C(235);
    for (let i = 0; i < 140; i++) {
      const a = i / 140 * Math.PI * 2, c = Math.cos(a), si = Math.sin(a), b = (i % 2 ? 4 : 0);
      s += `<line x1="${(c * 245).toFixed(1)}" y1="${(si * 245).toFixed(1)}" x2="${(c * (290 - b)).toFixed(1)}" y2="${(si * (290 - b)).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
    }
    s += C(300) + C(310, 1);
    const bird = 'M-34,6 C-20,-2 -8,-4 2,-2 L18,-24 C22,-12 20,-4 14,2 L34,4 C22,10 8,12 -6,10 C-16,12 -26,10 -34,6Z';
    for (let i = 0; i < 16; i++) {
      s += `<g transform="rotate(${i / 16 * 360}) translate(0,-347) rotate(90)"><path d="${bird}" fill="currentColor"/></g>`;
    }
    s += C(385) + C(395, 1);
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
     3. MÀN MỞ ĐẦU + TÊN BÁO TÁCH CHỮ
     --------------------------------------------------------------------- */
  let ci = 0;
  $$('.split').forEach(el => {
    el.innerHTML = [...el.textContent.trim()].map(ch =>
      ch === ' ' ? `<span class="char space" style="--i:${ci++}"> </span>` : `<span class="char" style="--i:${ci++}">${ch}</span>`
    ).join('');
  });

  let started = false;
  const start = () => {
    if (started) return; started = true;
    $('#loader').classList.add('done');
    setTimeout(() => body.classList.add('ready'), 250);
    setTimeout(() => $('#mastTitle').classList.add('settled'), 250 + 200 + ci * 40 + 900);
    setTimeout(typeLoop, 1200);
  };
  addEventListener('load', () => setTimeout(start, reduceMotion ? 0 : 1300));
  setTimeout(start, 3200);

  /* ---------------------------------------------------------------------
     4. CHỮ GÕ TRÊN ẢNH TRANG NHẤT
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
    if (reduceMotion) { typed.textContent = heroLines[0]; return; }
    const line = [...heroLines[li]];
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
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const dot = $('#cursorDot'), ring = $('#cursorRing'), ringLabel = ring.querySelector('span');

  if (finePointer) {
    body.classList.add('custom-cursor');
    let rx = mouse.x, ry = mouse.y, scale = 1, targetScale = 1;
    addEventListener('mousemove', e => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      body.classList.remove('cursor-hidden');
    }, { passive: true });
    document.addEventListener('mouseleave', () => body.classList.add('cursor-hidden'));
    addEventListener('mousedown', () => { targetScale = .7; });
    addEventListener('mouseup', () => { targetScale = 1; });

    document.addEventListener('mouseover', e => {
      const t = e.target.closest('[data-cursor-label], a, button, [data-tilt], .ear, .lesson, .refs li, .figures div');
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
     6. VỆT SAO THEO CHUỘT + BÙNG SAO KHI NHẤP
     --------------------------------------------------------------------- */
  const fx = $('#fx'), fxc = fx.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let sparks = [];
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
      hue: ['#d4a73a', '#f0d27a', '#c0392b', '#a52222'][Math.floor(Math.random() * (burst ? 4 : 2))]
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
     7. ẢNH TRANG NHẤT: BỤI VÀNG TƯƠNG TÁC + THỊ SAI
     --------------------------------------------------------------------- */
  const fig = $('#leadFig'), hc = $('#heroCanvas'), hctx = hc.getContext('2d');
  let hw = 0, hh = 0, dust = [], figVisible = true;
  const hm = { x: -9999, y: -9999 };
  function sizeHero() {
    hw = fig.clientWidth; hh = fig.clientHeight;
    hc.width = hw * dpr; hc.height = hh * dpr; hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(clamp(hw * hh / 5000, 30, 110));
    dust = Array.from({ length: n }, () => ({
      x: Math.random() * hw, y: Math.random() * hh,
      vx: (Math.random() - .5) * .25, vy: -.15 - Math.random() * .35,
      r: .6 + Math.random() * 2, a: .3 + Math.random() * .6, tw: Math.random() * 6
    }));
  }
  sizeHero();
  new ResizeObserver(sizeHero).observe(fig);

  fig.addEventListener('mousemove', e => {
    const r = fig.getBoundingClientRect();
    hm.x = e.clientX - r.left; hm.y = e.clientY - r.top;
    if (reduceMotion) return;
    const nx = hm.x / r.width - .5, ny = hm.y / r.height - .5;
    $('#drum').style.transform = `translate3d(${nx * 30}px, ${ny * 22}px, 0) rotate(${nx * 14}deg)`;
  });
  fig.addEventListener('mouseleave', () => { hm.x = hm.y = -9999; $('#drum').style.transform = ''; });
  new IntersectionObserver(([en]) => { figVisible = en.isIntersecting; }).observe(fig);

  (function heroLoop(t) {
    requestAnimationFrame(heroLoop);
    if (!figVisible) return;
    hctx.clearRect(0, 0, hw, hh);
    const near = [];
    for (const p of dust) {
      const dx = p.x - hm.x, dy = p.y - hm.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) {
        const f = (120 - d) / 120;
        p.vx += dx / d * f * .6; p.vy += dy / d * f * .6;
        near.push([p, d]);
      }
      p.vx *= .96; p.vy = lerp(p.vy, -.25, .02);
      if (!reduceMotion) { p.x += p.vx; p.y += p.vy; }
      if (p.y < -10) { p.y = hh + 10; p.x = Math.random() * hw; }
      if (p.y > hh + 12) p.y = -8;
      if (p.x < -10) p.x = hw + 10; else if (p.x > hw + 10) p.x = -10;
      const tw = .6 + Math.sin((t || 0) / 600 + p.tw) * .4;
      hctx.beginPath();
      hctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      hctx.fillStyle = `rgba(240,210,122,${p.a * tw})`;
      hctx.fill();
    }
    for (const [p, d] of near) {
      hctx.beginPath(); hctx.moveTo(hm.x, hm.y); hctx.lineTo(p.x, p.y);
      hctx.strokeStyle = `rgba(240,210,122,${(1 - d / 120) * .45})`;
      hctx.lineWidth = .8; hctx.stroke();
    }
  })();

  /* ---------------------------------------------------------------------
     8. NGHIÊNG 3D + ĐÈN RỌI THEO CHUỘT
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
        el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 10}deg) rotateY(${(x - .5) * 12}deg)`;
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
        b.style.transform = `translate(${x * .3}px, ${y * .4}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------------
     10. CUỘN: TIẾN TRÌNH, CHUYÊN MỤC DÍNH, MỤC ĐANG XEM
     --------------------------------------------------------------------- */
  const nav = $('#secnav'), bar = $('#progress');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle('stuck', nav.getBoundingClientRect().top <= 0 && scrollY > 100);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = $$('#navLinks a');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => {
        const on = a.getAttribute('href') === `#${en.target.id}`;
        a.classList.toggle('active', on);
        if (on) {
          const ul = a.closest('ul'), ar = a.getBoundingClientRect(), ur = ul.getBoundingClientRect();
          ul.scrollLeft += (ar.left - ur.left) - (ur.width - ar.width) / 2;
        }
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('section[id]').forEach(s => secObs.observe(s));

  /* ---------------------------------------------------------------------
     11. HIỆN DẦN KHI CUỘN + ĐẾM SỐ
     --------------------------------------------------------------------- */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
  }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revObs.observe(el));

  const countObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      countObs.unobserve(en.target);
      const el = en.target, to = +el.dataset.to, dur = reduceMotion ? 1 : 1800, t0 = performance.now();
      (function step(nowT) {
        const k = clamp((nowT - t0) / dur, 0, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: .6 });
  $$('.count').forEach(el => countObs.observe(el));

  /* ---------------------------------------------------------------------
     12. BIÊN NIÊN: KÉO NGANG, NÚT, THANH TIẾN TRÌNH
     --------------------------------------------------------------------- */
  const track = $('#tlTrack'), tlBar = $('#tlBar'), tlItems = $$('.tl-item', track);
  const updateTl = () => {
    const max = track.scrollWidth - track.clientWidth;
    tlBar.style.setProperty('--p', max > 0 ? track.scrollLeft / max : 1);
    const r = track.getBoundingClientRect();
    tlItems.forEach(it => {
      const b = it.getBoundingClientRect();
      it.classList.toggle('lit', b.left < r.right - b.width * .4 && b.right > r.left + b.width * .4);
    });
  };
  track.addEventListener('scroll', () => requestAnimationFrame(updateTl), { passive: true });
  addEventListener('resize', updateTl);
  updateTl();
  const step = () => (tlItems[0] ? tlItems[0].offsetWidth : 300) * 2;
  $('#tlPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#tlNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { drag.moved = true; track.classList.add('dragging'); }
    track.scrollLeft = drag.left - dx;
  });
  addEventListener('pointerup', () => {
    if (!drag) return;
    drag = null;
    track.classList.remove('dragging');
  });

  /* ---------------------------------------------------------------------
     13. LỜI BÁC: BẤM, KÉO, TỰ CHẠY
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
  let qx = null;
  stage.addEventListener('pointerdown', e => { qx = e.clientX; });
  addEventListener('pointerup', e => {
    if (qx === null) return;
    const dx = e.clientX - qx; qx = null;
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
     14. ĐÈN RỌI HOA VĂN Ở GÓC SUY NGẪM
     --------------------------------------------------------------------- */
  const refl = $('#suy-ngam');
  refl.addEventListener('mousemove', e => {
    const r = refl.getBoundingClientRect();
    refl.style.setProperty('--mx', `${e.clientX - r.left}px`);
    refl.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------------------------------------------------------------------
     15. TOÀN VĂN CHUYÊN ĐỀ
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
    $('#mLabel').textContent = `Chuyên đề ${c.num}`;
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
  $$('.chapter').forEach(card => {
    card.addEventListener('click', () => openModal(+card.dataset.index));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(+card.dataset.index); } });
  });
  $$('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openModal(+a.dataset.open); }));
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
