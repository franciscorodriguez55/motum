/**
 * Ania by Motum — Widget flotante
 * Archivo: /src/js/ania-widget.js
 *
 * Uso:
 *   import initAniaWidget from './ania-widget.js';
 *   initAniaWidget({
 *     greeting: 'Hola, soy Ania. ¿En qué te ayudo?',
 *     logoSrc: '/public/imagenes/logo-ania.png',
 *     logoCandidates: ['/imagenes/logo-ania.png'],
 *     onSendMessage: async (text, api) => 'Respuesta de Ania',
 *   });
 *
 * Auto-montaje de respaldo: si no se llama a initAniaWidget(), se monta solo al cargar.
 * Para desactivarlo: window.__ANIA_WIDGET_DISABLE_AUTOINIT__ = true
 */

var P = {
  lavanda: '#BDBAF0',
  violeta: '#9A9FE6',
  azul: '#2252E8',
  indigo: '#6170D0',
  profundo: '#2D3A9E',
  medianoche: '#0B1A4A',
  niebla: '#F3F5FA',
  pizarra: '#34405C',
};
function rgb(h) {
  var n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function ra(c, a) {
  return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
}
function rg(h, a) {
  return ra(rgb(h), a);
}
var BTN = 84,
  PAD = 34,
  SZ = BTN + PAD * 2,
  C = SZ / 2,
  CORE = 34,
  RING = 38,
  MAXR = C - 1,
  TAU = Math.PI * 2;
function rand(a, b) {
  return a + Math.random() * (b - a);
}
function sgn(p) {
  return Math.random() < (p || 0.5) ? 1 : -1;
}

var css =
  '.ania-widget{position:fixed;right:' +
  PAD +
  'px;bottom:' +
  PAD +
  'px;z-index:2147483000;width:' +
  BTN +
  'px;height:' +
  BTN +
  'px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:' +
  P.pizarra +
  '}' +
  '.ania-widget *{box-sizing:border-box}' +
  '.ania-widget .ania-fab{position:relative!important;display:block!important;width:' +
  BTN +
  'px!important;height:' +
  BTN +
  'px!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important;text-align:center!important}' +
  '.ania-widget .ania-canvas{position:absolute!important;display:block!important;left:-' +
  PAD +
  'px!important;top:-' +
  PAD +
  'px!important;right:auto!important;bottom:auto!important;width:' +
  SZ +
  'px!important;height:' +
  SZ +
  'px!important;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;transform:none!important}' +
  '.ania-widget .ania-logo{position:absolute!important;left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;width:38px!important;height:auto!important;min-width:0!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;transform:translate(-50%,-50%)!important}' +
  '.ania-fab{position:relative;display:block;width:' +
  BTN +
  'px;height:' +
  BTN +
  'px;padding:0;border:0;border-radius:50%;background:transparent;cursor:pointer;transition:transform .25s}' +
  '.ania-fab:hover{transform:scale(1.04)}.ania-fab:focus-visible{outline:2px solid ' +
  P.niebla +
  ';outline-offset:5px}' +
  '.ania-canvas{position:absolute;left:-' +
  PAD +
  'px;top:-' +
  PAD +
  'px;width:' +
  SZ +
  'px;height:' +
  SZ +
  'px;pointer-events:none;filter:blur(.55px)}' +
  '.ania-logo{position:absolute;left:50%;top:50%;width:38px;height:auto;transform:translate(-50%,-50%);object-fit:contain;pointer-events:none;filter:drop-shadow(0 2px 6px ' +
  rg(P.medianoche, 0.35) +
  ')}' +
  '.ania-fb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);line-height:0;filter:drop-shadow(0 2px 6px ' +
  rg(P.medianoche, 0.35) +
  ');color:' +
  P.medianoche +
  ';font-weight:700;font-size:20px;letter-spacing:.01em;pointer-events:none;text-shadow:0 0 8px ' +
  rg(P.niebla, 0.9) +
  '}' +
  '[hidden]{display:none!important}' +
  '.ania-panel{position:absolute;right:0;bottom:' +
  (BTN + 18) +
  'px;width:min(370px,calc(100vw - 40px));height:min(520px,calc(100vh - 160px));display:flex;flex-direction:column;overflow:hidden;background:' +
  P.niebla +
  ';border-radius:20px;box-shadow:0 24px 60px -12px ' +
  rg(P.medianoche, 0.55) +
  ',0 0 0 1px ' +
  rg(P.lavanda, 0.55) +
  ';opacity:0;visibility:hidden;transform:translateY(12px) scale(.98);transform-origin:bottom right;transition:opacity .22s,transform .22s,visibility 0s linear .22s}' +
  '.ania-panel.open{opacity:1;visibility:visible;transform:none;transition:opacity .22s,transform .22s,visibility 0s}' +
  '.ania-head{display:flex;align-items:center;gap:10px;padding:14px 14px 14px 16px;background:linear-gradient(135deg,' +
  P.medianoche +
  ',' +
  P.profundo +
  ');color:' +
  P.niebla +
  '}' +
  '.ania-head .t{flex:1;line-height:1.2}.ania-head strong{display:block;font-size:15px}.ania-head span{font-size:12px;color:' +
  P.lavanda +
  '}' +
  '.ania-x{width:32px;height:32px;display:grid;place-items:center;border:0;border-radius:50%;background:transparent;color:' +
  P.niebla +
  ';cursor:pointer}.ania-x:hover{background:' +
  rg(P.lavanda, 0.22) +
  '}' +
  '.ania-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:' +
  P.niebla +
  '}' +
  '.ania-m{max-width:84%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}' +
  '.ania-m.bot{align-self:flex-start;background:' +
  rg(P.lavanda, 0.38) +
  ';color:' +
  P.medianoche +
  ';border-bottom-left-radius:5px}' +
  '.ania-m.user{align-self:flex-end;background:' +
  P.profundo +
  ';color:' +
  P.niebla +
  ';border-bottom-right-radius:5px}' +
  '.ania-m.alert{align-self:stretch;max-width:100%;font-size:13px;color:' +
  P.pizarra +
  ';background:' +
  rg(P.indigo, 0.14) +
  ';border:1px solid ' +
  P.indigo +
  ';border-radius:12px}' +
  '.ania-form{display:flex;gap:8px;align-items:center;padding:12px;border-top:1px solid ' +
  rg(P.lavanda, 0.65) +
  ';background:' +
  P.niebla +
  '}' +
  '.ania-in{flex:1;min-width:0;padding:11px 14px;font:inherit;font-size:14px;color:' +
  P.pizarra +
  ';background:' +
  P.niebla +
  ';border:1px solid ' +
  P.lavanda +
  ';border-radius:999px;outline:none}' +
  '.ania-in:focus{border-color:' +
  P.indigo +
  ';box-shadow:0 0 0 3px ' +
  rg(P.indigo, 0.25) +
  '}' +
  '.ania-send{width:42px;height:42px;display:grid;place-items:center;border:0;border-radius:50%;background:' +
  P.profundo +
  ';color:' +
  P.niebla +
  ';cursor:pointer}.ania-send:hover{background:' +
  P.medianoche +
  '}' +
  '@media(max-width:480px){.ania-widget{right:20px;bottom:20px}}' +
  '@media(prefers-reduced-motion:reduce){.ania-fab,.ania-panel,.ania-panel.open{transition:none}.ania-fab:hover{transform:none}}';
function injectStyles() {
  if (document.getElementById('ania-widget-styles')) return;
  var st = document.createElement('style');
  st.id = 'ania-widget-styles';
  st.textContent = css;
  document.head.appendChild(st);
}

/* ---------- Halo de plasma ---------- */
function plasma(cv) {
  var ctx = cv.getContext('2d'),
    dpr = 1,
    raf = 0,
    run = false,
    last = 0,
    time = 0;
  var cN = rgb(P.profundo),
    cL = rgb(P.lavanda),
    cV = rgb(P.violeta),
    cI = rgb(P.indigo),
    conic = typeof ctx.createConicGradient === 'function';
  /* cintas circulares con ondulación orgánica, cada una con una "cabeza" luminosa y cola difusa */
  var rb = [],
    i;
  for (i = 0; i < 6; i++)
    rb.push({
      rx: RING + rand(-7, 8),
      e: 1,
      tilt: rand(0, TAU),
      tw: rand(0.1, 0.26) * sgn(),
      a1: rand(1, 3.2),
      k1: 2 + Math.floor(rand(0, 2)),
      w1: rand(0.2, 0.6) * sgn(),
      p1: rand(0, TAU),
      a2: rand(0.5, 1.6),
      k2: 3 + Math.floor(rand(0, 3)),
      w2: rand(0.3, 0.9) * sgn(),
      p2: rand(0, TAU),
      spin: rand(0.14, 0.42) * sgn(),
      sp0: rand(0, TAU),
      hot: i < 3 ? 1 : rand(0.35, 0.6),
      wid: rand(0.8, 1.4),
      base: rand(0.1, 0.2),
    });
  rb.push({
    rx: RING + 2,
    e: 1,
    tilt: 0.6,
    tw: 0.12,
    a1: 1.6,
    k1: 2,
    w1: 0.35,
    p1: 1,
    a2: 0.8,
    k2: 4,
    w2: 0.5,
    p2: 2,
    spin: 0.2,
    sp0: 0,
    hot: 1,
    wid: 2.4,
    base: 0.45,
  });
  /* polvo fino alrededor del aro */
  var ps = [],
    tn = [cN, cL, cV, cI];
  for (i = 0; i < 150; i++)
    ps.push({
      a: rand(0, TAU),
      r: RING + rand(-7, 6) + Math.pow(Math.random(), 2) * 22,
      w: rand(0.04, 0.3) * sgn(0.75),
      s: rand(0.3, 0.75),
      tw: rand(0, TAU),
      al: rand(0.25, 0.7),
      c: tn[Math.floor(rand(0, 4))],
    });
  function blob(cx, cy, rot, e, r0, r1, col, al) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(1, e);
    var gb = ctx.createRadialGradient(0, 0, r0, 0, 0, r1);
    gb.addColorStop(0, rg(col, 0));
    gb.addColorStop(0.35, rg(col, al));
    gb.addColorStop(1, rg(col, 0));
    ctx.fillStyle = gb;
    ctx.beginPath();
    ctx.arc(0, 0, r1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  function resize() {
    dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3);
    cv.width = Math.round(SZ * dpr);
    cv.height = Math.round(SZ * dpr);
    if (!run) draw(time || 2.4);
  }
  function grad(q, t) {
    if (!conic) return ra(cV, 0.4);
    var h = q.hot,
      m = q.base,
      g = ctx.createConicGradient(q.sp0 + t * q.spin, C, C);
    var s = [
        [0, cI, 0.9 * h],
        [0.03, cV, 0.65 * h],
        [0.1, cV, 0.25 * h + 0.06],
        [0.2, cL, m + 0.12],
        [0.62, cL, m + 0.12],
        [0.8, cV, 0.22 * h + 0.06],
        [0.92, cV, 0.5 * h],
        [1, cI, 0.9 * h],
      ],
      k;
    if (q.spin > 0) for (k = 0; k < s.length; k++) g.addColorStop(s[k][0], ra(s[k][1], s[k][2]));
    else for (k = s.length - 1; k >= 0; k--) g.addColorStop(1 - s[k][0], ra(s[k][1], s[k][2]));
    return g;
  }
  function draw(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, SZ, SZ);
    var b = 0.5 + 0.5 * Math.sin(t * 1.9),
      g = ctx.createRadialGradient(C, C, 0, C, C, MAXR);
    /* fondo oscuro difuminado: da contraste sobre páginas claras */
    ctx.globalAlpha = 0.86 + 0.14 * b;
    g = ctx.createRadialGradient(C, C, 0, C, C, MAXR * 0.9);
    [
      [0, P.niebla, 0.92],
      [0.3, P.lavanda, 0.7],
      [0.52, P.violeta, 0.5],
      [0.72, P.indigo, 0.2],
      [1, P.indigo, 0],
    ].forEach(function (s) {
      g.addColorStop(s[0], rg(s[1], s[2]));
    });
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(C, C, MAXR, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
    g = ctx.createRadialGradient(C, C, RING - 10, C, C, RING + 22);
    g.addColorStop(0, rg(P.indigo, 0));
    g.addColorStop(0.4, rg(P.indigo, 0.16 + 0.06 * b));
    g.addColorStop(0.7, rg(P.violeta, 0.16));
    g.addColorStop(1, rg(P.violeta, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(C, C, RING + 22, 0, TAU);
    ctx.fill();
    for (var w = 0; w < 2; w++) {
      var ph = (t / 3.4 + w * 0.5) % 1,
        rr = RING + 4 + ph * (MAXR - RING - 16),
        al2 = Math.pow(1 - ph, 1.6) * 0.18,
        gw = ctx.createRadialGradient(C, C, Math.max(0, rr - 9), C, C, rr + 9);
      gw.addColorStop(0, rg(P.violeta, 0));
      gw.addColorStop(0.5, rg(P.violeta, al2));
      gw.addColorStop(1, rg(P.violeta, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = gw;
      ctx.beginPath();
      ctx.arc(C, C, rr + 9, 0, TAU);
      ctx.fill();
    }
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    rb.forEach(function (q) {
      var rot = q.tilt + t * q.tw,
        cr = Math.cos(rot),
        sr = Math.sin(rot);
      ctx.beginPath();
      for (var s = 0; s <= 150; s++) {
        var th = (s / 150) * TAU,
          r =
            q.rx * (1 + 0.03 * Math.sin(t * 1.9) + 0.01 * Math.sin(t * 0.9 + q.p1)) +
            q.a1 * Math.sin(q.k1 * th + t * q.w1 + q.p1) +
            q.a2 * Math.sin(q.k2 * th - t * q.w2 + q.p2),
          x = Math.cos(th) * r,
          y = Math.sin(th) * r * q.e,
          X = C + x * cr - y * sr,
          Y = C + x * sr + y * cr;
        s ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
      }
      ctx.closePath();
      ctx.strokeStyle = grad(q, t);
      ctx.lineWidth = q.wid * 26;
      ctx.globalAlpha = 0.05;
      ctx.stroke();
      ctx.lineWidth = q.wid * 16;
      ctx.globalAlpha = 0.07;
      ctx.stroke();
      ctx.lineWidth = q.wid * 9;
      ctx.globalAlpha = 0.1;
      ctx.stroke();
      ctx.lineWidth = q.wid * 4.5;
      ctx.globalAlpha = 0.22;
      ctx.stroke();
      ctx.lineWidth = q.wid * 1.6;
      ctx.globalAlpha = 0.62;
      ctx.stroke();
    });
    ps.forEach(function (p) {
      var a = p.al * (0.35 + 0.65 * Math.pow(Math.sin(t * 1.3 + p.tw), 2)),
        an = p.a + t * p.w,
        r = p.r + Math.sin(t * 0.5 + p.tw) * 1.4;
      ctx.globalAlpha = a;
      ctx.fillStyle = ra(p.c, 1);
      ctx.beginPath();
      ctx.arc(C + Math.cos(an) * r, C + Math.sin(an) * r, p.s, 0, TAU);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }
  function frame(now) {
    if (!run) return;
    raf = requestAnimationFrame(frame);
    if (!last) last = now;
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    time += dt * 0.65;
    draw(time);
  }
  document.addEventListener('visibilitychange', function () {
    last = 0;
  });
  window.addEventListener('resize', resize);
  resize();
  return {
    start: function () {
      if (run) return;
      run = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    },
    still: function () {
      run = false;
      cancelAnimationFrame(raf);
      draw(2.4);
    },
    stop: function () {
      run = false;
      cancelAnimationFrame(raf);
    },
  };
}

/* ---------- Widget ---------- */
function el(tag, cls, html) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
function mountWidget(o) {
  injectStyles();
  o = o || {};
  var greet = o.greeting == null ? 'Hola, soy Ania, de Motum. ¿En qué puedo ayudarte?' : o.greeting;
  var cands = [o.logoSrc]
    .concat(o.logoCandidates || [], [
      'public/imagenes/logo-ania.png',
      '/public/imagenes/logo-ania.png',
      './public/imagenes/logo-ania.png',
      '../public/imagenes/logo-ania.png',
      '../../public/imagenes/logo-ania.png',
      '/imagenes/logo-ania.png',
      'imagenes/logo-ania.png',
      './imagenes/logo-ania.png',
      '../imagenes/logo-ania.png',
      '/logo-ania.png',
    ])
    .filter(Boolean);
  var root = el('div', 'ania-widget'),
    fab = el('button', 'ania-fab'),
    cv = el('canvas', 'ania-canvas'),
    logo = el('img', 'ania-logo'),
    fb = el('span', 'ania-fb', 'ania');
  fab.type = 'button';
  fab.setAttribute('aria-label', 'Abrir chat con Ania');
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('aria-controls', 'ania-chat-panel');
  logo.alt = '';
  logo.hidden = true;
  fb.hidden = true;
  fab.append(cv, logo, fb);
  var panel = el('section', 'ania-panel');
  panel.id = 'ania-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Chat con Ania');
  panel.setAttribute('inert', '');
  var head = el('header', 'ania-head', '<div class="t"><strong>Ania</strong><span>by Motum</span></div>');
  var x = el(
    'button',
    'ania-x',
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  );
  x.type = 'button';
  x.setAttribute('aria-label', 'Cerrar chat');
  head.append(x);
  var list = el('div', 'ania-msgs');
  list.setAttribute('role', 'log');
  list.setAttribute('aria-live', 'polite');
  var form = el('form', 'ania-form'),
    inp = el('input', 'ania-in'),
    send = el(
      'button',
      'ania-send',
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    );
  inp.type = 'text';
  inp.placeholder = 'Escribe tu mensaje…';
  inp.setAttribute('aria-label', 'Mensaje para Ania');
  send.type = 'submit';
  send.setAttribute('aria-label', 'Enviar mensaje');
  form.append(inp, send);
  panel.append(head, list, form);
  root.append(panel, fab);
  root.setAttribute('data-ania-widget', '');
  document.body.appendChild(root);

  (function probe(i) {
    if (i >= cands.length) {
      fb.hidden = false;
      return;
    }
    var im = new Image();
    im.onload = function () {
      logo.src = cands[i];
      logo.hidden = false;
    };
    im.onerror = function () {
      probe(i + 1);
    };
    im.src = cands[i];
  })(0);

  function add(t, role) {
    var m = el('div', 'ania-m ' + (role || 'bot'));
    if (role === 'alert') m.setAttribute('role', 'alert');
    m.textContent = t;
    list.appendChild(m);
    list.scrollTop = list.scrollHeight;
  }
  if (greet) add(greet, 'bot');

  var isOpen = false,
    ft = 0;
  function open() {
    if (isOpen) return;
    isOpen = true;
    panel.classList.add('open');
    panel.removeAttribute('inert');
    fab.setAttribute('aria-expanded', 'true');
    fab.setAttribute('aria-label', 'Cerrar chat con Ania');
    ft = setTimeout(function () {
      inp.focus({ preventScroll: true });
    }, 60);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(ft);
    panel.classList.remove('open');
    panel.setAttribute('inert', '');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-label', 'Abrir chat con Ania');
    fab.focus({ preventScroll: true });
  }
  fab.onclick = function () {
    isOpen ? close() : open();
  };
  x.onclick = close;
  var onKey = function (e) {
    if (e.key === 'Escape' && isOpen) close();
  };
  document.addEventListener('keydown', onKey);

  var busy = false;
  form.onsubmit = function (e) {
    e.preventDefault();
    var t = inp.value.trim();
    if (!t || busy) return;
    inp.value = '';
    add(t, 'user');
    if (typeof o.onSendMessage !== 'function') {
      add('Gracias por tu mensaje. Un asesor de Motum te responderá en breve.', 'bot');
      return;
    }
    busy = true;
    send.disabled = true;
    Promise.resolve()
      .then(function () {
        return o.onSendMessage(t, { addMessage: add });
      })
      .then(function (r) {
        var s = typeof r === 'string' ? r : (r && r.text) || '';
        if (s.trim()) add(s, 'bot');
      })
      .catch(function () {
        add('No pude enviar tu mensaje. Inténtalo de nuevo en un momento.', 'alert');
      })
      .then(function () {
        busy = false;
        send.disabled = false;
        inp.focus();
      });
  };

  var pl = plasma(cv),
    mq = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  function motion() {
    mq && mq.matches ? pl.still() : pl.start();
  }
  motion();
  if (mq && mq.addEventListener) mq.addEventListener('change', motion);
  function destroy() {
    clearTimeout(ft);
    pl.stop();
    document.removeEventListener('keydown', onKey);
    if (mq && mq.removeEventListener) mq.removeEventListener('change', motion);
    root.remove();
    if (window.__aniaWidget === inst) delete window.__aniaWidget;
  }
  var inst = {
    open: open,
    close: close,
    toggle: function () {
      isOpen ? close() : open();
    },
    addMessage: add,
    destroy: destroy,
    element: root,
  };
  return inst;
}

/**
 * Inicializa el widget flotante de Ania.
 * @param {Object} [options]
 * @param {string} [options.greeting]         Mensaje inicial del panel ('' para omitirlo).
 * @param {string} [options.logoSrc]          Ruta preferida del logotipo.
 * @param {string[]} [options.logoCandidates] Rutas alternativas del logotipo.
 * @param {(text:string, api:Object)=>Promise<string|{text:string}|void>|string|void} [options.onSendMessage]
 */
export function initAniaWidget(options = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  const hasOptions = options && Object.keys(options).length > 0;
  if (window.__aniaWidget) {
    if (!hasOptions) return window.__aniaWidget;
    window.__aniaWidget.destroy();
  }
  const instance = mountWidget(options || {});
  window.__aniaWidget = instance;
  return instance;
}

export default initAniaWidget;

/* Auto-montaje de respaldo seguro */
(function autoMount() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.__ANIA_WIDGET_DISABLE_AUTOINIT__) return;
  const run = () =>
    window.setTimeout(() => {
      try {
        if (!window.__aniaWidget && !document.querySelector('[data-ania-widget]')) initAniaWidget();
      } catch (err) {
        console.error('[Ania widget] No se pudo montar automáticamente:', err);
      }
    }, 0);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
})();