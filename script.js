const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const cv = $('sky'), x = cv.getContext('2d'), colors = ['#ffb21e', '#ff4f7b', '#3fe0c5', '#f6f3ff', '#b58cff'];
  let W, H, sparks = [], lamps = [];
  function size() {const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0)}
  addEventListener('resize', size); size();
  const stars = Array.from({length: 90}, () => [Math.random(), Math.random() * .7, Math.random() * 1.4 + .3]);
  const pick = () => colors[Math.random() * colors.length | 0];
  function burst(px, py) {const c = pick(); for (let i = 0; i < 70; i++) {const a = Math.random() * 6.283, s = Math.sqrt(Math.random()) * 4; sparks.push({x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c})} }
  let pen = false, line = null, ink1 = '#ffb21e';
  const at = e => {const r = cv.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}};
  const dot = q => {const s = {x: q.x, y: q.y, vx: 0, vy: 0, l: 1, c: ink1, h: 1e9}; line.push(s); sparks.push(s)};
  cv.addEventListener('pointerdown', e => {const q = at(e); if (!pen) {burst(q.x, q.y); return } cv.setPointerCapture(e.pointerId); ink1 = colors[Math.random() * colors.length | 0]; line = []; dot(q)});
  cv.addEventListener('pointermove', e => {if (!line || line.length > 500) return; const q = at(e), a = line[line.length - 1], d = Math.hypot(q.x - a.x, q.y - a.y), n = d / 6 | 0; for (let i = 1; i <= n; i++)dot({x: a.x + (q.x - a.x) * i / n, y: a.y + (q.y - a.y) * i / n})});
  function fire() {
    if (!line) return;
    const cx = line.reduce((t, s) => t + s.x, 0) / line.length, cy = line.reduce((t, s) => t + s.y, 0) / line.length;
    line.forEach(s => {s.h = 60; s.vx = (s.x - cx) * .022 + (Math.random() - .5) * .6; s.vy = (s.y - cy) * .022 + (Math.random() - .5) * .6});
    line = null; setTimeout(() => {burst(cx, cy); bang()}, 1000);
  }
  cv.addEventListener('pointerup', fire); cv.addEventListener('pointercancel', fire);
  $('pen').onclick = () => {pen = !pen; cv.style.touchAction = pen ? 'none' : 'manipulation'; $('pen').textContent = pen ? '✅ Done drawing' : '✍️ Draw a firework'; $('pen').setAttribute('aria-pressed', pen)};
  $('wishForm').addEventListener('submit', e => {e.preventDefault(); lamps.push({x: W * (.2 + Math.random() * .6), y: H - 80, t: $('wish').value.trim(), p: Math.random() * 6}); $('wish').value = ''; if (lamps.length > 12) lamps.shift()});
  function lamp(l) {
    x.save(); x.translate(l.x + Math.sin(l.p) * 12, l.y); x.shadowColor = '#ffb21e'; x.shadowBlur = 30;
    const g = x.createLinearGradient(0, -26, 0, 22); g.addColorStop(0, '#ff4f7b'); g.addColorStop(1, '#ffd36b'); x.fillStyle = g;
    x.beginPath(); x.moveTo(-12, 22); x.bezierCurveTo(-30, -34, 30, -34, 12, 22); x.closePath(); x.fill(); x.shadowBlur = 0;
    x.fillStyle = '#f6f3ff'; x.textAlign = 'center'; x.font = "500 15px 'Inter',sans-serif"; x.fillText(l.t, 0, 42); x.restore();
  }
  function draw() {
    x.clearRect(0, 0, W, H); x.fillStyle = '#f6f3ff';
    stars.forEach(([a, b, r]) => x.fillRect(a * W, b * H, r, r));
    sparks = sparks.filter(s => s.l > 0);
    sparks.forEach(s => {if (s.h > 0) {s.h--; x.globalAlpha = 1; x.fillStyle = s.c; x.beginPath(); x.arc(s.x, s.y, 3, 0, 7); x.fill(); return } s.x += s.vx; s.y += s.vy; s.vy += .035; s.vx *= .98; s.l -= .012; x.globalAlpha = Math.max(s.l, 0); x.fillStyle = s.c; x.beginPath(); x.arc(s.x, s.y, 2.2, 0, 7); x.fill()});
    x.globalAlpha = 1;
    lamps = lamps.filter(l => l.y > -50);
    lamps.forEach(l => {l.y -= .7; l.p += .012; lamp(l)});
    requestAnimationFrame(draw);
  }
  draw();
  if (!calm) {const auto = () => {if (!document.hidden) burst(W * (Math.random() < .5 ? .15 : .85), H * (.12 + Math.random() * .4))}; auto(); setInterval(auto, 1800)}

  const msgs = ['May every day of your new year be full of joy.', 'May 2027 bring your dreams a little closer.', 'Leave the old tiredness behind and start a new story. Stay well all year.', 'Stay healthy, stay cheerful and stay close to the people you love.'];
  let m = 0;
  function card() {const t = $('to').value.trim(), f = $('from').value.trim(); $('cTo').textContent = 'Dear ' + (t || 'friend') + ','; $('cMsg').textContent = 'Happy New Year 2027! ' + msgs[m]; $('cFrom').textContent = f ? 'With love, ' + f : ''}
  $('to').oninput = $('from').oninput = card; card();
  $('next').onclick = () => {m = (m + 1) % msgs.length; card()};
  $('copy').onclick = () => {
    const text = ['cTo', 'cMsg', 'cFrom'].map(i => $(i).textContent).filter(Boolean).join('\n');
    const fail = () => {const r = document.createRange(); r.selectNodeContents(document.querySelector('.card')); getSelection().removeAllRanges(); getSelection().addRange(r); $('copy').textContent = 'Text selected, now copy it'};
    try {navigator.clipboard.writeText(text).then(() => {$('copy').textContent = 'Copied'; setTimeout(() => $('copy').textContent = 'Copy greeting', 2000)}, fail)} catch (e) {fail()}
  };

  function calendar() {
    const [y, mo, d] = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Dhaka'}).format(new Date()).split('-').map(Number);
    let n = Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(2027, 0, 1)) / 864e5) + 1; n = Math.min(Math.max(n, 0), 366);
    $('count').textContent = n < 1 ? 'The year is about to begin.' : n > 365 ? '2027 is complete.' : 'Today is day ' + n + ' of the year. ' + (365 - n) + ' days still ahead.';
    $('days').innerHTML = Array.from({length: 365}, (_, i) => '<i class="' + (i + 1 < n ? 'done' : i + 1 === n ? 'now' : '') + '"></i>').join('');
  }
  calendar();

  let goals = [];
  try {const s = JSON.parse(localStorage.getItem('goals2027')); if (Array.isArray(s)) goals = s} catch (e) { }
  function save() {try {localStorage.setItem('goals2027', JSON.stringify(goals))} catch (e) { } }
  function render() {
    $('list').replaceChildren(...goals.map((g, i) => {
      const li = document.createElement('li'), c = document.createElement('input'), l = document.createElement('label'), b = document.createElement('button');
      c.type = 'checkbox'; c.id = 'g' + i; c.checked = g.done; c.onchange = () => {g.done = c.checked; save()};
      l.htmlFor = c.id; l.textContent = g.t; b.type = 'button'; b.textContent = 'Delete'; b.onclick = () => {goals.splice(i, 1); save(); render()};
      li.append(c, l, b); return li
    }));
  }
  $('addForm').addEventListener('submit', e => {e.preventDefault(); const t = $('goal').value.trim(); if (!t) return; goals.push({t, done: false}); $('goal').value = ''; save(); render()});
  render();
  const bc = $('boom'), b = bc.getContext('2d');
  let bits = [], running = false, audio, timers = [];
  function fit() {const d = devicePixelRatio || 1; bc.width = innerWidth * d; bc.height = innerHeight * d; b.setTransform(d, 0, 0, d, 0, 0)}
  addEventListener('resize', fit); fit();
  function explode(px, py, n, power) {
    const c = pick();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.283, v = (.25 + Math.random() * .75) * power;
      bits.push({x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, f: .006 + Math.random() * .008, c: i % 3 ? c : pick(), paper: i % 4 == 0, r: Math.random() * 6})
    }
    if (!running) {running = true; requestAnimationFrame(frame)}
  }
  function frame() {
    b.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter(q => q.l > 0 && q.y < innerHeight + 20);
    bits.forEach(q => {
      q.x += q.vx; q.y += q.vy; q.vx *= .965; q.vy = q.vy * .965 + .13; q.l -= q.f; q.r += .2;
      b.globalAlpha = Math.max(q.l, 0); b.fillStyle = b.strokeStyle = q.c;
      if (q.paper) {b.save(); b.translate(q.x, q.y); b.rotate(q.r); b.fillRect(-5, -3, 10, 6 * Math.abs(Math.sin(q.r))); b.restore()}
      else {b.lineWidth = 2.5; b.beginPath(); b.moveTo(q.x, q.y); b.lineTo(q.x - q.vx * 3, q.y - q.vy * 3); b.stroke()}
    });
    if (bits.length) requestAnimationFrame(frame); else {running = false; b.clearRect(0, 0, innerWidth, innerHeight)}
  }
  function bang() {
    if (!audio || audio.state !== 'running') return;
    const t = audio.currentTime, len = audio.sampleRate * .9 | 0, buf = audio.createBuffer(1, len, audio.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < len; i++)data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = audio.createBufferSource(), low = audio.createBiquadFilter(), g = audio.createGain();
    src.buffer = buf; low.type = 'lowpass'; low.frequency.setValueAtTime(3000, t); low.frequency.exponentialRampToValueAtTime(200, t + .8); g.gain.value = .8;
    src.connect(low).connect(g).connect(audio.destination); src.start(t);
  }
  function blast() {
    timers.forEach(clearTimeout); timers = [];
    const w = innerWidth, h = innerHeight;
    if (calm) {explode(w / 2, h * .35, 60, 8); bang(); return }
    const shots = [[.5, .38, 260, 22], [.15, .25, 110, 14], [.85, .22, 110, 14], [.25, .65, 100, 13], [.78, .6, 100, 13], [.5, .18, 140, 16]];
    shots.forEach(([a, c, n, v], i) => timers.push(setTimeout(() => {explode(w * a, h * c, n, v); bang()}, i * 260)));
    document.querySelectorAll('header,main').forEach(el => {el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake')});
  }
  $('again').onclick = () => {
    try {audio = audio || new (window.AudioContext || window.webkitAudioContext)()} catch (e) { }
    const go = () => {blast(); $('again').textContent = '💥 Blast again'};
    audio ? audio.resume().then(go, go) : go();
  };
  const ink = $('ink'), k = ink.getContext('2d');
  let dots = [], word = '2027', iw, ih, hand = {x: -999, y: -999};
  function spell() {
    const r = ink.getBoundingClientRect(), d = devicePixelRatio || 1; iw = r.width; ih = ink.offsetHeight;
    ink.width = iw * d; ink.height = ih * d; k.setTransform(d, 0, 0, d, 0, 0);
    const off = document.createElement('canvas'); off.width = iw | 0; off.height = ih;
    const o = off.getContext('2d', {willReadFrequently: true}), face = n => "800 " + n + "px Inter,'Noto Sans Bengali',sans-serif";
    o.font = face(100); const n = Math.min(ih * .8, 96 * iw / o.measureText(word).width);
    o.font = face(n); o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText(word, iw / 2, ih / 2);
    const a = o.getImageData(0, 0, off.width, ih).data, to = [];
    for (let y = 0; y < ih; y += 4)for (let x = 0; x < off.width; x += 4)if (a[(y * off.width + x) * 4 + 3] > 128) to.push([x, y]);
    dots = to.map(([tx, ty], i) => {const q = dots[i] || {x: iw / 2, y: ih / 2, vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, c: pick()}; q.tx = tx; q.ty = ty; return q});
  }
  function glow(t) {
    k.clearRect(0, 0, iw, ih);
    for (const q of dots) {
      if (calm) {q.x = q.tx; q.y = q.ty} else {
        q.vx += (q.tx - q.x) * .02; q.vy += (q.ty - q.y) * .02;
        const dx = q.x - hand.x, dy = q.y - hand.y, m = Math.hypot(dx, dy);
        if (m < 45 && m > 0) {q.vx += dx / m * 3; q.vy += dy / m * 3}
        q.vx *= .86; q.vy *= .86; q.x += q.vx; q.y += q.vy
      }
      k.fillStyle = !calm && Math.sin(t / 300 + q.tx) > .96 ? '#fff' : q.c;
      k.beginPath(); k.arc(q.x, q.y, 1.9, 0, 7); k.fill();
    }
    requestAnimationFrame(glow);
  }
  const move = e => {const r = ink.getBoundingClientRect(); hand = {x: e.clientX - r.left, y: e.clientY - r.top}};
  ink.addEventListener('pointermove', move); ink.addEventListener('pointerdown', move);
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(n => ink.addEventListener(n, () => hand = {x: -999, y: -999}));
  function write() {spell(); ink.setAttribute('aria-label', word)}
  $('signForm').addEventListener('submit', e => {e.preventDefault(); word = $('sign').value.trim() || '2027'; $('sign').blur(); dots.forEach(q => {q.vx = (Math.random() - .5) * 40; q.vy = (Math.random() - .5) * 40}); write(); blast()});
  addEventListener('resize', () => {if (dots.length) spell()});
  function start() {(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {write(); requestAnimationFrame(glow)})}
  document.documentElement.classList.add('intro');
  $('gate').onclick = () => {
    $('gate').remove();
    $('again').onclick();
    setTimeout(() => document.documentElement.classList.remove('intro'), calm ? 0 : 2200);
    setTimeout(start, calm ? 0 : 2200);
  };
  function shape(kind, cx, cy, r) {
    const c = pick();
    for (let i = 0; i < 90; i++) {
      const t = i / 90 * 6.283; let px = Math.cos(t), py = Math.sin(t);
      if (kind === 'heart') {px = Math.sin(t) ** 3; py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16}
      if (kind === 'star') {const u = i / 9, j = u | 0, f = u - j, v = n => {const a = n * .6283 - 1.5708, m = n % 2 ? .45 : 1; return [Math.cos(a) * m, Math.sin(a) * m]}, A = v(j), B = v(j + 1); px = A[0] + (B[0] - A[0]) * f; py = A[1] + (B[1] - A[1]) * f}
      sparks.push({x: cx + px * r, y: cy + py * r, vx: px * 1.6, vy: py * 1.6, l: 1, c, h: 50});
    }
  }
  let showing = [];
  $('show').onclick = () => {
    const btn = $('show'), name = $('sign').value.trim() || $('from').value.trim();
    btn.disabled = true; scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'});
    showing = []; let t = 0;
    const cue = (gap, f) => {t += gap; showing.push(setTimeout(f, t))};
    const say = w => {word = w; write()};
    ['5', '4', '3', '2', '1'].forEach(n => cue(1000, () => {say(n); bang()}));
    ['HAPPY', 'NEW', 'YEAR', '2027'].forEach(w => cue(1600, () => {say(w); blast()}));
    if (!calm) {
      ['heart', 'star', 'ring', 'heart', 'star', 'ring'].forEach((k, i) => cue(i ? 800 : 1800, () => {shape(k, W * [.25, .75, .5][i % 3], H * [.62, .6, .5][i % 3], Math.min(W * .2, 90)); bang()}));
      for (let i = 0; i < 12; i++)cue(i ? 180 : 800, () => lamps.push({x: W * (.08 + Math.random() * .84), y: H - 60, t: '', p: Math.random() * 6}));
    }
    if (name) cue(2000, () => {say(name); blast()});
    cue(4000, () => {say('2027'); btn.disabled = false; btn.textContent = '🎬 Watch the show again'});
  };
  // soft original tune made in the browser, no audio file needed
  let tune = null, beat = 0;
  const notes = [0, 4, 7, 9, 12, 9, 7, 4, 2, 5, 9, 12, 14, 12, 9, 5], bass = [0, 2];
  function tone(semi, dur, vol, type) {
    const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = 261.63 * 2 ** (semi / 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
  }
  function step() {
    if (document.hidden || !audio) return;
    tone(notes[beat % 16], .6, .12, 'triangle');
    if (beat % 8 === 0) tone(bass[(beat / 8) % 2] - 12, 2.2, .1, 'sine');
    beat++;
  }
  $('music').onclick = () => {
    const b = $('music');
    if (tune) {clearInterval(tune); tune = null}
    else {try {audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume()} catch (e) {return } beat = 0; tune = setInterval(step, 300)}
    b.textContent = tune ? '🎵 Music on' : '🎵 Music off'; b.setAttribute('aria-pressed', !!tune);
  };
  // the photo is read on this device only and is never uploaded
  $('pic').onchange = () => {
    const f = $('pic').files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {$('face').src = rd.result; $('face').hidden = false; $('nopic').hidden = false};
    rd.readAsDataURL(f);
  };
  $('nopic').onclick = () => {$('face').hidden = true; $('face').removeAttribute('src'); $('nopic').hidden = true; $('pic').value = ''};