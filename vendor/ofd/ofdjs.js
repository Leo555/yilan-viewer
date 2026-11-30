var Qe = Object.defineProperty;
var et = (r, e, t) => e in r ? Qe(r, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : r[e] = t;
var b = (r, e, t) => et(r, typeof e != "symbol" ? e + "" : e, t);
var Me = {}, tt = (function(r, e, t, o, n) {
  var c = new Worker(Me[e] || (Me[e] = URL.createObjectURL(new Blob([
    r + ';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'
  ], { type: "text/javascript" }))));
  return c.onmessage = function(a) {
    var h = a.data, i = h.$e$;
    if (i) {
      var l = new Error(i[0]);
      l.code = i[1], l.stack = i[2], n(l, null);
    } else
      n(null, h);
  }, c.postMessage(t, o), c;
}), k = Uint8Array, ae = Uint16Array, $e = Int32Array, Ee = new k([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]), Ie = new k([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]), _e = new k([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), Le = function(r, e) {
  for (var t = new ae(31), o = 0; o < 31; ++o)
    t[o] = e += 1 << r[o - 1];
  for (var n = new $e(t[30]), o = 1; o < 30; ++o)
    for (var c = t[o]; c < t[o + 1]; ++c)
      n[c] = c - t[o] << 5 | o;
  return { b: t, r: n };
}, Ue = Le(Ee, 2), xe = Ue.b, rt = Ue.r;
xe[28] = 258, rt[258] = 28;
var nt = Le(Ie, 0), ze = nt.b, pe = new ae(32768);
for (var I = 0; I < 32768; ++I) {
  var te = (I & 43690) >> 1 | (I & 21845) << 1;
  te = (te & 52428) >> 2 | (te & 13107) << 2, te = (te & 61680) >> 4 | (te & 3855) << 4, pe[I] = ((te & 65280) >> 8 | (te & 255) << 8) >> 1;
}
var he = (function(r, e, t) {
  for (var o = r.length, n = 0, c = new ae(e); n < o; ++n)
    r[n] && ++c[r[n] - 1];
  var a = new ae(e);
  for (n = 1; n < e; ++n)
    a[n] = a[n - 1] + c[n - 1] << 1;
  var h;
  if (t) {
    h = new ae(1 << e);
    var i = 15 - e;
    for (n = 0; n < o; ++n)
      if (r[n])
        for (var l = n << 4 | r[n], f = e - r[n], s = a[r[n] - 1]++ << f, u = s | (1 << f) - 1; s <= u; ++s)
          h[pe[s] >> i] = l;
  } else
    for (h = new ae(o), n = 0; n < o; ++n)
      r[n] && (h[n] = pe[a[r[n] - 1]++] >> 15 - r[n]);
  return h;
}), fe = new k(288);
for (var I = 0; I < 144; ++I)
  fe[I] = 8;
for (var I = 144; I < 256; ++I)
  fe[I] = 9;
for (var I = 256; I < 280; ++I)
  fe[I] = 7;
for (var I = 280; I < 288; ++I)
  fe[I] = 8;
var Ge = new k(32);
for (var I = 0; I < 32; ++I)
  Ge[I] = 5;
var je = /* @__PURE__ */ he(fe, 9, 1), qe = /* @__PURE__ */ he(Ge, 5, 1), de = function(r) {
  for (var e = r[0], t = 1; t < r.length; ++t)
    r[t] > e && (e = r[t]);
  return e;
}, U = function(r, e, t) {
  var o = e / 8 | 0;
  return (r[o] | r[o + 1] << 8) >> (e & 7) & t;
}, ge = function(r, e) {
  var t = e / 8 | 0;
  return (r[t] | r[t + 1] << 8 | r[t + 2] << 16) >> (e & 7);
}, Ve = function(r) {
  return (r + 7) / 8 | 0;
}, ve = function(r, e, t) {
  return (e == null || e < 0) && (e = 0), (t == null || t > r.length) && (t = r.length), new k(r.subarray(e, t));
}, We = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
], N = function(r, e, t) {
  var o = new Error(e || We[r]);
  if (o.code = r, Error.captureStackTrace && Error.captureStackTrace(o, N), !t)
    throw o;
  return o;
}, Xe = function(r, e, t, o) {
  var n = r.length, c = o ? o.length : 0;
  if (!n || e.f && !e.l)
    return t || new k(0);
  var a = !t, h = a || e.i != 2, i = e.i;
  a && (t = new k(n * 3));
  var l = function(ie) {
    var Fe = t.length;
    if (ie > Fe) {
      var Se = new k(Math.max(Fe * 2, ie));
      Se.set(t), t = Se;
    }
  }, f = e.f || 0, s = e.p || 0, u = e.b || 0, d = e.l, m = e.d, p = e.m, w = e.n, v = n * 8;
  do {
    if (!d) {
      f = U(r, s, 1);
      var D = U(r, s + 1, 3);
      if (s += 3, D)
        if (D == 1)
          d = je, m = qe, p = 9, w = 5;
        else if (D == 2) {
          var g = U(r, s, 31) + 257, O = U(r, s + 10, 15) + 4, W = g + U(r, s + 5, 31) + 1;
          s += 14;
          for (var E = new k(W), C = new k(19), y = 0; y < O; ++y)
            C[_e[y]] = U(r, s + y * 3, 7);
          s += O * 3;
          for (var M = de(C), T = (1 << M) - 1, j = he(C, M, 1), y = 0; y < W; ) {
            var X = j[U(r, s, T)];
            s += X & 15;
            var A = X >> 4;
            if (A < 16)
              E[y++] = A;
            else {
              var Y = 0, K = 0;
              for (A == 16 ? (K = 3 + U(r, s, 3), s += 2, Y = E[y - 1]) : A == 17 ? (K = 3 + U(r, s, 7), s += 3) : A == 18 && (K = 11 + U(r, s, 127), s += 7); K--; )
                E[y++] = Y;
            }
          }
          var se = E.subarray(0, g), L = E.subarray(g);
          p = de(se), w = de(L), d = he(se, p, 1), m = he(L, w, 1);
        } else
          N(1);
      else {
        var A = Ve(s) + 4, x = r[A - 4] | r[A - 3] << 8, F = A + x;
        if (F > n) {
          i && N(0);
          break;
        }
        h && l(u + x), t.set(r.subarray(A, F), u), e.b = u += x, e.p = s = F * 8, e.f = f;
        continue;
      }
      if (s > v) {
        i && N(0);
        break;
      }
    }
    h && l(u + 131072);
    for (var _ = (1 << p) - 1, ce = (1 << w) - 1, Q = s; ; Q = s) {
      var Y = d[ge(r, s) & _], q = Y >> 4;
      if (s += Y & 15, s > v) {
        i && N(0);
        break;
      }
      if (Y || N(2), q < 256)
        t[u++] = q;
      else if (q == 256) {
        Q = s, d = null;
        break;
      } else {
        var oe = q - 254;
        if (q > 264) {
          var y = q - 257, H = Ee[y];
          oe = U(r, s, (1 << H) - 1) + xe[y], s += H;
        }
        var le = m[ge(r, s) & ce], J = le >> 4;
        le || N(3), s += le & 15;
        var L = ze[J];
        if (J > 3) {
          var H = Ie[J];
          L += ge(r, s) & (1 << H) - 1, s += H;
        }
        if (s > v) {
          i && N(0);
          break;
        }
        h && l(u + 131072);
        var P = u + oe;
        if (u < L) {
          var Z = c - L, ee = Math.min(L, P);
          for (Z + u < 0 && N(3); u < ee; ++u)
            t[u] = o[Z + u];
        }
        for (; u < P; ++u)
          t[u] = t[u - L];
      }
    }
    e.l = d, e.p = Q, e.b = u, e.f = f, d && (f = 1, e.m = p, e.d = m, e.n = w);
  } while (!f);
  return u != t.length && a ? ve(t, 0, u) : t.subarray(0, u);
}, ot = /* @__PURE__ */ new k(0), it = function(r, e) {
  var t = {};
  for (var o in r)
    t[o] = r[o];
  for (var o in e)
    t[o] = e[o];
  return t;
}, Pe = function(r, e, t) {
  for (var o = r(), n = r.toString(), c = n.slice(n.indexOf("[") + 1, n.lastIndexOf("]")).replace(/\s+/g, "").split(","), a = 0; a < o.length; ++a) {
    var h = o[a], i = c[a];
    if (typeof h == "function") {
      e += ";" + i + "=";
      var l = h.toString();
      if (h.prototype)
        if (l.indexOf("[native code]") != -1) {
          var f = l.indexOf(" ", 8) + 1;
          e += l.slice(f, l.indexOf("(", f));
        } else {
          e += l;
          for (var s in h.prototype)
            e += ";" + i + ".prototype." + s + "=" + h.prototype[s].toString();
        }
      else
        e += l;
    } else
      t[i] = h;
  }
  return e;
}, ue = [], at = function(r) {
  var e = [];
  for (var t in r)
    r[t].buffer && e.push((r[t] = new r[t].constructor(r[t])).buffer);
  return e;
}, st = function(r, e, t, o) {
  if (!ue[t]) {
    for (var n = "", c = {}, a = r.length - 1, h = 0; h < a; ++h)
      n = Pe(r[h], n, c);
    ue[t] = { c: Pe(r[a], n, c), e: c };
  }
  var i = it({}, ue[t].e);
  return tt(ue[t].c + ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage=" + e.toString() + "}", t, i, at(i), o);
}, ct = function() {
  return [k, ae, $e, Ee, Ie, _e, xe, ze, je, qe, pe, We, he, de, U, ge, Ve, ve, N, Xe, De, Ye, He];
}, Ye = function(r) {
  return postMessage(r, [r.buffer]);
}, He = function(r) {
  return r && {
    out: r.size && new k(r.size),
    dictionary: r.dictionary
  };
}, lt = function(r, e, t, o, n, c) {
  var a = st(t, o, n, function(h, i) {
    a.terminate(), c(h, i);
  });
  return a.postMessage([r, e], e.consume ? [r.buffer] : []), function() {
    a.terminate();
  };
}, V = function(r, e) {
  return r[e] | r[e + 1] << 8;
}, z = function(r, e) {
  return (r[e] | r[e + 1] << 8 | r[e + 2] << 16 | r[e + 3] << 24) >>> 0;
}, be = function(r, e) {
  return z(r, e) + z(r, e + 4) * 4294967296;
};
function ht(r, e, t) {
  return t || (t = e, e = {}), typeof t != "function" && N(7), lt(r, e, [
    ct
  ], function(o) {
    return Ye(De(o.data[0], He(o.data[1])));
  }, 1, t);
}
function De(r, e) {
  return Xe(r, { i: 2 }, e && e.out, e && e.dictionary);
}
var ye = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), ft = 0;
try {
  ye.decode(ot, { stream: !0 }), ft = 1;
} catch {
}
var ut = function(r) {
  for (var e = "", t = 0; ; ) {
    var o = r[t++], n = (o > 127) + (o > 223) + (o > 239);
    if (t + n > r.length)
      return { s: e, r: ve(r, t - 1) };
    n ? n == 3 ? (o = ((o & 15) << 18 | (r[t++] & 63) << 12 | (r[t++] & 63) << 6 | r[t++] & 63) - 65536, e += String.fromCharCode(55296 | o >> 10, 56320 | o & 1023)) : n & 1 ? e += String.fromCharCode((o & 31) << 6 | r[t++] & 63) : e += String.fromCharCode((o & 15) << 12 | (r[t++] & 63) << 6 | r[t++] & 63) : e += String.fromCharCode(o);
  }
};
function dt(r, e) {
  if (e) {
    for (var t = "", o = 0; o < r.length; o += 16384)
      t += String.fromCharCode.apply(null, r.subarray(o, o + 16384));
    return t;
  } else {
    if (ye)
      return ye.decode(r);
    var n = ut(r), c = n.s, t = n.r;
    return t.length && N(8), c;
  }
}
var gt = function(r, e) {
  return e + 30 + V(r, e + 26) + V(r, e + 28);
}, mt = function(r, e, t) {
  var o = V(r, e + 28), n = V(r, e + 30), c = dt(r.subarray(e + 46, e + 46 + o), !(V(r, e + 8) & 2048)), a = e + 46 + o, h = pt(r, a, n, t, z(r, e + 20), z(r, e + 24), z(r, e + 42)), i = h[0], l = h[1], f = h[2];
  return [V(r, e + 10), i, l, c, a + n + V(r, e + 32), f];
}, pt = function(r, e, t, o, n, c, a) {
  var h = n == 4294967295, i = c == 4294967295, l = a == 4294967295, f = e + t, s = h + i + l;
  if (o && s) {
    for (; e + 4 < f; e += 4 + V(r, e + 2))
      if (V(r, e) == 1)
        return [
          h ? be(r, e + 4 + 8 * i) : n,
          i ? be(r, e + 4) : c,
          l ? be(r, e + 4 + 8 * (i + h)) : a,
          1
        ];
    o < 2 && N(13);
  }
  return [n, c, a, 0];
}, Ce = typeof queueMicrotask == "function" ? queueMicrotask : typeof setTimeout == "function" ? setTimeout : function(r) {
  r();
};
function wt(r, e, t) {
  t || (t = e, e = {}), typeof t != "function" && N(7);
  var o = [], n = function() {
    for (var w = 0; w < o.length; ++w)
      o[w]();
  }, c = {}, a = function(w, v) {
    Ce(function() {
      t(w, v);
    });
  };
  Ce(function() {
    a = t;
  });
  for (var h = r.length - 22; z(r, h) != 101010256; --h)
    if (!h || r.length - h > 65558)
      return a(N(13, 0, 1), null), n;
  var i = V(r, h + 8);
  if (i) {
    var l = i, f = z(r, h + 16), s = z(r, h - 20) == 117853008;
    if (s) {
      var u = z(r, h - 12);
      s = z(r, u) == 101075792, s && (l = i = z(r, u + 32), f = z(r, u + 48));
    }
    for (var d = e && e.filter, m = function(w) {
      var v = mt(r, f, s), D = v[0], A = v[1], x = v[2], F = v[3], g = v[4], O = v[5], W = gt(r, O);
      f = g;
      var E = function(y, M) {
        y ? (n(), a(y, null)) : (M && (c[F] = M), --i || a(null, c));
      };
      if (!d || d({
        name: F,
        size: A,
        originalSize: x,
        compression: D
      }))
        if (!D)
          E(null, ve(r, W, W + A));
        else if (D == 8) {
          var C = r.subarray(W, W + A);
          if (x < 524288 || A > 0.8 * x)
            try {
              E(null, De(C, { out: new k(x) }));
            } catch (y) {
              E(y, null);
            }
          else
            o.push(ht(C, { size: x }, E));
        } else
          E(N(14, "unknown compression type " + D, 1), null);
      else
        E(null, null);
    }, p = 0; p < l; ++p)
      m(p);
  } else
    a(null, {});
  return n;
}
const S = (r, e) => Array.from(r.children).filter((t) => !e || t.localName === e), R = (r, e) => S(r, e)[0], re = (r, e) => Array.from(r.getElementsByTagNameNS("*", e)), B = (r, e) => {
  var t, o;
  return ((o = (t = R(r, e)) == null ? void 0 : t.textContent) == null ? void 0 : o.trim()) ?? "";
};
function ne(r) {
  if (!(r != null && r.trim())) return [];
  const e = r.trim().split(/[\s,]+/).map(Number);
  if (e.some((t) => !Number.isFinite(t))) throw new Error(`Invalid OFD number: ${r}`);
  return e;
}
function G(r, e, t = 0) {
  const o = r.getAttribute(e);
  if (o === null) return t;
  const n = Number(o);
  if (!Number.isFinite(n)) throw new Error(`Invalid ${e}: ${o}`);
  return n;
}
function Oe(r) {
  const e = ne(r);
  if (e.length !== 4 || e[2] < 0 || e[3] < 0) throw new Error(`Invalid OFD box: ${r}`);
  return e;
}
function we(r, e) {
  const t = ne(r);
  if (!t.length && e) return [...e];
  if (t.length !== 4 || t[2] <= 0 || t[3] <= 0) throw new Error(`Invalid OFD box: ${r}`);
  return t;
}
function $(r, e) {
  const t = e.replace(/\\/g, "/").startsWith("/") ? [] : r.split("/").slice(0, -1);
  for (const o of e.replace(/\\/g, "/").split("/"))
    if (!(!o || o === "."))
      if (o === "..") {
        if (!t.length) throw new Error("OFD path escapes archive");
        t.pop();
      } else t.push(o);
  return t.join("/");
}
function vt(r, e) {
  if (/<!DOCTYPE|<!ENTITY/i.test(r)) throw new Error(`Unsafe XML in ${e}`);
  const t = new DOMParser().parseFromString(r, "application/xml");
  if (t.getElementsByTagName("parsererror").length) throw new Error(`Invalid XML: ${e}`);
  return t.documentElement;
}
function Te(r) {
  const e = (r == null ? void 0 : r.trim().split(/\s+/).filter(Boolean)) ?? [], t = [];
  for (let o = 0; o < e.length; o++) {
    if (e[o] === "g") {
      const n = Number(e[++o]), c = Number(e[++o]);
      if (!Number.isInteger(n) || n < 0 || n > 1e5 || !Number.isFinite(c)) throw new Error("Invalid OFD delta sequence");
      for (let a = 0; a < n; a++) t.push(c);
    } else {
      const n = Number(e[o]);
      if (!Number.isFinite(n)) throw new Error("Invalid OFD delta");
      t.push(n);
    }
    if (t.length > 1e5) throw new Error("OFD delta limit exceeded");
  }
  return t;
}
function bt(r) {
  return ne(r == null ? void 0 : r.replace(/#([0-9a-f]+)/gi, (e, t) => String(parseInt(t, 16))));
}
function me(r) {
  r == null || r.throwIfAborted();
}
class At {
  constructor(e) {
    b(this, "xmlCache", /* @__PURE__ */ new Map());
    this.files = e;
  }
  has(e) {
    return Object.prototype.hasOwnProperty.call(this.files, e);
  }
  bytes(e) {
    const t = this.files[e];
    if (!t) throw new Error(`OFD resource not found: ${e}`);
    return t;
  }
  xml(e) {
    let t = this.xmlCache.get(e);
    return t || (t = vt(new TextDecoder().decode(this.bytes(e)), e), this.xmlCache.set(e, t)), t;
  }
  clear() {
    this.files = {}, this.xmlCache.clear();
  }
}
async function yt(r, e) {
  var h;
  const { signal: t, maxFileSize: o = 64 * 1024 * 1024, maxUncompressedSize: n = 256 * 1024 * 1024, maxEntries: c = 1e4 } = e;
  me(t);
  let a;
  if (typeof r == "string" || r instanceof URL) {
    const i = await fetch(r, { signal: t });
    if (!i.ok) throw new Error(`OFD download failed: HTTP ${i.status}`);
    if (Number(i.headers.get("content-length")) > o)
      throw await ((h = i.body) == null ? void 0 : h.cancel()), new Error("OFD file size limit exceeded");
    if (!i.body) throw new Error("OFD response has no body");
    const l = i.body.getReader(), f = [];
    let s = 0;
    try {
      for (; ; ) {
        me(t);
        const { done: d, value: m } = await l.read();
        if (d) break;
        if (s += m.length, s > o) throw new Error("OFD file size limit exceeded");
        f.push(m);
      }
    } finally {
      await l.cancel(), l.releaseLock();
    }
    a = new Uint8Array(s);
    let u = 0;
    for (const d of f)
      a.set(d, u), u += d.length;
  } else if (r instanceof Blob) {
    if (r.size > o) throw new Error("OFD file size limit exceeded");
    a = new Uint8Array(await r.arrayBuffer());
  } else a = r instanceof Uint8Array ? r : new Uint8Array(r);
  if (a.length > o) throw new Error("OFD file size limit exceeded");
  return me(t), new Promise((i, l) => {
    let f = 0, s = 0, u;
    const d = () => {
      m(), l((t == null ? void 0 : t.reason) ?? new DOMException("Aborted", "AbortError"));
    }, m = wt(a, { filter(p) {
      return f += p.originalSize, s++, (f > n || s > c) && (u = new Error("OFD archive expansion limit exceeded")), !u;
    } }, (p, w) => {
      if (t == null || t.removeEventListener("abort", d), t != null && t.aborted) return l(t.reason);
      if (p || u) return l(u ?? p);
      try {
        const v = /* @__PURE__ */ Object.create(null);
        for (const [D, A] of Object.entries(w)) {
          if (D.endsWith("/")) continue;
          const x = $("", D);
          if (v[x]) throw new Error(`Duplicate OFD entry: ${x}`);
          v[x] = A;
        }
        i(new At(v));
      } catch (v) {
        l(v);
      }
    });
    t == null || t.addEventListener("abort", d, { once: !0 });
  });
}
function Je(r, e) {
  var l;
  const t = e.match(/[A-Za-z]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:[eE][-+]?\d+)?/g) ?? [];
  let o = 0, n = 0, c = 0, a = 0, h = 0;
  const i = () => {
    const f = Number(t[o++]);
    if (!Number.isFinite(f)) throw new Error("Invalid OFD path operand");
    return f;
  };
  for ((l = r.beginPath) == null || l.call(r); o < t.length; ) {
    const f = t[o++];
    switch (f) {
      case "S":
      case "M":
        n = i(), c = i(), a = n, h = c, r.moveTo(n, c);
        break;
      case "L":
        n = i(), c = i(), r.lineTo(n, c);
        break;
      case "Q": {
        const s = i(), u = i();
        n = i(), c = i(), r.quadraticCurveTo(s, u, n, c);
        break;
      }
      case "B": {
        const s = i(), u = i(), d = i(), m = i();
        n = i(), c = i(), r.bezierCurveTo(s, u, d, m, n, c);
        break;
      }
      case "A": {
        const s = i(), u = i(), d = i(), m = i(), p = i(), w = i(), v = i();
        Et(r, n, c, s, u, d, !!m, !!p, w, v), n = w, c = v;
        break;
      }
      case "C":
        r.closePath(), n = a, c = h;
        break;
      default:
        throw new Error(`Unsupported OFD path command: ${f}`);
    }
  }
}
function Et(r, e, t, o, n, c, a, h, i, l) {
  if (o = Math.abs(o), n = Math.abs(n), e === i && t === l) return;
  if (!o || !n) {
    r.lineTo(i, l);
    return;
  }
  const f = c * Math.PI / 180, s = Math.cos(f), u = Math.sin(f), d = s * (e - i) / 2 + u * (t - l) / 2, m = -u * (e - i) / 2 + s * (t - l) / 2, p = d * d / (o * o) + m * m / (n * n);
  p > 1 && (o *= Math.sqrt(p), n *= Math.sqrt(p));
  const w = (a === h ? -1 : 1) * Math.sqrt(Math.max(0, (o * o * n * n - o * o * m * m - n * n * d * d) / (o * o * m * m + n * n * d * d))), v = w * o * m / n, D = -w * n * d / o, A = s * v - u * D + (e + i) / 2, x = u * v + s * D + (t + l) / 2, F = Math.atan2((m - D) / n, (d - v) / o);
  let g = Math.atan2((-m - D) / n, (-d - v) / o) - F;
  !h && g > 0 && (g -= 2 * Math.PI), h && g < 0 && (g += 2 * Math.PI), r.ellipse(A, x, o, n, f, F, F + g, !h);
}
const Ae = /* @__PURE__ */ new WeakSet();
function It(r, e, t) {
  var a, h;
  const o = new AbortController(), n = () => {
    var i;
    return o.abort((i = e.signal) == null ? void 0 : i.reason);
  };
  return (a = e.signal) == null || a.addEventListener("abort", n, { once: !0 }), (h = e.signal) != null && h.aborted && n(), { promise: (async () => {
    const { canvasContext: i, viewport: l, pixelRatio: f = globalThis.devicePixelRatio || 1, background: s = "#fff", maxCanvasPixels: u = 32e6 } = e;
    if (![l.width, l.height, l.unit, f].every((v) => Number.isFinite(v) && v > 0)) throw new Error("Invalid viewport or pixel ratio");
    const d = Math.ceil(l.width * f), m = Math.ceil(l.height * f);
    if (d * m > u) throw new Error("Canvas pixel limit exceeded; reduce scale or pixelRatio");
    const p = o.signal, w = i.canvas;
    if (p.throwIfAborted(), Ae.has(w)) throw new Error("Canvas is already rendering; await the previous render task");
    Ae.add(w);
    try {
      const v = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map();
      for (const { root: x, resources: F } of r.contents)
        for (const g of [x, ...Array.from(x.getElementsByTagName("*"))]) {
          if (p.throwIfAborted(), g.localName === "TextObject") {
            try {
              const O = g.getAttribute("Font") || "";
              v.set(g, await F.font(O)), p.throwIfAborted(), R(g, "CGTransform") && D.set(g, await F.glyphFont(O));
            } catch (O) {
              Ne(p, O), t("FONT_DECODE", `Font ${g.getAttribute("Font")} could not be loaded; using a local fallback.`);
            }
            p.throwIfAborted();
          }
          if (g.localName === "ImageObject") {
            try {
              A.set(g, await F.imageWithMask(g.getAttribute("ResourceID") || "", g.getAttribute("ImageMask")));
            } catch (O) {
              if (p.throwIfAborted(), (O == null ? void 0 : O.name) === "AbortError") throw O;
              t("IMAGE_DECODE", `Image ${g.getAttribute("ResourceID")} could not be decoded: ${String(O)}`);
            }
            p.throwIfAborted();
          }
        }
      p.throwIfAborted(), w.width = d, w.height = m, w.style.width = `${l.width}px`, w.style.height = `${l.height}px`, i.save();
      try {
        i.fillStyle = s, i.fillRect(0, 0, d, m), i.scale(f, f), l.rotation === 90 ? (i.translate(l.width, 0), i.rotate(Math.PI / 2)) : l.rotation === 180 ? (i.translate(l.width, l.height), i.rotate(Math.PI)) : l.rotation === 270 && (i.translate(0, l.height), i.rotate(-Math.PI / 2)), i.scale(l.unit, l.unit), i.translate(-r.physicalBox[0], -r.physicalBox[1]);
        let x = 0;
        const F = async (g, O, W = []) => {
          if (p.throwIfAborted(), ++x % 100 === 0 && (await new Promise((C) => setTimeout(C, 0)), p.throwIfAborted()), g.getAttribute("Visible") === "false") return;
          const E = g.localName;
          if (!["Area", "Template", "PageRes", "Actions"].includes(E)) {
            if (["CompositeObject", "VideoObject"].includes(E)) {
              t(`UNSUPPORTED_${E}`, `${E} is not supported.`);
              return;
            }
            i.save();
            try {
              const C = [...W, ...Ze(O, g.getAttribute("DrawParam")), g];
              if (g.hasAttribute("Boundary") && (E.endsWith("Object") || E === "Appearance")) {
                const [M, T, j, X] = Oe(g.getAttribute("Boundary"));
                i.translate(M, T), E === "TextObject" && (j === 0 || X === 0) ? t("ZERO_TEXT_BOUNDARY", "Text with a zero-size Boundary is rendered without boundary clipping; its extent may differ from the source.") : (i.beginPath(), i.rect(0, 0, j, X), i.clip());
              }
              const y = ne(g.getAttribute("CTM"));
              if (y.length) {
                if (y.length !== 6) throw new Error("Invalid CTM");
                i.transform(y[0], y[1], y[2], y[3], y[4], y[5]);
              }
              if (g.hasAttribute("Alpha") && (i.globalAlpha *= G(g, "Alpha", 255) / 255), Dt(i, C, O, t), Ot(i, g, t), E === "TextObject") {
                const M = D.get(g);
                R(g, "CGTransform") && !M && t("GLYPH_TRANSFORM", "Embedded glyph outlines are unavailable; using text as a fallback.");
                const T = ke(g, "ReadDirection"), j = ke(g, "CharDirection"), X = G(g, "Size", 3.5), Y = G(g, "HScale", 1);
                i.font = `${g.getAttribute("Italic") === "true" ? "italic " : ""}${g.getAttribute("Weight") || (g.getAttribute("Bold") === "true" ? "700" : "400")} ${X}px ${v.get(g) || "sans-serif"}`, i.textBaseline = "alphabetic";
                let K = 0, se = 0, L = [];
                for (const _ of S(g)) {
                  if (_.localName === "CGTransform") {
                    L.push(_);
                    continue;
                  }
                  if (_.localName !== "TextCode") continue;
                  K = G(_, "X", K), se = G(_, "Y", se);
                  let ce = K, Q = se;
                  const q = Te(_.getAttribute("DeltaX")), oe = Te(_.getAttribute("DeltaY")), H = !_.hasAttribute("DeltaX") && !_.hasAttribute("DeltaY"), le = (P) => {
                    const Z = P.index === void 0 ? void 0 : new Path2D(M.path(P.index, X)), ee = H ? (P.index === void 0 ? i.measureText(P.text).width : M.advance(P.index, X)) * Y : 0;
                    if (!Number.isFinite(ee)) throw new Error("Invalid glyph advance");
                    return { text: P.text, outline: Z, advance: ee };
                  };
                  let J;
                  try {
                    J = xt(_, L, M, t).map(le);
                  } catch (P) {
                    Ne(p, P), t("GLYPH_RENDER", "An embedded glyph could not be drawn; using text as a fallback."), J = Array.from(_.textContent || "").map((Z) => le({ text: Z }));
                  }
                  L = [], H && J.length > 1 && t("TEXT_POSITION_FALLBACK", "Text has no explicit glyph advances; using local font metrics.");
                  for (let P = 0; P < J.length; P++) {
                    const { text: Z, outline: ee, advance: ie } = J[P];
                    i.save();
                    try {
                      i.translate(ce, Q), i.rotate(j * Math.PI / 180), i.scale(Y, 1), ee ? (g.getAttribute("Fill") !== "false" && i.fill(ee), g.getAttribute("Stroke") === "true" && i.stroke(ee)) : (g.getAttribute("Fill") !== "false" && i.fillText(Z, 0, 0), g.getAttribute("Stroke") === "true" && i.strokeText(Z, 0, 0));
                    } finally {
                      i.restore();
                    }
                    H ? T === 0 ? ce += ie : T === 90 ? Q += ie : T === 180 ? ce -= ie : Q -= ie : (ce += q[P] ?? (q.length ? q[q.length - 1] : 0), Q += oe[P] ?? (oe.length ? oe[oe.length - 1] : 0));
                  }
                }
              } else if (E === "PathObject")
                Je(i, B(g, "AbbreviatedData")), g.getAttribute("Fill") === "true" && i.fill(g.getAttribute("Rule") === "Even-Odd" ? "evenodd" : "nonzero"), g.getAttribute("Stroke") !== "false" && i.stroke();
              else if (E === "ImageObject") {
                const M = A.get(g);
                M && i.drawImage(M, 0, 0, 1, 1), g.hasAttribute("Substitution") && t("IMAGE_SUBSTITUTION", "Alternate high-resolution image substitutions are not applied.");
              } else {
                let M = S(g);
                E === "Content" && (M = M.map((T, j) => ({ node: T, index: j })).sort((T, j) => Be(T.node) - Be(j.node) || T.index - j.index).map((T) => T.node));
                for (const T of M) await F(T, O, C);
              }
            } catch (C) {
              if (p.throwIfAborted(), (C == null ? void 0 : C.name) === "AbortError") throw C;
              t("OBJECT_RENDER", `${E} ${g.getAttribute("ID") || ""} could not be rendered; continuing with the remaining page content.`);
            } finally {
              i.restore();
            }
          }
        };
        for (const { root: g, resources: O } of r.contents) await F(g, O);
        await r.renderSeals(i, l.unit * f, p, u), p.throwIfAborted();
      } finally {
        i.restore();
      }
    } finally {
      Ae.delete(w);
    }
  })().finally(() => {
    var i;
    return (i = e.signal) == null ? void 0 : i.removeEventListener("abort", n);
  }), cancel: () => o.abort(new DOMException("Rendering cancelled", "AbortError")) };
}
function xt(r, e, t, o) {
  const n = Array.from(r.textContent || ""), c = () => n.map((a) => ({ text: a }));
  if (!t || !e.length) return c();
  try {
    const a = e.map((l) => {
      const f = G(l, "CodePosition", -1), s = G(l, "CodeCount", 1), u = G(l, "GlyphCount", 1), d = ne(B(l, "Glyphs"));
      if (!Number.isInteger(f) || f < 0 || !Number.isInteger(s) || s < 1 || f + s > n.length || !Number.isInteger(u) || u < 1 || d.length !== u || d.some((m) => !Number.isInteger(m) || m < 0))
        throw new Error("Invalid glyph mapping");
      return { start: f, count: s, indices: d };
    }).sort((l, f) => l.start - f.start), h = [];
    let i = 0;
    for (const l of a) {
      if (l.start < i) throw new Error("Overlapping glyph mappings");
      for (; i < l.start; ) h.push({ text: n[i++] });
      const f = n.slice(i, i + l.count).join("");
      for (let s = 0; s < l.indices.length; s++) h.push({ index: l.indices[s], text: s === 0 ? f : "" });
      i += l.count;
    }
    for (; i < n.length; ) h.push({ text: n[i++] });
    return h;
  } catch {
    return o("GLYPH_MAPPING", "Invalid embedded glyph mapping; using text as a fallback."), c();
  }
}
function Ne(r, e) {
  if (r.throwIfAborted(), (e == null ? void 0 : e.name) === "AbortError") throw e;
}
function ke(r, e) {
  const t = G(r, e);
  if (![0, 90, 180, 270].includes(t)) throw new Error(`Invalid ${e}`);
  return t;
}
function Be(r) {
  return r.getAttribute("Type") === "Background" ? 0 : r.getAttribute("Type") === "Foreground" ? 2 : 1;
}
function Ze(r, e, t = /* @__PURE__ */ new Set()) {
  if (!e) return [];
  if (t.has(e)) throw new Error("Circular DrawParam reference");
  t.add(e);
  const o = r.getParam(e);
  return o ? [...Ze(r, o.getAttribute("Relative"), t), o] : [];
}
function Dt(r, e, t, o) {
  const n = (h) => {
    var i;
    return (i = [...e].reverse().find((l) => l.hasAttribute(h))) == null ? void 0 : i.getAttribute(h);
  }, c = (h) => {
    var m;
    const i = [...e].reverse().map((p) => R(p, h)).find(Boolean);
    if (!i) return "#000";
    S(i).length && o("COLOR_EFFECT", "Gradient and pattern colors are not supported.");
    const l = t.getColorSpace(i.getAttribute("ColorSpace") || "");
    l != null && l.hasAttribute("Profile") && o("ICC_PROFILE", "ICC color profiles are not applied.");
    let f = i.getAttribute("Value");
    if (i.hasAttribute("Index")) {
      const p = l && R(l, "Palette");
      f = p ? ((m = S(p, "CV")[G(i, "Index")]) == null ? void 0 : m.textContent) ?? null : null, f || o("COLOR_INDEX", "A palette color could not be resolved.");
    }
    const s = l ? G(l, "BitsPerComponent", 8) : 8, u = bt(f).map((p) => p * 255 / (2 ** s - 1));
    let d;
    return u.length === 1 ? d = [u[0], u[0], u[0]] : u.length === 4 ? d = u.slice(0, 3).map((p) => 255 * (1 - p / 255) * (1 - u[3] / 255)) : d = u.length === 3 ? u : [0, 0, 0], `rgba(${d.map((p) => Math.min(255, Math.max(0, p))).join(",")},${G(i, "Alpha", 255) / 255})`;
  };
  r.fillStyle = c("FillColor"), r.strokeStyle = c("StrokeColor");
  const a = Number(n("LineWidth") ?? 0.353);
  r.lineWidth = Number.isFinite(a) && a > 0 ? a : 0.01, r.lineCap = { Butt: "butt", Round: "round", Square: "square" }[n("Cap")] || "butt", r.lineJoin = { Miter: "miter", Round: "round", Bevel: "bevel" }[n("Join")] || "miter", r.miterLimit = Number(n("MiterLimit") || 10), r.setLineDash(ne(n("DashPattern"))), r.lineDashOffset = Number(n("DashOffset") || 0);
}
function Ot(r, e, t) {
  const o = R(e, "Clips");
  if (o)
    for (const n of S(o, "Clip")) {
      S(n, "Area").flatMap((i) => S(i, "Path")).length > 1 && t("CLIP_UNION_APPROXIMATION", "Overlapping clip regions may not preserve independent fill rules.");
      const c = new Path2D();
      let a = !1, h = "nonzero";
      for (const i of S(n, "Area")) {
        const l = new DOMMatrix(), f = ne(i.getAttribute("CTM"));
        f.length === 6 && l.multiplySelf(new DOMMatrix(f));
        for (const s of S(i)) {
          if (s.localName !== "Path") {
            t("TEXT_CLIP", "Text clipping shapes are not supported.");
            continue;
          }
          const u = new DOMMatrix(Array.from(l.toFloat64Array()));
          if (s.hasAttribute("Boundary")) {
            const [p, w] = Oe(s.getAttribute("Boundary"));
            u.translateSelf(p, w);
          }
          const d = ne(s.getAttribute("CTM"));
          d.length === 6 && u.multiplySelf(new DOMMatrix(d));
          const m = new Path2D();
          Je(m, B(s, "AbbreviatedData")), c.addPath(m, u), a = !0, s.getAttribute("Rule") === "Even-Odd" && (h = "evenodd");
        }
      }
      a && r.clip(c, h);
    }
}
function Ft(r, e) {
  const t = (f, s) => {
    if (f + 2 > s)
      throw new Error("Truncated SES value");
    const u = r[f];
    let d = r[f + 1], m = f + 2;
    if (d & 128) {
      const w = d & 127;
      if (!w || w > 4 || m + w > s)
        throw new Error("Unsupported SES length");
      d = 0;
      for (let v = 0; v < w; v++)
        d = d * 256 + r[m++];
    }
    const p = m + d;
    if (p > s)
      throw new Error("Truncated SES field");
    return { tag: u, start: m, end: p };
  }, o = (f) => {
    if (f.tag !== 48)
      throw new Error("Expected SES sequence");
    const s = [];
    for (let u = f.start; u < f.end; ) {
      const d = t(u, f.end);
      if (s.push(d), u = d.end, s.length > 64)
        throw new Error("SES sequence limit exceeded");
    }
    return s;
  };
  let n = t(0, r.length);
  if (n.end !== r.length)
    throw new Error("Unexpected trailing SES data");
  for (const f of e ? [0, 3] : [0, 1, 0, 3])
    if (n = o(n)[f], !n)
      throw new Error("Missing SES picture");
  const [c, a, h, i] = o(n);
  if ((c == null ? void 0 : c.tag) !== 22 || (a == null ? void 0 : a.tag) !== 4 || (h == null ? void 0 : h.tag) !== 2 || (i == null ? void 0 : i.tag) !== 2)
    throw new Error("Unsupported SES picture structure");
  const l = new TextDecoder().decode(r.subarray(c.start, c.end)).toLowerCase();
  if (!["png", "ofd", "jpg", "jpeg", "bmp"].includes(l))
    throw new Error("Unsupported SES picture format");
  return { format: l, bytes: r.slice(a.start, a.end) };
}
class St {
  constructor(e, t, o, n) {
    b(this, "pages", /* @__PURE__ */ new Map());
    b(this, "loaded", /* @__PURE__ */ new Map());
    b(this, "disposed", !1);
    this.owner = e, this.archive = t, this.options = o, this.depth = n;
  }
  load(e, t) {
    if (!this.depth)
      try {
        e = $(e, t);
        for (const o of S(this.archive.xml(e), "Signature"))
          try {
            const n = $(e, o.getAttribute("BaseLoc") || ""), c = this.archive.xml(n), a = R(c, "SignedInfo");
            if (!a)
              continue;
            const h = B(c, "SignedValue"), i = R(a, "Seal"), l = i && B(i, "BaseLoc"), f = [];
            h && f.push({ path: $(n, h), standalone: !1 }), l && f.push({ path: $(n, l), standalone: !0 });
            for (const s of re(a, "StampAnnot"))
              try {
                const u = s.getAttribute("PageRef") || "", d = this.pages.get(u) || [];
                d.push({
                  key: n,
                  sources: f,
                  boundary: we(s.getAttribute("Boundary")),
                  clip: s.hasAttribute("Clip") ? we(s.getAttribute("Clip")) : void 0
                }), this.pages.set(u, d);
              } catch {
                this.owner.warn("SEAL_POSITION", "An electronic seal position is invalid; other stamps are retained.");
              }
          } catch {
            this.owner.warn("SEAL_METADATA", "An electronic seal reference could not be read; other content is retained.");
          }
      } catch {
        this.owner.warn("SEAL_METADATA", "Electronic seal metadata could not be read; other content is retained.");
      }
  }
  get(e) {
    if (!this.loaded.has(e.key)) {
      const t = (async () => {
        var o, n;
        for (const c of e.sources)
          try {
            const a = Ft(this.archive.bytes(c.path), c.standalone), h = a.format === "ofd" ? { document: await Tt(a.bytes, this.options, this.depth + 1) } : { image: await createImageBitmap(new Blob([new Uint8Array(a.bytes)])) };
            if (this.disposed)
              throw (o = h.document) == null || o.destroy(), (n = h.image) == null || n.close(), new Error("OFD document destroyed");
            return h;
          } catch (a) {
            if ((a == null ? void 0 : a.name) === "AbortError" || this.disposed) throw a;
          }
        throw new Error("Electronic seal picture unavailable");
      })();
      this.loaded.set(e.key, t);
    }
    return this.loaded.get(e.key);
  }
  async render(e, t, o, n, c) {
    for (const a of this.pages.get(e) || []) {
      let h;
      t.save();
      try {
        n.throwIfAborted();
        const [i, l, f, s] = a.boundary;
        if (f <= 0 || s <= 0)
          continue;
        const u = await this.get(a);
        n.throwIfAborted();
        let d = u.image;
        if (u.document) {
          const m = await u.document.getPage(1);
          n.throwIfAborted();
          const p = Math.max(1, Math.ceil(f * o)), w = Math.max(1, Math.ceil(s * o)), v = m.getViewport(), D = Math.max(p / v.width, w / v.height);
          let A = m.getViewport({ scale: D });
          const x = Math.ceil(A.width) * Math.ceil(A.height);
          x > c && (A = m.getViewport({ scale: D * Math.sqrt(c / x) * 0.99 })), h = document.createElement("canvas");
          const F = h.getContext("2d");
          if (!F)
            throw new Error("Unable to create seal canvas");
          await m.render({
            canvasContext: F,
            viewport: A,
            pixelRatio: 1,
            background: "rgba(0,0,0,0)",
            signal: n,
            maxCanvasPixels: c
          }).promise, n.throwIfAborted();
          for (const g of u.document.diagnostics)
            this.owner.warn(`SEAL_${g.code}`, g.message);
          d = h;
        }
        if (t.translate(i, l), t.beginPath(), t.rect(0, 0, f, s), t.clip(), a.clip && (t.beginPath(), t.rect(...a.clip), t.clip()), !d) throw new Error("Electronic seal picture unavailable");
        t.drawImage(d, 0, 0, f, s);
      } catch (i) {
        if (n.throwIfAborted(), (i == null ? void 0 : i.name) === "AbortError") throw i;
        this.owner.warn("SEAL_RENDER", "An electronic seal could not be drawn; other content is retained.");
      } finally {
        t.restore(), h && (h.width = 0, h.height = 0);
      }
    }
  }
  destroy() {
    this.disposed = !0;
    for (const e of this.loaded.values())
      e.then((t) => {
        var o, n;
        (o = t.image) == null || o.close(), (n = t.document) == null || n.destroy();
      }, () => {
      });
    this.loaded.clear(), this.pages.clear();
  }
}
let Mt = 0;
class Re {
  constructor(e, t, o, n = (o == null ? void 0 : o.options) ?? {}) {
    b(this, "colorSpaces", /* @__PURE__ */ new Map());
    b(this, "fonts", /* @__PURE__ */ new Map());
    b(this, "images", /* @__PURE__ */ new Map());
    b(this, "drawParams", /* @__PURE__ */ new Map());
    b(this, "imageFormats", /* @__PURE__ */ new Map());
    b(this, "fontPaths", /* @__PURE__ */ new Map());
    b(this, "loadedFonts", /* @__PURE__ */ new Map());
    b(this, "loadedGlyphFonts", /* @__PURE__ */ new Map());
    b(this, "loadedImages", /* @__PURE__ */ new Map());
    b(this, "maskedImages", /* @__PURE__ */ new Map());
    b(this, "faces", []);
    b(this, "disposed", !1);
    b(this, "closedImages");
    b(this, "namespace", `ofd_${++Mt}`);
    this.archive = e, this.warn = t, this.parent = o, this.options = n, this.closedImages = (o == null ? void 0 : o.closedImages) ?? /* @__PURE__ */ new WeakSet();
  }
  load(e, t) {
    try {
      this.loadResource(t === void 0 ? e : $(e, t));
    } catch (o) {
      if ((o == null ? void 0 : o.name) === "AbortError") throw o;
      this.warn("RESOURCE_PARSE", "A resource catalog could not be read; other content is retained.");
    }
  }
  loadResource(e) {
    if (!this.archive.has(e)) {
      this.warn("MISSING_RESOURCE", `Referenced resource file is absent: ${e}`);
      return;
    }
    const t = this.archive.xml(e), o = $(e, `${t.getAttribute("BaseLoc") || "."}/__resource__`);
    for (const n of re(t, "Font")) {
      const c = n.getAttribute("ID");
      this.fonts.set(c, n), B(n, "FontFile") && this.fontPaths.set(c, $(o, B(n, "FontFile")));
    }
    for (const n of re(t, "MultiMedia"))
      if (n.getAttribute("Type") === "Image") {
        const c = n.getAttribute("ID"), a = B(n, "MediaFile");
        this.images.set(c, $(o, a)), this.imageFormats.set(c, n.getAttribute("Format") || a.split(".").pop() || "");
      }
    for (const n of re(t, "DrawParam")) this.drawParams.set(n.getAttribute("ID"), n);
    for (const n of re(t, "ColorSpace")) this.colorSpaces.set(n.getAttribute("ID"), n);
    for (const n of ["CompositeGraphicUnit"]) re(t, n).length && this.warn(`RESOURCE_${n.toUpperCase()}`, `${n} resources may require unsupported rendering features.`);
  }
  getColorSpace(e) {
    var t;
    return this.colorSpaces.get(e) ?? ((t = this.parent) == null ? void 0 : t.getColorSpace(e));
  }
  getParam(e) {
    var t;
    return this.drawParams.get(e) ?? ((t = this.parent) == null ? void 0 : t.getParam(e));
  }
  font(e) {
    if (!this.fonts.has(e) && this.parent) return this.parent.font(e);
    let t = this.loadedFonts.get(e);
    return t || (t = (async () => {
      const o = this.fonts.get(e), n = this.fontPaths.get(e), c = JSON.stringify((o == null ? void 0 : o.getAttribute("FamilyName")) || (o == null ? void 0 : o.getAttribute("FontName")) || "sans-serif") + ", sans-serif";
      if (!n)
        return this.warn("FONT_SUBSTITUTION", "Some fonts are not embedded; text uses locally available fonts."), c;
      try {
        const a = `${this.namespace}_${e.replace(/[^a-z0-9]/gi, "_")}`, h = await new FontFace(a, this.archive.bytes(n).slice().buffer).load();
        return this.disposed ? c : (document.fonts.add(h), this.faces.push(h), a);
      } catch (a) {
        if ((a == null ? void 0 : a.name) === "AbortError") throw a;
        return this.warn("FONT_DECODE", `Unable to load embedded font ${e}; using system font.`), c;
      }
    })(), this.loadedFonts.set(e, t), t);
  }
  glyphFont(e) {
    if (!this.fonts.has(e) && this.parent) return this.parent.glyphFont(e);
    let t = this.loadedGlyphFonts.get(e);
    return t || (t = (async () => {
      const o = this.fontPaths.get(e);
      if (!(!o || !this.options.loadFont))
        try {
          const n = await this.options.loadFont(this.archive.bytes(o).slice());
          return this.disposed ? void 0 : n;
        } catch (n) {
          if ((n == null ? void 0 : n.name) === "AbortError") throw n;
          this.warn("GLYPH_FONT", "An embedded glyph font could not be decoded; using text fallback.");
          return;
        }
    })(), this.loadedGlyphFonts.set(e, t), t);
  }
  image(e) {
    if (!this.images.has(e) && this.parent) return this.parent.image(e);
    let t = this.loadedImages.get(e);
    return t || (t = (async () => {
      const o = this.images.get(e);
      if (!o) throw new Error(`Missing image resource: ${e}`);
      const n = this.archive.bytes(o).slice(), c = this.options.decodeImage ? await this.options.decodeImage(n, this.imageFormats.get(e) || "") : await createImageBitmap(new Blob([n.buffer]));
      if (this.disposed)
        throw this.closeImage(c), new Error("OFD document destroyed");
      return c;
    })(), this.loadedImages.set(e, t), t);
  }
  imageWithMask(e, t) {
    if (!t) return this.image(e);
    const o = JSON.stringify([e, t]);
    let n = this.maskedImages.get(o);
    return n || (n = (async () => {
      const c = await this.image(e);
      let a;
      try {
        const h = await this.image(t);
        if (c.width !== h.width || c.height !== h.height) throw new Error("Image mask dimensions differ");
        const { width: i, height: l } = c;
        if (i * l > 16e6) throw new Error("Image mask pixel limit exceeded");
        a = document.createElement("canvas"), a.width = i, a.height = l;
        const f = a.getContext("2d", { willReadFrequently: !0 });
        if (!f) throw new Error("Image mask canvas unavailable");
        f.drawImage(h, 0, 0);
        const s = f.getImageData(0, 0, i, l).data;
        f.clearRect(0, 0, i, l), f.drawImage(c, 0, 0);
        const u = f.getImageData(0, 0, i, l);
        for (let m = 0; m < u.data.length; m += 4) s[m] < 128 && (u.data[m + 3] = 0);
        f.putImageData(u, 0, 0);
        const d = await createImageBitmap(a);
        if (this.disposed)
          throw this.closeImage(d), new Error("OFD document destroyed");
        return d;
      } catch (h) {
        if ((h == null ? void 0 : h.name) === "AbortError" || this.disposed) throw h;
        return this.warn("IMAGE_MASK", "An image mask could not be applied; retaining the original image."), c;
      } finally {
        a && (a.width = 0, a.height = 0);
      }
    })(), this.maskedImages.set(o, n), n);
  }
  closeImage(e) {
    this.closedImages.has(e) || (this.closedImages.add(e), e.close());
  }
  destroy() {
    this.disposed = !0;
    for (const e of this.faces) document.fonts.delete(e);
    for (const e of [...this.loadedImages.values(), ...this.maskedImages.values()])
      e.then((t) => this.closeImage(t), () => {
      });
    this.loadedImages.clear(), this.maskedImages.clear(), this.loadedFonts.clear(), this.loadedGlyphFonts.clear();
  }
}
class Pt {
  constructor(e, t, o, n, c) {
    this.owner = e, this.pageNumber = t, this.id = o, this.physicalBox = n, this.contents = c;
  }
  getViewport({ scale: e = 1, rotation: t = 0 } = {}) {
    if (this.owner.assertAlive(), !Number.isFinite(e) || e <= 0) throw new Error("Scale must be positive");
    if (!Number.isFinite(t) || t % 90) throw new Error("Rotation must be a multiple of 90");
    t = (t % 360 + 360) % 360;
    const o = 96 / 25.4 * e, n = this.physicalBox[2] * o, c = this.physicalBox[3] * o;
    return { width: t % 180 ? c : n, height: t % 180 ? n : c, scale: e, rotation: t, unit: o };
  }
  render(e) {
    return this.owner.assertAlive(), this.owner.track(It(this, e, this.owner.warn));
  }
  renderSeals(e, t, o, n) {
    return this.owner.seals.render(this.id, e, t, o, n);
  }
  async getTextContent() {
    return this.owner.assertAlive(), { items: this.contents.flatMap(({ root: e }) => re(e, "TextObject").map((t) => ({ text: re(t, "TextCode").map((o) => o.textContent || "").join(""), boundary: Oe(t.getAttribute("Boundary")), font: t.getAttribute("Font") || "", size: Number(t.getAttribute("Size")) }))) };
  }
}
class Ct {
  constructor(e, t, o, n = {}, c = 0) {
    b(this, "diagnostics", []);
    b(this, "metadata", {});
    b(this, "seals");
    b(this, "numPages");
    b(this, "pages");
    b(this, "pageCache", /* @__PURE__ */ new Map());
    b(this, "resources");
    b(this, "scopes", []);
    b(this, "templates", /* @__PURE__ */ new Map());
    b(this, "tasks", /* @__PURE__ */ new Set());
    b(this, "destroyed", !1);
    b(this, "physicalBox");
    b(this, "annotationPath");
    b(this, "warn", (e, t) => {
      this.diagnostics.some((o) => o.code === e && o.message === t) || this.diagnostics.push({ code: e, message: t });
    });
    this.archive = e, this.path = t, this.seals = new St(this, e, n, c);
    const a = e.xml(t), h = R(a, "CommonData");
    if (!h) throw new Error("Missing OFD CommonData");
    const i = R(h, "PageArea");
    i ? this.physicalBox = we(B(i, "PhysicalBox")) : this.warn("MISSING_DEFAULT_PAGE_AREA", "Document has no default PageArea; each page must supply its own PhysicalBox."), this.resources = new Re(e, this.warn, void 0, n), this.scopes.push(this.resources);
    for (const l of ["PublicRes", "DocumentRes"]) for (const f of S(h, l)) this.resources.load(t, f.textContent.trim());
    for (const l of S(h, "TemplatePage")) this.templates.set(l.getAttribute("ID"), l);
    if (this.pages = S(R(a, "Pages") ?? a, "Page"), this.numPages = this.pages.length, !this.numPages) throw new Error("OFD document contains no pages");
    if (this.annotationPath = B(a, "Annotations"), o) for (const l of S(o)) this.metadata[l.localName] = l.textContent ?? "";
  }
  assertAlive() {
    if (this.destroyed) throw new Error("OFD document destroyed");
  }
  track(e) {
    return this.tasks.add(e), e.promise.then(() => this.tasks.delete(e), () => this.tasks.delete(e)), e;
  }
  async getPage(e) {
    if (this.assertAlive(), !Number.isInteger(e) || e < 1 || e > this.numPages) throw new RangeError(`Page must be between 1 and ${this.numPages}`);
    let t = this.pageCache.get(e);
    return t || (t = this.parsePage(e), this.pageCache.set(e, t)), t;
  }
  scope(e, t) {
    const o = new Re(this.archive, this.warn, this.resources);
    this.scopes.push(o);
    for (const n of S(e, "PageRes")) o.load(t, n.textContent.trim());
    return o;
  }
  async parsePage(e) {
    const t = this.pages[e - 1];
    let o = this.path, n;
    try {
      o = $(this.path, t.getAttribute("BaseLoc") || ""), n = this.archive.xml(o);
    } catch (f) {
      if ((f == null ? void 0 : f.name) === "AbortError" || !this.physicalBox) throw f;
      this.warn("PAGE_CONTENT", `Page ${e} content could not be read; preserving its place and document page size.`), n = document.createElementNS("http://www.ofdspec.org/2016", "Page");
    }
    const c = [], a = [];
    for (const f of S(n, "Template"))
      try {
        const s = this.templates.get(f.getAttribute("TemplateID"));
        if (!s) throw new Error("Missing template definition");
        const u = $(this.path, s.getAttribute("BaseLoc")), d = this.archive.xml(u), m = { root: d, resources: this.scope(d, u) };
        ((f.getAttribute("ZOrder") || s.getAttribute("ZOrder")) === "Foreground" ? a : c).push(m);
      } catch (s) {
        if ((s == null ? void 0 : s.name) === "AbortError") throw s;
        this.warn("MISSING_TEMPLATE", "A referenced template page could not be read; other content is retained.");
      }
    if (c.push({ root: n, resources: this.scope(n, o) }, ...a), this.annotationPath)
      try {
        const f = $(this.path, this.annotationPath), s = this.archive.xml(f);
        for (const u of S(s, "Page"))
          if (u.getAttribute("PageID") === t.getAttribute("ID"))
            try {
              const d = $(f, B(u, "FileLoc")), m = this.archive.xml(d);
              for (const p of S(m, "Annot")) if (p.getAttribute("Visible") !== "false") {
                const w = R(p, "Appearance");
                w && c.push({ root: w, resources: this.resources });
              }
            } catch (d) {
              if ((d == null ? void 0 : d.name) === "AbortError") throw d;
              this.warn("ANNOTATION_CONTENT", "An annotation could not be read; other content is retained.");
            }
      } catch (f) {
        if ((f == null ? void 0 : f.name) === "AbortError") throw f;
        this.warn("ANNOTATION_METADATA", "Annotation metadata could not be read; other content is retained.");
      }
    const h = R(n, "Area"), i = h && B(h, "PhysicalBox");
    if (!i && !this.physicalBox) throw new Error(`Page ${e} has no PhysicalBox and the document has no default PageArea`);
    let l;
    try {
      l = we(i, this.physicalBox);
    } catch (f) {
      if (!this.physicalBox) throw f;
      l = this.physicalBox, this.warn("PAGE_AREA", "Invalid page area; using the document page size.");
    }
    return new Pt(this, e, t.getAttribute("ID") || "", l, c);
  }
  destroy() {
    if (!this.destroyed) {
      this.destroyed = !0;
      for (const e of this.tasks) e.cancel();
      for (const e of this.scopes) e.destroy();
      this.seals.destroy(), this.pageCache.clear(), this.archive.clear();
    }
  }
}
async function kt(r, e = {}) {
  return Ke(r, e, 0);
}
async function Tt(r, e, t) {
  return Ke(r, { ...e, documentIndex: 0 }, t);
}
async function Ke(r, e, t) {
  const o = await yt(r, e);
  try {
    me(e.signal);
    const n = o.xml("OFD.xml");
    if (n.localName !== "OFD") throw new Error("Invalid OFD root");
    const c = S(n, "DocBody"), a = e.documentIndex ?? 0;
    if (!Number.isInteger(a) || a < 0 || !c[a]) throw new Error("OFD document index out of range");
    const h = c[a], i = new Ct(o, $("OFD.xml", B(h, "DocRoot")), R(h, "DocInfo"), e, t);
    return B(h, "Signatures") && (i.warn("SIGNATURE_NOT_VERIFIED", "Electronic seal appearances are rendered without verifying digital signatures."), i.seals.load("OFD.xml", B(h, "Signatures"))), c.length > 1 && i.warn("MULTI_DOCUMENT", `Archive has ${c.length} documents; selected index ${a}.`), i;
  } catch (n) {
    throw o.clear(), n;
  }
}
export {
  Ct as OFDDocument,
  Pt as OFDPage,
  kt as getDocument
};
//# sourceMappingURL=ofdjs.js.map
