(function () {
  var root = document.getElementById('use-cards');
  if (!root) return;
  var baseSlot = root.querySelector('.use-base');
  var readEl = root.querySelector('.use-read');
  var nextBtn = root.querySelector('.use-next');
  var capEl = root.querySelector('.use-cap');
  var PENCIL = '#444', RED = '#d3241f';

  // ---- card data (lines as laid out on the card; words are numbered across lines) ----
  var CARDS = [
    { n: 40, pt: 'Parade Perplex', fs: 13.2, lh: 23, lines: ['Craft a pattern', 'from randomness. (parsings', 'and delimiters applied', 'haphazardly)'],
      reads: [
        { tile: 'z1', show: [0, 9] },
        { tile: 'z2', squares: 5 },
        { tile: 'z3', chars: { 2: [1], 4: [3], 7: [4, 5, 6] }, bold: true, ghost: true,
          notes: [{ x: 138, y: 256, w: 104, s: 19, r: -3, t: 'admit what?\nto who?' }] }
      ] },
    { n: 68, pt: 'mmm, healing!', fs: 17, lines: ['Come now, have of my', 'healing blood.'],
      reads: [
        { tile: 'y1', marks: [{ t: 'hl', a: 5, b: 6 }],
          notes: [{ x: 24, y: 212, w: 214, s: 18.5, r: -5, lh: 1.06, t: 'Healing blood =\n"my family?"\n"mum?"\n"my unborn child/ren?"\n"my gifts? what r my gifts??"' }] },
        { tile: 'y2', hide: [2, 3, 4] },
        { tile: 'y3', show: [2, 6], nolab: true },
        { tile: 'y4',
          notes: [{ x: 22, y: 212, w: 212, s: 17.5, r: -4, lh: 1.04, t: 'who is talking to who? Is someone asking me this, who could that be? What are they really saying? Or should I be saying this to someone?' }] }
      ] },
    { n: 124, pt: 'Integrity', fs: 12.6, lh: 33, lines: ['Fall back into me. Take your', 'root within me and stay', 'there blooming.'],
      reads: [
        { tile: 'w1', show: [11, 12], ghost: true,
          svg: '<path d="M16,66 C50,62 90,57 134,50" fill="none" stroke="#d9344a" stroke-width="2.4" stroke-linecap="round"/>',
          notes: [{ x: 16, y: 38, w: 230, s: 21, r: -5, mk: 2, t: 'WHERE IS HERE?' }, { x: 26, y: 76, w: 200, s: 18, r: -2, lh: 1.0, t: 'where do I bloom?' }] },
        { tile: 'w2', show: [0, 1, 6, 11], ghost: true },
        { tile: 'w3', show: [4, 10], ghost: true,
          notes: [{ x: 22, y: 232, w: 210, s: 16.5, r: -3, lh: 1.0, t: "take what, stay where? can you take/receive while u r staying still? what is it that you can take/get/receive while staying still that you can't take any other way?" }] }
      ] }
    ,{ n: 13, pt: 'Waking Up', fs: 13.2, lh: 31, top: 1, lines: ['Believe in what barely seems', 'possible. Let your life', 'lean toward it.'],
      reads: [
        { tile: 'p1', show: [9, 10], blank: [11], ghost: true, ptf: function (r) { return [r[0].l - 4, r[0].cy]; }, anchor: [135, 257],
          notes: [
            { x: 10, y: 20, w: 90, s: 96, r: -12, qm: 1, t: '?' }, { x: 62, y: 70, w: 70, s: 70, r: 9, qm: 1, t: '?' },
            { x: 118, y: 14, w: 90, s: 110, r: -6, qm: 1, t: '?' }, { x: 176, y: 62, w: 80, s: 84, r: 14, qm: 1, t: '?' },
            { x: 30, y: 150, w: 90, s: 100, r: -9, qm: 1, t: '?' }, { x: 100, y: 120, w: 90, s: 120, r: 6, qm: 1, t: '?' },
            { x: 170, y: 150, w: 80, s: 96, r: -14, qm: 1, t: '?' }, { x: 76, y: 200, w: 80, s: 70, r: 10, qm: 1, t: '?' }] },
        { tile: 'p3', show: [0, 1, 7, 8], ghost: true, ptf: function (r) { return [(r[0].l + r[1].r) / 2, r[0].cy]; }, anchor: [86, 92] }
      ] },
    { n: 102, pt: 'Der Lebenskünstler', fs: 16, lh: 31, top: 1, lines: ['Co-operate with everybody.'],
      reads: [
        { tile: 'pl', notes: [{ x: 22, y: 118, w: 214, s: 19, r: -2, lh: 1.08, t: 'What about Jim?\nI hate Jim so much.\nHow do I cooperate with Jim?\nWhat constitutes "cooperation?"' }] },
        { tile: 'p4b', show: [0], boldw: [0], ghost: true,
          pen: { x: 22, y: 100, s: 14.5, lh: 1.02, lines: ['operating together ...', "Operate = 'go about my", "day-to-day business?'", "Or 'go about my private affairs'", '', 'Can I bring any other people', 'into my day to day business?', 'Who? What would that help?', '', '....CO-OPERATE, RUN TOGETHER...', 'BUT SHOULD I GO SOLO????'] } }
      ] },
    { n: 133, pt: 'Twenty three', fs: 15, lh: 28, top: 1, lines: ['Blaze the sidewalks.', 'Change the path.', 'Revivify thought.'],
      reads: [
        { tile: 'pl', marks: [{ t: 'ul', a: 2, b: 2 }, { t: 'ul', a: 6, b: 6 }],
          notes: [{ x: 22, y: 162, w: 214, s: 19, r: -2, lh: 1.06, t: '"Revivify"?? = Refresh,\nrevamp, re-jig...' }, { x: 22, y: 212, w: 214, s: 19, r: -2, lh: 1.06, t: '"Sidewalk"? = A small place\nbeside machines made for\nhuman beings to walk/exist.' }] },
        { tile: 'p4b', marks: [{ t: 'circle', a: 0, b: 0, ink: 1 }],
          pen: { x: 22, y: 160, s: 12.8, lh: 1.0, lines: ['"Blaze"? illuminate or', 'destroy? Or "change..."', '', 'WHEN WAS THE LAST TIME I', 'TOOK A DIFFERENT ROUTE?', 'And thoughts? When was the', 'last time I thought about', 'something differently that', "I'm usually rigid about????", 'Movie choices? Life choices?', 'Relationship choices? Which', 'of these can I change, or', 'illuminate or destroy???'] } }
      ] }
  ];

  // photo tiles: mock-up coordinates (tile-local px); card box inside the tile; hand cut-out
  var TILES = {
    z1: { w: 597, h: 640, card: [48, 43, 365, 557], img: 'hands/t1.webp', anchor: [78, 322] },
    z2: { w: 585, h: 631, card: [45, 15, 385, 549], img: 'hands/t2.webp', anchor: [433, 243] },
    z3: { w: 562, h: 631, card: [0, 12, 365, 548], img: 'hands/t3.webp' },
    y1: { w: 625, h: 625, card: [138, 30, 392, 558] },
    y2: { w: 629, h: 625, card: [95, 30, 392, 558], img: 'hands/h68a.webp', anchor: [262, 292] },
    y3: { w: 625, h: 629, card: [-3, 20, 392, 558], img: 'hands/h68b.webp', anchor: [172, 230] },
    y4: { w: 629, h: 629, card: [93, 25, 402, 568] },
    w1: { w: 625, h: 625, card: [125, 25, 405, 570], img: 'hands/h124a.webp', anchor: [150, 298] },
    w2: { w: 629, h: 625, card: [102, 22, 408, 573], img: 'hands/h124b.webp', anchor: [247, 274] },
    w3: { w: 625, h: 629, card: [122, 23, 430, 570] },
    p1: { w: 768, h: 512, card: [200, 4, 440, 616], img: 'hands/p1.webp' },
    p2: { w: 768, h: 512, card: [200, 4, 440, 616], img: 'hands/p2.webp' },
    p3: { w: 768, h: 512, card: [200, 4, 440, 616], img: 'hands/p3.webp' },
    pl: { w: 625, h: 625, card: [130, 25, 400, 560] },
    p4b: { w: 968, h: 712, card: [250, 4, 440, 616], img: 'hands/p4.webp', imgx: 200, imgy: 200, iw: 768, anchor: [307, 554] },
    p4: { w: 968, h: 512, card: [250, 4, 440, 616], img: 'hands/p4.webp', imgx: 200, iw: 768, anchor: [307, 354] }
  };

  // ---- helpers ----
  function txStyle(def) { return def.fs ? ' style="font-size:' + def.fs + 'px;line-height:' + (def.lh || Math.round(def.fs * 1.5)) + 'px"' : ''; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  function cardHTML(def, rd, rects) {
    var show = rd.show ? rd.show.reduce(function (o, i) { o[i] = 1; return o; }, {}) : null;
    var hide = rd.hide ? rd.hide.reduce(function (o, i) { o[i] = 1; return o; }, {}) : {};
    var chars = rd.chars || null;
    var wi = 0, html = '';
    def.lines.forEach(function (ln) {
      var parts = ln.split(' ');
      html += '<p>' + parts.map(function (w, k) {
        var i = wi++, cls = 'w', inner;
        var hidden = (show && !show[i] && !(chars && chars[i])) || hide[i], HC = (rd.ghost && !(rd.blank && rd.blank.indexOf(i) > -1)) ? 'ghost' : 'hid';
        if (chars && !chars[i] && rd.chars) hidden = true;
        if (chars && chars[i]) {
          inner = w.split('').map(function (c, ci) {
            var on = chars[i].indexOf(ci) > -1;
            return '<span class="c' + (on ? '' : ' ' + HC) + '">' + (on && rd.bold ? '<b>' + esc(c) + '</b>' : esc(c)) + '</span>';
          }).join('');
        } else inner = (rd.boldw && rd.boldw.indexOf(i) > -1) ? '<b>' + esc(w) + '</b>' : esc(w);
        return '<span class="' + cls + (hidden ? ' ' + HC : '') + '" data-i="' + i + '">' + inner + '</span>' + (k < parts.length - 1 ? ' ' : '');
      }).join('') + '</p>';
    });
    return html;
  }

  // hand drawing: tip at (0,0) pointing left; arm extends to +x
  function handSVG(h) {
    var n = h.n, fw = h.fw, T = n * fw, len = h.len || 104;
    var skin = '#ecd5bd', ink = '#3a2c22', s = '';
    var palmH = T + 2;
    // arm + sleeve
    s += '<rect x="' + (len + 40) + '" y="' + (-palmH / 2 + 2) + '" width="420" height="' + (palmH - 4) + '" fill="' + skin + '" stroke="' + ink + '" stroke-width="1.2"/>';
    s += '<rect x="' + (len + 150) + '" y="' + (-palmH / 2 - 5) + '" width="420" height="' + (palmH + 10) + '" rx="3" fill="#25231f"/>';
    // palm
    s += '<rect x="' + (len - 22) + '" y="' + (-palmH / 2) + '" width="80" height="' + palmH + '" rx="' + Math.min(18, palmH / 2) + '" fill="' + skin + '" stroke="' + ink + '" stroke-width="1.2"/>';
    // thumb
    if (false) {
      var ty = palmH / 2 - 2;
      s += '<path d="M' + (len + 4) + ',' + ty + ' q-8,' + (fw * 0.9) + ' -34,' + (fw * 0.95) + ' q-9,0 -9,-7 q0,-6 8,-9 l22,-8 z" fill="' + skin + '" stroke="' + ink + '" stroke-width="1.2" stroke-linejoin="round"/>';
    }
    // fingers (staggered lengths)
    var lens = [0.94, 1, 0.96, 0.82];
    for (var i = 0; i < n; i++) {
      var L = len * lens[(i + (n > 2 ? 0 : 1)) % 4];
      var y = -T / 2 + i * fw;
      s += '<rect x="' + (len - L) + '" y="' + (y + 0.6) + '" width="' + (L + 6) + '" height="' + (fw - 1.2) + '" rx="' + ((fw - 1.2) / 2) + '" fill="' + skin + '" stroke="' + ink + '" stroke-width="1.2"/>';
      s += '<ellipse cx="' + (len - L + fw * 0.46) + '" cy="' + (y + fw / 2) + '" rx="' + (fw * 0.3) + '" ry="' + (fw * 0.26) + '" fill="#f6e6d6" opacity=".85"/>';
    }
    return s;
  }
  function pencilSVG() {
    return '<g>' +
      '<polygon points="0,0 34,-5 34,5" fill="#e4c48e" stroke="#3a2c22" stroke-width="1"/>' +
      '<polygon points="0,0 9,-1.6 9,1.6" fill="#2a2a2a"/>' +
      '<rect x="34" y="-5.5" width="120" height="11" fill="#e8b21a" stroke="#3a2c22" stroke-width="1"/>' +
      '<rect x="34" y="-1.6" width="120" height="3" fill="#f6d36a"/>' +
      '<rect x="154" y="-5.5" width="12" height="11" fill="#b9b9b5" stroke="#3a2c22" stroke-width="1"/>' +
      '<rect x="166" y="-5.5" width="12" height="11" rx="3" fill="#d98b8b" stroke="#3a2c22" stroke-width="1"/></g>';
  }

  function squaresSVG(x0, y0, cnt) {
    var out = '', x = x0, i, k;
    seed = 11;
    for (i = 0; i < (cnt || 4); i++) {
      var sz = cnt > 4 ? 10 : 10, j = i * i * 0.9 + (i ? 0.8 : 0);
      var pts = [[0, 0], [sz, 0], [sz, sz], [0, sz], [0, 0]].map(function (p, q) {
        var jx = q === 4 ? 0 : (rnd() - .5) * 2 * j, jy = q === 4 ? 0 : (rnd() - .5) * 2 * j;
        return [p[0] + jx, p[1] + jy];
      });
      pts[4] = [pts[0][0] + (i ? (rnd() - .5) * 2 : 0), pts[0][1] + (i ? (rnd() - .5) * 2 : 0)];
      var rot = i ? (rnd() - .5) * 2 * i * 14 : 0;
      out += '<path transform="translate(' + x + ',' + y0 + ') rotate(' + rot + ' 5 5)" d="M' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' L') + '" fill="none" stroke="#333" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>';
      x += (cnt > 4 ? 14 : 15) + i * 0.4;
    }
    return { svg: out, endX: x };
  }

  function wob(x1, x2, y, amp) {
    var d = 'M' + x1 + ',' + y, x = x1, st = 14;
    while (x < x2) { x = Math.min(x + st, x2); d += ' L' + x.toFixed(1) + ',' + (y + (rnd() - .5) * amp).toFixed(1); }
    return d;
  }

  // build one card element (scale 1 space)
  function buildCard(def, rd, rects) {
    var el = document.createElement('div');
    el.className = 'uc' + (rd.nolab ? ' nolab' : '') + (def.top ? ' toptext' : '');
    el.innerHTML = '<div class="lab">Eternal Poetry</div><div class="pr"><div class="tx"' + txStyle(def) + '>' + cardHTML(def, rd) + '</div></div><div class="pt">' + esc(def.pt) + '</div>';
    var ov = '', notes = '';
    function P(w, side, dx, dy) {
      var r = rects[w];
      var y = (dy === 'line') ? 0 : r.cy + (dy || 0);
      return { x: (side === 'l' ? r.l : r.r) + dx, y: y, r: r };
    }
    (rd.hands || []).forEach(function (h) {
      var t = h.tip, w = t[0], pos = P(w, t[1], t[2], t[3]);
      if (t[3] === 'line') { // centre between line of word w and line of word t[4]
        pos.y = (rects[w].cy + rects[t[4]].cy) / 2;
      }
      var sc = h.flip ? 'scale(-1,1)' : '';
      var rot = h.rot ? 'rotate(' + h.rot + ')' : '';
      ov += '<g class="hand" transform="translate(' + pos.x.toFixed(1) + ',' + pos.y.toFixed(1) + ') ' + rot + ' ' + sc + '">' + handSVG(h) + '</g>';
    });
    if (rd.squares && !rd.tile) {
      var r2 = rects[2], sq = squaresSVG(r2.r + 7, r2.cy - 5);
      ov += sq.svg;
      ov += '<g class="hand" transform="translate(' + (sq.endX + 2) + ',' + (r2.cy + 2) + ') rotate(28)"><g>' + pencilSVG() + '</g><g transform="translate(70,0)">' + handSVG({ n: 2, fw: 11, len: 70 }) + '</g></g>';
    }
    if (rd.squares && rd.tile) {
      var rq = rects[2], sq2 = squaresSVG(rq.r + 8, rq.cy - 5, rd.squares);
      ov += sq2.svg; el._tipEnd = { x: sq2.endX, y: rq.cy + 2 };
    }
    if (rd.svg) ov += rd.svg;
    if (rd.pen) {
      var pn = rd.pen, cv = document.createElement('canvas').getContext('2d');
      cv.font = '400 ' + pn.s + 'px Caveat';
      var lastW = cv.measureText(pn.lines[pn.lines.length - 1]).width, lhp = pn.s * pn.lh, rr = (pn.r || -2) * Math.PI / 180;
      var vx = lastW + 3, vy = (pn.lines.length - 0.5) * lhp;
      el._pen = [pn.x + vx * Math.cos(rr) - vy * Math.sin(rr), pn.y + vx * Math.sin(rr) + vy * Math.cos(rr)];
      notes += '<div class="note ink" style="left:' + pn.x + 'px;top:' + pn.y + 'px;width:230px;font-size:' + pn.s + 'px;line-height:' + pn.lh + ';white-space:pre;transform:rotate(' + (pn.r || -2) + 'deg)">' + esc(pn.lines.join('\n')) + '</div>';
    }
    (rd.marks || []).forEach(function (m) {
      var a = rects[m.a], b = rects[m.b], col = m.red ? RED : (m.ink ? '#27419c' : PENCIL);
      seed = 3 + m.a;
      if (m.t === 'hl') {
        ov += '<path d="' + wob(a.l - 3, b.r + 4, a.b + 3, 1.6) + '" fill="none" stroke="#2f93e6" stroke-width="5.5" stroke-linecap="round" opacity=".92" transform="rotate(-1.2 ' + ((a.l + b.r) / 2) + ' ' + (a.b + 3) + ')"/>';
      } else if (m.t === 'ul') {
        ov += '<path d="' + wob(a.l - 2, b.r + 3, a.b + 1, 2.2) + '" fill="none" stroke="' + col + '" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>';
        ov += '<path d="' + wob(a.l + 4, b.r - 6, a.b + 4.5, 2.2) + '" fill="none" stroke="' + col + '" stroke-width="1.2" stroke-linecap="round" opacity=".75"/>';
      } else if (m.t === 'strike') {
        var ln = [rects[m.a], rects[m.b]]; // strike whole line spanning words a..b
        ov += '<path d="' + wob(a.l - 3, b.r + 3, a.cy + 1, 2) + '" fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round" opacity=".9"/>';
        ov += '<path d="' + wob(a.l, b.r, a.cy + 4, 2) + '" fill="none" stroke="' + col + '" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>';
      } else if (m.t === 'circle') {
        var cx = (a.l + b.r) / 2, cy = (a.t + a.b) / 2, rx = (b.r - a.l) / 2 + 9, ry = (a.b - a.t) / 2 + 3;
        var d = 'M' + (cx - rx * 0.2) + ',' + (cy - ry);
        d += ' C' + (cx + rx * 1.1) + ',' + (cy - ry * 1.15) + ' ' + (cx + rx * 1.15) + ',' + (cy + ry * 1.2) + ' ' + (cx) + ',' + (cy + ry * 1.05);
        d += ' C' + (cx - rx * 1.2) + ',' + (cy + ry * 1.0) + ' ' + (cx - rx * 1.2) + ',' + (cy - ry * 1.2) + ' ' + (cx + rx * 0.35) + ',' + (cy - ry * 1.12);
        ov += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (m.red ? 2.4 : 1.5) + '" stroke-linecap="round" opacity=".92"/>';
      }
    });
    (rd.notes || []).forEach(function (n) {
      notes += '<div class="note' + (n.mk ? (n.mk === 2 ? ' mk2' : ' mk') : '') + (n.qm ? ' qm' : '') + '" style="left:' + n.x + 'px;top:' + n.y + 'px;width:' + n.w + 'px;font-size:' + n.s + 'px;' + (n.lh ? 'line-height:' + n.lh + ';' : '') + 'transform:rotate(' + (n.r || 0) + 'deg)">' + esc(n.t) + '</div>';
    });
    el.insertAdjacentHTML('beforeend', '<svg class="ov" viewBox="0 0 250 350">' + ov + '</svg>' + notes);
    return el;
  }

  function buildTile(def, rd, rects, s, panelW, idx) {
    var T = TILES[rd.tile], kc = T.card[2] / 250;
    var outer = document.createElement('div');
    outer.className = 'rtile'; outer.style.width = Math.round(T.w * s) + 'px'; outer.style.height = Math.round(T.h * s) + 'px';
    var inn = document.createElement('div');
    inn.className = 'tin';
    inn.style.cssText = 'width:' + T.w + 'px;height:' + T.h + 'px;transform:scale(' + s + ');background-size:' + Math.round(Math.max(panelW / s, Math.max(T.w, T.h) + 300)) + 'px;background-position:' + (-(idx * 90 + 20)) + 'px ' + (-(idx * 70 + 20)) + 'px';
    var card = buildCard(def, rd, rects);
    var cLeft = T.card[0], cTop = T.card[1] + (T.card[3] - 350 * kc) / 2;
    var Pt = null;
    if (rd.ptf) { Pt = rd.ptf(rects); T = Object.assign({}, T, { anchor: rd.anchor || T.anchor }); }
    if (rd.pen) Pt = card._pen;
    if (rd.tile === 'z1') { var wl = rects[3]; Pt = [wl.l - 2, wl.cy + 6]; }
    else if (rd.tile === 'w1') Pt = [rects[0].l - 2, rects[0].cy];
    else if (rd.tile === 'w2') Pt = [rects[2].l + 5, rects[0].cy];
    else if (rd.tile === 'y2') { var hv = rects[2]; Pt = [hv.l + 12, hv.cy]; }
    else if (rd.tile === 'y3') { var hv3 = rects[2]; Pt = [(hv3.l + hv3.r) / 2, hv3.cy]; }
    else if (rd.tile === 'z2' && card._tipEnd) Pt = [card._tipEnd.x + 2, card._tipEnd.y];
    if (Pt) { cLeft = T.anchor[0] - Pt[0] * kc; cTop = T.anchor[1] - Pt[1] * kc; }
    card.style.left = cLeft + 'px'; card.style.top = cTop + 'px'; card.style.transform = 'scale(' + kc + ')';
    inn.appendChild(card);
    if (!T.img) return outer.appendChild(inn), outer;
    var img = new Image();
    img.className = 'thand'; img.alt = ''; img.src = T.img; img.width = T.iw || T.w; img.height = T.h;
    img.style.left = (T.imgx || 0) + 'px'; img.style.top = (T.imgy || 0) + 'px';
    inn.appendChild(img);
    outer.appendChild(inn);
    return outer;
  }

  function measure(def) {
    var tmp = document.createElement('div');
    tmp.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden';
    var c = document.createElement('div'); c.className = 'uc' + (def.top ? ' toptext' : '');
    c.innerHTML = '<div class="lab">Eternal Poetry</div><div class="pr"><div class="tx"' + txStyle(def) + '>' + cardHTML(def, {}) + '</div></div><div class="pt">' + esc(def.pt) + '</div>';
    tmp.appendChild(c); document.body.appendChild(tmp);
    var cr = c.getBoundingClientRect(), out = [];
    c.querySelectorAll('.w').forEach(function (w) {
      var r = w.getBoundingClientRect(), tr = w.parentNode.getBoundingClientRect();
      out.push({ l: r.left - cr.left, r: r.right - cr.left, t: tr.top - cr.top, b: tr.bottom - cr.top, cy: (tr.top + tr.bottom) / 2 - cr.top });
    });
    document.body.removeChild(tmp);
    return out;
  }

  var cur = 0, open = false, busy = false;

  function renderBase() {
    var def = CARDS[cur];
    baseSlot.innerHTML = '';
    baseSlot.appendChild(buildCard(def, {}, measure(def)));
    baseSlot.classList.remove('swap'); void baseSlot.offsetWidth; baseSlot.classList.add('swap');
  }
  function renderReads() {
    var def = CARDS[cur], rects = measure(def);
    readEl.innerHTML = '';
    var rots = [-1.6, 1.2, -0.8, 1.6];
    var cw = readEl.clientWidth || 700, narrow = window.innerWidth <= 900;
    var tw = def.reads.filter(function (r) { return r.tile; }).map(function (r) { return TILES[r.tile].w; }).sort(function (a, b) { return b - a; });
    var pairW = (tw[0] || 600) + (tw[1] || tw[0] || 600);
    var ts = narrow ? Math.min(0.56, (window.innerWidth - 70) / (tw[0] || 600)) : Math.min(0.56, (cw - 46) / pairW);
    if (!narrow && (tw[0] || 0) > 700) ts = Math.min(0.5, (cw - 10) / tw[0]);
    var panelW = root.clientWidth || 1100;
    def.reads.forEach(function (rd, i) {
      var slot = document.createElement('div');
      slot.className = 'rd-slot';
      if (rd.tile) slot.appendChild(buildTile(def, rd, rects, ts, panelW, i)); else slot.appendChild(buildCard(def, rd, rects));
      if (rd.tile) slot.classList.add('is-tile');
      readEl.appendChild(slot);
    });
  }
  function setOpen(v) {
    open = v; readEl.classList.toggle('open', v);
    baseSlot.setAttribute('aria-expanded', v ? 'true' : 'false');
    nextBtn.hidden = !v;
    capEl.textContent = v ? 'Same card, read differently' : 'Click the card';
  }
  function go(step) {
    if (busy) return; busy = true;
    readEl.classList.remove('open');
    setTimeout(function () {
      cur = (cur + step + CARDS.length) % CARDS.length;
      renderBase(); renderReads();
      requestAnimationFrame(function () { requestAnimationFrame(function () { readEl.classList.add('open'); busy = false; }); });
    }, 380);
  }
  function toggle() {
    if (busy) return;
    if (!open) { setOpen(true); } else { go(1); }
  }

  baseSlot.addEventListener('click', toggle);
  baseSlot.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  nextBtn.addEventListener('click', function () { go(1); });

  var ready = Promise.all(['16px Inter', '10px "IBM Plex Mono"', '20px Caveat', '600 20px Caveat', '20px "Permanent Marker"'].map(function (f) { return document.fonts.load(f); }));
  ready.catch(function () {}).then(function () { return document.fonts.ready; }).then(function () {
    renderBase(); renderReads(); setOpen(false);
    window.__useCards = { go: go, set: function (i) { cur = i; renderBase(); renderReads(); }, open: function () { setOpen(true); } };
  });
})();
