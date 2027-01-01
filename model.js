// 에비오닉스 스택과 동체 3D 모형. app.js(에비오닉스 화면)와 flight.js(발사 과정 화면)가 함께 쓴다
window.Model = canvas => {
  const D = window.AVIONICS, B = window.BOARDS || {}, PITCH = D.gap + D.thick, N = D.layers.length;
  const K = window.Kit(canvas, D.thick), { scene, mat, mesh, box, cyl, pins, wire, boardMesh, wake, GOLD, TIN, BLACK } = K;
  const BUS = [...Array(40)].map((_, i) => [-24.13 + 2.54 * (i >> 1), i % 2 ? -1.27 : 1.27]);
  const ring = r => [...Array(97)].flatMap((_, i) => [r * Math.cos(i * Math.PI / 48), r * Math.sin(i * Math.PI / 48)]);
  // 선 홈을 파낸 외곽선 (외곽 점은 반시계 방향)
  const SLOT = D.slots, slotAt = (deg, r, u) => { const a = deg * Math.PI / 180; return [Math.cos(a) * r - Math.sin(a) * u, Math.sin(a) * r + Math.cos(a) * u]; };
  function notch(o) {
    const R = D.radius, w = SLOT.w / 2, e = Math.sqrt(R * R - w * w), b = R - SLOT.d, f = 2, out = [], done = new Set();
    for (let i = 0; i < o.length; i += 2) { const x = o[i], y = o[i + 1], s = SLOT.at.find(([A]) => { const a = A * Math.PI / 180; return Math.abs(y * Math.cos(a) - x * Math.sin(a)) < w + .05 && x * Math.cos(a) + y * Math.sin(a) > b; }); if (!s) { out.push(x, y); continue; } if (done.has(s)) continue; done.add(s);
      const p = [[e, -w], [b + f, -w]]; for (let k = 1; k < 5; k++) { const q = k * Math.PI / 8; p.push([b + f - f * Math.sin(q), -w + f - f * Math.cos(q)]); } for (const [r, u] of [...p, ...p.map(([r, u]) => [r, -u]).reverse()]) out.push(...slotAt(s[0], r, u)); }
    return out;
  }
  // 로고를 인쇄 선과 면으로 바꾼다. art: ['word' 또는 'pic', x, y, 가로 mm]
  // 가안 기판은 흰색이라 그림 로고를 어두운 바탕 위에 그린다. 실제 기판에서는 바탕 없이 흰색으로 인쇄된다
  const art = ([k, x, y, w]) => { const at = p => p.map((v, i) => v * w + (i % 2 ? y : x)), L = window.LOGO[k]; return k === 'word' ? L.map(q => ['l', Math.max(.15, w * .0045), at(q)]) : [['p', at([-.49, -.46, .49, -.46, .49, .46, -.49, .46])], ...L.map(q => q[0] ? ['p', at(q[1])] : ['-', 'p', at(q[1])])]; };
  // 아직 설계 전인 층: 공통 규격(외곽, 구멍, 버스)만으로 만든 기판
  function planBoard(L) {
    const o = notch(ring(D.radius)), cu = [['p', o], ['L', .6, o], ...D.holes.map(h => ['-', 'c', ...h, 7])];
    const mask = BUS.map(p => ['c', ...p, 1.8]), silk = [...L.art.flatMap(art), ['t', ...L.title, 1.7, 0, `ANAM8 ${L.id.toUpperCase()}`], ['p', [4.6, 34.6, 7.4, 34.6, 6, 37]], ['l', .15, [-26, -2.9, 26, -2.9, 26, 2.9, -26, 2.9, -26, -2.9]], ['p', [-27.6, 2, -27.6, .6, -26.4, 1.3]]];
    for (const p of L.parts) { const a = p.rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), w = p.w / 2 + .5, d = p.d / 2 + .5; silk.push(['l', .15, [[-w, -d], [w, -d], [w, d], [-w, d], [-w, -d]].flatMap(([u, v]) => [p.x + u * c - v * s, p.y + u * s + v * c])]); }
    return { outline: o, cutouts: [], drills: [...D.holes.map(h => [...h, 3.2, 0]), ...BUS.map(p => [...p, 1, 1])], top: { cu, mask, silk }, bottom: { cu, mask, silk: [] } };
  }

  const moves = {}, lamps = [], handles = {}; // 눌러서 움직이는 것들
  // ---------- 부품 모형 ----------
  function part(p) {
    const g = new THREE.Group(), { w, d, h } = p; let y = 0;
    if (p.lift) { y = p.lift; for (const s of p.rows === 2 ? [-1, 1] : [1]) { const v = p.rows === 2 ? 8.89 * s : d / 2 - 1.6, q = p.rows === 2 ? w : w * .8; box(g, q, 8.5, 2.5, 0, 0, v, BLACK); box(g, q - .3, p.lift - 8.5, 2.3, 0, 8.5, v, [0x2b2b2e, 0, .8]); } }
    switch (p.kind) {
      case 'pico': {
        box(g, w, 1, d, 0, y, 0, [0x1d5c3c, 0, .7]); box(g, 7, .9, 7, 2, y + 1, 0, BLACK); box(g, 5, .8, 4, -9, y + 1, 3, BLACK); box(g, 7.5, 2.6, 5.6, -w / 2 + 2.6, y + 1, 0, TIN); box(g, 4.5, 1.6, 3.5, -15.5, y + 1, -5, [0xe9e9e4, 0, .6]);
        const e = []; for (let i = 0; i < 20; i++) e.push([-24.13 + 2.54 * i, 9.6], [-24.13 + 2.54 * i, -9.6]); pins(g, e, 1.5, .06, y + 1, GOLD); break;
      }
      case 'can': box(g, w, .8, d, 0, 0, 0, [0x163d2a, 0, .7]); box(g, w - 1.4, h - .8, d - 4.4, 0, .8, 1.2, TIN); cyl(g, 1, 1.1, 4.4, .8, -d / 2 + 1.5, GOLD); break;
      case 'sd': box(g, w, h, d, 0, 0, 0, TIN); box(g, 11, .7, 5, 0, .5, -d / 2 - .8, [0x25282e, 0, .5]); break;
      case 'ecap': box(g, w, 1, d, 0, 0, 0, BLACK); cyl(g, w / 2 - .1, h - 1, 0, 1, 0, TIN); cyl(g, w / 2 - .4, .05, 0, h, 0, [0x8f9294, .3, .5]); break;
      case 'chip': case 'res': { const c = p.color ?? (p.kind === 'res' ? 0x202022 : 0xb39a72); box(g, w * .62, h, d, 0, 0, 0, [c, 0, .7]); box(g, w, h * .9, d * .92, 0, 0, 0, TIN); box(g, w * .62, .02, d, 0, h, 0, [c, 0, .7]); break; }
      case 'module': box(g, w, 1.2, d, 0, y, 0, [p.color, 0, .7]); box(g, w * .3, h - 1.2, w * .3, -w * .12, y + 1.2, 0, BLACK); box(g, w * .2, (h - 1.2) * .7, d * .3, w * .25, y + 1.2, 0, [0x77797c, .2, .6]); pins(g, [...Array(Math.max(4, Math.floor(w / 2.54) - 1))].map((_, i, a) => [(i - (a.length - 1) / 2) * 2.54, d / 2 - 1.6]), 1.3, .1, y + 1.2, GOLD); break;
      case 'gps': box(g, w, 1.2, d, 0, 0, 0, [0x1b3f6e, 0, .7]); box(g, 18, h - 1.2, 18, 0, 1.2, 0, [0xe4ddcb, 0, .8]); box(g, 12, .05, 12, 0, h, 0, [0xd0d2d3, .4, .4]); cyl(g, .8, .3, 1.5, h, 1, GOLD); break;
      case 'xt30': box(g, w, h, d * .62, 0, 0, -d * .19, [0xf0b912, 0, .55]); box(g, w - 2, h - 1, d * .38, 0, .5, d * .31, [0xf0b912, 0, .55]); break;
      case 'jst': box(g, w, h, d, 0, 0, 0, [0xf0ede2, 0, .7]); box(g, w - 2, h - 2, .4, 0, 1, d / 2 - .1, [0x6c6a62, 0, .9]); break;
      case 'switch': box(g, w, h - 1.6, d, 0, 0, 0, TIN); box(g, 3, 1.6, 3, -2.4, h - 1.6, 0, BLACK); break;
      case 'rotary': { box(g, w, h, d - 1.5, 0, 0, -.7, [0x2b2d31, 0, .6]); const k = new THREE.Group(); k.position.set(0, h / 2, -d / 2 + .6); g.add(k); const o = mesh(new THREE.CylinderGeometry(2.8, 2.8, 1.6, 24), mat(0xc9cbcd, .45, .4), 0, 0, 0, k); o.rotation.x = Math.PI / 2; mesh(new THREE.BoxGeometry(5, .9, .3), mat(0x111113), 0, 0, -.8, k); moves.switch = v => { k.rotation.z = v * Math.PI / 2; }; break; }
      case 'pullpin': { // 핀은 local x=5.6을 따라 바깥(-z)으로 빠진다
        box(g, 10.6, h, d, -2, 0, 0, [0x1c1c1e, 0, .6]); for (const z of [-7, 0, 7]) box(g, 3.6, .5, 3, -9 + 3.6, h, z, [0xd3b064, .5, .4]); for (const z of [-4.75, 4.75]) cyl(g, 1.15, .05, -4, h, z, TIN);
        const k = new THREE.Group(); k.position.set(3.4, h / 2, 8); g.add(k); mesh(new THREE.BoxGeometry(.4, 3.4, 16), mat(...TIN), 0, 0, -8, k); moves.switch = v => { k.rotation.y = -v * .1; }; break; }
      case 'buzzer': box(g, w, h, d, 0, 0, 0, BLACK); cyl(g, 1.2, .05, 0, h, 0, [0x777777, 0, 1]); break;
      default: box(g, w, h, d, 0, 0, 0, [0x888888, 0, .8]);
    }
    if (p.mount === 'TH' && p.kind !== 'switch' || p.kind === 'switch') { const n = p.pins || (p.kind === 'switch' ? 3 : 2), st = p.kind === 'xt30' ? 5 : 2.5; pins(g, [...Array(n)].map((_, i) => [(i - (n - 1) / 2) * st, -d * .25]), .9, 3.4, -3.2, TIN); }
    g.position.set(p.x, 0, -p.y); g.rotation.y = p.rot * Math.PI / 180; g.userData.part = p; return g;
  }
  // 동체 각도(deg), 반지름, 옆으로 u, 높이 -> 3D 좌표
  const polar = (deg, r, u, y) => { const a = deg * Math.PI / 180; return [Math.cos(a) * r + Math.sin(a) * u, y, -(Math.sin(a) * r - Math.cos(a) * u)]; };
  const INK = { red: 0xc02428, black: 0x1c1c1e, white: 0xe8e8e2, blue: 0x2f6fc0, gray: 0x4a4a4e }, SKIN = D.mount.inner / 2 + D.mount.wall;
  const ends = {}; // 선 끝에 달린 부품 위치
  const LEDS = [[24.9, 0x2fc45a], [3.6, 0x2f7de0], [-17.7, 0xf4f4ff]]; // 막대 모듈의 1, 4, 7번째
  function device(q, g) { // 포드 안에 들어가는 실물. 층과 함께 움직인다
    const f = new THREE.Group(), a = q.angle * Math.PI / 180, bx = (w, h, d, x, y, z, m) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, f); f.position.set(Math.cos(a) * SKIN, q.dy, -Math.sin(a) * SKIN); f.rotation.y = a + Math.PI / 2; f.userData.item = q; g.add(f); let tip = 0;
    if (q.inside === 'led') { bx(10.2, 57, 1.6, 0, 0, 5.6, mat(0x17181a)); for (let k = 0; k < 8; k++) if (k % 3 || k > 6) bx(5, 5, 1.4, 0, 24.9 - k * 7.1, 7.1, mat(0xf0f0ea)); LEDS.forEach(([y, c]) => { const m = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: new THREE.Color(c).convertSRGBToLinear() }); lamps.push(m); bx(5, 5, 1.4, 0, y, 7.1, m); }); tip = -27; }
    if (q.inside === 'gps') { bx(22, 20, 1.2, 0, 0, 4.5, mat(0x1b3f6e)); bx(18, 18, 4.8, 0, 0, 7.5, mat(0xe4ddcb)); bx(12, 12, .1, 0, 0, 10, mat(0xc9cbcd, .4, .4)); tip = -9; }
    if (q.inside === 'whip') { mesh(new THREE.CylinderGeometry(2.4, 2.4, 30, 16), mat(0x222226), 0, 1, 6, f); mesh(new THREE.CylinderGeometry(1.7, 1.7, 15, 16), mat(0x222226), 0, 23, 6, f); tip = -14; }
    if (q.inside === 'umb') {
      const b = -q.h / 2; bx(20.1, 6, 5, 0, b + 3, 7, mat(0x1c1c1e)); const plug = handles.plug = new THREE.Group(); f.add(plug); const px = (w, h, d, x, y, z, m) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, plug);
      px(20.1, 5, 5, 0, b - 2.7, 7, mat(0x1c1c1e)); px(17, 11, 7, 0, b - 10.6, 7, mat(0xe07b1a)); for (const u of [-8.4, 8.4]) px(2.6, .3, 3.4, u, b - .1, 7, mat(...TIN)); for (let k = 0; k < 5; k++) px(1, 1.4, 1, (k - 2) * 2.54, b + .3, 7, mat(...GOLD));
      const cv = new THREE.CatmullRomCurve3([[0, b - 16, 7], [0, b - 34, 8], [0, b - 52, 16], [0, b - 62, 34]].map(v => new THREE.Vector3(...v))); mesh(new THREE.TubeGeometry(cv, 30, 2, 10), mat(0x2a2a2d), 0, 0, 0, plug); moves.umb = v => { plug.position.y = -v * 34; }; tip = b + 6;
    }
    ends[q.id] = { a: polar(q.angle, SKIN + 8, 0, q.dy), tip };
  }
  const outward = (p, r) => { const a = (p.rot + 90) * Math.PI / 180; return [p.x + Math.cos(a) * r, p.y + Math.sin(a) * r]; };
  function lead(p, q, g) { // 기판 커넥터 -> 선 홈 -> 동체 구멍 -> 끝 부품
    const n = q.wires.length, out = (r, u, y) => polar(q.angle, r, u, y), c = p.h / 2, a = p.rot * Math.PI / 180, from = (r, u, y) => { const [x, z] = outward(p, r); return [x + u * Math.cos(a), y, -(z + u * Math.sin(a))]; };
    const f0 = from(0, 1, 0), s0 = out(1, 1, 0), o0 = out(1, 0, 0), m0 = from(0, 0, 0), flip = (f0[0] - m0[0]) * (s0[0] - o0[0]) + (f0[2] - m0[2]) * (s0[2] - o0[2]) < 0 ? -1 : 1;
    q.wires.forEach(([col], k) => { const u = (k - (n - 1) / 2), v = u * flip; wire([from(p.d / 2 + 3, u * 2.4, c), from(p.d / 2 + 7, u * 2, c), out(D.radius - 4.5, v * 1.5, c * .5), out(D.radius - 3, v * 1.4, q.hole), out(SKIN, v * 1.1, q.hole), out(SKIN + 3.5, v * 1.2, (q.hole + q.dy + ends[q.id].tip) / 2), out(SKIN + (q.inside === 'umb' ? 7 : 4.6), v * 1.8, q.dy + ends[q.id].tip)], .5, INK[col], g); });
    const pl = new THREE.Group(); box(pl, p.w - 2.6, p.h - 2.4, 4, 0, 1.2, 0, [0xf7f5ec, 0, .6]); const [x, y] = outward(p, p.d / 2 + 1.2); pl.position.set(x, 0, -y); pl.rotation.y = a; g.add(pl);
  }

  const stack = new THREE.Group(); scene.add(stack);
  const layers = D.layers.map((L, i) => {
    const g = new THREE.Group(), parts = new THREE.Group(), cables = new THREE.Group(), hard = new THREE.Group(); stack.add(g); g.userData.layer = L;
    // 적층 헤더: 소켓은 아랫면, 핀은 윗면으로 나온다
    box(hard, 50.8, 11, 5.08, 0, -D.thick - 11, 0, BLACK).userData.key = 'header'; { const n = hard.children.length; pins(hard, BUS, .64, 12.2, 0 - D.thick, GOLD); for (const m of hard.children.slice(n)) m.userData.key = 'header'; }
    if (i < N - 1) for (const [x, y] of D.holes) cyl(hard, 2.89, D.gap, x, 0, y, [0xd3b064, .5, .4], 6).userData.key = 'pillar11';
    else for (const [x, y] of D.holes) { cyl(hard, 3.1, 4, x, 0, y, [0x9b9da0, .5, .4], 6).userData.key = 'nut'; cyl(hard, 1.5, .4, x, 4, y, [0xd3b064, .5, .4], 16).userData.key = 'nut'; }
    for (const p of L.parts) {
      parts.add(part(p));
      if (p.cable === 'antenna') { const [ax, ay] = [p.x + 4.4, p.y - p.d / 2 + 1.5]; wire([[ax, 2.4, -ay], [ax - 1, 5, -ay + 4], polar(250, D.radius - 3, 0, 7), polar(250, D.radius - 3, 0, 15), polar(250, SKIN - 1, 0, 20), polar(250, SKIN + 6, 0, 25)], .7, 0x2a2a2c, cables); }
      if (p.cable === 'pod') { const n = p.pins, a = p.rot * Math.PI / 180, col = [0xb3262b, 0x222222, 0xd9d9d2, 0x3a6db5]; for (let k = 0; k < n; k++) { const u = (k - (n - 1) / 2) * 1.6, q = r => { const [x, y] = outward(p, r); return [x + u * Math.cos(a), p.h / 2 - (r > 10 ? 1.5 : 0), -(y + u * Math.sin(a))]; }; wire([q(5), q(10), q(18), q(26)], .55, col[k], cables); } }
    }
    g.add(parts, cables, hard);
    const o = { L, g, parts, cables, hard, board: null, i, y: 0, note: null }; setBoard(o, B[L.board] ? B[L.board] : planBoard(L), !B[L.board]); return o;
  });
  function setBoard(o, bd, plan) {
    if (o.board) { o.g.remove(o.board); o.board.traverse(m => { m.geometry?.dispose(); if (m.material?.map) { m.material.map.dispose(); m.material.dispose(); } }); }
    o.board = boardMesh(bd, plan); o.g.add(o.board); o.real = !plan; wake();
  }
  // 점화층 자리와 배터리 칸
  const ghosts = [-1, N].map(k => { const g = new THREE.Group(), m = new THREE.Mesh(new THREE.CylinderGeometry(D.radius, D.radius, D.thick, 64), new THREE.MeshStandardMaterial({ color: 0x8b0029, transparent: true, opacity: .22, depthWrite: false })); m.position.y = -D.thick / 2; g.add(m); g.visible = false; stack.add(g); return { g, k }; });
  const bay = new THREE.Group(), bat = D.battery; stack.add(bay);
  { const plate = new THREE.Shape(ring(D.radius).reduce((a, _, i, r) => (i % 2 || a.push(new THREE.Vector2(r[i], r[i + 1])), a), [])), geo = new THREE.ExtrudeGeometry(plate, { depth: 2, bevelEnabled: false }); geo.rotateX(-Math.PI / 2); mesh(geo, mat(0x8d8d87, 0, .9), 0, -2, 0, bay);
    box(bay, bat.w, bat.h, bat.d, 0, 0, 0, [0x3565a8, .05, .5]); for (const x of [-13, 13]) { box(bay, 5, .4, bat.d + 1, x, bat.h, 0, BLACK); for (const s of [-1, 1]) box(bay, 5, bat.h, .5, x, 0, s * (bat.d / 2 + .3), BLACK); }
    bay.userData.bat = 1; }
  const link = new THREE.Group(), rods = new THREE.Group(); stack.add(link, rods);

  // ---------- 동체 ----------
  const M = D.mount, hull = new THREE.Group(), HULL = { r: M.inner / 2, R: M.inner / 2 + M.wall }; stack.add(hull);
  const bayLo = -PITCH - 19 - 2, bayHi = N * PITCH + D.gap; HULL.lo = bayLo - M.plate - M.below; HULL.hi = bayHi + M.plate + M.above; HULL.bay = bayHi - bayLo;
  let skinMesh, driver = null; const spots = [];
  {
    const c = document.createElement('canvas'); c.width = c.height = 32; const t = c.getContext('2d'); // 탄소섬유 무늬
    for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const g = t.createLinearGradient(x * 16, y * 16, x * 16 + ((x + y) % 2 ? 16 : 0), y * 16 + ((x + y) % 2 ? 0 : 16)); g.addColorStop(0, '#3a3c40'); g.addColorStop(.5, '#5b5e63'); g.addColorStop(1, '#34363a'); t.fillStyle = g; t.fillRect(x * 16, y * 16, 16, 16); }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.encoding = THREE.sRGBEncoding; tex.repeat.set(82, (HULL.hi - HULL.lo) / 4); tex.anisotropy = 8;
    const { r, R, lo, hi } = HULL, tube = new THREE.CylinderGeometry(R, R, hi - lo, 128, 1, true), inner = new THREE.CylinderGeometry(r, r, hi - lo, 128, 1, true);
    skinMesh = new THREE.Group(); hull.add(skinMesh);
    const skinMat = new THREE.MeshStandardMaterial({ map: tex, roughness: .45, metalness: .1, transparent: true }), inMat = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: .9, side: THREE.BackSide, transparent: true });
    mesh(tube, skinMat, 0, (lo + hi) / 2, 0, skinMesh); mesh(inner, inMat, 0, (lo + hi) / 2, 0, skinMesh);
    for (const y of [lo, hi]) { const k = new THREE.RingGeometry(r, R, 96); k.rotateX(y === lo ? Math.PI / 2 : -Math.PI / 2); mesh(k, new THREE.MeshStandardMaterial({ color: 0x55585d, transparent: true }), 0, y, 0, skinMesh); }
    skinMesh.userData.mats = skinMesh.children.map(m => m.material); const glass = m => { const k = m.clone(); k.transparent = true; skinMesh.userData.mats.push(k); return k; };
    for (const y of [bayLo - M.plate, bayHi]) cyl(hull, r - .2, M.plate, 0, y, 0, [0xa7a9a6, 0, .8], 96);
    for (const [x, y] of D.holes) cyl(hull, 1.5, bayHi - (N - 1) * PITCH, x, (N - 1) * PITCH, y, [0xa9abad, .5, .4], 12);
    const seam = new THREE.Mesh(new THREE.TorusGeometry(R, .25, 6, 128), mat(0x0c0c0d, 0, 1)); seam.rotation.x = Math.PI / 2; seam.position.y = bayHi + M.plate; hull.add(seam);
    // 바깥으로 +z를 보는 좌표계: 로컬 z=0이 동체 겉면
    const at = (deg, y) => { const g = new THREE.Group(), a = deg * Math.PI / 180; g.position.set(Math.cos(a) * R, y, -Math.sin(a) * R); g.rotation.y = a + Math.PI / 2; hull.add(g); return g; };
    const disc = (g, d, len, z, m) => { const o = mesh(new THREE.CylinderGeometry(d / 2, d / 2, len, 24), mat(...m), 0, 0, z, g); o.rotation.x = Math.PI / 2; return o; };
    const patch = (w, h, rr, y, deg, m) => { const th = w / rr, o = mesh(new THREE.CylinderGeometry(rr, rr, h, 24, 1, true, deg * Math.PI / 180 + Math.PI / 2 - th / 2, th), m, 0, y, 0, hull); return o; };
    M.items.forEach((q, i) => {
      const base = q.level ? D.layers.findIndex(l => l.id === q.level) * PITCH + (q.dy || 0) : null;
      for (let k = 0; k < (q.repeat || 1); k++) for (const y of q.kind === 'bolt' ? [bayLo - M.plate / 2, bayHi + M.plate / 2] : [base]) {
        const deg = (q.angle + k * 360 / (q.repeat || 1)) % 360, g = at(deg, y); g.userData.spot = i;
        if (q.kind === 'hole') { disc(g, q.d + 1.6, .5, .05, [0x8f9295, .4, .4]); const o = disc(g, q.d, .7, 0, [0x050506, 0, 1]); o.material = glass(o.material);
          if (q.id === 'switch') { const t = new THREE.Group(); g.add(t); disc(t, 3, 38, -3, [0xc4c6c8, .5, .35]); const ring = mesh(new THREE.TorusGeometry(6, .8, 10, 32), mat(0xc4c6c8, .5, .35), 0, 0, 22, t); ring.rotation.y = Math.PI / 2; mesh(new THREE.BoxGeometry(.8, 44, 11), mat(0xc0392b, 0, .7), 0, -28, 22, t); const old = moves.switch; moves.switch = v => { old?.(v); t.position.z = v * 42; }; driver = t; } }
        else if (q.kind === 'bolt') { disc(g, q.d, 1.6, .5, [0xb4b6b8, .5, .35]); disc(g, q.d * .5, .2, 1.3, BLACK); }
        else if (q.kind === 'hatch') {
          const lid = new THREE.Group(), a = deg * Math.PI / 180, cover = patch(q.w, q.h, R + .4, y, deg, glass(mat(0x8b8e92, .2, .5))), gap = patch(q.w + 1, q.h + 1, R + .12, y, deg, glass(mat(0x08080a, 0, 1))); hull.add(lid); lid.add(cover);
          let cord = null; if (q.id === 'usb') { cord = new THREE.Group(); hull.add(cord); const zz = -16.5, yy = y; mesh(new THREE.BoxGeometry(12, 6, 10), mat(0x1c1c1e), -34, yy - 1, zz, cord); mesh(new THREE.BoxGeometry(6, 2.4, 6.8), mat(...TIN), -27, yy - 1, zz, cord); wire([[-40, yy - 1, zz], [-58, yy - 1, zz - 1], [-82, yy - 8, zz - 4], [-104, yy - 26, zz - 6]], 1.8, 0x1c1c1e, cord); cord.visible = false; }
          moves[q.id] = v => { lid.position.set(Math.cos(a) * v * 10, -v * (q.h + 14), -Math.sin(a) * v * 10); if (cord) cord.visible = v > .6; };
          for (const u of [-1, 1]) for (const v of [-1, 1]) { const s = at(deg + u * (q.w / 2 - 2.4) / R * 180 / Math.PI, y + v * (q.h / 2 - 2.4)); lid.add(s); disc(s, 2.6, .5, .6, [0xd0d2d4, .4, .4]); }
        } else {
          // 포드: 위아래가 둥글게 눕는 플라스틱 덮개
          const s = new THREE.Shape(), H = q.h / 2, d = q.d, sl = Math.min(H * .7, d * 1.5); s.moveTo(-4, -H); if (q.inside === 'umb') s.lineTo(d, -H); else s.quadraticCurveTo(d, -H + sl * .1, d, -H + sl); s.lineTo(d, H - sl); s.quadraticCurveTo(d, H - sl * .1, -4, H); s.closePath();
          const f = new THREE.ExtrudeGeometry(s, { depth: q.w - 3, bevelEnabled: q.inside !== 'umb', bevelThickness: 1.5, bevelSize: 1.2, bevelSegments: 3, curveSegments: 14 }); f.translate(0, 0, -(q.w - 3) / 2); f.rotateY(-Math.PI / 2);
          const sh = mesh(f, new THREE.MeshStandardMaterial({ color: new THREE.Color(0xe9e7de).convertSRGBToLinear(), roughness: .55, transparent: true }), 0, 0, 0, g); sh.userData.shell = 1; skinMesh.userData.mats.push(sh.material);
          if (q.inside === 'led') for (const [n, col] of LEDS) { const o = disc(g, 5, .8, d + 1.25, [col, 0, .3]); o.position.y = n; o.material = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: new THREE.Color(col).convertSRGBToLinear() }); lamps.push(o.material); }
        }
        if (!k && y !== bayHi + M.plate / 2) { const a = deg * Math.PI / 180, e = q.kind === 'pod' ? R + q.d : R; spots.push({ q, i, at: [Math.cos(a) * e, y + (q.kind === 'pod' ? q.h * .2 : 0), -Math.sin(a) * e], n: new THREE.Vector3(Math.cos(a), 0, -Math.sin(a)) }); }
      }
    });
    hull.visible = false;
    for (const o of layers) for (const q of M.items) if (q.inside && q.level === o.L.id) { device(q, o.cables); const p = o.L.parts.find(k => k.to === q.id); if (p) lead(p, q, o.cables); }
    moves.led = moves.led || (() => {});
  }
  // 배터리 선과 받침 기둥. by: 배터리 칸 높이
  function rig(by, show = true) {
    for (const g of [link, rods]) { g.traverse(m => m.geometry?.dispose()); g.clear(); }
    const p = layers[0].L.parts.find(q => q.cable === 'battery');
    if (p && show) { const a = p.rot * Math.PI / 180; [0xc02428, 0x1c1c1e].forEach((c, k) => { const u = (k - .5) * 5, f = r => { const [x, y] = outward(p, r); return [x + u * Math.cos(a), -(y + u * Math.sin(a))]; }, [x1, z1] = f(16) , top = p.h / 2; wire([[x1, top, z1], polar(205, D.radius - 6, 0, top + .5 + k * .1).map((v, i) => i === 2 ? v + u * .5 : v), polar(205, D.radius - 3, (k - .5) * 3.4, -3), polar(205, D.radius - 3.2, (k - .5) * 3.4, (by + top) / 2 - 2), [-bat.w / 2 - 7, by + bat.h / 2 + 3, 9 + k * 4], [-bat.w / 2 + 1, by + bat.h / 2, 4 + k * 4]], 1, c, link); }); const [px, py] = outward(p, 12), plug = new THREE.Group(); box(plug, p.w - 1, p.h - .4, 11, 0, .2, 0, [0xe0a90c, 0, .55]); plug.position.set(px, 0, -py); plug.rotation.y = a; link.add(plug); }
    if (show) for (const [x, y] of D.holes) { cyl(rods, 2.89, -D.thick - by, x, by, y, [0xd3b064, .5, .4], 6).userData.key = 'pillar30'; cyl(rods, 2.75, 3, x, by - 5, y, [0x9b9da0, .5, .4], 20).userData.key = 'bolt'; }
  }
  // 동체와 포드 덮개의 불투명도
  function glass(v) {
    const thin = v < .995; for (const q of skinMesh.userData.mats) { q.opacity = v; q.depthWrite = !thin; if (q.transparent !== thin) { q.transparent = thin; q.needsUpdate = true; } }
    hull.traverse(o => { if (o.material && skinMesh.userData.mats.includes(o.material)) o.castShadow = !thin; }); wake();
  }
  return { ...K, INK, D, PITCH, N, BUS, SLOT, slotAt, ring, planBoard, moves, lamps, handles, polar, ends, stack, layers, setBoard, ghosts, bay, bat, link, rods, M, hull, HULL, bayLo, bayHi, skinMesh, driver, spots, rig, glass };
};
