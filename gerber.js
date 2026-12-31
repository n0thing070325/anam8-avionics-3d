// 거버(RS-274X) + 드릴(Excellon) zip을 읽어 뷰어용 보드 데이터로 바꾼다.
// 결과 형식은 tools/easyeda_to_view.py가 만드는 것과 같다.
window.Gerber = (() => {
  const TAU = Math.PI * 2;

  async function unzip(buf) {
    const v = new DataView(buf), u = new Uint8Array(buf);
    let e = u.length - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw Error('zip 파일이 아닙니다.');
    let p = v.getUint32(e + 16, true); const n = v.getUint16(e + 10, true), out = {};
    for (let i = 0; i < n; i++) {
      if (v.getUint32(p, true) !== 0x02014b50) throw Error('zip 목록이 깨져 있습니다.');
      const method = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true),
        xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), at = v.getUint32(p + 42, true);
      const name = new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl));
      p += 46 + nl + xl + cl;
      if (name.endsWith('/') || name.includes('__MACOSX')) continue;
      const s = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = u.subarray(s, s + size);
      if (method !== 0 && method !== 8) throw Error('지원하지 않는 압축 방식입니다: ' + name);
      out[name] = method ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()
        : new TextDecoder().decode(raw);
    }
    return out;
  }

  // 매크로 산술식: + - x / ( ) $n
  function calc(s, a) {
    let i = 0;
    const atom = () => {
      if (s[i] === '-') { i++; return -atom(); }
      if (s[i] === '+') { i++; return atom(); }
      if (s[i] === '(') { i++; const r = sum(); i++; return r; }
      if (s[i] === '$') { const m = /^\$(\d+)/.exec(s.slice(i)); i += m[0].length; return a[m[1]] || 0; }
      const m = /^\d*\.?\d+|^\d+\.?/.exec(s.slice(i)); if (!m) throw Error('매크로 식 오류: ' + s);
      i += m[0].length; return +m[0];
    };
    const mul = () => { let r = atom(); while (/[xX/]/.test(s[i] || '')) { const o = s[i++], b = atom(); r = o === '/' ? r / b : r * b; } return r; };
    const sum = () => { let r = mul(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], b = mul(); r = o === '+' ? r + b : r - b; } return r; };
    return sum();
  }

  function parse(text) {
    const ops = [], lines = [], ap = {}, macro = {}, warn = new Set();
    let unit = 1, xd = 5, yd = 5, clear = false, cur = null, mode = 1, x = 0, y = 0, region = null, op = 2;
    const put = o => ops.push(clear ? ['-', ...o] : o);
    const rot = (px, py, d) => { const a = d * TAU / 360, c = Math.cos(a), s = Math.sin(a); return [px * c - py * s, px * s + py * c]; };
    const poly = p => ['p', p];
    const shift = (o, dx, dy) => o[0] === 'c' ? ['c', o[1] + dx, o[2] + dy, o[3]] : [...o.slice(0, -1), o[o.length - 1].map((v, i) => v + (i % 2 ? dy : dx))];
    function shape(type, a) {
      if (type === 'C') return [['c', 0, 0, a[0]]];
      if (type === 'R') return [poly([-a[0] / 2, -a[1] / 2, a[0] / 2, -a[1] / 2, a[0] / 2, a[1] / 2, -a[0] / 2, a[1] / 2])];
      if (type === 'O') { const r = Math.min(a[0], a[1]), u = (a[0] - r) / 2, w = (a[1] - r) / 2; return u || w ? [['l', r, [-u, -w, u, w]]] : [['c', 0, 0, r]]; }
      if (type === 'P') { const p = []; for (let i = 0; i < a[1]; i++) p.push(...rot(a[0] / 2, 0, i * 360 / a[1] + (a[2] || 0))); return [poly(p)]; }
      const body = macro[type]; if (!body) { warn.add('알 수 없는 도형 ' + type); return []; }
      const v = [0, ...a], out = [];
      for (const st of body) {
        const set = /^\$(\d+)=(.*)$/.exec(st); if (set) { v[set[1]] = calc(set[2], v); continue; }
        if (st[0] === '0') continue;
        const q = st.split(',').map(s => calc(s, v)), U = n => n * unit, code = q[0];
        const add = o => out.push(q[1] === 0 && code !== 7 ? ['-', ...o] : o);
        if (code === 1) add(['c', ...rot(U(q[3]), U(q[4]), q[5] || 0), U(q[2])]);
        else if (code === 4) { const p = []; for (let i = 0; i <= q[2]; i++) p.push(...rot(U(q[3 + 2 * i]), U(q[4 + 2 * i]), q[5 + 2 * q[2]] || 0)); add(poly(p)); }
        else if (code === 5) { const p = []; for (let i = 0; i < q[2]; i++) { const [a1, b1] = rot(U(q[5]) / 2, 0, i * 360 / q[2]); p.push(...rot(a1 + U(q[3]), b1 + U(q[4]), q[6] || 0)); } add(poly(p)); }
        else if (code === 20) { const [w, x1, y1, x2, y2] = q.slice(2, 7).map(U), l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / l * w / 2, ny = (x2 - x1) / l * w / 2; add(poly([...rot(x1 + nx, y1 + ny, q[7] || 0), ...rot(x2 + nx, y2 + ny, q[7] || 0), ...rot(x2 - nx, y2 - ny, q[7] || 0), ...rot(x1 - nx, y1 - ny, q[7] || 0)])); }
        else if (code === 21) { const [w, h, cx, cy] = q.slice(2, 6).map(U), p = []; for (const [a1, b1] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(...rot(cx + a1 * w / 2, cy + b1 * h / 2, q[6] || 0)); add(poly(p)); }
        else warn.add('매크로 도형 ' + code + ' 생략');
      }
      return out;
    }
    function flash() {
      const a = ap[cur]; if (!a) return;
      for (const o of a) {
        const neg = o[0] === '-', s = shift(neg ? o.slice(1) : o, x, y);
        ops.push(neg !== clear ? ['-', ...s] : s);
      }
    }
    function curve(nx, ny, i, j) {
      const cx = x + i, cy = y + j, r = Math.hypot(i, j); let a = Math.atan2(y - cy, x - cx), b = Math.atan2(ny - cy, nx - cx);
      if (mode === 3 && b <= a + 1e-9) b += TAU; if (mode === 2 && b >= a - 1e-9) b -= TAU;
      const n = Math.max(4, Math.ceil(Math.abs(b - a) / .12)), p = [];
      for (let k = 1; k < n; k++) p.push(cx + r * Math.cos(a + (b - a) * k / n), cy + r * Math.sin(a + (b - a) * k / n));
      return [...p, nx, ny];
    }
    const num = (s, d) => (s.includes('.') ? +s : +s / 10 ** d) * unit;
    const src = text.replace(/[\r\n]/g, ''), re = /%([^%]*)%|([^*%]*)\*/g; let m;
    while ((m = re.exec(src))) {
      if (m[1] !== undefined) {
        const parts = m[1].split('*').filter(Boolean);
        for (let i = 0; i < parts.length; i++) {
          const c = parts[i].trim(); let q;
          if (c.startsWith('AM')) { macro[c.slice(2)] = parts.slice(i + 1).map(s => s.trim()); break; }
          if ((q = /^FS[LT]?[AI]?X\d(\d)Y\d(\d)/.exec(c))) { xd = +q[1]; yd = +q[2]; }
          else if (c === 'MOMM') unit = 1; else if (c === 'MOIN') unit = 25.4;
          else if (c === 'LPD') clear = false; else if (c === 'LPC') clear = true;
          else if ((q = /^ADD(\d+)([^,]+),?(.*)$/.exec(c))) {
            let a = q[3] ? q[3].split('X').map(Number) : [];
            if (q[2] === 'P') a[0] *= unit; else if (q[2].length === 1) a = a.map(v => v * unit);
            ap[q[1]] = shape(q[2], a); ap[q[1]].d = q[2] === 'C' ? a[0] : Math.min(...a.slice(0, 2).map(Math.abs)) || .1;
          } else if (/^(SR.+|L[MRS])/.test(c) && !/^(LMN|LR0|LS1)/.test(c) && c !== 'SRX1Y1I0J0') warn.add(c.slice(0, 2) + ' 명령 생략');
        }
        continue;
      }
      let c = m[2].trim(), q; if (/^G0?4/.test(c) || !c) continue;
      while ((q = /^G(\d+)/.exec(c))) {
        const g = +q[1]; c = c.slice(q[0].length);
        if (g >= 1 && g <= 3) mode = g; else if (g === 36) region = []; else if (g === 37) { for (const r of region || []) if (r.length > 5) put(poly(r)); region = null; }
        else if (g === 70) unit = 25.4; else if (g === 71) unit = 1;
      }
      if ((q = /^D(\d+)$/.exec(c)) && +q[1] >= 10) { cur = q[1]; continue; }
      const f = {}; for (const k of c.matchAll(/([XYIJD])([+-]?[\d.]+)/g)) f[k[1]] = k[2];
      if (!Object.keys(f).length) continue;
      if (f.D) op = +f.D;
      const nx = f.X !== undefined ? num(f.X, xd) : x, ny = f.Y !== undefined ? num(f.Y, yd) : y;
      if (op === 1) {
        const seg = mode === 1 ? [nx, ny] : curve(nx, ny, num(f.I || '0', xd), num(f.J || '0', yd));
        if (region) { if (!region.length) region.push([x, y]); region[region.length - 1].push(...seg); }
        else { put(['l', ap[cur]?.d || .1, [x, y, ...seg]]); lines.push([x, y, ...seg]); }
      } else if (op === 2) { if (region) region.push([nx, ny]); }
      x = nx; y = ny; if (op === 3) flash();
    }
    return { ops, lines, warn };
  }

  function drill(text) {
    const tools = {}, out = []; let unit = /INCH/.test(text) ? 25.4 : 1, lz = !/,TZ/.test(text), cur, x = 0, y = 0, plated = !/NON_PLATED|NonPlated|NPTH/.test(text);
    const ff = /FILE_FORMAT=(\d):(\d)/.exec(text), I = ff ? +ff[1] : unit === 1 ? 3 : 2, F = ff ? +ff[2] : unit === 1 ? 3 : 4;
    const num = s => { if (s.includes('.')) return +s * unit; const neg = s[0] === '-', d = s.replace(/[+-]/, ''); const v = lz ? +d.padEnd(I + F, '0') / 10 ** F : +d / 10 ** F; return (neg ? -v : v) * unit; };
    for (const raw of text.split(/\r?\n/)) {
      const l = raw.trim(); let q; if (l[0] === ';') continue;
      if ((q = /^T(\d+).*?C([\d.]+)/.exec(l))) { tools[+q[1]] = q[2] * unit; continue; }
      if ((q = /^T(\d+)$/.exec(l))) { cur = tools[+q[1]]; continue; }
      if (!cur || !/[XY]/.test(l)) continue;
      const at = s => { const a = /X([+-]?[\d.]+)/.exec(s), b = /Y([+-]?[\d.]+)/.exec(s); if (a) x = num(a[1]); if (b) y = num(b[1]); return [x, y]; };
      const [a, b] = l.split('G85'), p = at(a); out.push([...p, cur, plated ? 1 : 0]);
      if (b) { const e = at(b), n = Math.ceil(Math.hypot(e[0] - p[0], e[1] - p[1]) / (cur / 4)); for (let i = 1; i <= n; i++) out.push([p[0] + (e[0] - p[0]) * i / n, p[1] + (e[1] - p[1]) * i / n, cur, plated ? 1 : 0]); }
    }
    return out;
  }

  const area = p => { let s = 0; for (let i = 0; i < p.length; i += 2) { const j = (i + 2) % p.length; s += p[i] * p[j + 1] - p[j] * p[i + 1]; } return Math.abs(s) / 2; };
  function join(segs) {
    const left = segs.map(s => [...s]), out = [], near = (a, b, c, d) => Math.hypot(a - c, b - d) < .05;
    const flip = o => { const r = []; for (let j = o.length - 2; j >= 0; j -= 2) r.push(o[j], o[j + 1]); return r; };
    while (left.length) {
      const e = left.shift();
      for (let go = true; go;) {
        go = false;
        for (let i = 0; i < left.length; i++) {
          const o = left[i], X = e[e.length - 2], Y = e[e.length - 1];
          const r = near(o[0], o[1], X, Y) ? o : near(o[o.length - 2], o[o.length - 1], X, Y) ? flip(o) : null;
          if (r) { e.push(...r.slice(2)); left.splice(i, 1); go = true; break; }
        }
      }
      if (e.length > 7 && near(e[0], e[1], e[e.length - 2], e[e.length - 1])) out.push(e);
    }
    return out.sort((a, b) => area(b) - area(a));
  }

  const KIND = [
    ['edge', /\.(gko|gm1|gml|gm)$|edge[._]cuts|boardoutline/i], ['cu1', /\.gtl$|f[._]cu\.|toplayer/i], ['cu2', /\.gbl$|b[._]cu\.|bottomlayer/i],
    ['mask1', /\.gts$|f[._]mask|topsoldermask/i], ['mask2', /\.gbs$|b[._]mask|bottomsoldermask/i],
    ['silk1', /\.gto$|f[._]silk|topsilk/i], ['silk2', /\.gbo$|b[._]silk|bottomsilk/i]];

  function build(files) {
    const got = {}, warn = new Set(); let drills = [];
    for (const [path, text] of Object.entries(files)) {
      const name = path.split('/').pop();
      if (/\.(drl|xln)$/i.test(name) || (/drill/i.test(name) && /\.txt$/i.test(name))) { drills.push(...drill(text)); continue; }
      const k = KIND.find(([, r]) => r.test(name)); if (!k || got[k[0]]) continue;
      got[k[0]] = parse(text); got[k[0]].warn.forEach(w => warn.add(w));
    }
    if (!got.edge) throw Error('zip 안에 외곽선 파일(GKO 또는 Edge_Cuts)이 없습니다.');
    if (!got.cu1 && !got.cu2) throw Error('zip 안에 구리층 파일(GTL, GBL)이 없습니다.');
    const loops = join(got.edge.lines); if (!loops.length) throw Error('외곽선이 닫혀 있지 않습니다.');
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const o = loops[0];
    for (let i = 0; i < o.length; i += 2) { a = Math.min(a, o[i]); c = Math.max(c, o[i]); b = Math.min(b, o[i + 1]); d = Math.max(d, o[i + 1]); }
    const mx = (a + c) / 2, my = (b + d) / 2, mv = p => p.map((v, i) => v - (i % 2 ? my : mx));
    const mvOp = q => { const n = q[0] === '-' ? 1 : 0, r = [...q]; if (q[n] === 'c') { r[n + 1] -= mx; r[n + 2] -= my; } else r[r.length - 1] = mv(q[q.length - 1]); return r; };
    const L = k => (got[k]?.ops || []).map(mvOp);
    drills = drills.map(([x, y, s, p]) => [x - mx, y - my, s, p]);
    return { outline: mv(o), cutouts: loops.slice(1).map(mv), drills, top: { cu: L('cu1'), mask: L('mask1'), silk: L('silk1') }, bottom: { cu: L('cu2'), mask: L('mask2'), silk: L('silk2') }, size: [c - a, d - b], warn: [...warn], found: Object.keys(got) };
  }
  return { read: async buf => build(await unzip(buf)) };
})();
