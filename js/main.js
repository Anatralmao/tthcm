/* =========================================================================
   Tư tưởng kinh tế Hồ Chí Minh · Chuyên san học tập — hiển thị & tương tác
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
  const STAR = '<svg><use href="#star"/></svg>';
  const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), D);
  const fmt = (v, dec = 0) => Number(v).toLocaleString('vi-VN', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: false });
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

  /* Bảng màu biểu đồ — đã kiểm định trên nền giấy #f6efdf (độ sáng, độ bão hòa,
     mù màu, tương phản). Giữ nguyên thứ tự, không xoay vòng. */
  const SERIES = ['#a52222', '#b07a12', '#00856a', '#5d5fc2'];

  /* ---------------------------------------------------------------------
     1. KHUNG ẢNH: hiện ảnh nếu có file, nếu không hiện gợi ý
     --------------------------------------------------------------------- */
  const slot = (src, hint, cls = '') => `
    <figure class="img-slot ${cls}">
      <img src="${src}" alt="${hint}" loading="lazy">
      <div class="img-ph">${STAR}<b>${hint}</b><code>${src}</code></div>
    </figure>`;
  function wireSlots(root = document) {
    $$('.img-slot img', root).forEach(img => {
      if (img.dataset.wired) return;
      img.dataset.wired = 1;
      const fig = img.closest('.img-slot');
      const bad = () => fig.classList.add('empty');
      const ok = () => fig.classList.add('loaded');
      img.addEventListener('error', bad);
      img.addEventListener('load', ok);
      if (img.complete) (img.naturalWidth ? ok : bad)();
    });
  }

  /* ---------------------------------------------------------------------
     2. HIỂN THỊ NỘI DUNG
     --------------------------------------------------------------------- */
  $$('[data-text]').forEach(el => { const v = get(el.dataset.text); if (v != null) el.innerHTML = v; });

  const now = new Date();
  const thu = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][now.getDay()];
  $('#today').textContent = `${thu}, ngày ${now.getDate()} tháng ${now.getMonth() + 1} năm ${now.getFullYear()}`;
  $('#bylineDate').textContent = `${D.issue.place}, ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

  const points = D.points || [], timeline = D.timeline || [], quotes = D.quotes || [];
  $('#earPoints').textContent = points.length;
  $('#earEvents').textContent = timeline.length;
  $('#earQuotes').textContent = quotes.length;

  // Mục lục
  const row = (href, text, pg, extra = '') =>
    `<a href="${href}" ${extra}><span>${text}</span><span class="dots"></span><span class="pg">tr. ${pg}</span></a>`;
  $('#toc').innerHTML = [
    `<li>${row('#trang-nhat', 'Xã luận', 1)}</li>`,
    `<li>${row('#coi-nguon', 'Cội nguồn', 2)}</li>`,
    `<li>${row('#luan-diem', 'Năm luận điểm', 3)}</li>`,
    ...points.map((p, i) => `<li class="sub">${row('#luan-diem', `Luận điểm ${p.num}`, 3, `data-open="${i}"`)}</li>`),
    `<li>${row('#bien-nien', 'Biên niên', 4)}</li>`,
    `<li>${row('#loi-bac', 'Lời Bác dạy', 5)}</li>`,
    `<li>${row('#so-lieu', 'Phóng sự số liệu', 6)}</li>`,
    `<li>${row('#giai-phap', 'Bản đồ giải pháp', 7)}</li>`,
    `<li>${row('#hoi-dap', 'Hỏi – đáp nhanh', 8)}</li>`,
    `<li>${row('#tu-lieu', 'Tư liệu', 9)}</li>`
  ].join('');

  // Con số nổi bật
  $('#figures').innerHTML = (D.figures || []).map(f =>
    `<div><b class="count" data-to="${f.value}" data-dec="${f.dec}" data-suffix="${f.suffix}">${fmt(0, f.dec)}${f.suffix}</b><span>${f.label}</span></div>`).join('');

  // Xã luận
  const ed = D.editorial;
  $('#editorialBody').innerHTML = ed.body.map(p => `<p>${p}</p>`).join('');
  const leadImg = $('#leadImg'), fig = $('#leadFig');
  leadImg.alt = ed.hint;
  leadImg.addEventListener('load', () => fig.classList.add('has-img'));
  leadImg.addEventListener('error', () => {
    $('#leadTag').textContent = `Ảnh: ${ed.image}`;
    $('#leadHint').textContent = `(Gợi ý ảnh: ${ed.hint}.)`;
  });
  leadImg.src = ed.image;

  // Dải tin chạy
  const tick = (D.ticker || []).map(q => `<span class="ticker-item">${STAR}${q}</span>`).join('');
  $('#ticker').innerHTML = tick + tick;

  // Cội nguồn
  const o = D.origins;
  $('#origins').innerHTML = `
    <article class="o-col" data-reveal>
      <span class="kicker">Hoàn cảnh</span>
      <h3 class="o-title">${o.context.title}</h3>
      ${slot(o.context.image, o.context.hint, 'r43')}
      <div class="o-stats">${o.context.stats.map(s => `<div><b>${s.value}</b><span>${s.label}</span></div>`).join('')}</div>
      <p class="o-text">${o.context.text}</p>
    </article>
    <article class="o-col" data-reveal style="--d:120ms">
      <span class="kicker">Lý luận</span>
      <h3 class="o-title">Ba cơ sở lý luận</h3>
      <ol class="theory">${o.theory.map((t, i) => `<li><b class="t-num">${i + 1}</b><div><h4>${t.title}</h4><p>${t.text}</p></div></li>`).join('')}</ol>
    </article>
    <article class="o-col" data-reveal style="--d:240ms">
      <span class="kicker">Phương pháp</span>
      <h3 class="o-title">Tiếp thu có chọn lọc</h3>
      <p class="o-lead">${o.selective}</p>
      <div class="o-seal">${STAR}<span>Không rập khuôn,<br>không máy móc</span></div>
    </article>`;

  // Năm luận điểm
  $('#points').innerHTML = points.map((p, i) => `
    <article class="chapter${i === 0 ? ' featured' : ''}" data-spot data-index="${i}" data-cursor-label="Đọc" tabindex="0" role="button" aria-label="Đọc luận điểm ${p.num}" data-reveal style="--d:${(i % 3) * 90}ms">
      <span class="num">${p.num}</span>
      ${i === 0 ? slot(p.image, p.hint, 'r169') : ''}
      <span class="kicker">Luận điểm ${p.num}</span>
      <h3><span>${p.title}</span></h3>
      <p>${p.card}</p>
      <blockquote class="c-quote">${p.quote}</blockquote>
      <div class="card-foot">
        <span class="tags">${p.stories.length ? `<i>${p.stories.length} câu chuyện</i>` : ''}<i>${p.wins.length} thành tựu</i><i>${p.limits.length} hạn chế</i></span>
        <span class="more">Đọc toàn văn <i>→</i></span>
      </div>
    </article>`).join('');

  // Biên niên
  $('#tlTrack').innerHTML = timeline.map((t, i) => `
    <div class="tl-item" data-spot>
      <span class="tl-pin"></span>
      <div class="tl-year">${t.year}</div>
      <span class="tl-date">Mốc ${String(i + 1).padStart(2, '0')}</span>
      <h4>${t.title}</h4>
      <p>${t.text}</p>
    </div>`).join('');

  // Lời Bác
  $('#quoteTrack').innerHTML = quotes.map((q, i) => {
    let n = 0;
    const words = q.text.split(' ').map(w => `<span class="w" style="--i:${n++}">${w}</span>`).join(' ');
    return `<figure class="quote-slide${i === 0 ? ' active' : ''}"><span class="q-index">${String(i + 1).padStart(2, '0')} / ${String(quotes.length).padStart(2, '0')}</span><blockquote class="quote-text">“${words}”</blockquote><figcaption class="quote-src">${q.source}</figcaption></figure>`;
  }).join('');
  $('#qDots').innerHTML = quotes.map((_, i) => `<button class="${i === 0 ? 'active' : ''}" aria-label="Câu ${i + 1}"></button>`).join('');

  /* ---------------------------------------------------------------------
     3. PHÓNG SỰ SỐ LIỆU
     --------------------------------------------------------------------- */
  const data = D.data;
  $('#statGrid').innerHTML = data.highlights.map((s, i) =>
    `<div class="stat" data-reveal style="--d:${(i % 4) * 80}ms"><span class="s-label">${s.label}</span><b class="s-value">${s.value}</b><span class="s-note">${s.note}</span></div>`).join('');

  const table = (head, rows) => `<table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, j) => j ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;

  // Thanh ngang: tăng trưởng ASEAN-6 (một chuỗi, Việt Nam được nhấn)
  const aMax = 10;
  $('#chartAsean').innerHTML = data.asean.map(([n, v]) => `
    <div class="hb-row${n === 'Việt Nam' ? ' hl' : ''}" data-tip="<b>${n}</b>Tăng trưởng GDP 2025: ${fmt(v, 2)}%">
      <span class="hb-name">${n}</span>
      <span class="hb-track"><i style="--w:${v / aMax * 100}%"></i></span>
      <span class="hb-val">${fmt(v, v % 1 ? (String(v).split('.')[1].length) : 1)}</span>
    </div>`).join('') + `<div class="hb-axis"><span></span><span class="ax">${[0, 2, 4, 6, 8, 10].map(t => `<i style="left:${t / aMax * 100}%">${t}</i>`).join('')}</span><span></span></div>`;
  $('#tblAsean').innerHTML = table(['Nước', 'Tăng trưởng GDP 2025 (%)'], data.asean.map(([n, v]) => [n, fmt(v, 2)]));

  // Năng suất: Việt Nam bằng bao nhiêu % nước so sánh
  $('#chartProd').innerHTML = data.productivity.map(([n, v]) => `
    <div class="mt-row" data-tip="<b>So với ${n}</b>Năng suất lao động Việt Nam bằng ${fmt(v, 1)}%">
      <span class="mt-name">Việt Nam bằng <b>${fmt(v, 1)}%</b> ${n}</span>
      <span class="mt-track"><i style="--w:${v}%"></i></span>
    </div>`).join('') + `<p class="mt-ref"><i></i>100% = năng suất của nước so sánh</p>`;
  $('#tblProd').innerHTML = table(['Nước so sánh', 'Năng suất Việt Nam bằng (%)'], data.productivity.map(([n, v]) => [n, fmt(v, 1)]));

  // Thanh phân đoạn
  function segbar(el, parts) {
    const total = parts.reduce((s, p) => s + p[1], 0);
    el.innerHTML = `
      <div class="sb-bar" role="img" aria-label="${parts.map(p => `${p[0]} ${fmt(p[1], 2)}%`).join(', ')}">
        ${parts.map(([n, v], i) => `<span class="sb-part" tabindex="0" style="--w:${v / total * 100}%;--c:${SERIES[i]}" data-tip="<b>${n}</b>${fmt(v, 2)}% tổng"><em>${v / total * 100 >= 10 ? fmt(v, 1) + '%' : ''}</em></span>`).join('')}
      </div>
      <ul class="legend">${parts.map(([n], i) => `<li><i style="background:${SERIES[i]}"></i>${n}</li>`).join('')}</ul>`;
  }
  segbar($('#chartGdp'), data.gdpStructure);
  segbar($('#chartInv'), data.investment);
  $('#tblGdp').innerHTML = table(['Khu vực', 'Tỷ trọng (%)'], data.gdpStructure.map(([n, v]) => [n, fmt(v, 2)]));
  $('#tblInv').innerHTML = table(['Khu vực', 'Tỷ trọng (%)'], data.investment.map(([n, v]) => [n, fmt(v, 1)]));

  $('#tblDoimoi').innerHTML = table(['Chỉ tiêu', 'Trước Đổi mới', 'Hiện nay'], data.doimoi);
  $('#tblMatrix').innerHTML = table(['Luận điểm', 'Điểm sáng', 'Điểm nghẽn', 'Chỉ số then chốt'], data.matrix);

  // Vòng phụ thuộc FDI
  (function buildCycle() {
    const steps = data.fdiCycle, n = steps.length, R = 118, C = 160;
    const pos = i => { const a = -Math.PI / 2 + i / n * Math.PI * 2; return [C + Math.cos(a) * R, C + Math.sin(a) * R]; };
    let arcs = '';
    for (let i = 0; i < n; i++) {
      const a1 = -Math.PI / 2 + (i + .2) / n * Math.PI * 2, a2 = -Math.PI / 2 + (i + .8) / n * Math.PI * 2;
      const x1 = C + Math.cos(a1) * R, y1 = C + Math.sin(a1) * R, x2 = C + Math.cos(a2) * R, y2 = C + Math.sin(a2) * R;
      arcs += `<path class="cy-arc" data-i="${i}" d="M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)}" marker-end="url(#arrow)"/>`;
    }
    const nodes = steps.map((_, i) => { const [x, y] = pos(i); return `<g class="cy-node" data-i="${i}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})" tabindex="0" role="button" aria-label="Bước ${i + 1}"><circle r="24"/><text dy="6">${i + 1}</text></g>`; }).join('');
    $('#fdiCycle').innerHTML = `
      <svg viewBox="0 0 320 320" class="cy-svg" data-cursor-label="Xem">
        <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>
        <circle class="cy-ring" cx="${C}" cy="${C}" r="${R}"/>
        ${arcs}${nodes}
        <text class="cy-center" x="${C}" y="${C - 6}">Vòng</text>
        <text class="cy-center sm" x="${C}" y="${C + 16}">phụ thuộc FDI</text>
      </svg>
      <div class="cy-detail" aria-live="polite"><span class="cy-step" id="cyStep"></span><p id="cyText"></p></div>
      <ol class="cy-list">${steps.map((s, i) => `<li data-i="${i}">${s}</li>`).join('')}</ol>`;
    let cur = 0, timer;
    const show = i => {
      cur = (i + n) % n;
      $$('#fdiCycle .cy-node').forEach(g => g.classList.toggle('on', +g.dataset.i === cur));
      $$('#fdiCycle .cy-arc').forEach(a => a.classList.toggle('on', +a.dataset.i === cur));
      $$('#fdiCycle .cy-list li').forEach(li => li.classList.toggle('on', +li.dataset.i === cur));
      $('#cyStep').textContent = `Bước ${cur + 1}/${n}`;
      $('#cyText').textContent = steps[cur];
    };
    const auto = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => show(cur + 1), 2800); };
    $$('#fdiCycle .cy-node, #fdiCycle .cy-list li').forEach(el => {
      el.addEventListener('mouseenter', () => { clearInterval(timer); show(+el.dataset.i); });
      el.addEventListener('focus', () => { clearInterval(timer); show(+el.dataset.i); });
      el.addEventListener('click', () => show(+el.dataset.i));
    });
    $('#fdiCycle').addEventListener('mouseleave', auto);
    show(0); auto();
  })();

  /* ---------------------------------------------------------------------
     4. BẢN ĐỒ GIẢI PHÁP · HỎI – ĐÁP · TƯ LIỆU
     --------------------------------------------------------------------- */
  $('#solutions').innerHTML = (D.solutions || []).map((s, i) => `
    <article class="sol" data-spot data-reveal style="--d:${(i % 2) * 120}ms">
      <div class="sol-head"><b class="sol-num">${String(i + 1).padStart(2, '0')}</b><h3>${s.title}</h3></div>
      ${slot(s.image, s.hint, 'r219')}
      <div class="sol-basis"><span class="lbl">Cơ sở tư tưởng Hồ Chí Minh</span><p>${s.basis}</p></div>
      <div class="sol-limit"><span class="lbl">Hạn chế cần khắc phục</span><p>${s.limit}</p></div>
      <span class="lbl">Giải pháp trọng tâm</span>
      <ul class="sol-acts">${s.actions.map(([h, t]) => `<li><b>${h}</b>: ${t}</li>`).join('')}</ul>
    </article>`).join('');

  const quiz = D.quiz || [];
  const letters = ['A', 'B', 'C', 'D'];
  function renderQuiz() {
    $('#quizTotal').textContent = quiz.length;
    $('#quizScore').textContent = 0;
    $('#quiz').innerHTML = quiz.map((q, i) => `
      <article class="qa" data-q="${i}" data-reveal>
        <h4><span>Câu ${i + 1}</span>${q.q}</h4>
        <div class="qa-opts">${q.options.map((op, j) => `<button class="qa-opt" data-j="${j}"><b>${letters[j]}</b><span>${op}</span><i class="qa-mark" aria-hidden="true"></i></button>`).join('')}</div>
        <p class="qa-exp"><span class="qa-verdict"></span><em>Giải thích:</em> ${q.explain}</p>
      </article>`).join('');
    $$('.qa').forEach(card => revObs && revObs.observe(card));
  }
  let revObs = null;
  renderQuiz();
  $('#quiz').addEventListener('click', e => {
    const btn = e.target.closest('.qa-opt'); if (!btn) return;
    const card = btn.closest('.qa'); if (card.classList.contains('done')) return;
    const q = quiz[+card.dataset.q], j = +btn.dataset.j, ok = j === q.answer;
    card.classList.add('done', ok ? 'right' : 'wrong');
    btn.classList.add('picked');
    $$('.qa-opt', card).forEach(b => { b.disabled = true; if (+b.dataset.j === q.answer) b.classList.add('correct'); });
    $('.qa-verdict', card).textContent = ok ? '✔ Chính xác. ' : `✕ Chưa đúng — đáp án ${letters[q.answer]}. `;
    $('#quizScore').textContent = $$('.qa.right').length;
    if (ok && !reduceMotion) { const r = btn.getBoundingClientRect(); for (let k = 0; k < 24; k++) spawn(r.left + r.width / 2, r.top + r.height / 2, true); }
  });
  $('#quizReset').addEventListener('click', () => { renderQuiz(); $$('.qa').forEach(c => c.classList.add('in')); });

  $('#refs').innerHTML = (D.references || []).map(r => {
    const link = r.url ? ` — <a href="${r.url}" target="_blank" rel="noopener">${new URL(r.url).hostname.replace(/^www\./, '')}</a>` : '';
    return `<li data-reveal>${r.text}${link}</li>`;
  }).join('');

  wireSlots();

  /* ---------------------------------------------------------------------
     5. HOA VĂN TRỐNG ĐỒNG
     --------------------------------------------------------------------- */
  function drumSVG() {
    const Cc = (r, w = 2) => `<circle r="${r}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
    let s = '';
    const pts = [];
    for (let i = 0; i < 28; i++) {
      const r = i % 2 ? 34 : 150, a = (i / 28) * Math.PI * 2 - Math.PI / 2;
      pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    s += `<polygon points="${pts.join(' ')}" fill="currentColor" opacity=".9"/>` + Cc(165) + Cc(175, 1);
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; s += `<circle cx="${(Math.cos(a) * 200).toFixed(1)}" cy="${(Math.sin(a) * 200).toFixed(1)}" r="6" fill="currentColor"/>`; }
    s += Cc(225, 1) + Cc(235);
    for (let i = 0; i < 140; i++) {
      const a = i / 140 * Math.PI * 2, c = Math.cos(a), si = Math.sin(a), b = (i % 2 ? 4 : 0);
      s += `<line x1="${(c * 245).toFixed(1)}" y1="${(si * 245).toFixed(1)}" x2="${(c * (290 - b)).toFixed(1)}" y2="${(si * (290 - b)).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
    }
    s += Cc(300) + Cc(310, 1);
    const bird = 'M-34,6 C-20,-2 -8,-4 2,-2 L18,-24 C22,-12 20,-4 14,2 L34,4 C22,10 8,12 -6,10 C-16,12 -26,10 -34,6Z';
    for (let i = 0; i < 16; i++) s += `<g transform="rotate(${i / 16 * 360}) translate(0,-347) rotate(90)"><path d="${bird}" fill="currentColor"/></g>`;
    s += Cc(385) + Cc(395, 1);
    for (let i = 0; i < 44; i++) {
      const a = i / 44 * Math.PI * 2, x = (Math.cos(a) * 432).toFixed(1), y = (Math.sin(a) * 432).toFixed(1);
      s += `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`;
    }
    s += Cc(470) + Cc(482, 3);
    return `<svg viewBox="-500 -500 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
  }
  const drum = drumSVG();
  ['#drum', '#tlBg', '#revealLayer'].forEach(sel => { const el = $(sel); if (el) el.innerHTML = drum; });

  /* ---------------------------------------------------------------------
     6. MÀN MỞ ĐẦU + TÊN BÁO TÁCH CHỮ + CHỮ GÕ
     --------------------------------------------------------------------- */
  let ci = 0;
  $$('.split').forEach(el => {
    el.innerHTML = [...el.textContent.trim()].map(ch =>
      ch === ' ' ? `<span class="char space" style="--i:${ci++}"> </span>` : `<span class="char" style="--i:${ci++}">${ch}</span>`).join('');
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

  const heroLines = [
    'Nếu dân đói, Đảng và Chính phủ có lỗi.',
    'Tăng gia là tay phải của hạnh phúc.',
    'Nông nghiệp ta thịnh thì nước ta thịnh.',
    'Công tư đều lợi, chủ thợ đều lợi.'
  ];
  const typed = $('#typed');
  let li = 0;
  function typeLoop() {
    if (reduceMotion) { typed.textContent = heroLines[0]; return; }
    const line = [...heroLines[li]];
    let i = 0;
    const type = () => { typed.textContent = line.slice(0, ++i).join(''); if (i < line.length) setTimeout(type, 55 + Math.random() * 45); else setTimeout(erase, 2600); };
    const erase = () => { typed.textContent = line.slice(0, --i).join(''); if (i > 0) setTimeout(erase, 22); else { li = (li + 1) % heroLines.length; setTimeout(typeLoop, 400); } };
    type();
  }

  /* ---------------------------------------------------------------------
     7. CON TRỎ + TOOLTIP
     --------------------------------------------------------------------- */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const dot = $('#cursorDot'), ring = $('#cursorRing'), ringLabel = ring.querySelector('span');
  const tip = $('#tip');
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
      const t = e.target.closest('[data-cursor-label], a, button, [data-tilt], [data-tip], .ear, .refs li, .figures div, .stat, .cy-node');
      body.classList.remove('cursor-hover', 'cursor-label');
      if (!t) return;
      if (t.dataset.cursorLabel && !e.target.closest('[data-tip], .cy-node')) { ringLabel.textContent = t.dataset.cursorLabel; body.classList.add('cursor-label'); }
      else body.classList.add('cursor-hover');
    });
    (function ringLoop() {
      rx = lerp(rx, mouse.x, .2); ry = lerp(ry, mouse.y, .2); scale = lerp(scale, targetScale, .25);
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale})`;
      requestAnimationFrame(ringLoop);
    })();
  }
  const placeTip = (x, y) => {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.transform = `translate(${clamp(x + 16, 8, innerWidth - w - 8)}px, ${clamp(y - h - 14, 8, innerHeight - h - 8)}px)`;
  };
  document.addEventListener('pointermove', e => {
    const t = e.target.closest('[data-tip]');
    if (!t) { tip.classList.remove('show'); return; }
    tip.innerHTML = t.dataset.tip; tip.classList.add('show'); placeTip(e.clientX, e.clientY);
  });
  document.addEventListener('focusin', e => {
    const t = e.target.closest('[data-tip]'); if (!t) return;
    const r = t.getBoundingClientRect(); tip.innerHTML = t.dataset.tip; tip.classList.add('show'); placeTip(r.left + r.width / 2, r.top);
  });
  document.addEventListener('focusout', () => tip.classList.remove('show'));

  /* ---------------------------------------------------------------------
     8. VỆT SAO + BÙNG SAO
     --------------------------------------------------------------------- */
  const fx = $('#fx'), fxc = fx.getContext('2d');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let sparks = [];
  const sizeFx = () => { fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; fxc.setTransform(dpr, 0, 0, dpr, 0, 0); };
  sizeFx(); addEventListener('resize', sizeFx);
  function starPath(ctx, x, y, r, rot) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .45 : r, a = rot + i * Math.PI / 5 - Math.PI / 2; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    ctx.closePath();
  }
  function spawn(x, y, burst) {
    const ang = Math.random() * Math.PI * 2, sp = burst ? 2 + Math.random() * 5 : Math.random() * .6;
    sparks.push({
      x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (burst ? 1 : -.3),
      r: burst ? 3 + Math.random() * 5 : 1.5 + Math.random() * 2.5, rot: Math.random() * 6, vr: (Math.random() - .5) * .2,
      life: 1, decay: burst ? .015 + Math.random() * .015 : .025 + Math.random() * .02,
      hue: ['#d4a73a', '#f0d27a', '#c0392b', '#a52222'][Math.floor(Math.random() * (burst ? 4 : 2))]
    });
  }
  if (!reduceMotion) {
    let lx = 0, ly = 0;
    addEventListener('mousemove', e => { if (Math.hypot(e.clientX - lx, e.clientY - ly) > 16) { spawn(e.clientX, e.clientY, false); lx = e.clientX; ly = e.clientY; } }, { passive: true });
    addEventListener('click', e => { if (!e.target.closest('.qa-opt')) for (let i = 0; i < 18; i++) spawn(e.clientX, e.clientY, true); });
    (function fxLoop() {
      fxc.clearRect(0, 0, innerWidth, innerHeight);
      sparks = sparks.filter(p => p.life > 0);
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vy += .06; p.vx *= .98; p.rot += p.vr; p.life -= p.decay;
        fxc.globalAlpha = Math.max(p.life, 0); fxc.fillStyle = p.hue;
        starPath(fxc, p.x, p.y, p.r * (.5 + p.life * .5), p.rot); fxc.fill();
      }
      fxc.globalAlpha = 1;
      requestAnimationFrame(fxLoop);
    })();
  }

  /* ---------------------------------------------------------------------
     9. ẢNH TRANG NHẤT: BỤI VÀNG + THỊ SAI
     --------------------------------------------------------------------- */
  const hc = $('#heroCanvas'), hctx = hc.getContext('2d');
  let hw = 0, hh = 0, dust = [], figVisible = true;
  const hm = { x: -9999, y: -9999 };
  function sizeHero() {
    hw = fig.clientWidth; hh = fig.clientHeight;
    hc.width = hw * dpr; hc.height = hh * dpr; hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dust = Array.from({ length: Math.round(clamp(hw * hh / 5000, 30, 110)) }, () => ({
      x: Math.random() * hw, y: Math.random() * hh, vx: (Math.random() - .5) * .25, vy: -.15 - Math.random() * .35,
      r: .6 + Math.random() * 2, a: .3 + Math.random() * .6, tw: Math.random() * 6
    }));
  }
  sizeHero(); new ResizeObserver(sizeHero).observe(fig);
  fig.addEventListener('mousemove', e => {
    const r = fig.getBoundingClientRect();
    hm.x = e.clientX - r.left; hm.y = e.clientY - r.top;
    if (reduceMotion) return;
    const nx = hm.x / r.width - .5, ny = hm.y / r.height - .5;
    $('#drum').style.transform = `translate3d(${nx * 30}px, ${ny * 22}px, 0) rotate(${nx * 14}deg)`;
    leadImg.style.transform = `scale(1.06) translate(${nx * -12}px, ${ny * -8}px)`;
  });
  fig.addEventListener('mouseleave', () => { hm.x = hm.y = -9999; $('#drum').style.transform = ''; leadImg.style.transform = ''; });
  new IntersectionObserver(([en]) => { figVisible = en.isIntersecting; }).observe(fig);
  (function heroLoop(t) {
    requestAnimationFrame(heroLoop);
    if (!figVisible) return;
    hctx.clearRect(0, 0, hw, hh);
    const near = [];
    for (const p of dust) {
      const dx = p.x - hm.x, dy = p.y - hm.y, d = Math.hypot(dx, dy);
      if (d < 120 && d > 0) { const f = (120 - d) / 120; p.vx += dx / d * f * .6; p.vy += dy / d * f * .6; near.push([p, d]); }
      p.vx *= .96; p.vy = lerp(p.vy, -.25, .02);
      if (!reduceMotion) { p.x += p.vx; p.y += p.vy; }
      if (p.y < -10) { p.y = hh + 10; p.x = Math.random() * hw; }
      if (p.y > hh + 12) p.y = -8;
      if (p.x < -10) p.x = hw + 10; else if (p.x > hw + 10) p.x = -10;
      const tw = .6 + Math.sin((t || 0) / 600 + p.tw) * .4;
      hctx.beginPath(); hctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      hctx.fillStyle = `rgba(240,210,122,${p.a * tw})`; hctx.fill();
    }
    for (const [p, d] of near) {
      hctx.beginPath(); hctx.moveTo(hm.x, hm.y); hctx.lineTo(p.x, p.y);
      hctx.strokeStyle = `rgba(240,210,122,${(1 - d / 120) * .45})`; hctx.lineWidth = .8; hctx.stroke();
    }
  })();

  /* ---------------------------------------------------------------------
     10. NGHIÊNG 3D + ĐÈN RỌI + NAM CHÂM
     --------------------------------------------------------------------- */
  function spot(el, e) {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    return [x, y];
  }
  $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const [x, y] = spot(el, e);
      if (!reduceMotion && e.pointerType === 'mouse') el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 10}deg) rotateY(${(x - .5) * 12}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
  $$('[data-spot]').forEach(el => el.addEventListener('pointermove', e => spot(el, e)));
  if (finePointer && !reduceMotion) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .3}px, ${(e.clientY - r.top - r.height / 2) * .4}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------------------------------------------------------------------
     11. CUỘN: TIẾN TRÌNH, CHUYÊN MỤC, HIỆN DẦN, ĐẾM SỐ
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
        if (on) { const ul = a.closest('ul'), ar = a.getBoundingClientRect(), ur = ul.getBoundingClientRect(); ul.scrollLeft += (ar.left - ur.left) - (ur.width - ar.width) / 2; }
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('section[id]').forEach(s => secObs.observe(s));

  revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); revObs.unobserve(en.target); } });
  }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
  $$('[data-reveal]').forEach(el => revObs.observe(el));

  const countObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      countObs.unobserve(en.target);
      const el = en.target, to = +el.dataset.to, dec = +el.dataset.dec || 0, suf = el.dataset.suffix || '';
      const dur = reduceMotion ? 1 : 1800, t0 = performance.now();
      (function step(nowT) {
        const k = clamp((nowT - t0) / dur, 0, 1);
        el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)), dec) + suf;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }, { threshold: .6 });
  $$('.count').forEach(el => countObs.observe(el));

  // Thanh biểu đồ mọc ra khi cuộn tới
  const growObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('grow'); growObs.unobserve(en.target); } });
  }, { threshold: .3 });
  $$('.hbars, .meters, .segbar').forEach(el => growObs.observe(el));

  /* ---------------------------------------------------------------------
     12. BIÊN NIÊN: KÉO NGANG
     --------------------------------------------------------------------- */
  const track = $('#tlTrack'), tlBar = $('#tlBar'), tlItems = $$('.tl-item', track);
  const updateTl = () => {
    const max = track.scrollWidth - track.clientWidth;
    tlBar.style.setProperty('--p', max > 0 ? track.scrollLeft / max : 1);
    const r = track.getBoundingClientRect();
    tlItems.forEach(it => { const b = it.getBoundingClientRect(); it.classList.toggle('lit', b.left < r.right - b.width * .4 && b.right > r.left + b.width * .4); });
  };
  track.addEventListener('scroll', () => requestAnimationFrame(updateTl), { passive: true });
  addEventListener('resize', updateTl);
  updateTl();
  const stepW = () => (tlItems[0] ? tlItems[0].offsetWidth : 300) * 2;
  $('#tlPrev').addEventListener('click', () => track.scrollBy({ left: -stepW(), behavior: 'smooth' }));
  $('#tlNext').addEventListener('click', () => track.scrollBy({ left: stepW(), behavior: 'smooth' }));
  let drag = null;
  track.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') drag = { x: e.clientX, left: track.scrollLeft }; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) track.classList.add('dragging');
    track.scrollLeft = drag.left - dx;
  });
  addEventListener('pointerup', () => { if (drag) { drag = null; track.classList.remove('dragging'); } });

  /* ---------------------------------------------------------------------
     13. LỜI BÁC: BẤM, KÉO, TỰ CHẠY
     --------------------------------------------------------------------- */
  const slides = $$('.quote-slide'), dots = $$('#qDots button'), stage = $('#quoteStage');
  let qi = 0, qTimer;
  function go(n) {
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
  addEventListener('pointerup', e => { if (qx === null) return; const dx = e.clientX - qx; qx = null; if (Math.abs(dx) > 50) go(qi + (dx < 0 ? 1 : -1)); });
  stage.addEventListener('mousemove', e => {
    if (reduceMotion) return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    $('#quoteMark').style.transform = `translate(calc(-50% + ${nx * 60}px), ${ny * 40}px) rotate(${nx * 10}deg)`;
  });
  stage.addEventListener('mouseleave', () => { $('#quoteMark').style.transform = ''; });
  restart();

  // Đèn rọi hoa văn ở bản đồ giải pháp
  const sp = $('#giai-phap');
  sp.addEventListener('mousemove', e => {
    const r = sp.getBoundingClientRect();
    sp.style.setProperty('--mx', `${e.clientX - r.left}px`); sp.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------------------------------------------------------------------
     14. TOÀN VĂN LUẬN ĐIỂM
     --------------------------------------------------------------------- */
  const modal = $('#modal');
  let mi = 0, lastFocus = null;
  const kv = (arr, cls) => `<ul class="kv ${cls}">${arr.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul>`;
  function fill(i) {
    mi = (i + points.length) % points.length;
    const p = points[mi];
    $('#mNum').textContent = p.num;
    $('#mLabel').textContent = `Luận điểm ${p.num}`;
    $('#mTitle').textContent = p.title;
    const tabs = [
      ['kt', 'Kiến thức', `
        <div class="m-intro">${slot(p.image, p.hint, 'r43')}<div><blockquote class="m-quote">${p.quote}</blockquote><p class="m-card">${p.card}</p></div></div>
        <h4 class="m-h">Tóm tắt kiến thức</h4>
        <ul class="m-list">${p.knowledge.map(k => `<li>${k}</li>`).join('')}</ul>`],
      ...(p.stories.length ? [['cc', 'Câu chuyện có thật', p.stories.map(s => `
        <article class="story">${slot(s.image, s.hint, 'r43')}<div><h4>${s.title}</h4><p>${s.text}</p></div></article>`).join('')]] : []),
      ['tt', 'Thực tiễn 2025–2026', `
        <div class="m-two">
          <div><h4 class="m-h win">Thành tựu</h4>${kv(p.wins, 'win')}</div>
          <div><h4 class="m-h lim">Hạn chế</h4>${kv(p.limits, 'lim')}</div>
        </div>`],
      ['nd', 'Nhận định', `<div class="verdict"><span class="kicker">Nhận định</span><p>${p.verdict}</p></div>`]
    ];
    $('#mTabs').innerHTML = tabs.map(([id, name], k) => `<button class="tab${k ? '' : ' active'}" data-tab="${id}" role="tab">${name}</button>`).join('');
    $('#mPanels').innerHTML = tabs.map(([id, , html], k) => `<div class="tab-panel${k ? '' : ' active'}" data-panel="${id}">${html}</div>`).join('');
    wireSlots(modal);
    $('.modal-panel').scrollTop = 0;
  }
  const setTab = name => {
    $$('.tab', modal).forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    $$('.tab-panel', modal).forEach(p => p.classList.toggle('active', p.dataset.panel === name));
  };
  $('#mTabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) setTab(t.dataset.tab); });
  function openModal(i) {
    lastFocus = document.activeElement; fill(i);
    modal.classList.add('open'); body.classList.add('no-scroll');
    setTimeout(() => $('.modal-close').focus(), 50);
  }
  function closeModal() {
    modal.classList.remove('open'); body.classList.remove('no-scroll', 'cursor-hover', 'cursor-label');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('.chapter').forEach(card => {
    card.addEventListener('click', () => openModal(+card.dataset.index));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(+card.dataset.index); } });
  });
  $$('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openModal(+a.dataset.open); }));
  $$('[data-close]', modal).forEach(el => el.addEventListener('click', closeModal));
  $('#mPrev').addEventListener('click', () => fill(mi - 1));
  $('#mNext').addEventListener('click', () => fill(mi + 1));
  addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') fill(mi + 1);
    if (e.key === 'ArrowLeft') fill(mi - 1);
  });
})();
