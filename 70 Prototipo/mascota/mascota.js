/* TravelMascot · la mascota de Ruta16 (02/12/2026)
   Monigote modular en SVG: cabeza, ojos, gorra, mochila, brazos y piernas salen de unos pocos ángulos
   (cinemática directa). Así cada postura es un puñado de números, se puede animar interpolándolos y
   se añaden posturas nuevas desde data/mascota.json sin tocar este archivo.
   Sin dependencias ni sonido. No registra nada de lo que hace el usuario: solo guarda en sessionStorage
   la última combinación mostrada, para no repetirla en la siguiente carga. */
var TravelMascot = (function () {
  "use strict";
  var COL = { ink: "#1B1930", light: "#FFFFFF", cap: "#5B3DF5", pack: "#FFD84D", acc: "#E2493A", paper: "#FFFFFF", rain: "#8E8AA6" };
  var LEN = { torso: 22, neck: 1.6, r: 7, up: 12, fo: 11, th: 14, sh: 14, foot: 3.4 };
  var NUM = ["t", "h", "ab1", "ab2", "af1", "af2", "lb1", "lb2", "lf1", "lf2", "gx", "gy", "dx", "dy", "rot", "sq", "tip", "ps", "pr", "sx"];
  var BASE = { t: 0, h: 0, ab1: -8, ab2: 6, af1: 8, af2: 8, lb1: -5, lb2: 0, lf1: 5, lf2: 0, gx: 0, gy: 0, dx: 0, dy: 0, rot: 0, sq: 1, tip: 0, ps: 1, pr: 0, sx: 1, cap: true, f: 1, eyes: "open", props: [], contact: "pies", flip: false, pack: true };
  var uid = 0;
  var rad = function (d) { return d * Math.PI / 180; };
  var n = function (v) { return Math.round(v * 10) / 10; };
  var P2 = function (p) { return n(p[0]) + " " + n(p[1]); };
  var add = function (a, v, s) { return [a[0] + v[0] * s, a[1] + v[1] * s]; };
  var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  function pose(def) { var p = {}, k; for (k in BASE) p[k] = Array.isArray(BASE[k]) ? BASE[k].slice() : BASE[k]; for (k in def || {}) p[k] = Array.isArray(def[k]) ? def[k].slice() : def[k]; return p; }

  /* ---------- Esqueleto ---------- */
  function fk(p) {
    var f = p.f;
    var down = function (a) { return [Math.sin(rad(a)) * f, Math.cos(rad(a))]; };
    var up = function (a) { return [Math.sin(rad(a)) * f, -Math.cos(rad(a))]; };
    var fwd = function (a) { return [Math.cos(rad(a)) * f, Math.sin(rad(a))]; };
    var J = { P: [0, 0] };
    J.u = up(p.t); J.v = fwd(p.t);
    J.N = add(J.P, J.u, LEN.torso); J.S = add(J.P, J.u, LEN.torso * 0.9);
    J.hu = up(p.t + p.h); J.hv = fwd(p.t + p.h);
    J.H = add(J.N, J.hu, LEN.neck + LEN.r);
    J.Eb = add(J.S, down(p.ab1), LEN.up); J.Hb = add(J.Eb, down(p.ab1 + p.ab2), LEN.fo);
    J.Ef = add(J.S, down(p.af1), LEN.up); J.Hf = add(J.Ef, down(p.af1 + p.af2), LEN.fo);
    J.Kb = add(J.P, down(p.lb1), LEN.th); J.Fb = add(J.Kb, down(p.lb1 + p.lb2), LEN.sh);
    J.Kf = add(J.P, down(p.lf1), LEN.th); J.Ff = add(J.Kf, down(p.lf1 + p.lf2), LEN.sh);
    J.fw = [f, 0];
    return J;
  }
  /* ---------- Trazo a mano: líneas un poco curvas y círculos que no cierran perfectos ---------- */
  function seg(a, b, w) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = (w == null ? 1 : w) * l * 0.05;
    return "Q" + P2([(a[0] + b[0]) / 2 - dy / l * k, (a[1] + b[1]) / 2 + dx / l * k]) + " " + P2(b);
  }
  function limb(a, b, c, w) { return "M" + P2(a) + seg(a, b, w) + seg(b, c, -w); }
  function curve(pts, closed) {
    var s = "M" + P2(pts[0]), L = pts.length, i;
    var at = function (i) { return closed ? pts[(i + L) % L] : pts[Math.max(0, Math.min(L - 1, i))]; };
    for (i = 0; i < (closed ? L : L - 1); i++) {
      var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      s += "C" + P2([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + " " + P2([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + " " + P2(p2);
    }
    return s;
  }
  function blob(c, r, seed) {
    var pts = [], k = 11, i;
    for (i = 0; i < k; i++) { var a = i / k * Math.PI * 2 + seed, rr = r * (1 + 0.04 * Math.sin(seed * 3 + i * 2.1)); pts.push([c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr]); }
    return curve(pts, true) + "Z";
  }
  var inHead = function (J, a, b) { return [J.H[0] + J.hu[0] * a + J.hv[0] * b, J.H[1] + J.hu[1] * a + J.hv[1] * b]; };

  /* ---------- Accesorios ---------- */
  function propSvg(name, J, p, C, ground, bb) {
    var f = p.f, s = p.ps || 1, out = "", ink = C.ink, sw = 'stroke="' + ink + '" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"';
    var pt = function (q) { bb.push(q); return q; };
    var M = mid(J.Hb, J.Hf);
    if (name === "map" || name === "map-upside" || name === "map-big") {
      var w = (name === "map-big" ? 40 : 19) * s, h = (name === "map-big" ? 26 : 13) * s, c = name === "map-big" ? add(J.N, [0, 1], 8) : add(M, J.u, 2.5);
      var x0 = c[0] - w / 2, y0 = c[1] - h / 2; pt([x0, y0]); pt([x0 + w, y0 + h]);
      out += '<g transform="rotate(' + n(p.t * f * 0.4) + " " + P2(c) + ')"><path d="M' + P2([x0, y0]) + "L" + P2([x0 + w / 3, y0 + 1.2]) + "L" + P2([x0 + 2 * w / 3, y0]) + "L" + P2([x0 + w, y0 + 1.2]) + "L" + P2([x0 + w, y0 + h + 1.2]) + "L" + P2([x0 + 2 * w / 3, y0 + h]) + "L" + P2([x0 + w / 3, y0 + h + 1.2]) + "L" + P2([x0, y0 + h]) + 'Z" fill="' + C.paper + '" ' + sw + "/>";
      out += '<path d="M' + P2([x0 + w / 3, y0 + 1.2]) + "V" + n(y0 + h + 1.2) + "M" + P2([x0 + 2 * w / 3, y0]) + "V" + n(y0 + h) + '" stroke="' + ink + '" stroke-width="0.9" fill="none"/>';
      out += '<path d="M' + P2([x0 + w * 0.15, y0 + h * 0.75]) + "Q" + P2([x0 + w * 0.45, y0 + h * 0.2]) + " " + P2([x0 + w * 0.82, y0 + h * 0.4]) + '" stroke="' + C.acc + '" stroke-width="1.1" stroke-dasharray="1.6 1.6" fill="none"/><circle cx="' + n(x0 + w * 0.82) + '" cy="' + n(y0 + h * 0.4) + '" r="1.3" fill="' + C.acc + '"/>';
      if (name === "map-upside") out += '<text x="' + n(x0 + w * 0.2) + '" y="' + n(y0 + h * 0.42) + '" font-size="4.2" font-family="ui-monospace,monospace" fill="' + ink + '" transform="rotate(180 ' + n(x0 + w * 0.26) + " " + n(y0 + h * 0.3) + ')">N</text>';
      out += "</g>";
    } else if (name === "docs") {
      var d0 = add(M, J.u, 3);
      [[-2.5, -1.5, -8], [1.5, 0.5, 6]].forEach(function (o) { var x = d0[0] + o[0] - 5, y = d0[1] + o[1] - 6.5; pt([x, y]); pt([x + 10, y + 13]); out += '<g transform="rotate(' + o[2] + " " + n(x + 5) + " " + n(y + 6.5) + ')"><rect x="' + n(x) + '" y="' + n(y) + '" width="10" height="13" rx="1" fill="' + C.paper + '" ' + sw + '/><path d="M' + n(x + 2) + " " + n(y + 3.5) + "h6M" + n(x + 2) + " " + n(y + 6.5) + "h6M" + n(x + 2) + " " + n(y + 9.5) + 'h4" stroke="' + ink + '" stroke-width="0.8"/></g>'; });
    } else if (name === "binoculars" || name === "camera") {
      var e = inHead(J, 0.2, LEN.r + 1.2), tip = add(e, J.hv, name === "camera" ? 3 : 7);
      pt(tip); pt(add(e, J.hu, 4)); pt(add(e, J.hu, -4));
      if (name === "binoculars") out += '<path d="M' + P2(add(e, J.hu, 1.6)) + "L" + P2(add(tip, J.hu, 2.2)) + "M" + P2(add(e, J.hu, -1.4)) + "L" + P2(add(tip, J.hu, -1)) + '" stroke="' + ink + '" stroke-width="3.6" stroke-linecap="round"/>';
      else { var cc = add(e, J.hv, 1.5); out += '<rect x="' + n(cc[0] - 4.5) + '" y="' + n(cc[1] - 3.5) + '" width="9" height="7" rx="1.5" fill="' + C.paper + '" ' + sw + '/><circle cx="' + n(cc[0] + f * 1) + '" cy="' + n(cc[1]) + '" r="2" fill="none" ' + sw + "/>"; if (p.flash) out += '<path d="M' + P2(add(cc, [f, -1], 7)) + "l" + n(f * 3) + " -3M" + P2(add(cc, [f, 0], 8)) + "l" + n(f * 4) + " 0M" + P2(add(cc, [f, 1], 7)) + "l" + n(f * 3) + ' 3" stroke="' + C.acc + '" stroke-width="1.4" stroke-linecap="round"/>'; }
    } else if (name === "plane") {
      var hp = J.Hf, a = [hp[0] + f * 9 * s, hp[1] - 3 * s], b = [hp[0] - f * 2 * s, hp[1] - 4.5 * s], c2 = [hp[0] + f * 1 * s, hp[1] + 1.5 * s];
      pt(a); pt(b); pt(c2);
      out += '<path d="M' + P2(a) + "L" + P2(b) + "L" + P2([hp[0] + f * 1.5, hp[1] - 2]) + "L" + P2(c2) + 'Z" fill="' + C.paper + '" ' + sw + '/><path d="M' + P2(a) + "L" + P2([hp[0] + f * 1.5, hp[1] - 2]) + '" stroke="' + ink + '" stroke-width="0.9"/>';
    } else if (name === "suitcase" || name === "suitcase-big" || name === "suitcase-seat") {
      var big = name === "suitcase-big", seat = name === "suitcase-seat", W = big ? 20 : 12, Hh = big ? 30 : 15, cx, top;
      if (seat) { cx = J.P[0]; top = J.P[1] + 1.4; Hh = ground - top - 2; W = 15; }
      else { var hand = J.Hb; cx = hand[0] - f * (big ? 9 : 4); top = ground - 2 - Hh; out += '<path d="M' + P2(hand) + "L" + P2([cx + f * W * 0.15, top]) + '" stroke="' + ink + '" stroke-width="1.6" stroke-linecap="round"/>'; }
      pt([cx - W / 2, top]); pt([cx + W / 2, ground]);
      out += '<rect x="' + n(cx - W / 2) + '" y="' + n(top) + '" width="' + W + '" height="' + n(Hh) + '" rx="2.5" fill="' + C.acc + '" ' + sw + '/><path d="M' + n(cx - W / 2 + 3) + " " + n(top + Hh * 0.35) + "h" + n(W - 6) + '" stroke="' + ink + '" stroke-width="1"/>';
      out += '<circle cx="' + n(cx - W / 2 + 2.5) + '" cy="' + n(ground - 1) + '" r="1.3" fill="' + ink + '"/><circle cx="' + n(cx + W / 2 - 2.5) + '" cy="' + n(ground - 1) + '" r="1.3" fill="' + ink + '"/>';
    } else if (name === "umbrella") {
      var hu = J.Hf, topU = [hu[0] - f * 2, hu[1] - 21], R = 13;
      pt([topU[0] - R, topU[1] - 7]); pt([topU[0] + R, topU[1] + 3]);
      out += '<path d="M' + P2(hu) + "L" + P2(topU) + '" stroke="' + ink + '" stroke-width="1.6"/><path d="M' + n(topU[0] - R) + " " + n(topU[1] + 2) + "Q" + n(topU[0]) + " " + n(topU[1] - 14) + " " + n(topU[0] + R) + " " + n(topU[1] + 2) + "Q" + n(topU[0] + R / 2) + " " + n(topU[1] - 1) + " " + n(topU[0]) + " " + n(topU[1] + 2) + "Q" + n(topU[0] - R / 2) + " " + n(topU[1] - 1) + " " + n(topU[0] - R) + " " + n(topU[1] + 2) + 'Z" fill="' + C.acc + '" ' + sw + "/>";
      [[-20, -30], [-14, -12], [18, -26], [22, -6], [-24, 2], [14, -40], [-6, -42]].forEach(function (o) { var q = [topU[0] + o[0], topU[1] + o[1] + 10]; out += '<path d="M' + P2(q) + "l-1.2 3.4" + '" stroke="' + C.rain + '" stroke-width="1" stroke-linecap="round"/>'; });
    } else if (name === "flag") {
      var hf = J.Hf, tp = [hf[0], hf[1] - 18];
      pt(tp); pt([tp[0] + f * 14, tp[1] + 9]);
      out += '<path d="M' + P2([hf[0], hf[1] + 2]) + "L" + P2(tp) + '" stroke="' + ink + '" stroke-width="1.5"/><path d="M' + P2(tp) + "L" + P2([tp[0] + f * 14, tp[1] + 4]) + "L" + P2([tp[0], tp[1] + 8.5]) + 'Z" fill="' + C.cap + '" ' + sw + "/>";
      if (p.flagText) out += '<text x="' + n(tp[0] + f * (f > 0 ? 2.2 : 8.5)) + '" y="' + n(tp[1] + 5.6) + '" font-size="3.6" font-weight="700" font-family="ui-monospace,monospace" fill="#fff">' + String(p.flagText).slice(0, 2) + "</text>";
    } else if (name === "star") {
      var sc = [J.Hf[0] + f * 3, J.Hf[1] - 11], sp = [], i;
      for (i = 0; i < 10; i++) { var ra = i % 2 ? 2.2 : 5, an = -Math.PI / 2 + i * Math.PI / 5; sp.push([sc[0] + Math.cos(an) * ra, sc[1] + Math.sin(an) * ra]); }
      pt([sc[0] - 5, sc[1] - 5]); pt([sc[0] + 5, sc[1] + 5]);
      out += '<path d="M' + sp.map(P2).join("L") + 'Z" fill="' + C.pack + '" ' + sw + "/>";
    } else if (name === "zzz") {
      var z0 = inHead(J, 9, 5);
      [[0, 0, 3], [4.5, -5, 4], [10, -11, 5]].forEach(function (o) { var x = z0[0] + o[0] * f, y = z0[1] + o[1], k = o[2]; pt([x, y - k]); out += '<path d="M' + n(x) + " " + n(y - k) + "h" + k + "l" + -k + " " + k + "h" + k + '" stroke="' + ink + '" stroke-width="1.1" fill="none" stroke-linejoin="round" class="m-z"/>'; });
    } else if (name === "question") {
      var q0 = inHead(J, 10, 6); pt([q0[0], q0[1] - 8]);
      out += '<path d="M' + n(q0[0] - 2.4) + " " + n(q0[1] - 5) + "q0 -3.4 3 -3.4t3 3c0 2.2 -3 2.2 -3 5" + '" stroke="' + ink + '" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="' + n(q0[0] + 0.6) + '" cy="' + n(q0[1] + 3.4) + '" r="0.9" fill="' + ink + '"/>';
    } else if (name === "sign") {
      var hs = J.Hf, bc = [hs[0] + f * 2, hs[1] - 15], bw = 34, bh = 12;
      pt([bc[0] - bw / 2, bc[1] - bh / 2]); pt([bc[0] + bw / 2, bc[1] + bh / 2]);
      out += '<path d="M' + P2([hs[0], hs[1] + 1]) + "L" + P2([bc[0], bc[1] + bh / 2]) + '" stroke="' + ink + '" stroke-width="1.5"/><rect x="' + n(bc[0] - bw / 2) + '" y="' + n(bc[1] - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="1.5" fill="' + C.paper + '" ' + sw + ' transform="rotate(' + (-4 * f) + " " + P2(bc) + ')"/><text x="' + n(bc[0]) + '" y="' + n(bc[1] + 2.4) + '" text-anchor="middle" font-size="7" font-family="Caveat, \'Segoe Print\', cursive" font-weight="700" fill="' + ink + '" transform="rotate(' + (-4 * f) + " " + P2(bc) + ')">¿Nos vamos?</text>';
    } else if (name === "sunglasses") {
      var g1 = inHead(J, 0.6, 1.1), g2 = inHead(J, 0.6, 5.2);
      out += '<path d="M' + P2(inHead(J, 0.8, -2)) + "L" + P2(g2) + '" stroke="' + ink + '" stroke-width="1.1"/><circle cx="' + n(g1[0]) + '" cy="' + n(g1[1]) + '" r="1.9" fill="' + ink + '"/><circle cx="' + n(g2[0]) + '" cy="' + n(g2[1]) + '" r="1.9" fill="' + ink + '"/>';
    } else if (name === "pack-ground") {
      var lying = p.t <= -60, pg = lying ? [J.H[0] - f * 2, ground - 6.5] : [J.P[0] + f * 16, ground - 7]; pt([pg[0] - 5, pg[1] - 7]); pt([pg[0] + 5, ground]);
      out += '<rect x="' + n(pg[0] - 5) + '" y="' + n(pg[1] - 6) + '" width="10" height="13" rx="2.5" fill="' + C.pack + '" ' + sw + '/><path d="M' + n(pg[0] - 5) + " " + n(pg[1] - 1) + "h10" + '" stroke="' + ink + '" stroke-width="1"/>';
    } else if (name === "exclaim") {
      var x0e = inHead(J, 12, 3); pt([x0e[0], x0e[1] - 7]);
      out += '<path d="M' + n(x0e[0]) + " " + n(x0e[1] - 7) + "l-0.4 6" + '" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"/><circle cx="' + n(x0e[0] - 0.5) + '" cy="' + n(x0e[1] + 2.2) + '" r="1" fill="' + ink + '"/>';
    } else if (name === "notes") {
      var nb = inHead(J, 6, 9);
      [[0, 0, 1], [7 * f, -8, -1]].forEach(function (o) { var x = nb[0] + o[0], y = nb[1] + o[1]; pt([x, y - 8]); out += '<path d="M' + n(x) + " " + n(y) + "v-7l4 -1.5v2" + '" stroke="' + ink + '" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="' + n(x - 1.4) + '" cy="' + n(y + 0.3) + '" rx="1.8" ry="1.3" fill="' + ink + '"/>'; });
    } else if (name === "stars") {
      var hc = inHead(J, 10, 0);
      [[-8, 0], [0, -4], [8, 0]].forEach(function (o) { var c = [hc[0] + o[0], hc[1] + o[1]]; pt([c[0], c[1] - 3]); out += '<path d="M' + n(c[0]) + " " + n(c[1] - 2.6) + "v5.2M" + n(c[0] - 2.6) + " " + n(c[1]) + "h5.2M" + n(c[0] - 1.8) + " " + n(c[1] - 1.8) + "l3.6 3.6M" + n(c[0] + 1.8) + " " + n(c[1] - 1.8) + "l-3.6 3.6" + '" stroke="' + C.acc + '" stroke-width="1.1" stroke-linecap="round"/>'; });
    } else if (name === "heart") {
      var hh = inHead(J, 13, 2); pt([hh[0], hh[1] - 5]);
      out += '<path d="M' + n(hh[0]) + " " + n(hh[1] + 3.5) + "C" + n(hh[0] - 6) + " " + n(hh[1] - 1) + " " + n(hh[0] - 3) + " " + n(hh[1] - 6) + " " + n(hh[0]) + " " + n(hh[1] - 3) + "C" + n(hh[0] + 3) + " " + n(hh[1] - 6) + " " + n(hh[0] + 6) + " " + n(hh[1] - 1) + " " + n(hh[0]) + " " + n(hh[1] + 3.5) + 'Z" fill="' + C.acc + '" stroke="' + ink + '" stroke-width="1.2"/>';
    } else if (name === "sweat") {
      var sw0 = inHead(J, 4, -6);
      out += '<path d="M' + n(sw0[0]) + " " + n(sw0[1] - 3) + "q-2 3 0 4.4q2 -1.4 0 -4.4z" + '" fill="#9CC9FF" stroke="' + ink + '" stroke-width="0.8"/>';
    } else if (name === "watch") {
      var wr = J.Hf; out += '<circle cx="' + n(wr[0]) + '" cy="' + n(wr[1]) + '" r="1.7" fill="' + C.paper + '" ' + sw + "/>";
    }
    return out;
  }

  /* ---------- Figura completa ---------- */
  function figure(p, C, base) {
    var J = fk(p), bb = [], i, f = p.f, ink = C.ink, ground = 0, body = "", back = "", front = "", props = p.props || [];
    var pts = [J.P, J.N, J.H, J.Eb, J.Hb, J.Ef, J.Hf, J.Kb, J.Fb, J.Kf, J.Ff];
    pts.forEach(function (q) { bb.push(q); });
    bb.push([J.H[0], J.H[1] - LEN.r - 1.5]); bb.push([J.H[0] - LEN.r, J.H[1]]); bb.push([J.H[0] + LEN.r, J.H[1] + LEN.r]);
    var tipF = function (F) { var a = rad(p.tip || 0); return add(F, [f * Math.cos(a), Math.sin(a)], LEN.foot); };
    var fb2 = tipF(J.Fb), ff2 = tipF(J.Ff);
    // contacto con la línea o el suelo
    var cy;
    if (p.contact === "asiento") cy = J.P[1] + 1.6;
    else if (p.contact === "manos") cy = Math.min(J.Hb[1], J.Hf[1]);
    else if (p.contact === "suelo") { cy = -1e9; bb.forEach(function (q) { cy = Math.max(cy, q[1]); }); cy += 1.4; }
    else cy = Math.max(J.Fb[1], J.Ff[1], fb2[1], ff2[1]) + 1.3;
    ground = cy;
    // mochila (detrás del cuerpo)
    if (p.pack) {
      var pc = add(add(J.P, J.u, LEN.torso * 0.58), J.v, -5.2), ang = p.t * f;
      bb.push([pc[0] - 6, pc[1] - 7]); bb.push([pc[0] + 6, pc[1] + 7]);
      back += '<g transform="rotate(' + n(ang) + " " + P2(pc) + ')"><rect x="' + n(pc[0] - 4.4) + '" y="' + n(pc[1] - 6.6) + '" width="8.8" height="13" rx="3" fill="' + C.pack + '" stroke="' + ink + '" stroke-width="1.8"/><path d="M' + n(pc[0] - 4.4) + " " + n(pc[1] - 1.6) + "h8.8" + '" stroke="' + ink + '" stroke-width="1.1"/></g>';
    }
    var sw = 'fill="none" stroke="' + ink + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
    back += '<path d="' + limb(J.S, J.Eb, J.Hb, 0.8) + '" ' + sw + "/>";
    back += '<path d="' + limb(J.P, J.Kb, J.Fb, -0.7) + "L" + P2(fb2) + '" ' + sw + "/>";
    body += '<path d="M' + P2(J.P) + seg(J.P, J.N, 0.6) + '" ' + sw + "/>";
    if (p.pack) { var st = add(J.S, J.v, -0.2); body += '<path d="M' + P2(add(st, J.u, 1)) + "L" + P2(add(add(J.P, J.u, LEN.torso * 0.5), J.v, -1.2)) + '" stroke="' + ink + '" stroke-width="1.2" fill="none"/>'; }
    // cabeza, gorra y ojos
    body += '<path d="' + blob(J.H, LEN.r, 0.7) + '" fill="' + C.paper + '" ' + sw.replace('fill="none" ', "") + "/>";
    var dome = [], th;
    for (th = -100; th <= 82; th += 14) dome.push(inHead(J, Math.cos(rad(th)) * (LEN.r + 0.5), Math.sin(rad(th)) * (LEN.r + 0.5)));
    var b1 = inHead(J, Math.cos(rad(80)) * (LEN.r + 0.5), Math.sin(rad(80)) * (LEN.r + 0.5));
    var brim = add(add(b1, J.hv, 6.2), J.hu, -0.9); bb.push(brim);
    if (p.cap !== false) {
      body += '<path d="' + curve(dome, false) + 'Z" fill="' + C.cap + '" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/>';
      body += '<path d="M' + P2(b1) + "L" + P2(brim) + '" stroke="' + ink + '" stroke-width="2.8" stroke-linecap="round"/>';
    } else {
      // la gorra vuela un poco por encima de la cabeza
      var lift = function (q) { return [q[0] - f * 4, q[1] - 13]; };
      body += '<g transform="rotate(' + (-22 * f) + " " + P2(lift(J.H)) + ')"><path d="' + curve(dome.map(lift), false) + 'Z" fill="' + C.cap + '" stroke="' + ink + '" stroke-width="2" stroke-linejoin="round"/><path d="M' + P2(lift(b1)) + "L" + P2(lift(brim)) + '" stroke="' + ink + '" stroke-width="2.8" stroke-linecap="round"/></g>';
      bb.push(lift([J.H[0], J.H[1] - LEN.r]));
    }
    if (props.indexOf("sunglasses") < 0) {
      var gx = Math.max(-1.6, Math.min(1.4, p.gx || 0)), gy = Math.max(-1.3, Math.min(1.3, p.gy || 0));
      [1.4, 4.4].forEach(function (b) {
        var e = inHead(J, -0.6 - gy, b + gx);
        if (p.eyes === "closed") body += '<path d="M' + P2(add(e, J.hv, -1)) + "L" + P2(add(e, J.hv, 1)) + '" stroke="' + ink + '" stroke-width="1.2" stroke-linecap="round"/>';
        else body += '<circle cx="' + n(e[0]) + '" cy="' + n(e[1]) + '" r="' + (p.eyes === "wide" ? 1.55 : 1.05) + '" fill="' + ink + '"/>';
      });
    }
    front += '<path d="' + limb(J.P, J.Kf, J.Ff, 0.7) + "L" + P2(ff2) + '" ' + sw + "/>";
    front += '<path d="' + limb(J.S, J.Ef, J.Hf, -0.8) + '" ' + sw + "/>";
    var pr = "";
    props.forEach(function (nm) { pr += propSvg(nm, J, p, C, ground, bb); });
    var behind = props.indexOf("suitcase-seat") >= 0 || props.indexOf("pack-ground") >= 0;
    var inner = behind ? pr + back + body + front : back + body + front + pr;
    return { svg: inner, bb: bb, ground: ground, J: J };
  }
  function colors(ink) { var C = {}, k; for (k in COL) C[k] = COL[k]; if (ink === "light") { C.ink = COL.light; C.paper = "#2A1F7A"; } return C; }
  /* Dibujo completo con transformaciones. ox fija el punto de contacto en x (para que no baile). */
  function render(p, C, ox) {
    var F = figure(p, C), cx = ox == null ? (p.contact === "pies" ? (F.J.Fb[0] + F.J.Ff[0]) / 2 : F.J.P[0]) : ox;
    var sx = p.sx == null ? 1 : p.sx; if (Math.abs(sx) < 0.04) sx = sx < 0 ? -0.04 : 0.04;
    var t = "translate(" + n(p.dx) + " " + n(p.dy) + ") rotate(" + n(p.rot) + ") scale(" + n(sx) + " " + n((p.sq || 1) * (p.flip ? -1 : 1)) + ")";
    return { svg: '<g transform="' + t + '"><g transform="translate(' + n(-cx) + " " + n(-F.ground) + ')">' + F.svg + "</g></g>", ox: cx, F: F };
  }
  function box(p, C) {
    var r = render(p, C), F = r.F, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    F.bb.forEach(function (q) { var x = q[0] - r.ox, y = (q[1] - F.ground) * (p.flip ? -1 : 1); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
    return { x: x0 - 2, y: y0 - 2, w: x1 - x0 + 4, h: y1 - y0 + 4, ox: r.ox };
  }
  /* SVG estático (hoja de personaje, página 404, pantalla de carga) */
  function svg(def, opts) {
    opts = opts || {}; var p = pose(def), C = colors(opts.ink), b = box(p, C), m = opts.margin == null ? 4 : opts.margin, r = render(p, C, b.ox);
    var vb = [n(b.x - m), n(b.y - m), n(b.w + 2 * m), n(b.h + 2 * m)];
    var sc = opts.scale || 1;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb.join(" ") + '" width="' + n(vb[2] * sc) + '" height="' + n(vb[3] * sc) + '"' + (opts.cls ? ' class="' + opts.cls + '"' : "") + ' aria-hidden="true" focusable="false">' + r.svg + "</svg>";
  }

  /* ---------- Componente interactivo ---------- */
  var REACT = {
    surprised: [[{ dy: -9, eyes: "wide", ab1: 140, af1: 150, ab2: 20, af2: 20 }, 150], [{ dy: 0, eyes: "wide", ab1: 120, af1: 130 }, 190], [null, 160]],
    duck: [[{ sq: 0.84, ab1: 150, ab2: 70, af1: 150, af2: 70, eyes: "closed", h: 12 }, 170], [null, 380]],
    look: [[{ h: -6, eyes: "wide", look: true }, 200], [null, 500]],
    armsup: [[{ ab1: 168, af1: 172, ab2: 4, af2: -4, eyes: "wide" }, 200], [null, 260]],
    wobble: [[{ rot: -9, ab1: 90, af1: 100 }, 150], [{ rot: 7, ab1: 110, af1: 80 }, 190], [{ rot: -3 }, 160], [{ rot: 0 }, 140]],
    hide: [[{ dy: 74, eyes: "closed" }, 280], [null, 420], [{ dy: 0, eyes: "open" }, 340]],
    wave: [[{ af1: 152, af2: 28 }, 200], [{ af2: -12 }, 150], [{ af2: 28 }, 150], [{ af2: -12 }, 150]],
    cap: [[{ af1: 148, af2: 118, h: 6 }, 240], [{ af2: 128, h: 2 }, 160], [null, 200]],
    stepback: [[{ dx: -7, lb1: -18, lf1: 12, h: -8, eyes: "wide" }, 240], [null, 300]],
    freeze: [[null, 520], [{ look: true, h: -5 }, 200], [null, 320]],
    confused: [[{ h: 18, look: true, props: ["question"] }, 260], [null, 950]],
    cross: [[{ ab1: 35, ab2: 112, af1: 40, af2: 108, h: -6, look: true }, 260], [null, 1000]],
    hideLong: [[{ dy: 74, eyes: "closed" }, 300], [null, 900], [{ dy: 0, eyes: "open", look: true }, 360]],
    sign: [[{ af1: 160, af2: 10, props: ["sign"], look: true }, 280], [null, 1300]],
    spin: [[{ sx: 0, dy: -4, eyes: "wide" }, 150], [{ sx: -1, dy: -5 }, 150], [{ sx: 0, dy: -4 }, 150], [{ sx: 1, dy: 0 }, 160]],
    hop: [[{ dy: -12, sq: 1.04, ab1: 30, af1: 40, props: ["exclaim"], eyes: "wide" }, 170], [{ dy: 0, sq: 0.94 }, 150], [{ sq: 1 }, 120], [null, 300]],
    dance: [[{ ab1: 150, af1: 40, af2: 90, lb1: -14, lf1: 20, rot: -4, props: ["notes"] }, 200], [{ ab1: 40, ab2: 90, af1: 150, af2: 0, lb1: 14, lf1: -10, rot: 4 }, 200], [{ ab1: 150, ab2: 0, af1: 40, af2: 90, lb1: -14, lf1: 20, rot: -4 }, 200], [{ ab1: 40, ab2: 90, af1: 150, af2: 0, lb1: 14, lf1: -10, rot: 4 }, 200], [{ rot: 0, sx: -1 }, 180], [{ sx: 1 }, 180]],
    trip: [[{ rot: 18, ab1: 120, af1: 140, eyes: "wide", lf1: 40 }, 160], [{ rot: 74, dy: -2, eyes: "closed", props: ["stars"] }, 220], [null, 450], [{ rot: 20, dy: 0, props: ["stars"] }, 300], [{ rot: -3, ab1: 20, af1: -10, props: [] }, 160], [{ rot: 3, ab1: -20, af1: 20 }, 140], [{ rot: 0 }, 120]],
    cheer: [[{ dy: -9, ab1: 165, af1: 170, ab2: 5, af2: -5, props: ["heart"], eyes: "wide" }, 180], [{ dy: 0 }, 160], [{ dy: -6 }, 140], [{ dy: 0 }, 140], [null, 350]],
    capfly: [[{ cap: false, eyes: "wide", h: -12, af1: 150, af2: 30, ab1: 140, props: ["sweat"] }, 220], [{ af1: 170, af2: -5, dy: -6 }, 220], [{ dy: 0 }, 160], [{ cap: true, af1: 148, af2: 118, h: 4, props: [] }, 200], [null, 200]],
    dizzy: [[{ rot: -7, props: ["stars"], eyes: "closed", h: 10 }, 220], [{ rot: 6 }, 260], [{ rot: -4 }, 240], [{ rot: 2 }, 220], [{ rot: 0, props: [] }, 200]],
    leave: [[{ dx: 10, lb1: -22, lf1: 22, lb2: -10, af1: 25, ab1: -25 }, 260], [{ dx: 20, lb1: 18, lf1: -16, lf2: -10, af1: -20, ab1: 22 }, 260], [{ dx: 30, lb1: -22, lf1: 22, lb2: -10 }, 260], [{ dx: 30, h: -10, look: true }, 300], [{ dx: 0 }, 650]]
  };
  var STATE = { spin: "curious", hop: "surprised", dance: "wave", trip: "surprised", cheer: "wave", capfly: "surprised", dizzy: "recovering", surprised: "surprised", duck: "surprised", look: "curious", armsup: "surprised", wobble: "surprised", hide: "hiding", wave: "wave", cap: "curious", stepback: "surprised", freeze: "curious", confused: "curious", cross: "curious", hideLong: "hiding", sign: "wave", leave: "walking" };
  var AUTO = {
    blink: [[{ eyes: "closed" }, 70], [null, 90]],
    look: [[{ h: -14, gx: 1.2 }, 380], [null, 500], [{ h: 10, gx: -1.4 }, 520], [null, 500]],
    stretch: [[{ ab1: 170, af1: 175, ab2: 0, af2: 0, eyes: "closed", h: -8 }, 520], [null, 600]],
    pack: [[{ ab1: 150, ab2: 120 }, 300], [{ ab2: 100 }, 160], [null, 240]],
    swing: [[{ lf1: 98, lb1: 72 }, 330], [{ lf1: 76, lb1: 92 }, 330], [{ lf1: 98, lb1: 72 }, 330], [null, 330]],
    readmap: [[{ h: 24, gy: 1 }, 450], [null, 900]],
    yawn: [[{ h: -14, ab1: 150, af1: 40, af2: 120, eyes: "closed" }, 500], [null, 800]],
    shake: [[{ rot: -3, ab1: 20, af1: -10 }, 120], [{ rot: 3, ab1: -20, af1: 20 }, 120], [{ rot: -2 }, 120], [{ rot: 0 }, 120]],
    sky: [[{ h: -26, gy: -1.2, gx: 0.6 }, 600], [null, 1300]],
    feet: [[{ lf2: -60, lb2: -95 }, 280], [{ lf2: -85, lb2: -70 }, 280], [null, 280]],
    march: [[{ lb1: -16, lf1: 18, lf2: -12 }, 260], [{ lb1: 14, lf1: -12, lb2: -12, lf2: 0 }, 260], [null, 260]],
    flip: [[{ flash: true }, 140], [null, 200]],
    throw: [[{ af1: 175, af2: 10 }, 260], [{ af1: 120, af2: 20, props: [], plane: true }, 180], [null, 900]]
  };
  function mount(o) {
    var cfg = o.cfg || {}, C = colors(o.ink), base = pose(o.pose), cur = pose(o.pose), sc = o.scale || 1, id = ++uid;
    var b = box(base, C), mar = 18, vb = [b.x - mar, b.y - mar - 8, b.w + 2 * mar, b.h + 2 * mar + 8];
    var el = document.createElement("div"); el.className = "mascota" + (o.ink === "light" ? " light" : ""); el.dataset.pose = o.poseId || "";
    el.style.cssText = "left:" + n(o.x + vb[0] * sc) + "px;top:" + n(o.y + vb[1] * sc) + "px;width:" + n(vb[2] * sc) + "px;height:" + n(vb[3] * sc) + "px";
    var clip = o.clip ? '<defs><clipPath id="mclip' + id + '"><rect x="' + n(vb[0]) + '" y="' + n(vb[1]) + '" width="' + n(vb[2]) + '" height="' + n(-vb[1]) + '"/></clipPath></defs>' : "";
    var floor = o.floor ? '<path d="M' + n(b.x - 6) + ' 0.6 C ' + n(b.x + b.w * 0.3) + ' -1.2, ' + n(b.x + b.w * 0.6) + ' 1.8, ' + n(b.x + b.w + 6) + ' 0.2" fill="none" stroke="' + C.ink + '" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>' : "";
    el.innerHTML = '<svg viewBox="' + vb.map(n).join(" ") + '" width="100%" height="100%" aria-hidden="true" focusable="false">' + clip + floor + '<g class="mfig"' + (o.clip ? ' clip-path="url(#mclip' + id + ')"' : "") + "></g><g class=\"mfx\"></g></svg>";
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "mascota-b"; btn.setAttribute("aria-label", o.label || "Mascota de Ruta16 (decoración): pulsadla y reacciona");
    var bh = o.clip ? Math.min(b.h, -b.y) : b.h;
    btn.style.cssText = "left:" + n((b.x - vb[0]) * sc) + "px;top:" + n((b.y - vb[1]) * sc) + "px;width:" + n(b.w * sc) + "px;height:" + n(bh * sc) + "px";
    el.appendChild(btn);
    var fig = el.querySelector(".mfig"), fx = el.querySelector(".mfx"), raf = 0, timers = [], dead = false, busy = false, state = base.eyes === "closed" ? "sleeping" : "idle", sleeper = state === "sleeping";
    var visible = false, ptr = null, clicks = [], lastReact = "", lastEnd = 0, awakeT = 0, io = null;
    var reducedQ = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;
    var calm = function () { return (reducedQ && reducedQ.matches) || document.documentElement.classList.contains("paused") || !!o.quiet; };
    var draw = function () { fig.innerHTML = render(cur, C, b.ox).svg; };
    draw();
    var later = function (fn, ms) { var t = setTimeout(function () { timers = timers.filter(function (x) { return x !== t; }); if (!dead) fn(); }, ms); timers.push(t); return t; };
    var ease = function (k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
    function gazeTo(target) {
      if (!ptr) return; var r = btn.getBoundingClientRect(), hx = r.left + r.width / 2, hy = r.top + r.height * 0.25, dx = ptr[0] - hx, dy = ptr[1] - hy, d = Math.hypot(dx, dy) || 1;
      target.gx = (dx / d) * 1.4 * cur.f; target.gy = (dy / d) * 1.2;
    }
    var back = function (k) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
    function tween(to, ms, ez) {
      return new Promise(function (res) {
        cancelAnimationFrame(raf); var from = {}, k; NUM.forEach(function (key) { from[key] = cur[key]; });
        if (calm()) { NUM.forEach(function (key) { cur[key] = to[key]; }); cur.eyes = to.eyes; cur.props = to.props; cur.flash = to.flash; cur.cap = to.cap; draw(); return later(res, Math.min(ms, 400)); }
        var t0 = performance.now(), swapped = false;
        var step = function (now) {
          if (dead) return res(); var q = Math.min(1, (now - t0) / ms), e = (ez || ease)(q);
          NUM.forEach(function (key) { cur[key] = from[key] + (to[key] - from[key]) * e; });
          if (!swapped && q >= 0.45) { swapped = true; cur.eyes = to.eyes; cur.props = to.props; cur.flash = to.flash; cur.cap = to.cap; }
          draw(); if (q < 1) raf = requestAnimationFrame(step); else res();
        };
        raf = requestAnimationFrame(step);
      });
    }
    function target(d) {
      var t = pose(base); t.f = base.f; t.props = base.props.slice(); t.eyes = base.eyes;
      if (sleeper && awakeT > Date.now()) { t.eyes = "open"; t.props = t.props.filter(function (x) { return x !== "zzz"; }); }
      if (d) for (var k in d) { if (k === "look") gazeTo(t); else if (k === "f") continue; else if (k === "plane") { t.props = base.props.filter(function (x) { return x !== "plane"; }); flyPlane(); } else t[k] = Array.isArray(d[k]) ? d[k].slice() : d[k]; }
      if (d && d.props && base.props.length) t.props = base.props.filter(function (x) { return d.props.indexOf(x) < 0 && x !== "zzz"; }).concat(d.props);
      if (d && d.dx != null) t.dx = d.dx * base.f;
      return t;
    }
    function run(steps, st, after) {
      if (busy || dead) return Promise.resolve(); busy = true; state = st || state; el.dataset.state = state;
      var chain = Promise.resolve(), last = null;
      steps.forEach(function (s) { chain = chain.then(function () { if (s[0]) last = target(s[0]); return tween(last || target(null), s[1]); }); });
      return chain.then(function () { state = "recovering"; el.dataset.state = state; return tween(target(null), 260); }).then(function () {
        busy = false; lastEnd = performance.now(); state = sleeper ? (awakeT > Date.now() ? "curious" : "sleeping") : "idle"; el.dataset.state = state; if (after) after();
      });
    }
    function flyPlane() {
      if (calm()) return; var r = render(cur, C, b.ox).F.J.Hf, x = r[0] - b.ox, y = r[1] - render(cur, C, b.ox).F.ground, f = base.f;
      fx.innerHTML = '<path d="M' + n(x + f * 8) + " " + n(y - 3) + "L" + n(x - f * 3) + " " + n(y - 4.5) + "L" + n(x) + " " + n(y + 1.5) + 'Z" fill="#fff" stroke="' + C.ink + '" stroke-width="1.6" stroke-linejoin="round"/>';
      var pth = fx.firstChild; if (!pth.animate) { fx.innerHTML = ""; return; }
      pth.animate([{ transform: "translate(0,0) rotate(0deg)", opacity: 1 }, { transform: "translate(" + 22 * f + "px,-12px) rotate(" + -8 * f + "deg)", opacity: 1, offset: 0.6 }, { transform: "translate(" + 36 * f + "px,-4px) rotate(" + 10 * f + "deg)", opacity: 0 }], { duration: 1400, easing: "ease-out" }).onfinish = function () { fx.innerHTML = ""; };
    }
    function react(kind) {
      if (busy || dead) return; if (performance.now() - lastEnd < (cfg.esperaEntreReacciones || 350)) return;
      if (sleeper && state === "sleeping") { wake(); kind = "surprised"; }
      var steps = REACT[kind]; if (!steps) return; lastReact = kind;
      if ((kind === "hide" || kind === "hideLong") && !o.clip) steps = REACT.duck;
      return run(steps, STATE[kind] || "curious");
    }
    function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
    function onClick() {
      var now = Date.now(), mc = cfg.multiclic || { clics: 4, ventana: 2500, especiales: ["confused", "cross", "hideLong", "leave", "sign"] };
      clicks = clicks.filter(function (t) { return now - t < mc.ventana; }); clicks.push(now);
      if (clicks.length >= mc.clics) { clicks = []; var sp = mc.especiales.filter(function (k) { return k !== "leave" || base.contact === "pies"; }); return react(pick(sp)); }
      var opts = (o.reactions && o.reactions.length ? o.reactions : ["surprised", "duck", "look", "armsup", "wobble", "hide", "wave", "cap", "stepback", "freeze"]).filter(function (k) { return k !== lastReact; });
      react(pick(opts));
    }
    function wake() { if (!sleeper) return; awakeT = Date.now() + 4000; state = "curious"; el.dataset.state = state; later(function () { if (!busy && awakeT <= Date.now()) { state = "sleeping"; el.dataset.state = state; tween(target(null), 700); } }, 4300); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); if (suppress) return; onClick(); });
    // Arrastrarla: patalea, y al soltarla vuelve a su sitio con un rebote y se marea un poco
    var drag = null, suppress = false; btn.style.touchAction = "none";
    btn.addEventListener("pointerdown", function (e) { if (dead || calm()) return; drag = { x: e.clientX, y: e.clientY, on: false, id: e.pointerId }; });
    btn.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) { if (Math.hypot(dx, dy) < 7 || busy) return; drag.on = true; busy = true; cancelAnimationFrame(raf); state = "surprised"; el.dataset.state = state; try { btn.setPointerCapture(e.pointerId); } catch (er) { /* nada */ } el.classList.add("drag"); }
      var L = Math.hypot(dx, dy), k = L > 80 ? 80 / L : 1, w = Math.sin(performance.now() / 55);
      cur.dx = dx * k / sc; cur.dy = dy * k / sc; cur.ab1 = 150 + w * 25; cur.af1 = 160 - w * 25; cur.ab2 = 20; cur.af2 = -20; cur.lb1 = -22 - w * 16; cur.lf1 = 22 + w * 16; cur.eyes = "wide"; cur.rot = Math.max(-25, Math.min(25, dx / 4)); draw();
    });
    function endDrag() {
      if (!drag) return; var was = drag.on; drag = null; if (!was) return; suppress = true; setTimeout(function () { suppress = false; }, 60); el.classList.remove("drag");
      tween(target(null), 560, back).then(function () { busy = false; lastEnd = 0; react("dizzy"); });
    }
    btn.addEventListener("pointerup", endDrag); btn.addEventListener("pointercancel", endDrag);
    // Reacciona a lo que pasa en la web (guardar un destino, reservar, buscar, bajar muy rápido…), sin repetirse
    var lastEv = {};
    function onEvent(name) {
      if (dead || !visible || calm() || busy) return; var now = Date.now(); if (now - (lastEv[name] || 0) < 15000) return; lastEv[name] = now;
      var k = { guardar: "cheer", reserva: "dance", buscar: "hop", viento: "capfly", fiesta: "dance" }[name]; if (!k) return;
      if (base.contact !== "pies" && k === "dance") k = "cheer";
      if (base.contact === "suelo" || base.contact === "manos") k = "look";
      if (sleeper && state === "sleeping") { wake(); k = "surprised"; }
      react(k);
    }
    // Cercanía del cursor: solo con ratón; nunca persigue, solo mira, se aparta un poco o se despierta
    var near = false, pend = false;
    function onMove(e) {
      if (e.pointerType && e.pointerType !== "mouse") return; ptr = [e.clientX, e.clientY]; if (pend) return; pend = true;
      requestAnimationFrame(function () {
        pend = false; if (dead || busy || !visible || calm()) return;
        var r = btn.getBoundingClientRect(), d = Math.hypot(ptr[0] - (r.left + r.width / 2), ptr[1] - (r.top + r.height / 2)), mode = o.near || "mirar";
        if (d < 170) {
          if (sleeper && state === "sleeping" && d < 95) { wake(); tween(target({ h: -6 }), 320); return; }
          if (state === "sleeping") return;
          var t = target(null); gazeTo(t); if (mode === "leer") { t.h = base.h - 14; t.gy = -1; } if (mode === "cabeza" || mode === "inclinar") t.h = base.h + Math.max(-8, Math.min(8, (ptr[1] - r.top) / 20)); if (mode === "inclinar") t.t = base.t + 4;
          if (mode === "apartarse" && d < 60) t.dx = (ptr[0] < r.left + r.width / 2 ? 4 : -4);
          near = true; NUM.forEach(function (k) { cur[k] = cur[k] + (t[k] - cur[k]) * 0.35; }); draw();
        } else if (near) { near = false; tween(target(null), 420); }
      });
    }
    document.addEventListener("pointermove", onMove, { passive: true });
    // Animaciones propias, poco frecuentes y con intervalos variables
    var auto = cfg.autonomas || { min: 9000, max: 22000, parpadeo: [2800, 7000] };
    function blink() { later(function () { if (visible && !busy && !document.hidden && !calm() && state !== "sleeping" && cur.eyes !== "closed") run(AUTO.blink, state).then(blink); else blink(); }, auto.parpadeo[0] + Math.random() * (auto.parpadeo[1] - auto.parpadeo[0])); }
    function idle() {
      later(function () {
        var list = (o.autonomas || ["look"]).filter(function (k) { return AUTO[k]; });
        if (visible && !busy && !document.hidden && !calm() && list.length && state !== "sleeping") run(AUTO[pick(list)], "idle").then(idle); else idle();
      }, auto.min + Math.random() * (auto.max - auto.min));
    }
    if (!o.quiet) { blink(); idle(); }
    if ("IntersectionObserver" in window) { io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }); io.observe(el); } else visible = true;
    return {
      el: el, btn: btn,
      rect: function () { return btn.getBoundingClientRect(); },
      react: react, event: onEvent,
      destroy: function () { dead = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers = []; document.removeEventListener("pointermove", onMove); if (io) io.disconnect(); if (el.parentNode) el.parentNode.removeChild(el); }
    };
  }
  return { svg: svg, mount: mount, pose: pose, box: box, colors: colors, REACT: REACT, AUTO: AUTO };
})();
if (typeof module !== "undefined" && module.exports) module.exports = TravelMascot;
